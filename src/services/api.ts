// src/services/api.ts
// src/services/api.ts
import type { ApiResponse } from '../types/artwork';

export const fetchArtworks = async (page: number): Promise<ApiResponse> => {
  const response = await fetch(`https://api.artic.edu/api/v1/artworks?page=${page}`);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const json: ApiResponse = await response.json();
  return json;
};