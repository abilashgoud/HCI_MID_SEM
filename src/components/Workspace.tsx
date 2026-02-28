import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import DocumentCanvas from './DocumentCanvas';
import Toast from './Toast';
import ShareExportModal from './ShareExportModal';

interface WorkspaceProps {
    document: { id: string; title: string };
    onClose: () => void;
}

export default function Workspace({ document, onClose }: WorkspaceProps) {
    const [isFocusMode, setIsFocusMode] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [sidebarTab, setSidebarTab] = useState<'thumbnails' | 'toc' | 'search'>('thumbnails');
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const [zoomLevel, setZoomLevel] = useState(1);

    // When focus mode is active, override sidebar state
    const isSidebarVisible = !isFocusMode && sidebarOpen;

    const handleSearch = (query: string) => {
        setSearchQuery(query);
        if (query.length > 0) {
            setSidebarOpen(true);
            setSidebarTab('search');
        }
    };

    // Listen for the Escape key to handle backing out of Focus Mode or back to Dashboard
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                if (isFocusMode) {
                    setIsFocusMode(false);
                } else {
                    onClose();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isFocusMode, onClose]);

    // Listen for custom toast events
    useEffect(() => {
        const handleShowToast = (e: Event) => {
            const customEvent = e as CustomEvent;
            setToastMessage(customEvent.detail);
        };
        window.addEventListener('show-toast', handleShowToast);
        return () => window.removeEventListener('show-toast', handleShowToast);
    }, []);

    return (
        <div className={`workspace ${isFocusMode ? 'focus-mode' : ''}`}>
            {!isFocusMode && (
                <TopBar
                    title={document.title}
                    onClose={onClose}
                    onToggleFocus={() => setIsFocusMode(true)}
                    onSearch={handleSearch}
                    searchQuery={searchQuery}
                    onOpenShare={() => setIsShareModalOpen(true)}
                    onZoomIn={() => setZoomLevel(prev => Math.min(prev + 0.1, 1.5))}
                    onZoomOut={() => setZoomLevel(prev => Math.max(prev - 0.1, 0.5))}
                />
            )}

            <div className="workspace-body">
                {isSidebarVisible && (
                    <Sidebar
                        activeTab={sidebarTab}
                        onChangeTab={setSidebarTab}
                        searchQuery={searchQuery}
                    />
                )}

                <DocumentCanvas
                    searchQuery={searchQuery}
                    isFocusMode={isFocusMode}
                    onExitFocus={() => setIsFocusMode(false)}
                    zoomLevel={zoomLevel}
                />

                {toastMessage && (
                    <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
                )}

                {isShareModalOpen && (
                    <ShareExportModal onClose={() => setIsShareModalOpen(false)} />
                )}
            </div>
        </div>
    );
}
