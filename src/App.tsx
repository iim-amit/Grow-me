// src/App.tsx
import React, { useState } from 'react';
import DataTableComponent from './components/DataTableComponent';
import SelectionPanel from './components/SelectionPanel';
import type { Artwork } from './types/artwork';

const App: React.FC = () => {
  const [selection, setSelection] = useState<Artwork[]>([]);

  return (
    <div className="p-4" style={{ display: 'flex', gap: '20px' }}>
      <div style={{ flex: 3 }}>
        <DataTableComponent selection={selection} onSelectionChange={setSelection} />
      </div>
      <div style={{ flex: 1 }}>
        <SelectionPanel selection={selection} />
      </div>
    </div>
  );
};

export default App;