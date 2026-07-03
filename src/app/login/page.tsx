"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import OAuthLoginButtons from "@/components/auth/OAuthLoginButtons";
import { setAccessToken } from "@/lib/authApi";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status, refresh, user } = useAuth();
  const next = searchParams.get("next") || "/";

  // 소셜 로그인 후 리다이렉트되어 넘어온 토큰 저장 및 로그인 갱신
  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      setAccessToken(token);
      void refresh();
    }
  }, [searchParams, refresh]);

  // 이미 로그인된 상태면 로그인 페이지 접근을 막고 이동시킨다.
  useEffect(() => {
    if (status === "authenticated") {
      // ⚠️ 만약 next가 어드민 페이지 경로이고, 유저가 ADMIN 권한이 없다면
      if (next.startsWith("/admin") && user?.role !== "ADMIN") {
        alert("관리자 권한이 없어 어드민 페이지에 접근할 수 없습니다.");
        router.replace("/");
        return;
      }
      router.replace(next.startsWith("/") ? next : "/");
    }
  }, [status, next, router, user]);

  if (status === "authenticated") {
    return (
      <div className="min-h-screen bg-brand-beige pt-28 dark:bg-[#2A1B12] sm:pt-36" />
    );
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-brand-beige px-4 py-16 dark:bg-[#2A1B12] overflow-hidden sm:px-6">
      {/* 백그라운드 프리미엄 광채 레이어 */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand-gold/10 blur-[100px] dark:bg-brand-gold/5" />
      <div className="absolute bottom-1/4 right-10 w-[250px] h-[250px] rounded-full bg-brand-gold/5 blur-[80px]" />

      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-brand-gold/20 bg-white/75 p-6 shadow-2xl backdrop-blur-xl dark:border-brand-gold/10 dark:bg-[#32221A]/75 sm:p-9 animate-fade-in">
        {/* 상단 장식 라인 */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-gold/20 via-brand-gold to-brand-gold/20" />

        {/* 로고 & 웰컴 메시지 영역 */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-gold/15 bg-white p-2.5 shadow-md dark:border-brand-gold/10 dark:bg-[#2A1B12] transition-transform duration-300 hover:scale-105">
            <img
              src="/images/church-logo-img.png"
              alt="한마음개혁교회 로고"
              className="h-full w-full object-contain"
            />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-brand-gold sm:text-xs">
            Welcome to HMCH
          </span>
          <h1 className="mt-3 text-xl font-bold tracking-tight text-brand-navy dark:text-white sm:text-2xl">
            분당한마음개혁교회
          </h1>
          <p className="mt-1 text-xs font-semibold text-brand-gold tracking-wide">
            대한예수교장로회(대신)
          </p>
        </div>

        {/* 네이버 소셜 로그인 버튼 */}
        <div className="my-6">
          <OAuthLoginButtons next={next} />
        </div>

        {/* 푸터 보조 메뉴 */}
        <div className="mt-8 flex items-center justify-center border-t border-brand-gold/10 pt-5 dark:border-brand-gold/5">
          <Link
            href="/"
            className="flex cursor-pointer items-center gap-1.5 text-xs font-bold text-brand-navy-light/75 transition-colors duration-200 hover:text-brand-gold dark:text-brand-grey/75 dark:hover:text-brand-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            홈으로 돌아가기
          </Link>
        </div>
      </div>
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
