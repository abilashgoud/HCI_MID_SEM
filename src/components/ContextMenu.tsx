import type { CSSProperties } from 'react';
import { Highlighter, MessageSquare, Type, Scissors } from 'lucide-react';

interface ContextMenuProps {
    x: number;
    y: number;
    width: number;
    onAction: (action: string) => void;
}

export default function ContextMenu({ x, y, width, onAction }: ContextMenuProps) {
    // Position the menu centered horizontally above the selection
    const style: CSSProperties = {
        position: 'absolute',
        left: `${x + width / 2}px`,
        top: `${y - 10}px`, // 10px above the selection
        transform: 'translate(-50%, -100%)',
        zIndex: 100,
    };

    return (
        <div className="context-menu" style={style} role="toolbar" aria-label="Text Formatting">
            <button className="context-btn" onClick={() => onAction('Highlight')} title="Highlight" aria-label="Highlight selected text">
                <Highlighter size={16} />
            </button>
            <button className="context-btn" onClick={() => onAction('Comment')} title="Add Comment" aria-label="Add comment to text">
                <MessageSquare size={16} />
            </button>
            <button className="context-btn" onClick={() => onAction('Bold')} title="Bold Text" aria-label="Make text bold">
                <Type size={16} />
            </button>
            <button className="context-btn" onClick={() => onAction('Strikethrough')} title="Strike" aria-label="Strikethrough text">
                <Scissors size={16} />
            </button>
            {/* Small downward pointing triangle for context menu arrow */}
            <div className="context-menu-arrow"></div>
        </div>
    );
}
