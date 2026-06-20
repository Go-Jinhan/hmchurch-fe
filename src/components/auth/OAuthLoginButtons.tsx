"use client";

import type { ReactNode } from "react";
import { getApiUrl } from "@/lib/api";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.4 5.4 0 0 1-2.4 3.58v2.97h3.86c2.26-2.09 3.56-5.17 3.56-8.79Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.86-2.97c-1.08.72-2.45 1.16-4.08 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.32a7.16 7.16 0 0 1 0-4.64V6.59H1.29a12 12 0 0 0 0 10.82l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A11.99 11.99 0 0 0 1.29 6.59l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

function KakaoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 3C6.48 3 2 6.58 2 11c0 2.86 1.9 5.36 4.76 6.76-.21.77-.76 2.79-.87 3.22-.14.54.2.53.42.39.17-.11 2.73-1.86 3.84-2.62.6.09 1.22.13 1.85.13 5.52 0 10-3.58 10-8C22 6.58 17.52 3 12 3Z" />
    </svg>
  );
}

function NaverIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M15.4 12.6 8.3 2.4H2.4v19.2h6.2V11.4l7.1 10.2h5.9V2.4h-6.2v10.2Z" />
    </svg>
  );
}

const PROVIDERS: {
  key: string;
  label: string;
  icon: ReactNode;
  className: string;
}[] = [
  {
    key: "google",
    label: "Google",
    icon: <GoogleIcon />,
    className:
      "border-brand-gold/20 bg-white text-brand-navy hover:border-brand-gold dark:bg-white dark:text-[#1F1F1F]",
  },
  {
    key: "kakao",
    label: "카카오",
    icon: <KakaoIcon />,
    className:
      "border-[#FEE500] bg-[#FEE500] text-[#191919] hover:bg-[#FADA0A]",
  },
  {
    key: "naver",
    label: "네이버",
    icon: <NaverIcon />,
    className: "border-[#03C75A] bg-[#03C75A] text-white hover:bg-[#00B352]",
  },
];

export default function OAuthLoginButtons({ next = "/" }: { next?: string }) {
  const startOAuth = (provider: string) => {
    window.location.assign(
      getApiUrl(`/auth/oauth/${provider}?next=${encodeURIComponent(next)}`),
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-brand-gold/15" />
        <span className="text-xs font-semibold text-brand-navy-light/60 dark:text-brand-grey/60">
          소셜 계정으로 계속
        </span>
        <div className="h-px flex-1 bg-brand-gold/15" />
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {PROVIDERS.map((provider) => (
          <button
            key={provider.key}
            type="button"
            onClick={() => startOAuth(provider.key)}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-bold transition-colors ${provider.className}`}
          >
            {provider.icon}
            {provider.label}
          </button>
        ))}
      </div>
    </div>
  );
}
