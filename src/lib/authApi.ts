import { getApiUrl } from "./api";

export type ChurchMemberStatus = "SAINT" | "NEWCOMER" | "REGISTERED_MEMBER";
export type AccountStatus = "ACTIVE" | "REJECTED" | "SUSPENDED" | "REMOVED";
export type UserRole = "ADMIN" | "USER";
export type ProfileAvatar = "DEFAULT";

export const PROFILE_AVATAR_IMAGES: Record<ProfileAvatar, string> = {
  DEFAULT: "/images/avatars/default-avatar.svg",
};

export interface CurrentUser {
  id: string;
  email: string | null;
  nickname: string | null;
  name: string | null;
  phone: string | null;
  role: UserRole;
  accountStatus: AccountStatus;
  accountStatusReason: string | null;
  suspendedUntil: string | null;
  churchMemberClaim: boolean;
  churchMemberStatus: ChurchMemberStatus;
  profileAvatar: ProfileAvatar;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  access_token?: string;
  user: CurrentUser;
}

export interface SignUpPayload {
  nickname: string;
  email: string;
  password: string;
  name: string;
  phone: string;
  churchMemberClaim: boolean;
  privacyConsent: boolean;
  privacyConsentVersion: string;
  accuracyConsent: boolean;
  accuracyConsentVersion: string;
}

export interface NicknameCheckResponse {
  nickname: string;
  available: boolean;
}

export const CHURCH_MEMBER_STATUS_LABELS: Record<ChurchMemberStatus, string> = {
  SAINT: "성도",
  NEWCOMER: "새신자",
  REGISTERED_MEMBER: "등록교인",
};

export const ACCOUNT_STATUS_LABELS: Record<AccountStatus, string> = {
  ACTIVE: "활성",
  REJECTED: "거절",
  SUSPENDED: "일시 정지",
  REMOVED: "퇴장",
};

export function isRegisteredProfileStatus(status: ChurchMemberStatus) {
  return status === "REGISTERED_MEMBER" || status === "NEWCOMER";
}

async function request<T>(
  path: `/${string}`,
  options: RequestInit = {},
  isFormData = false,
): Promise<T> {
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };
  if (!isFormData) headers["Content-Type"] = "application/json";

  const res = await fetch(getApiUrl(path), {
    ...options,
    headers,
    credentials: "include",
  });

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
      // ignore
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export function signUp(payload: SignUpPayload) {
  return request<AuthResponse>("/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function checkNickname(nickname: string) {
  return request<NicknameCheckResponse>(
    `/auth/nickname/check?nickname=${encodeURIComponent(nickname)}`,
  );
}

/** identifier 는 이메일 또는 전화번호를 받는다. */
export function login(identifier: string, password: string) {
  return request<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ identifier, password }),
  });
}

export function getCurrentUser() {
  return request<CurrentUser>("/auth/me");
}

export interface UpdateProfilePayload {
  nickname: string;
  phone: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

/**
 * 본인 프로필(닉네임/전화번호) 수정.
 * TODO(backend): `PATCH /auth/me` 엔드포인트가 아직 구현되어 있지 않다.
 * 현재 백엔드 auth 컨트롤러에는 본인 정보 수정 라우트가 없으므로 추가 필요.
 */
export function updateProfile(payload: UpdateProfilePayload) {
  return request<CurrentUser>("/auth/me", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

/**
 * 비밀번호 변경.
 * TODO(backend): `POST /auth/password` 엔드포인트가 아직 구현되어 있지 않다.
 */
export function changePassword(payload: ChangePasswordPayload) {
  return request<{ success: boolean }>("/auth/password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function refreshSession() {
  return request<AuthResponse>("/auth/refresh", { method: "POST" });
}

export function logout() {
  return request<{ success: boolean }>("/auth/logout", { method: "POST" });
}
