"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/components/auth/AuthProvider";
import OAuthLoginButtons from "@/components/auth/OAuthLoginButtons";
import { setAccessToken } from "@/lib/authApi";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status, refresh, user } = useAuth();
  const next = searchParams.get("next") || "/";
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isDev = process.env.NODE_ENV === "development";

  const handleDevBypass = () => {
    localStorage.setItem("dev_bypass_auth", "true");
    void refresh().then(() => {
      router.replace(next.startsWith("/admin") ? next : "/admin");
    });
  };

  // 소셜 로그인 후 리다이렉트되어 넘어온 토큰 저장 및 로그인 갱신
  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      setAccessToken(token);
      void refresh();
    }
  }, [searchParams, refresh]);

  // OAuth 인증 에러 수신 및 한국어 변환 처리
  // URL의 ?error= 파라미터를 지운 뒤에도 메시지는 계속 보여야 하므로 렌더링 중 파생값으로 대체할 수 없다
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const error = searchParams.get("error");
    if (error) {
      if (error === "oauth_conflict") {
        setErrorMsg("이미 일반 이메일 가입 또는 다른 소셜 계정으로 연결된 이메일 주소입니다. 기존에 가입하셨던 방식으로 로그인해 주세요.");
      } else if (error === "phone_conflict") {
        setErrorMsg("이미 동일한 전화번호로 등록된 회원 계정이 존재합니다. 가입 경로가 다를 경우 관리자에게 문의해 주세요.");
      } else if (error === "oauth_failed") {
        setErrorMsg("네이버 간편 로그인 연동에 실패했습니다. 잠시 후 다시 시도해 주세요.");
      } else {
        setErrorMsg("로그인 처리 중 알 수 없는 시스템 오류가 발생했습니다.");
      }

      // URL 창에서 ?error=... 쿼리 파라미터를 소거하여 새로고침 시 에러가 다시 뜨는 것을 방지
      const params = new URLSearchParams(searchParams.toString());
      params.delete("error");
      const cleanSearch = params.toString();
      router.replace(`/login${cleanSearch ? `?${cleanSearch}` : ""}`);
    }
  }, [searchParams, router]);
  /* eslint-enable react-hooks/set-state-in-effect */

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
      {/* ... */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand-gold/10 blur-[100px] dark:bg-brand-gold/5" />
      <div className="absolute bottom-1/4 right-10 w-[250px] h-[250px] rounded-full bg-brand-gold/5 blur-[80px]" />

      <div
        data-glass
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-brand-gold/55 bg-[#F1E4D3] p-6 shadow-2xl ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#32221A]/75 dark:ring-white/8 sm:p-9 animate-fade-in"
      >
        {/* 상단 장식 라인 */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-gold/20 via-brand-gold to-brand-gold/20" />

        {/* 로고 & 웰컴 메시지 영역 */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div
            data-glass
            className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-gold/55 bg-white/55 p-2.5 shadow-md ring-1 ring-inset ring-brand-gold/35 backdrop-blur-md dark:border-white/12 dark:bg-[#2A1B12]/70 dark:ring-white/8 transition-transform duration-300 hover:scale-105"
          >
            <img
              src="/images/church-logo-img.png"
              alt="분당한마음개혁교회 로고"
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

        {/* 에러 피드백 배너 (Framer Motion으로 부드러운 노출 및 셰이크 효과) */}
        <AnimatePresence>
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                x: [0, -6, 6, -6, 6, 0] // Shake 애니메이션
              }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              data-glass
              className="relative mb-6 flex items-start gap-3 rounded-2xl border border-white/50 bg-red-500/12 p-4 text-[13px] font-medium leading-relaxed text-red-800 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:bg-red-500/10 dark:text-red-300 dark:ring-white/8"
            >
              <AlertCircle className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
              <div className="flex-1">
                <p className="font-bold text-red-900 dark:text-red-200 mb-0.5">로그인 실패</p>
                <p>{errorMsg}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 네이버 소셜 로그인 버튼 */}
        <div className="my-6">
          <OAuthLoginButtons next={next} />
        </div>

        {/* 개발 환경 전용 우회/테스트 로그인 */}
        {isDev && (
          <div className="mt-6 rounded-2xl border border-dashed border-brand-gold/55 bg-brand-gold/5 p-4 text-center">
            <p className="text-xs font-bold text-brand-gold mb-3 flex items-center justify-center gap-1">
              🛠️ 로컬 개발자 전용 도구
            </p>
            <button
              type="button"
              onClick={handleDevBypass}
              data-glass="glow"
              className="relative w-full cursor-pointer rounded-lg bg-brand-gold/15 hover:bg-brand-gold/25 py-2.5 px-4 text-xs font-bold text-brand-navy dark:text-white transition-all duration-200 active:scale-98"
            >
              어드민 페이지 즉시 진입 (Mock)
            </button>
            <p className="mt-2 text-[10px] text-brand-navy-light/60 dark:text-brand-grey/60 leading-relaxed text-left">
              * 로컬 백엔드 서버 없이, 프론트엔드 단독으로 어드민 화면(가상 데이터 기반)을 확인 및 개발할 수 있도록 인증을 우회합니다.
            </p>
          </div>
        )}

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
