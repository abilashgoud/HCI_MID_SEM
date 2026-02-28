
import { LayoutGrid, List, Search as SearchIcon } from 'lucide-react';

interface SidebarProps {
    activeTab: 'thumbnails' | 'toc' | 'search';
    onChangeTab: (tab: 'thumbnails' | 'toc' | 'search') => void;
    searchQuery: string;
}

export default function Sidebar({ activeTab, onChangeTab, searchQuery }: SidebarProps) {
    const handleScrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-tabs">
                <button
                    className={activeTab === 'thumbnails' ? 'active' : ''}
                    onClick={() => onChangeTab('thumbnails')}
                    title="Thumbnails"
                >
                    <LayoutGrid size={20} />
                </button>
                <button
                    className={activeTab === 'toc' ? 'active' : ''}
                    onClick={() => onChangeTab('toc')}
                    title="Table of Contents"
                >
                    <List size={20} />
                </button>
                <button
                    className={activeTab === 'search' ? 'active' : ''}
                    onClick={() => onChangeTab('search')}
                    title="Search Results"
                >
                    <SearchIcon size={20} />
                </button>
            </div>

            <div className="sidebar-content">
                {activeTab === 'thumbnails' && (
                    <div className="thumbnails-grid">
                        {[1, 2, 3, 4, 5].map((page) => (
                            <div key={page} className="thumbnail-card">
                                <div className="page-preview">
                                    <div className="mini-text-line" style={{ width: '70%', marginTop: '6px' }}></div>
                                    <div className="mini-text-line" style={{ width: '90%' }}></div>
                                    <div className="mini-text-line" style={{ width: '85%' }}></div>
                                    <div className="mini-text-line" style={{ width: '60%' }}></div>
                                    <div className="mini-text-line" style={{ width: '95%', marginTop: '4px' }}></div>
                                    <div className="mini-text-line" style={{ width: '80%' }}></div>
                                </div>
                                <div className="page-number">{page}</div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'toc' && (
                    <div className="toc-list">
                        <div className="toc-item h1" onClick={() => handleScrollTo('sec-1')}>1. Executive Summary</div>
                        <div className="toc-item h2" onClick={() => handleScrollTo('sec-1-1')}>1.1 Law of Proximity</div>
                        <div className="toc-item h1" onClick={() => handleScrollTo('sec-2')}>2. Tesler's Law</div>
                        <div className="toc-item h2" onClick={() => handleScrollTo('sec-2-1')}>2.1 Error Prevention</div>
                    </div>
                )}

                {activeTab === 'search' && (
                    <div className="search-results">
                        {searchQuery ? (
                            <>
                                <div className="search-count">3 results for "{searchQuery}"</div>
                                {/* Mock Results */}
                                <div className="search-snippet">
                                    <span className="page">Pg 2</span>
                                    <p>...improving <mark className="highlight">{searchQuery}</mark> through contextual rules...</p>
                                </div>
                                <div className="search-snippet">
                                    <span className="page">Pg 4</span>
                                    <p>...the core <mark className="highlight">{searchQuery}</mark> metrics reveal...</p>
                                </div>
                            </>
                        ) : (
                            <div className="empty-state">Type in the top bar to search throughout the document.</div>
                        )}
                    </div>
                )}
            </div>
        </aside>
    );
}
