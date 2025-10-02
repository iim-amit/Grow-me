// src/components/DataTableComponent.tsx
import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import type { Artwork } from '../types/artwork';
import { useArtworks } from '../hooks/useArtworks';
import type { DataTableStateEvent } from 'primereact/datatable';

interface DataTableComponentProps {
  selection: Artwork[];
  onSelectionChange: (selection: Artwork[]) => void;
}

const DataTableComponent: React.FC<DataTableComponentProps> = ({ selection, onSelectionChange }) => {
  const { data, total, loading, handlePageChange } = useArtworks(1);
  const rows = 36; // Matches API default limit

  const onPage = (event: DataTableStateEvent) => {
    if (typeof event.page === 'number') {
      handlePageChange(event.page + 1); // PrimeReact 0-indexed to API 1-indexed
    }
  };

  const titleBodyTemplate = (rowData: Artwork) => <span>{rowData.title || '-'}</span>;
  const placeBodyTemplate = (rowData: Artwork) => <span>{rowData.place_of_origin || '-'}</span>;
  const artistBodyTemplate = (rowData: Artwork) => <span>{rowData.artist_display || '-'}</span>;
  const inscriptionsBodyTemplate = (rowData: Artwork) => <span>{rowData.inscriptions || '-'}</span>;
  const dateStartBodyTemplate = (rowData: Artwork) => <span>{rowData.date_start ? rowData.date_start.toString() : '-'}</span>;
  const dateEndBodyTemplate = (rowData: Artwork) => <span>{rowData.date_end ? rowData.date_end.toString() : '-'}</span>;

  return (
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
      className="w-full"
    >
      <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
      <Column header="Title" body={titleBodyTemplate} style={{ width: '200px' }}></Column>
      <Column header="Place of Origin" body={placeBodyTemplate} style={{ width: '150px' }}></Column>
      <Column header="Artist Display" body={artistBodyTemplate} style={{ width: '200px' }}></Column>
      <Column header="Inscriptions" body={inscriptionsBodyTemplate} style={{ width: '150px' }}></Column>
      <Column header="Date Start" body={dateStartBodyTemplate} style={{ width: '100px' }}></Column>
      <Column header="Date End" body={dateEndBodyTemplate} style={{ width: '100px' }}></Column>
    </DataTable>
  );
};

export default DataTableComponent;