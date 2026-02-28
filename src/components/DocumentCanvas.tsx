import { useRef, useState, useEffect } from 'react';
import ContextMenu from './ContextMenu';

interface DocumentCanvasProps {
    searchQuery: string;
    isFocusMode: boolean;
    onExitFocus: () => void;
    zoomLevel?: number;
}

export default function DocumentCanvas({ searchQuery, isFocusMode, onExitFocus, zoomLevel = 1 }: DocumentCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [selectionBox, setSelectionBox] = useState<{ x: number; y: number; width: number } | null>(null);

    // Progressive Disclosure: Detect text selection to show ContextMenu
    useEffect(() => {
        const handleSelection = () => {
            const selection = window.getSelection();
            if (!selection || selection.isCollapsed || !containerRef.current) {
                setSelectionBox(null);
                return;
            }

            // Check if selection is inside this container
            if (containerRef.current.contains(selection.anchorNode)) {
                const range = selection.getRangeAt(0);
                const rect = range.getBoundingClientRect();

                // Convert to absolute coordinates based on container
                const containerRect = containerRef.current.getBoundingClientRect();

                setSelectionBox({
                    x: rect.left - containerRect.left,
                    y: rect.top - containerRect.top,
                    width: rect.width
                });
            }
        };

        document.addEventListener('selectionchange', handleSelection);
        return () => document.removeEventListener('selectionchange', handleSelection);
    }, []);

    // Dispatch an event to simulate interaction for Autosave
    const handleActionClick = (actionName: string) => {
        window.dispatchEvent(new CustomEvent('show-toast', { detail: `${actionName} Applied` }));
        window.dispatchEvent(new Event('document-interaction'));
        setSelectionBox(null);
        window.getSelection()?.removeAllRanges();
    };

    const handlePaperClick = () => {
        window.dispatchEvent(new Event('document-interaction'));
    };

    const HighlightedText = ({ text }: { text: string }) => {
        if (!searchQuery) return <>{text}</>;
        const parts = text.split(new RegExp(`(${searchQuery})`, 'gi'));
        return (
            <>
                {parts.map((part, i) =>
                    part.toLowerCase() === searchQuery.toLowerCase() ?
                        <mark key={i} className="search-highlight">{part}</mark> : part
                )}
            </>
        );
    };

    const paperStyle = {
        transform: `scale(${zoomLevel})`,
        transformOrigin: "top center",
        transition: "transform 0.2s ease-in-out"
    };

    return (
        <div className="document-canvas-container" ref={containerRef}>
            {isFocusMode && (
                <button className="exit-focus-pill" onClick={onExitFocus}>
                    Exit Focus Mode (Esc)
                </button>
            )}

            {selectionBox && (
                <ContextMenu
                    x={selectionBox.x}
                    y={selectionBox.y}
                    width={selectionBox.width}
                    onAction={handleActionClick}
                />
            )}

            <div className="document-paper" style={paperStyle} onClick={handlePaperClick}>
                <h1 id="sec-1" className="content-h1"><HighlightedText text="Executive Summary: Usability Redesign" /></h1>
                <p className="content-p">
                    <HighlightedText text="The primary goal of this application is to reduce the cognitive load for users executing standard document review workflows. By applying standard Human-Computer Interaction heuristics—most notably Nielsen's Visibility of System Status—we provide immediate feedback without interrupting the core reading loop." />
                </p>

                <h2 id="sec-1-1" className="content-h2"><HighlightedText text="The Law of Proximity in Action" /></h2>
                <p className="content-p">
                    <HighlightedText text="Users perceive elements that are close to each other as related. Our interface groups text-editing actions (highlight, comment) strictly inside a pop-over menu. This completely eliminates tool-travel time (Fitts's Law) when compared to conventional top-mounted ribbon systems seen in typical word processors." />
                </p>

                <p className="content-p">
                    Try highlighting this text right here using your mouse. A contextual menu will immediately pop up directly above your cursor. This is called 'Progressive Disclosure'—tools only appear when they are needed.
                </p>
            </div>

            <div className="document-paper" style={paperStyle} onClick={handlePaperClick}>
                <h2 id="sec-2" className="content-h2"><HighlightedText text="Tesler's Law (Conservation of Complexity)" /></h2>
                <p className="content-p">
                    <HighlightedText text="According to Tesler's Law, every application has an inherent amount of complexity that cannot be removed or hidden. Instead, it must be dealt with, either in product development or in user interaction. In our Document Viewer, we shift the burden of complexity from the user (who previously had to navigate deep menus) to the system (which now contextually predicts what tools the user needs based on text selection)." />
                </p>

                <p className="content-p">
                    <HighlightedText text="Furthermore, by implementing a Focus Mode, we apply the Signal-to-Noise ratio. When the user's primary task is reading rather than editing, the interface noise drops to zero. The user is left only with the signal: the document content itself. The escape hatch (the exit button or Esc key) satisfies Nielsen's heuristic for User Control and Freedom." />
                </p>

                <h2 id="sec-2-1" className="content-h2"><HighlightedText text="Accessibility and Error Prevention" /></h2>
                <p className="content-p" style={{ marginBottom: "20rem" }}>
                    <HighlightedText text="Designing for error prevention means anticipating where users might make mistakes. Our autosave feature functions continuously in the background, represented by a subtle visual pulse in the Top Bar, preventing the devastating error of lost work. Should an error occur during formatting, universal undo commands remain supported." />
                </p>
            </div>
        </div>
    );
}
