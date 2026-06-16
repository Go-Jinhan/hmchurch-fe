const DEFAULT_API_URL = "http://localhost:8282";

export function getApiUrl(path: `/${string}`) {
  const baseUrl = (process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL).replace(/\/+$/, "");
  return `${baseUrl}${path}`;
}
