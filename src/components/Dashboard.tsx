import { Upload, FileText, Search, User, FileImage, FileSpreadsheet, FileBox } from 'lucide-react';

interface DashboardProps {
    onOpenDocument: (doc: { id: string; title: string; type: string }) => void;
}

const recentDocs = [
    { id: '1', title: 'Q3_Financial_Report.pdf', type: 'pdf' },
    { id: '2', title: 'Project_Alpha_Specs.docx', type: 'docx' },
    { id: '3', title: 'HCI_Design_Proposal.pdf', type: 'pdf' },
    { id: '4', title: 'Meeting_Notes_Oct.txt', type: 'txt' }
];

const getFileIcon = (type: string) => {
    switch (type) {
        case 'pdf': return <FileText size={48} color="#ef4444" />; // Red for PDF
        case 'docx': return <FileText size={48} color="#3b82f6" />; // Blue for Word
        case 'xlsx': return <FileSpreadsheet size={48} color="#10b981" />; // Green for Excel
        case 'txt': return <FileText size={48} color="#64748b" />; // Gray for Text
        case 'image': return <FileImage size={48} color="#8b5cf6" />; // Purple for Image
        default: return <FileBox size={48} color="#94a3b8" />;
    }
};

export default function Dashboard({ onOpenDocument }: DashboardProps) {
    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div className="logo"><FileText /> DocuFlow</div>
                <div className="dashboard-search-container">
                    <Search size={16} className="search-icon" />
                    <input type="text" placeholder="Search my documents..." />
                </div>
                <div className="profile"><User /></div>
            </header>

            <main className="dashboard-content">
                <div className="upload-area">
                    <Upload size={48} className="upload-icon" />
                    <h2>Drag & Drop to Upload</h2>
                    <p>or click to browse files</p>
                </div>

                <section className="recent-documents">
                    <h3>Recent Documents</h3>
                    <div className="document-grid">
                        {recentDocs.map((doc) => (
                            <div
                                key={doc.id}
                                className="document-card"
                                onClick={() => onOpenDocument(doc)}
                            >
                                <div className="document-card-preview">
                                    {getFileIcon(doc.type)}
                                </div>
                                <div className="document-card-title">{doc.title}</div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
