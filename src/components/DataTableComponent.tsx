// src/components/DataTableComponent.tsx
import React, { useRef, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import type { Artwork } from '../types/artwork';
import { useArtworks } from '../hooks/useArtworks';
import { OverlayPanel } from 'primereact/overlaypanel';
import { Button } from 'primereact/button';
import type { DataTableStateEvent } from 'primereact/datatable';
import { InputNumber } from 'primereact/inputnumber';

interface DataTableComponentProps {
  selection: Artwork[];
  onSelectionChange: (selection: Artwork[]) => void;
}

const DataTableComponent: React.FC<DataTableComponentProps> = ({ selection, onSelectionChange }) => {
  const { data, total, loading, handlePageChange } = useArtworks(1);
  const rows = 36;

  const op = useRef<OverlayPanel>(null);
  const [numToSelect, setNumToSelect] = useState<number | null>(null);

  const onPage = (event: DataTableStateEvent) => {
    if (typeof event.page === 'number') {
      handlePageChange(event.page + 1);
    }
  };

  // Select first N artworks
  const handleSelectFirstN = () => {
    if (numToSelect && numToSelect > 0) {
      const selected = data.slice(0, numToSelect);
      onSelectionChange(selected);
      op.current?.hide();
    }
  };

  // Custom header for selection column
  const selectionHeader = () => (
    <div className="flex items-center gap-1">
      {/* PrimeReact automatically renders checkbox in this column */}
      <Button
        type="button"
        icon="pi pi-chevron-down"
        className="p-button-text p-button-sm"
        onClick={(e) => op.current?.toggle(e)}
      />
      <OverlayPanel ref={op}>
        <div className="flex flex-col gap-3 p-3 w-60 bg-white rounded-lg shadow-lg ">
          <span className="font-semibold text-gray-700">Select Rows</span>

          <InputNumber
            value={numToSelect ?? undefined}
            onValueChange={(e) => setNumToSelect(e.value ?? null)}
            placeholder="Enter number of rows"
            min={1}
            max={data.length}
            showButtons
            inputClassName="w-full"
          />

          <Button
            label="Apply"
            icon="pi pi-check"
            size="small"
            className="p-button-sm p-button-success w-full"
            onClick={handleSelectFirstN}
          />
        </div>
      </OverlayPanel>
    </div>
  );

  // Cell templates
  const titleBodyTemplate = (rowData: Artwork) => <span>{rowData.title || '-'}</span>;
  const placeBodyTemplate = (rowData: Artwork) => <span>{rowData.place_of_origin || '-'}</span>;
  const artistBodyTemplate = (rowData: Artwork) => <span>{rowData.artist_display || '-'}</span>;
  const inscriptionsBodyTemplate = (rowData: Artwork) => <span>{rowData.inscriptions || '-'}</span>;
  const dateStartBodyTemplate = (rowData: Artwork) => <span>{rowData.date_start?.toString() || '-'}</span>;
  const dateEndBodyTemplate = (rowData: Artwork) => <span>{rowData.date_end?.toString() || '-'}</span>;

  return (
    <div className="card shadow-md rounded-xl p-3">
      <DataTable
        value={data}
        lazy
        paginator
        rows={rows}
        totalRecords={total}
        onPage={onPage}
        selection={selection}
        onSelectionChange={(e) => onSelectionChange(e.value as Artwork[])}
        selectionMode="checkbox"
        loading={loading}
        emptyMessage="No artworks found."
        className="w-full text-sm"
        stripedRows
      >
        {/* Checkbox column with dropdown in header */}
        <Column
          selectionMode="multiple"
        ></Column>
        <Column
          header={selectionHeader}
          headerStyle={{ width: '5rem' }}
        ></Column>

        <Column header="Title" body={titleBodyTemplate} style={{ width: '200px' }}></Column>
        <Column header="Place of Origin" body={placeBodyTemplate} style={{ width: '150px' }}></Column>
        <Column header="Artist Display" body={artistBodyTemplate} style={{ width: '200px' }}></Column>
        <Column header="Inscriptions" body={inscriptionsBodyTemplate} style={{ width: '150px' }}></Column>
        <Column header="Date Start" body={dateStartBodyTemplate} style={{ width: '100px' }}></Column>
        <Column header="Date End" body={dateEndBodyTemplate} style={{ width: '100px' }}></Column>
      </DataTable>
    </div>
  );
};

export default DataTableComponent;
