"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, Home, LogIn, UserRound } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";

export default function SignUpCompletePage() {
  const { status, user, refresh } = useAuth();
  useEffect(() => {
    void refresh();
  }, [refresh]);

  const primaryAction =
    status === "authenticated" && user
      ? {
          href: "/mypage",
          label: "마이페이지",
          icon: <UserRound size={16} />,
        }
      : {
          href: "/login",
          label: "로그인",
          icon: <LogIn size={16} />,
        };

  return (
    <main className="min-h-screen bg-brand-beige px-6 pt-36 pb-20 dark:bg-[#2A1B12]">
      <section data-glass className="relative mx-auto w-full max-w-lg rounded-2xl bg-[#F1E4D3] p-7 text-center shadow-sm border border-brand-gold/35 ring-1 ring-inset ring-brand-gold/20 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 dark:bg-[#32221A]/70">
        <div data-glass className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold/12 text-brand-gold border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8">
          <CheckCircle2 size={30} />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-brand-navy dark:text-white">
          회원가입이 완료되었습니다
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/75">
          가입은 정상적으로 완료되었습니다. 바로 로그인된 상태로 이용할 수
          있습니다.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/75">
          등록교인 여부는 관리자가 확인한 뒤 확정됩니다.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href="/"
            data-glass className="relative inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-brand-gold/88 px-4 py-3 text-sm font-bold text-white ring-1 ring-inset ring-white/25 backdrop-blur-md shadow-sm transition hover:bg-[#c2a348] dark:text-brand-navy"
          >
            <Home size={16} />
            홈으로
          </Link>
          <Link
            href={primaryAction.href}
            data-glass className="relative inline-flex items-center justify-center gap-2 rounded-xl bg-white/45 px-4 py-3 text-sm font-bold text-brand-navy border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 transition hover:border-brand-gold/60 hover:text-brand-gold dark:bg-white/[0.06] dark:text-brand-grey"
          >
            {primaryAction.icon}
            {primaryAction.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
