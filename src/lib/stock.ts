export type StockPhoto = {
  id: number;
  srcLarge: string;
  srcMedium: string;
  alt: string;
  photographer: string;
  photographerUrl: string;
  pexelsUrl: string;
};

export type StockResponse = {
  photos: StockPhoto[];
  error?: string;
};

export async function fetchStockPhotos(query: string, perPage = 8) {
  if (!query.trim()) {
    return [] as StockPhoto[];
  }

  const params = new URLSearchParams({
    q: query,
    perPage: String(perPage)
  });

  const response = await fetch(`/api/stock?${params.toString()}`, {
    method: "GET"
  });

  if (!response.ok) {
    return [] as StockPhoto[];
  }

  const data = (await response.json()) as StockResponse;
  return data.photos ?? [];
}
