import { useEffect } from 'react';
import { X, Copy, DownloadCloud } from 'lucide-react';

interface ShareExportModalProps {
    onClose: () => void;
}

export default function ShareExportModal({ onClose }: ShareExportModalProps) {
    // Esc key closes modal (User Control & Freedom)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    const handleAction = (action: string) => {
        window.dispatchEvent(new CustomEvent('show-toast', { detail: `${action} complete` }));
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Share & Export</h2>
                    <button className="icon-btn" onClick={onClose} aria-label="Close dialog">
                        <X size={20} />
                    </button>
                </div>

                <p className="modal-desc">Share this document with your team or download a final copy.</p>

                <div className="modal-actions">
                    <button className="modal-btn outline" onClick={() => handleAction('Link Copied')}>
                        <Copy size={18} /> Copy Link
                    </button>
                    <button className="modal-btn primary" onClick={() => handleAction('PDF Downloaded')}>
                        <DownloadCloud size={18} /> Download PDF
                    </button>
                </div>
            </div>
        </div>
    );
}
