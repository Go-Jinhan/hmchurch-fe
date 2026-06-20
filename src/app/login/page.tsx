"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { login } from "@/lib/authApi";
import { useAuth } from "@/components/auth/AuthProvider";
import OAuthLoginButtons from "@/components/auth/OAuthLoginButtons";
import AlertModal from "@/components/common/AlertModal";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refresh, status } = useAuth();
  const next = searchParams.get("next") || "/";
  const oauthError = searchParams.get("error") === "oauth";

  // 이미 로그인된 상태면 로그인 페이지 접근을 막고 이동시킨다.
  useEffect(() => {
    if (status === "authenticated") {
      router.replace(next.startsWith("/") ? next : "/");
    }
  }, [status, next, router]);

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    setError("");
    setModalMessage("");
    setSubmitting(true);
    try {
      await login(identifier, password);
      await refresh();
      router.replace(next.startsWith("/") ? next : "/");
    } catch (e) {
      // 서버가 내려준 정확한 사유를 모달에 그대로 노출한다.
      const message =
        e instanceof Error && e.message
          ? e.message
          : "이메일/전화번호 또는 비밀번호가 올바르지 않습니다.";
      setModalMessage(message);
      setError("이메일/전화번호 또는 비밀번호를 다시 확인해주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  if (status === "authenticated") {
    return (
      <div className="min-h-screen bg-brand-beige pt-28 dark:bg-[#2A1B12] sm:pt-36" />
    );
  }

  return (
    <div className="min-h-screen bg-brand-beige dark:bg-[#2A1B12] px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-20">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-brand-gold/15 bg-white p-5 shadow-sm dark:bg-[#32221A] sm:p-7">
        <div className="mb-6 sm:mb-7">
          <span className="text-[11px] font-bold uppercase tracking-widest text-brand-gold sm:text-xs">
            Member Login
          </span>
          <h1 className="mt-2 text-xl font-bold text-brand-navy dark:text-white sm:text-2xl">
            로그인
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-brand-navy dark:text-brand-grey">
              이메일 또는 전화번호
            </span>
            <span className="relative block">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gold" />
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="username"
                placeholder="이메일 또는 전화번호"
                required
                className="w-full rounded-xl border border-brand-gold/20 bg-white py-3 pl-10 pr-4 text-brand-navy outline-none transition focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/15 dark:bg-black/20 dark:text-white"
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-brand-navy dark:text-brand-grey">
              비밀번호
            </span>
            <span className="relative block">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gold" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                className="w-full rounded-xl border border-brand-gold/20 bg-white py-3 pl-10 pr-11 text-brand-navy outline-none transition focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/15 dark:bg-black/20 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-navy-light/50 transition-colors hover:text-brand-gold dark:text-brand-grey/50"
                aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 표시"}
                aria-pressed={showPassword}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </span>
          </label>

          {error && (
            <p className="text-sm font-medium text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-gold px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#c2a348] disabled:cursor-not-allowed disabled:opacity-60 dark:text-brand-navy"
          >
            {submitting && <Loader2 size={16} className="animate-spin" />}
            {submitting ? "로그인 중" : "로그인"}
          </button>
        </form>

        {oauthError && (
          <p className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-300">
            소셜 로그인에 실패했습니다. 다시 시도해주세요.
          </p>
        )}

        <div className="mt-6">
          <OAuthLoginButtons next={next} />
        </div>

        <div className="mt-5 flex items-center justify-between text-sm">
          <Link
            href="/signup"
            className="font-semibold text-brand-gold hover:underline"
          >
            회원가입
          </Link>
          <Link
            href="/"
            className="text-brand-navy-light hover:text-brand-gold dark:text-brand-grey/80"
          >
            홈으로
          </Link>
        </div>
      </div>

      <AlertModal
        isOpen={Boolean(modalMessage)}
        onClose={() => setModalMessage("")}
        title="로그인 실패"
        message={modalMessage}
      />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-brand-beige pt-28 dark:bg-[#2A1B12] sm:pt-36" />
      }
    >
      <LoginForm />
    </Suspense>
  );
}
