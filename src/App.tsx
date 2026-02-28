import { useState } from 'react';
import Dashboard from './components/Dashboard';
import Workspace from './components/Workspace';
import './index.css';

function App() {
  const [currentDocument, setCurrentDocument] = useState<{ id: string; title: string } | null>(null);

  return (
    <div className="app-container">
      {currentDocument ? (
        <Workspace
          document={currentDocument}
          onClose={() => setCurrentDocument(null)}
        />
      ) : (
        <Dashboard onOpenDocument={setCurrentDocument} />
      )}
    </div>
  );
}

export default App;
