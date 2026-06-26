"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock, KeyRound, Mail, Home, Loader2 } from "lucide-react";
import { getApiUrl } from "@/lib/api";

function LoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // 테마 초기화 (어드민 영역은 공개 Header가 없음) + ADMIN 세션이면 이동
  useEffect(() => {
    void Promise.resolve().then(() => {
      const saved = localStorage.getItem("theme");
      const system = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
      document.documentElement.classList.toggle(
        "dark",
        (saved ?? system) === "dark",
      );

      const token = localStorage.getItem("hm_admin_token");
      const headers: Record<string, string> = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      void fetch(getApiUrl("/auth/me"), {
        headers,
        credentials: "include",
      })
        .then(async (res) => {
          if (!res.ok) return null;
          return res.json();
        })
        .then((user) => {
          if (user?.role === "ADMIN") {
            router.replace(redirectTo);
            return;
          }
          localStorage.removeItem("hm_admin_token");
        })
        .catch(() => {
          localStorage.removeItem("hm_admin_token");
        });
    });
  }, [router, redirectTo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(getApiUrl("/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        setError("이메일 또는 비밀번호가 일치하지 않습니다.");
        setPassword("");
        return;
      }

      const data = await res.json();
      if (data?.user?.role !== "ADMIN") {
        localStorage.removeItem("hm_admin_token");
        await fetch(getApiUrl("/auth/logout"), {
          method: "POST",
          credentials: "include",
        }).catch(() => undefined);
        setError("관리자 권한이 있는 계정만 접근할 수 있습니다.");
        setPassword("");
        return;
      }

      if (data.access_token) {
        localStorage.setItem("hm_admin_token", data.access_token);
        localStorage.setItem("access_token", data.access_token);
        router.replace(redirectTo);
      } else {
        setError("로그인 응답이 올바르지 않습니다.");
      }
    } catch {
      setError("서버와의 통신에 실패했습니다.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-beige dark:bg-[#1C120D] px-4">
      <div className="w-full max-w-sm">
        <div className="bg-white dark:bg-[#32221A] rounded-3xl shadow-xl border border-brand-gold/20 p-8">
          <div className="flex flex-col items-center mb-7 text-center">
            <div className="w-14 h-14 bg-brand-gold/10 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-7 h-7 text-brand-gold" />
            </div>
            <h1 className="text-xl font-bold text-brand-navy dark:text-white">
              분당한마음개혁교회
            </h1>
            <p className="text-sm text-brand-navy-light/70 dark:text-brand-grey/70 mt-1">
              관리자 로그인
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/70" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일"
                autoComplete="email"
                autoFocus
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-black/20 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50 transition-all text-black dark:text-white"
              />
            </div>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/70" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호"
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-black/20 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50 transition-all text-black dark:text-white"
              />
            </div>

            {error && (
              <p className="text-red-500 text-xs ml-1">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white dark:text-brand-navy bg-brand-gold hover:bg-[#c2a348] transition-colors shadow-md shadow-brand-gold/20 cursor-pointer disabled:opacity-60"
            >
              {submitting && <Loader2 size={16} className="animate-spin" />}
              {submitting ? "로그인 중..." : "로그인"}
            </button>
          </form>
        </div>

        <Link
          href="/"
          className="mt-6 flex items-center justify-center gap-1.5 text-sm text-brand-navy-light/70 dark:text-brand-grey/70 hover:text-brand-gold transition-colors"
        >
          <Home size={15} />
          홈페이지로 돌아가기
        </Link>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-brand-beige dark:bg-[#1C120D]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-gold" />
        </div>
      }
    >
      <LoginInner />
    </Suspense>
  );
}
