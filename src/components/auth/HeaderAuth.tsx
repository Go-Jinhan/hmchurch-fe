"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, UserRound } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import UserAvatar from "@/components/auth/UserAvatar";

/**
 * 데스크톱 헤더 우측 인증 영역.
 * - 미인증: 로그인 링크
 * - 인증: 아바타 + 닉네임, 호버 시 드롭다운(마이페이지 / 로그아웃) 노출
 */
export function DesktopAuth() {
  const { user, status, signOut } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleSignOut = async () => {
    setOpen(false);
    await signOut();
    router.push("/");
  };

  if (status === "loading") {
    return <div className="h-11 w-26" aria-hidden="true" />;
  }

  if (status !== "authenticated" || !user) {
    return (
      <div className="flex items-center gap-3.5">
        {/* 목사님 프로필 이미지 확인용 아바타 */}
        <div className="flex items-center gap-2 text-xs font-bold text-brand-navy-light dark:text-brand-grey">
          <UserAvatar
            user={{ profileAvatar: "PASTOR", churchPosition: "REGISTERED_MEMBER" }}
            size={44}
            className="header-auth-avatar"
          />
          <span className="hidden sm:inline-block">목사님 프로필(테스트)</span>
        </div>
        <Link
          href="/login"
          className="inline-flex cursor-pointer items-center justify-center rounded-full border border-brand-gold/30 bg-white/10 px-4 py-1.5 text-xs font-bold text-brand-navy-light transition-all hover:border-brand-gold hover:bg-brand-gold/10 dark:text-brand-grey dark:hover:bg-brand-gold/10"
        >
          로그인
        </Link>
      </div>
    );
  }

  const label = user.nickname || user.name || "회원";

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <Link
        href="/mypage"
        className="flex cursor-pointer items-center gap-2 text-sm font-bold text-brand-navy transition-colors hover:text-brand-gold dark:text-brand-grey"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <UserAvatar
          user={{ ...user, churchPosition: "REGISTERED_MEMBER" }}
          size={44}
          className="header-auth-avatar"
        />
        <span className="max-w-[120px] truncate">{label}</span>
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 top-full w-44 -translate-x-1/2 pt-3"
            role="menu"
          >
            <div className="overflow-hidden rounded-xl border border-brand-gold/15 bg-white/95 py-2 shadow-lg backdrop-blur-md dark:border-brand-gold/10 dark:bg-brand-navy/95">
              <Link
                href="/mypage"
                onClick={() => setOpen(false)}
                className="flex cursor-pointer items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-brand-navy-light transition-colors hover:bg-brand-gold/10 hover:text-brand-gold dark:text-brand-grey dark:hover:text-brand-gold"
                role="menuitem"
              >
                <UserRound className="h-4 w-4" />
                마이페이지
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2.5 text-left text-sm font-semibold text-brand-navy-light transition-colors hover:bg-brand-gold/10 hover:text-brand-gold dark:text-brand-grey dark:hover:text-brand-gold"
                role="menuitem"
              >
                <LogOut className="h-4 w-4" />
                로그아웃
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * 모바일 헤더 상단 인증 영역.
 * - 미인증: 로그인 링크
 * - 인증: 아바타(마이페이지로 이동)
 */
export function MobileAuth({ onNavigate }: { onNavigate?: () => void }) {
  const { user, status } = useAuth();

  if (status === "loading") {
    return <div className="h-9 w-9" aria-hidden="true" />;
  }

  if (status !== "authenticated" || !user) {
    return (
      <div className="flex items-center gap-2">
        {/* 목사님 프로필 이미지 확인용 아바타 */}
        <UserAvatar
          user={{ profileAvatar: "PASTOR", churchPosition: "REGISTERED_MEMBER" }}
          size={34}
          className="header-auth-avatar"
        />
        <Link
          href="/login"
          onClick={onNavigate}
          className="inline-flex cursor-pointer items-center justify-center rounded-full border border-brand-gold/30 bg-white/10 px-3 py-1.5 text-xs font-bold text-brand-navy transition-all hover:border-brand-gold hover:bg-brand-gold/10 dark:text-brand-grey"
        >
          로그인
        </Link>
      </div>
    );
  }

  return (
    <Link
      href="/mypage"
      onClick={onNavigate}
      aria-label="마이페이지"
      className="rounded-full"
    >
      <UserAvatar
        user={{ ...user, churchPosition: "REGISTERED_MEMBER" }}
        size={34}
        className="header-auth-avatar"
      />
    </Link>
  );
}
