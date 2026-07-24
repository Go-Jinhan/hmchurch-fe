"use client";

import type { ReactNode } from "react";
import { getApiUrl } from "@/lib/api";

function NaverIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4.5 w-4.5 shrink-0 transition-transform duration-300 group-hover:scale-110"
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
    label: "네이버 로그인",
    icon: <NaverIcon />,
    className: "bg-[#03C75A] text-white hover:bg-[#02b351] border-[#03C75A] hover:border-[#02b351] shadow-[#03C75A]/20 hover:shadow-[#03C75A]/30",
  },
];

export default function OAuthLoginButtons({ next = "/" }: { next?: string }) {
  const startOAuth = (provider: string) => {
    window.location.assign(
      getApiUrl(`/auth/oauth/${provider}?next=${encodeURIComponent(next)}`),
    );
  };

  return (
    <div className="w-full">
      <div className="grid gap-3">
        {PROVIDERS.map((provider) => (
          <button
            key={provider.key}
            type="button"
            onClick={() => startOAuth(provider.key)}
            data-glass="glow"
            className={`relative group flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border py-3 px-4 text-[15px] font-bold shadow-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${provider.className}`}
          >
            {provider.icon}
            <span>{provider.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
