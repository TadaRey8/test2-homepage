import { NextRequest, NextResponse } from "next/server";

type PexelsPhoto = {
  id: number;
  url?: string;
  alt?: string;
  photographer?: string;
  photographer_url?: string;
  src?: {
    medium?: string;
    large?: string;
  };
};

type PexelsResponse = {
  photos?: PexelsPhoto[];
};

const PEXELS_SEARCH_ENDPOINT = "https://api.pexels.com/v1/search";

export const revalidate = 86400;

function clampPerPage(perPage: string | null) {
  const parsed = Number(perPage ?? "12");
  if (!Number.isFinite(parsed)) {
    return 12;
  }
  return Math.min(Math.max(Math.floor(parsed), 1), 24);
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim();
  const perPage = clampPerPage(request.nextUrl.searchParams.get("perPage"));
  const apiKey = process.env.PEXELS_API_KEY;

  if (!query) {
    return NextResponse.json({ error: "q query parameter is required", photos: [] }, { status: 400 });
  }

  if (!apiKey) {
    return NextResponse.json({ error: "PEXELS_API_KEY is not configured", photos: [] }, { status: 500 });
  }

  try {
    const params = new URLSearchParams({
      query,
      per_page: String(perPage),
      orientation: "landscape"
    });

    const response = await fetch(`${PEXELS_SEARCH_ENDPOINT}?${params.toString()}`, {
      headers: {
        Authorization: apiKey
      },
      next: {
        revalidate: 86400
      }
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Failed to fetch photos from provider", photos: [] }, { status: 502 });
    }

    const data = (await response.json()) as PexelsResponse;

    const photos = (data.photos ?? [])
      .filter((photo) => Boolean(photo.src?.large))
      .map((photo) => ({
        id: photo.id,
        srcLarge: photo.src?.large ?? "",
        srcMedium: photo.src?.medium ?? "",
        alt: photo.alt ?? "スノーボード旅のストック写真",
        photographer: photo.photographer ?? "Unknown",
        photographerUrl: photo.photographer_url ?? photo.url ?? "https://www.pexels.com",
        pexelsUrl: photo.url ?? "https://www.pexels.com"
      }));

    return NextResponse.json(
      { photos },
      {
        headers: {
          "Cache-Control": "s-maxage=86400, stale-while-revalidate=43200"
        }
      }
    );
  } catch {
    return NextResponse.json({ error: "Unexpected error while fetching photos", photos: [] }, { status: 500 });
  }
}
