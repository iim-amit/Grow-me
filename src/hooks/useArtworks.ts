// src/hooks/useArtworks.ts
import { useState, useEffect } from 'react';
import { fetchArtworks } from '../services/api';
import type { Artwork, ApiResponse } from '../types/artwork';

export const useArtworks = (initialPage: number = 1) => {
  const [data, setData] = useState<Artwork[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(initialPage);
  const [error, setError] = useState<string | null>(null);

  const loadData = async (currentPage: number) => {
    setLoading(true);
    setError(null);
    try {
      const response: ApiResponse = await fetchArtworks(currentPage);
      setData(response.data || []);
      setTotal(response.pagination?.total || 0);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to fetch artworks');
      setData([]);
      setTotal(0);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData(page);
  }, [page]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return {
    data,
    total,
    loading,
    page,
    error,
    handlePageChange,
    refetch: () => loadData(page),
  };
};