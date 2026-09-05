"use client";

import ChannelIcon, { type ChannelIconName } from "@/components/ChannelIcon";
import { CHURCH_LINKS } from "@/data/churchLinks";

type ChannelItem = {
  name: string;
  detail: string;
  value: string;
  href: string;
  icon: ChannelIconName;
  accent: string;
  textHover: string;
};

const CHANNELS: ChannelItem[] = [
  {
    name: "유튜브",
    detail: "주일예배와 신앙 강좌 설교를 언제든 시청할 수 있습니다.",
    value: CHURCH_LINKS.youtube.value,
    href: CHURCH_LINKS.youtube.href,
    icon: "youtube",
    accent: "hover:border-brand-burgundy/40",
    textHover: "group-hover:text-brand-burgundy",
  },
  {
    name: "네이버 카페",
    detail: "교회 소식, 주보 및 공지사항을 확인할 수 있는 커뮤니티입니다.",
    value: CHURCH_LINKS.naverCafe.value,
    href: CHURCH_LINKS.naverCafe.href,
    icon: "naverCafe",
    accent: "hover:border-brand-green/40",
    textHover: "group-hover:text-brand-green",
  },
  {
    name: "네이버 밴드",
    detail: "웨스트민스터 신학회 네이버 밴드입니다.",
    value: CHURCH_LINKS.naverBand.value,
    href: CHURCH_LINKS.naverBand.href,
    icon: "naverBand",
    accent: "hover:border-brand-green/40",
    textHover: "group-hover:text-brand-green",
  },
  {
    name: "페이스북",
    detail: "분당한마음개혁교회의 외부 소식과 안내를 페이스북에서도 만날 수 있습니다.",
    value: CHURCH_LINKS.facebook.value,
    href: CHURCH_LINKS.facebook.href,
    icon: "facebook",
    accent: "hover:border-brand-navy/40",
    textHover: "group-hover:text-[#1877F2]",
  },
  {
    name: "인스타그램",
    detail: "교회 소식과 현장 사진을 인스타그램에서 확인할 수 있습니다.",
    value: CHURCH_LINKS.instagram.value,
    href: CHURCH_LINKS.instagram.href,
    icon: "instagram",
    accent: "hover:border-brand-burgundy/40",
    textHover: "group-hover:text-brand-burgundy",
  },
];

export function SingleChannelCard({ name }: { name: ChannelIconName }) {
  const item = CHANNELS.find((c) => c.icon === name);
  if (!item) return null;

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      data-glass
      className={`group relative my-2 flex items-start gap-2.5 sm:gap-3.5 rounded-2xl p-3 sm:p-4 text-left bg-white/75 dark:bg-[#4A3527]/75 backdrop-blur-md border border-brand-gold/40 dark:border-white/10 shadow-sm transition-all duration-200 hover:scale-[1.01] hover:border-brand-gold hover:shadow-md ${item.accent} no-underline`}
    >
      <div
        data-glass
        className="relative flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border border-brand-gold/40 bg-white/90 p-1.5 shadow-sm transition-transform duration-200 group-hover:scale-105 dark:border-white/10 dark:bg-white/10"
      >
        <ChannelIcon name={item.icon} className="h-5 w-5 sm:h-7 sm:w-7" />
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
          <h4 className={`text-sm sm:text-base font-bold text-brand-navy dark:text-brand-grey transition-colors ${item.textHover}`}>
            {item.name}
          </h4>
          <span className="text-[10px] sm:text-[11px] font-mono text-brand-navy-light/60 dark:text-brand-grey/50 break-all">
            {item.value}
          </span>
        </div>
        <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/80">
          {item.detail}
        </p>
      </div>
    </a>
  );
}

export default function OnlineChannelCards() {
  return (
    <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 w-full">
      {CHANNELS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          data-glass
          className={`group relative flex items-start gap-2.5 sm:gap-3.5 rounded-2xl p-3 sm:p-4 text-left bg-white/70 dark:bg-[#4A3527]/70 backdrop-blur-md border border-brand-gold/40 dark:border-white/10 shadow-sm transition-all duration-200 hover:scale-[1.01] hover:border-brand-gold hover:shadow-md ${item.accent} no-underline`}
        >
          <div
            data-glass
            className="relative flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border border-brand-gold/40 bg-white/90 p-1.5 shadow-sm transition-transform duration-200 group-hover:scale-105 dark:border-white/10 dark:bg-white/10"
          >
            <ChannelIcon name={item.icon} className="h-5 w-5 sm:h-7 sm:w-7" />
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
              <h4 className={`text-sm sm:text-base font-bold text-brand-navy dark:text-brand-grey transition-colors ${item.textHover}`}>
                {item.name}
              </h4>
              <span className="text-[10px] sm:text-[11px] font-mono text-brand-navy-light/60 dark:text-brand-grey/50 break-all">
                {item.value}
              </span>
            </div>
            <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/80 line-clamp-2">
              {item.detail}
            </p>
          </div>
        </a>
      ))}
    </div>
  );
}
