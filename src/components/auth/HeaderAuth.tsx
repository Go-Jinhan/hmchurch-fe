"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, UserRound, Moon, SunMedium } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import UserAvatar from "@/components/auth/UserAvatar";

type DesktopAuthProps = {
  mounted: boolean;
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

/**
 * 데스크톱 헤더 우측 인증 영역.
 * - 미인증: 헤더 우측에 테마 토글만 노출
 * - 인증: 아바타 + 닉네임, 호버 시 드롭다운(테마 전환 / 마이페이지 / 로그아웃) 노출
 */
export function DesktopAuth({ mounted, theme, onToggleTheme }: DesktopAuthProps) {
  const { user, status, signOut } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleSignOut = async () => {
    setOpen(false);
    await signOut();
    router.push("/");
  };

  if (status !== "authenticated" || !user) {
    return (
      <button
        type="button"
        onClick={onToggleTheme}
        className="inline-flex cursor-pointer items-center justify-center p-1 text-brand-navy transition-colors hover:text-brand-gold dark:text-brand-grey dark:hover:text-white"
        aria-label="테마 전환"
        aria-pressed={mounted && theme === "dark"}
      >
        {mounted && theme === "dark" ? (
          <svg
            aria-hidden="true"
            className="h-5.5 w-5.5 text-brand-gold transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            className="h-5.5 w-5.5 text-brand-gold transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        )}
      </button>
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
          user={user}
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
            <div data-glass className="relative overflow-hidden rounded-xl border border-brand-gold/40 bg-white/95 py-2 shadow-[0_12px_28px_-6px_rgba(88,63,47,0.28),0_4px_10px_-2px_rgba(88,63,47,0.16)] ring-1 ring-inset ring-white/60 backdrop-blur-md dark:bg-brand-navy/95 dark:border-brand-gold/10 dark:ring-white/10 dark:shadow-[0_14px_32px_-6px_rgba(0,0,0,0.55),0_4px_10px_-2px_rgba(0,0,0,0.4)]">
              {/* 테마 전환 (보더/배경 없이 심플한 해/달 아이콘만 배치) */}
              <div className="flex justify-center items-center py-2.5 border-b border-brand-gold/10 dark:border-brand-gold/8 pb-3 mb-1">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="flex cursor-pointer items-center gap-5 p-1 text-brand-navy dark:text-brand-grey transition-colors"
                  aria-label="테마 전환"
                >
                  <SunMedium
                    aria-hidden="true"
                    className={`h-5 w-5 transition-all duration-300 ${
                      mounted && theme === "light"
                        ? "text-brand-gold scale-110 drop-shadow-[0_0_4px_rgba(158,111,72,0.3)]"
                        : "text-brand-navy-light/30 dark:text-brand-grey/30 hover:text-brand-gold/60"
                    }`}
                  />
                  <Moon
                    aria-hidden="true"
                    className={`h-5 w-5 transition-all duration-300 ${
                      mounted && theme === "dark"
                        ? "text-brand-gold scale-110 drop-shadow-[0_0_4px_rgba(234,208,185,0.3)]"
                        : "text-brand-navy-light/30 dark:text-brand-grey/30 hover:text-brand-gold/60"
                    }`}
                  />
                </button>
              </div>

              <Link
                href="/mypage"
                onClick={() => setOpen(false)}
                className="flex cursor-pointer items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-brand-navy-light transition-colors hover:text-brand-gold dark:text-brand-grey dark:hover:text-white"
                role="menuitem"
              >
                <UserRound className="h-4 w-4" />
                마이페이지
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2.5 text-left text-sm font-semibold text-brand-navy-light transition-colors hover:text-brand-gold dark:text-brand-grey dark:hover:text-white"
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
 * - 미인증: 헤더에는 인증 UI를 노출하지 않음
 * - 인증: 아바타(마이페이지로 이동)
 */
export function MobileAuth({ onNavigate }: { onNavigate?: () => void }) {
  const { user, status } = useAuth();

  if (status !== "authenticated" || !user) {
    return null;
  }

  return (
    <Link
      href="/mypage"
      onClick={onNavigate}
      aria-label="마이페이지"
      className="rounded-full"
    >
      <UserAvatar
        user={user}
        size={34}
        className="header-auth-avatar"
      />
    </Link>
  );
}
