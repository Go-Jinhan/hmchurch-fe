import { getApiUrl } from "./api";
import type {
  AccountStatus,
  ChurchPosition,
  ProfileAvatar,
  UserGender,
  UserRole,
} from "./authApi";

export interface AdminAlbumImage {
  id: string;
  url: string;
  caption: string | null;
  objectKey: string;
  width: number | null;
  height: number | null;
  sortOrder: number;
}

export interface AdminAlbum {
  id: string;
  title: string;
  date: string; // "YYYY.MM.DD"
  category: string; // 한글 라벨
  categoryCode: string; // enum 코드
  thumbnail: string | null;
  thumbnailId: string | null;
  status: string; // DRAFT | PUBLISHED | HIDDEN
  sortOrder: number;
  images: AdminAlbumImage[];
  createdAt: string;
  updatedAt: string;
}

export interface AlbumPayload {
  title?: string;
  date?: string; // "YYYY-MM-DD"
  category?: string;
  status?: string;
  sortOrder?: number;
  thumbnailId?: string | null;
}

export interface AdminUser {
  id: string;
  nickname: string | null;
  email: string | null;
  name: string | null;
  phone: string | null;
  gender: UserGender | null;
  birthYear: number | null;
  role: UserRole;
  accountStatus: AccountStatus;
  accountStatusReason: string | null;
  suspendedUntil: string | null;
  churchMemberClaim: boolean;
  churchMemberStatus: boolean;
  churchPosition: ChurchPosition;
  profileAvatar: ProfileAvatar;
  createdAt: string;
  updatedAt: string;
}

const TOKEN_KEY = "hm_admin_token";

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function adminLogout() {
  if (typeof window === "undefined") return;
  void fetch(getApiUrl("/auth/logout"), {
    method: "POST",
    credentials: "include",
  }).catch(() => undefined);
  localStorage.removeItem(TOKEN_KEY);
  
  // 우회 로그인 플래그가 켜져 있으면 리다이렉트 무한 루프를 막기 위해 제거
  localStorage.removeItem("dev_bypass_auth");
  window.location.href = "/login?next=/admin";
}

class AdminApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

