"use client";

import type { ReactNode } from "react";
import { getApiUrl } from "@/lib/api";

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
      <div className="grid gap-2 sm:grid-cols-1">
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
