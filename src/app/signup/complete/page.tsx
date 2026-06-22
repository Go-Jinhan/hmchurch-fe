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
      <section className="mx-auto w-full max-w-lg rounded-2xl border border-brand-gold/15 bg-white p-7 text-center shadow-sm dark:bg-[#32221A]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold">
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
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gold px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#c2a348] dark:text-brand-navy"
          >
            <Home size={16} />
            홈으로
          </Link>
          <Link
            href={primaryAction.href}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-gold/25 px-4 py-3 text-sm font-bold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold dark:text-brand-grey"
          >
            {primaryAction.icon}
            {primaryAction.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
