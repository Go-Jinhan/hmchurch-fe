const LOCAL_API_URL = "http://localhost:8282";
const PROD_API_URL = "https://hmchurch-be.up.railway.app";

function resolveApiBaseUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (configuredUrl) {
    const isFrontendOrigin =
      typeof window !== "undefined" &&
      new URL(configuredUrl, window.location.origin).origin === window.location.origin;

    if (!isFrontendOrigin) {
      return configuredUrl;
    }
  }

  if (
    typeof window !== "undefined" &&
    window.location.hostname.endsWith("reformedchurch.or.kr")
  ) {
    return PROD_API_URL;
  }

  return LOCAL_API_URL;
}

export function getApiUrl(path: `/${string}`) {
  const baseUrl = resolveApiBaseUrl().replace(/\/+$/, "");
  return `${baseUrl}${path}`;
}
