// src/components/SelectionPanel.tsx
import React from 'react';
import { Panel } from 'primereact/panel';
import { Button } from 'primereact/button';
import type { Artwork } from '../types/artwork';

interface SelectionPanelProps {
  selection: Artwork[];
}

const SelectionPanel: React.FC<SelectionPanelProps> = ({ selection }) => {
  const handleClearAll = () => {
    // Emit event or use context to clear selection if needed; for now, placeholder
    console.log('Clear all selections');
  };

  const selectedPanelFooter = (
    <div className="flex justify-content-between align-items-center">
      <span className="text-sm">{selection.length} items selected</span>
      {selection.length > 0 && (
        <Button label="Clear All" icon="pi pi-times" severity="danger" text onClick={handleClearAll} />
      )}
    </div>
  );

  return (
    <Panel 
      header={`${selection.length} Selected Artworks`} 
      toggleable 
      collapsed={selection.length === 0}
      // pt prop removed to fix type error
    >
      {selection.length > 0 ? (
        <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
          {selection.map((artwork) => (
            <li 
              key={artwork.id} 
              style={{ 
                marginBottom: '10px', 
                padding: '8px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                backgroundColor: '#f9f9f9'
              }}
            >
              {artwork.title}
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ textAlign: 'center', color: '#666' }}>No selections.</p>
      )}
      {selectedPanelFooter}
    </Panel>
  );
};

export default SelectionPanel;