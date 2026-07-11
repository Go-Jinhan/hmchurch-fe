import fallbackAlbums from "@/data/crawled_albums.json";

const LOCAL_API_URL = "http://localhost:8282";
const PROD_API_URL = "https://hmchurch-be.up.railway.app";

export interface AlbumImage {
  url: string;
  caption?: string;
}

export interface Album {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  thumbnail: string;
  images: AlbumImage[];
}

export function getServerApiUrl(path: `/${string}`) {
  const configuredUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  const baseUrl =
    configuredUrl && !configuredUrl.startsWith("/")
      ? configuredUrl
      : process.env.NODE_ENV === "production"
        ? PROD_API_URL
        : LOCAL_API_URL;

  return `${baseUrl.replace(/\/+$/, "")}${path}`;
}

export async function fetchAlbumsForServer() {
  try {
    const res = await fetch(getServerApiUrl("/albums"), {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch albums: ${res.status}`);
    }

    return (await res.json()) as Album[];
  } catch (error) {
    console.warn("Server album fetch failed. Using fallback local albums data.", error);
    return fallbackAlbums as Album[];
  }
}
