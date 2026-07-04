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
  window.location.href = "/login?next=/admin";
}

class AdminApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: `/${string}`,
  options: RequestInit = {},
  isFormData = false,
): Promise<T> {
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