/** 개발 우회(Mock) 모드일 때 로컬 스토리지 기반으로 어드민 데이터를 모킹하여 CRUD를 가상으로 지원한다. */
function handleMockRequest<T>(path: string, options: RequestInit): T {
  if (typeof window === "undefined") return undefined as T;

  // 1. 초기 Mock 데이터 삽입
  if (!localStorage.getItem("dev_mock_users")) {
    localStorage.setItem(
      "dev_mock_users",
      JSON.stringify([
        {
          id: "user-1",
          nickname: "홍길동",
          email: "hong@reformedchurch.or.kr",
          name: "홍길동",
          phone: "010-1111-2222",
          gender: "MALE",
          birthYear: 1988,
          role: "USER",
          accountStatus: "ACTIVE",
          accountStatusReason: null,
          suspendedUntil: null,
          churchMemberClaim: true,
          churchMemberStatus: true,
          churchPosition: "DEACON",
          profileAvatar: "DEFAULT",
          createdAt: "2026-06-01T00:00:00.000Z",
          updatedAt: "2026-06-01T00:00:00.000Z",
        },
        {
          id: "user-2",
          nickname: "김영희",
          email: "kim@reformedchurch.or.kr",
          name: "김영희",
          phone: "010-3333-4444",
          gender: "FEMALE",
          birthYear: 1992,
          role: "USER",
          accountStatus: "ACTIVE",
          accountStatusReason: null,
          suspendedUntil: null,
          churchMemberClaim: true,
          churchMemberStatus: false,
          churchPosition: "NEWCOMER",
          profileAvatar: "DEFAULT",
          createdAt: "2026-07-02T10:00:00.000Z",
          updatedAt: "2026-07-02T10:00:00.000Z",
        },
      ])
    );
  }

  if (!localStorage.getItem("dev_mock_albums")) {
    localStorage.setItem(
      "dev_mock_albums",
      JSON.stringify([
        {
          id: "album-1",
          title: "2026 성경 공부 수련회",
          date: "2026.06.15",
          category: "교회 행사",
          categoryCode: "CHURCH_EVENT",
          thumbnail: "https://picsum.photos/id/1018/400/300",
          thumbnailId: "img-1",
          status: "PUBLISHED",
          sortOrder: 1,
          images: [
            {
              id: "img-1",
              url: "https://picsum.photos/id/1018/800/600",
              caption: "조별 토론 시간",
              objectKey: "mock-1",
              width: 800,
              height: 600,
              sortOrder: 1,
            },
          ],
          createdAt: "2026-06-16T12:00:00.000Z",
          updatedAt: "2026-06-16T12:00:00.000Z",
        },
      ])
    );
  }

  const users: AdminUser[] = JSON.parse(localStorage.getItem("dev_mock_users") || "[]");
  const albums: AdminAlbum[] = JSON.parse(localStorage.getItem("dev_mock_albums") || "[]");

  // A. GET /admin/users
  if (path === "/admin/users" && (!options.method || options.method === "GET")) {
    return users as T;
  }

  // B. PATCH /admin/users/:id/church-member-status
  if (
    path.startsWith("/admin/users/") &&
    path.endsWith("/church-member-status") &&
    options.method === "PATCH"
  ) {
    const id = path.split("/")[3];
    const { churchMemberStatus } = JSON.parse(options.body as string);
    const updatedUsers = users.map((u) =>
      u.id === id ? { ...u, churchMemberStatus } : u
    );
    localStorage.setItem("dev_mock_users", JSON.stringify(updatedUsers));
    return updatedUsers.find((u) => u.id === id) as T;
  }

  // C. PATCH /admin/users/:id/church-position
  if (
    path.startsWith("/admin/users/") &&
    path.endsWith("/church-position") &&
    options.method === "PATCH"
  ) {
    const id = path.split("/")[3];
    const { churchPosition } = JSON.parse(options.body as string);
    const updatedUsers = users.map((u) =>
      u.id === id ? { ...u, churchPosition, churchMemberStatus: true } : u
    );
    localStorage.setItem("dev_mock_users", JSON.stringify(updatedUsers));
    return updatedUsers.find((u) => u.id === id) as T;
  }

  // D. PATCH /admin/users/:id/account-status
  if (
    path.startsWith("/admin/users/") &&
    path.endsWith("/account-status") &&
    options.method === "PATCH"
  ) {
    const id = path.split("/")[3];
    const payload = JSON.parse(options.body as string);
    const updatedUsers = users.map((u) => (u.id === id ? { ...u, ...payload } : u));
    localStorage.setItem("dev_mock_users", JSON.stringify(updatedUsers));
    return updatedUsers.find((u) => u.id === id) as T;
  }

  // E. GET /admin/albums
  if (path === "/admin/albums" && (!options.method || options.method === "GET")) {
    return albums as T;
  }

  // F. GET /admin/albums/:id
  if (
    path.startsWith("/admin/albums/") &&
    (!options.method || options.method === "GET")
  ) {
    const id = path.split("/")[3];
    const album = albums.find((a) => a.id === id);
    if (!album) throw new Error("앨범을 찾을 수 없습니다.");
    return album as T;
  }

  // G. POST /admin/albums
  if (path === "/admin/albums" && options.method === "POST") {
    const payload = JSON.parse(options.body as string);
    const newAlbum = {
      id: `album-${Date.now()}`,
      title: payload.title || "새 앨범",
      date: payload.date
        ? payload.date.replace(/-/g, ".")
        : new Date().toLocaleDateString(),
      category: "교회 행사",
      categoryCode: payload.category || "CHURCH_EVENT",
      thumbnail: null,
      thumbnailId: null,
      status: payload.status || "DRAFT",
      sortOrder: payload.sortOrder || 1,
      images: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    albums.push(newAlbum);
    localStorage.setItem("dev_mock_albums", JSON.stringify(albums));
    return newAlbum as T;
  }

  // H. PATCH /admin/albums/:id (일반 필드 수정)
  if (
    path.startsWith("/admin/albums/") &&
    options.method === "PATCH" &&
    !path.endsWith("/thumbnail") &&
    !path.includes("/images")
  ) {
    const id = path.split("/")[3];
    const payload = JSON.parse(options.body as string);
    const updatedAlbums = albums.map((a) => {
      if (a.id === id) {
        return {
          ...a,
          ...payload,
          date: payload.date ? payload.date.replace(/-/g, ".") : a.date,
          updatedAt: new Date().toISOString(),
        };
      }
      return a;
    });
    localStorage.setItem("dev_mock_albums", JSON.stringify(updatedAlbums));
    return updatedAlbums.find((a) => a.id === id) as T;
  }

  // I. DELETE /admin/albums/:id
  if (
    path.startsWith("/admin/albums/") &&
    options.method === "DELETE" &&
    !path.includes("/images")
  ) {
    const id = path.split("/")[3];
    const filteredAlbums = albums.filter((a) => a.id !== id);
    localStorage.setItem("dev_mock_albums", JSON.stringify(filteredAlbums));
    return { success: true, id } as T;
  }

  // J. POST /admin/albums/crawl
  if (path === "/admin/albums/crawl" && options.method === "POST") {
    const newAlbum = {
      id: `album-crawl-${Date.now()}`,
      title: "네이버 카페 수집 사진첩",
      date: new Date().toLocaleDateString(),
      category: "교회 행사",
      categoryCode: "CHURCH_EVENT",
      thumbnail: "https://picsum.photos/id/1025/400/300",
      thumbnailId: "img-crawl-1",
      status: "DRAFT",
      sortOrder: 10,
      images: [
        {
          id: "img-crawl-1",
          url: "https://picsum.photos/id/1025/800/600",
          caption: "수집된 이미지 1",
          objectKey: "mock-crawl-1",
          width: 800,
          height: 600,
          sortOrder: 1,
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    albums.push(newAlbum);
    localStorage.setItem("dev_mock_albums", JSON.stringify(albums));
    return {
      added: 1,
      skipped: 0,
      failed: 0,
      totalFound: 1,
      albums: [
        {
          id: newAlbum.id,
          title: newAlbum.title,
          category: newAlbum.category,
          imageCount: 1,
        },
      ],
    } as T;
  }

  // K. PATCH /admin/albums/:id/thumbnail
  if (
    path.startsWith("/admin/albums/") &&
    path.endsWith("/thumbnail") &&
    options.method === "PATCH"
  ) {
    const id = path.split("/")[3];
    const { imageId } = JSON.parse(options.body as string);
    const updatedAlbums = albums.map((a) => {
      if (a.id === id) {
        const img = a.images.find((i: AdminAlbumImage) => i.id === imageId);
        return {
          ...a,
          thumbnailId: imageId,
          thumbnail: img ? img.url : null,
          updatedAt: new Date().toISOString(),
        };
      }
      return a;
    });
    localStorage.setItem("dev_mock_albums", JSON.stringify(updatedAlbums));
    return updatedAlbums.find((a) => a.id === id) as T;
  }

  // L. POST /admin/albums/:albumId/images/upload
  if (
    path.startsWith("/admin/albums/") &&
    path.endsWith("/images/upload") &&
    options.method === "POST"
  ) {
    const albumId = path.split("/")[3];
    const newImage = {
      id: `img-${Date.now()}`,
      url: "https://picsum.photos/id/1025/800/600",
      caption: "업로드 이미지",
      objectKey: `mock-upload-${Date.now()}`,
      width: 800,
      height: 600,
      sortOrder: 10,
    };
    const updatedAlbums = albums.map((a) => {
      if (a.id === albumId) {
        const imgs = [...a.images, newImage];
        return {
          ...a,
          images: imgs,
          thumbnail: a.thumbnail ? a.thumbnail : newImage.url,
          thumbnailId: a.thumbnailId ? a.thumbnailId : newImage.id,
          updatedAt: new Date().toISOString(),
        };
      }
      return a;
    });
    localStorage.setItem("dev_mock_albums", JSON.stringify(updatedAlbums));
    return newImage as T;
  }

  // M. PATCH /admin/albums/:albumId/images/:imageId
  if (
    path.startsWith("/admin/albums/") &&
    path.includes("/images/") &&
    options.method === "PATCH"
  ) {
    const parts = path.split("/");
    const albumId = parts[3];
    const imageId = parts[5];
    const payload = JSON.parse(options.body as string);
    const updatedAlbums = albums.map((a) => {
      if (a.id === albumId) {
        const imgs = a.images.map((img: AdminAlbumImage) => {
          if (img.id === imageId) {
            return { ...img, ...payload };
          }
          return img;
        });
        return { ...a, images: imgs, updatedAt: new Date().toISOString() };
      }
      return a;
    });
    localStorage.setItem("dev_mock_albums", JSON.stringify(updatedAlbums));
    const album = updatedAlbums.find((a) => a.id === albumId);
    return album?.images.find((img: AdminAlbumImage) => img.id === imageId) as T;
  }

  // N. DELETE /admin/albums/:albumId/images/:imageId
  if (
    path.startsWith("/admin/albums/") &&
    path.includes("/images/") &&
    options.method === "DELETE"
  ) {
    const parts = path.split("/");
    const albumId = parts[3];
    const imageId = parts[5];
    const updatedAlbums = albums.map((a) => {
      if (a.id === albumId) {
        const imgs = a.images.filter((img: AdminAlbumImage) => img.id !== imageId);
        return {
          ...a,
          images: imgs,
          thumbnailId: a.thumbnailId === imageId ? null : a.thumbnailId,
          thumbnail: a.thumbnailId === imageId ? null : a.thumbnail,
          updatedAt: new Date().toISOString(),
        };
      }
      return a;
    });
    localStorage.setItem("dev_mock_albums", JSON.stringify(updatedAlbums));
    return { success: true, id: imageId } as T;
  }

  throw new Error(
    `지원하지 않는 Mock API 요청입니다. (path: ${path}, method: ${options.method})`
  );
}

async function request<T>(
  path: `/${string}`,
  options: RequestInit = {},
  isFormData = false,
): Promise<T> {
  // 개발 모드이고 클라이언트 우회(Mock) 로그인 상태인 경우, 실제 API를 호출하지 않고 Mock 데이터를 반환한다.
  if (
    process.env.NODE_ENV === "development" &&
    typeof window !== "undefined" &&
    localStorage.getItem("dev_bypass_auth") === "true"
  ) {
    return handleMockRequest<T>(path, options);
  }

  const res = await performRequest(path, options, isFormData);

  if (res.status === 401) {
    const refreshed = await refreshAdminSession();
    if (refreshed) {
      const retryRes = await performRequest(path, options, isFormData);
      return parseResponse<T>(retryRes);
    }

    adminLogout();
    throw new AdminApiError("Unauthorized", 401);
  }

  return parseResponse<T>(res);
}

async function performRequest(
  path: `/${string}`,
  options: RequestInit = {},
  isFormData = false,
) {
  const token = getAdminToken();
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (!isFormData) headers["Content-Type"] = "application/json";

  return fetch(getApiUrl(path), { ...options, headers, credentials: "include" });
}

async function refreshAdminSession() {
  try {
    const res = await fetch(getApiUrl("/auth/refresh"), {
      method: "POST",
      credentials: "include",
    });
    if (!res.ok) return false;
    const data = await res.json();
    if (data?.access_token && data?.user?.role === "ADMIN") {
      localStorage.setItem(TOKEN_KEY, data.access_token);
      return true;
    }
    localStorage.removeItem(TOKEN_KEY);
    return false;
  } catch {
    return false;
  }
}

async function parseResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `요청에 실패했습니다. (${res.status})`;
    try {
      const data = await res.json();
      if (data?.message) {
        message = Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message;
      }
    } catch {
      // ignore parse error
    }
    throw new AdminApiError(message, res.status);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

// ---- Albums ----

export function listUsers() {
  return request<AdminUser[]>("/admin/users");
}

export function updateUserChurchMemberStatus(
  id: string,
  churchMemberStatus: boolean,
) {
  return request<AdminUser>(`/admin/users/${id}/church-member-status`, {
    method: "PATCH",
    body: JSON.stringify({ churchMemberStatus }),
  });
}

export function updateUserChurchPosition(
  id: string,
  churchPosition: ChurchPosition,
) {
  return request<AdminUser>(`/admin/users/${id}/church-position`, {
    method: "PATCH",
    body: JSON.stringify({ churchPosition }),
  });
}

export function updateUserAccountStatus(
  id: string,
  payload: {
    accountStatus: AccountStatus;
    suspendedUntil?: string | null;
    accountStatusReason?: string | null;
  },
) {
  return request<AdminUser>(`/admin/users/${id}/account-status`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function listAlbums() {
  return request<AdminAlbum[]>("/admin/albums");
}

export function getAlbum(id: string) {
  return request<AdminAlbum>(`/admin/albums/${id}`);
}

export function createAlbum(payload: AlbumPayload) {
  return request<AdminAlbum>("/admin/albums", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateAlbum(id: string, payload: AlbumPayload) {
  return request<AdminAlbum>(`/admin/albums/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteAlbum(id: string) {
  return request<{ success: boolean; id: string }>(`/admin/albums/${id}`, {
    method: "DELETE",
  });
}

export interface CrawlSummary {
  added: number;
  skipped: number;
  failed: number;
  totalFound: number;
  albums: { id: string; title: string; category: string; imageCount: number }[];
}

/** 네이버 카페에서 신규 앨범을 자동 수집·최적화·등록한다. (시간이 걸릴 수 있음) */
export function crawlAlbums(limit?: number) {
  return request<CrawlSummary>("/admin/albums/crawl", {
    method: "POST",
    body: JSON.stringify(limit ? { limit } : {}),
  });
}

// ---- Images ----

export function uploadAlbumImage(
  albumId: string,
  file: File,
  meta?: { caption?: string },
) {
  const form = new FormData();
  form.append("file", file);
  if (meta?.caption) form.append("caption", meta.caption);

  // 용량 최적화(webp 변환/리사이즈)와 크기 측정은 백엔드에서 처리한다.
  return request<AdminAlbumImage>(
    `/admin/albums/${albumId}/images/upload`,
    { method: "POST", body: form },
    true,
  );
}

export function updateAlbumImage(
  albumId: string,
  imageId: string,
  payload: { caption?: string | null; sortOrder?: number },
) {
  return request<AdminAlbumImage>(
    `/admin/albums/${albumId}/images/${imageId}`,
    { method: "PATCH", body: JSON.stringify(payload) },
  );
}

export function deleteAlbumImage(albumId: string, imageId: string) {
  return request<{ success: boolean; id: string }>(
    `/admin/albums/${albumId}/images/${imageId}`,
    { method: "DELETE" },
  );
}

export function setAlbumThumbnail(albumId: string, imageId: string | null) {
  return request<AdminAlbum>(`/admin/albums/${albumId}/thumbnail`, {
    method: "PATCH",
    body: JSON.stringify({ imageId }),
  });
}

// ---- Date helpers ----

/** "YYYY.MM.DD" 또는 "YYYY-MM-DD" → "YYYY-MM-DD" (date input 용) */
export function toInputDate(value: string): string {
  if (!value) return "";
  return value.replace(/\./g, "-").slice(0, 10);
}

/** date input("YYYY-MM-DD") → API 전송용("YYYY-MM-DD") */
export function toApiDate(value: string): string {
  return value.trim();
}
