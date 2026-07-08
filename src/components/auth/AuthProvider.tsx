"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  getCurrentUser,
  logout as logoutRequest,
  type CurrentUser,
} from "@/lib/authApi";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthContextValue {
  user: CurrentUser | null;
  status: AuthStatus;
  /** 현재 세션을 다시 조회하여 사용자 상태를 갱신한다. */
  refresh: () => Promise<void>;
  /** 로그아웃 후 사용자 상태를 비운다. */
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  const refresh = useCallback(async () => {
    // 개발 모드이고 로컬 스토리지에 우회 플래그가 켜져 있으면 가짜 어드민으로 로그인 처리
    if (
      process.env.NODE_ENV === "development" &&
      typeof window !== "undefined" &&
      localStorage.getItem("dev_bypass_auth") === "true"
    ) {
      setUser({
        id: "dev-mock-admin-id",
        email: "admin@reformedchurch.or.kr",
        nickname: "개발용 관리자",
        name: "개발용 관리자",
        phone: "010-0000-0000",
        gender: "MALE",
        birthYear: 1990,
        role: "ADMIN",
        accountStatus: "ACTIVE",
        accountStatusReason: null,
        suspendedUntil: null,
        churchMemberClaim: true,
        churchMemberStatus: true,
        churchPosition: "PASTOR",
        profileAvatar: "DEFAULT",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      setStatus("authenticated");
      localStorage.setItem("hm_admin_token", "dev-mock-token");
      return;
    }

    try {
      const current = await getCurrentUser();
      setUser(current);
      setStatus("authenticated");
      
      // 어드민 롤인 경우 hm_admin_token도 자동으로 동기화하여 연동 무한루프 방지
      if (current && current.role === "ADMIN") {
        const token = localStorage.getItem("access_token");
        if (token) {
          localStorage.setItem("hm_admin_token", token);
        }
      }
    } catch {
      // 401 등 미인증 상태는 정상 흐름으로 간주한다.
      setUser(null);
      setStatus("unauthenticated");
    }
  }, []);

  const signOut = useCallback(async () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("dev_bypass_auth");
    }
    try {
      await logoutRequest();
    } catch {
      // 네트워크 오류가 나더라도 클라이언트 상태는 비운다.
    }
    setUser(null);
    setStatus("unauthenticated");
  }, []);

  useEffect(() => {
    void Promise.resolve().then(() => refresh());
  }, [refresh]);

  return (
    <AuthContext.Provider value={{ user, status, refresh, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth는 AuthProvider 내부에서만 사용할 수 있습니다.");
  }
  return context;
}
