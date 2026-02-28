import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Maximize, Share, Cloud, CheckCircle, Search, ZoomIn, ZoomOut } from 'lucide-react';

interface TopBarProps {
    title: string;
    onClose: () => void;
    onToggleFocus: () => void;
    onSearch: (query: string) => void;
    searchQuery: string;
    onOpenShare: () => void;
    onZoomIn: () => void;
    onZoomOut: () => void;
}

export default function TopBar({ title, onClose, onToggleFocus, onSearch, searchQuery, onOpenShare, onZoomIn, onZoomOut }: TopBarProps) {
    const [saveStatus, setSaveStatus] = useState<'saving' | 'saved'>('saved');
    const searchInputRef = useRef<HTMLInputElement>(null);

    // Intercept Ctrl+F to focus our internal app search instead of Browser search
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
                e.preventDefault();
                searchInputRef.current?.focus();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Simulate autosave pulse indicator based on interactions
    useEffect(() => {
        const handleAction = () => {
            setSaveStatus('saving');
            setTimeout(() => setSaveStatus('saved'), 1500); // Visual Pulse feedback
        };
        window.addEventListener('document-interaction', handleAction);
        return () => window.removeEventListener('document-interaction', handleAction);
    }, []);

    return (
        <header className="top-bar">
            <div className="top-bar-left">
                <button className="icon-btn tooltip-target" onClick={onClose} aria-label="Back to Dashboard">
                    <ArrowLeft size={20} />
                    <span className="tooltip">Back to Dashboard (Esc)</span>
                </button>
                <h1 className="document-title">{title}</h1>
            </div>

            <div className="top-bar-center">
                <div className="search-container mini">
                    <Search size={16} />
                    <input
                        ref={searchInputRef}
                        type="text"
                        placeholder="Search (Ctrl+F)"
                        value={searchQuery}
                        onChange={(e) => onSearch(e.target.value)}
                    />
                </div>
                <div className={`save-status ${saveStatus}`}>
                    {saveStatus === 'saving' ? (
                        <><Cloud size={16} className="pulse" /> <span>Saving...</span></>
                    ) : (
                        <><CheckCircle size={16} className="success" /> <span>Saved</span></>
                    )}
                </div>
            </div>

            <div className="top-bar-right">
                <div className="zoom-controls">
                    <button className="icon-btn tooltip-target" onClick={onZoomOut} aria-label="Zoom Out">
                        <ZoomOut size={18} />
                        <span className="tooltip">Zoom Out</span>
                    </button>
                    <button className="icon-btn tooltip-target" onClick={onZoomIn} aria-label="Zoom In">
                        <ZoomIn size={18} />
                        <span className="tooltip">Zoom In</span>
                    </button>
                    <div className="divider"></div>
                </div>

                <button className="icon-btn tooltip-target" onClick={onToggleFocus} aria-label="Enter Focus Mode">
                    <Maximize size={20} />
                    <span className="tooltip">Focus Mode</span>
                </button>
                <button className="action-btn primary tooltip-target" onClick={onOpenShare}>
                    <Share size={16} /> Share/Export
                    <span className="tooltip">Export PDF</span>
                </button>
            </div>
        </header>
    );
}
