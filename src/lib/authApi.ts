import { getApiUrl } from "./api";

export type ChurchPosition = "NEWCOMER" | "SAINT" | "REGISTERED_MEMBER" | "DEACON" | "ELDER" | "PASTOR" | "SENIOR_PASTOR";
export type ChurchMemberStatus = "SAINT" | "NEWCOMER" | "REGISTERED_MEMBER";
export type AccountStatus = "ACTIVE" | "REJECTED" | "SUSPENDED" | "REMOVED";
export type UserRole = "ADMIN" | "USER";
export type ProfileAvatar = "DEFAULT" | "PASTOR";
export type UserGender = "MALE" | "FEMALE";

export const PROFILE_AVATAR_IMAGES: Record<ProfileAvatar, string> = {
  DEFAULT: "/images/avatars/default-avatar.svg",
  PASTOR: "/images/pastor-profile.png",
};

const FEMALE_DEFAULT_AVATAR_IMAGE = "/images/avatars/default-avatar-female.svg";

export interface CurrentUser {
  id: string;
  email: string | null;
  nickname: string | null;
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

export const CHURCH_POSITION_LABELS: Record<ChurchPosition, string> = {
  NEWCOMER: "새신자",
  SAINT: "성도",
  REGISTERED_MEMBER: "등록교인",
  DEACON: "집사님",
  ELDER: "장로님",
  PASTOR: "목회자",
  SENIOR_PASTOR: "담임목사님",
};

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

export const USER_GENDER_LABELS: Record<UserGender, string> = {
  MALE: "남성",
  FEMALE: "여성",
};

export function getProfileAvatarImage(
  profileAvatar: ProfileAvatar,
  gender?: UserGender | null,
  churchPosition?: ChurchPosition | null,
) {
  if (churchPosition === "SENIOR_PASTOR") {
    return PROFILE_AVATAR_IMAGES.PASTOR;
  }

  if (gender === "FEMALE" && profileAvatar === "DEFAULT") {
    return FEMALE_DEFAULT_AVATAR_IMAGE;
  }

  return PROFILE_AVATAR_IMAGES[profileAvatar];
}

export function isRegisteredProfileStatus(position: ChurchPosition | ChurchMemberStatus | boolean | null | undefined) {
  if (typeof position === "boolean") return position;
  return (
    position === "REGISTERED_MEMBER" ||
    position === "NEWCOMER" ||
    position === "DEACON" ||
    position === "ELDER" ||
    position === "PASTOR" ||
    position === "SENIOR_PASTOR"
  );
}

const TOKEN_KEY = "access_token";

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setAccessToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function removeAccessToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
  }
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

  const token = getAccessToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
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
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Failed to fetch") {
        throw new Error(
          "서버와 통신할 수 없습니다. 인터넷 연결 또는 CORS 설정을 확인해 주세요.",
        );
      }
      throw error;
    }
    throw new Error("알 수 없는 네트워크 오류가 발생했습니다.");
  }
}

export async function signUp(payload: SignUpPayload) {
  const data = await request<AuthResponse>("/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (data?.access_token) {
    setAccessToken(data.access_token);
  }
  return data;
}

export function checkNickname(nickname: string) {
  return request<NicknameCheckResponse>(
    `/auth/nickname/check?nickname=${encodeURIComponent(nickname)}`,
  );
}

/** identifier 는 이메일 또는 전화번호를 받는다. */
export async function login(identifier: string, password: string) {
  const data = await request<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ identifier, password }),
  });
  if (data?.access_token) {
    setAccessToken(data.access_token);
  }
  return data;
}

export function getCurrentUser() {
  return request<CurrentUser>("/auth/me");
}

export interface UpdateProfilePayload {
  nickname: string;
  phone: string;
  gender: UserGender | null;
  birthYear: number | null;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

/**
 * 본인 프로필(닉네임/전화번호) 수정.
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

export async function refreshSession() {
  const data = await request<AuthResponse>("/auth/refresh", { method: "POST" });
  if (data?.access_token) {
    setAccessToken(data.access_token);
  }
  return data;
}

export async function logout() {
  try {
    const data = await request<{ success: boolean }>("/auth/logout", { method: "POST" });
    return data;
  } finally {
    removeAccessToken();
  }
}
