"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, SunMedium, Bug } from "lucide-react";
import BugReportModal from "@/components/common/BugReportModal";
import {
  CHURCH_ADDRESS,
  CHURCH_LOT_ADDRESS,
  CHURCH_LINKS,
  PASTOR_PHONE,
} from "@/data/churchLinks";
import ChannelIcon, { type ChannelIconName } from "@/components/ChannelIcon";
import { useTheme } from "@/hooks/useTheme";

const FOOTER_SITEMAP = [
  {
    title: "홈",
    href: "/",
    links: [
      { name: "신앙고백", href: "/#confession" },
      { name: "믿음의 선조들", href: "/#lineage" },
    ]
  },
  {
    title: "교회 소개",
    href: "/about",
    links: [
      { name: "교회 정체성", href: "/about#identity" },
      { name: "교회 사명", href: "/about#vision" },
      { name: "온라인 채널", href: "/about#online-channels" },
      { name: "성도의 교제", href: "/about#fellowship" },
    ]
  },
  {
    title: "목사님 소개",
    href: "/pastor",
    links: [
      { name: "인사 및 프로필", href: "/pastor#profile" },
      { name: "안내 영상", href: "/pastor#intro-video" },
      { name: "주요 저서", href: "/pastor#books" },
      { name: "설교 및 강의", href: "/pastor#sermons" },
      { name: "Gemini Notebook", href: "/pastor#notebook-lm" },
    ]
  },
  {
    title: "예배 안내",
    href: "/services",
    links: [
      { name: "예배 일정", href: "/services#schedule" },
      { name: "예배 안내", href: "/services#worship-features" },
      { name: "교리 교육", href: "/services#curriculum" },
      { name: "처음 오신 분", href: "/services#newcomer" },
    ]
  },
  {
    title: "오시는 길",
    href: "/contact",
    links: [
      { name: "위치 및 연락처", href: "/contact#location" },
      { name: "주차 및 대중교통", href: "/contact#transport" },
    ]
  }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();
  const [isAddressCopied, setIsAddressCopied] = useState(false);
  const [isNameCopied, setIsNameCopied] = useState(false);
  const [isAccountCopied, setIsAccountCopied] = useState(false);
  const [isBugModalOpen, setIsBugModalOpen] = useState(false);
  const { theme, mounted, toggleTheme } = useTheme();

  // 어드민 페이지에서는 Footer를 숨깁니다.
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const copyAddress = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(CHURCH_ADDRESS);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = CHURCH_ADDRESS;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setIsAddressCopied(true);
    window.setTimeout(() => setIsAddressCopied(false), 1800);
  };

  const copyPastorName = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText("신원균 목사님");
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = "신원균 목사님";
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setIsNameCopied(true);
    window.setTimeout(() => setIsNameCopied(false), 1800);
  };

  const copyAccount = async () => {
    const accountStr = "우리은행 1005-002-316262";
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(accountStr);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = accountStr;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setIsAccountCopied(true);
    window.setTimeout(() => setIsAccountCopied(false), 1800);
  };

  return (
    <>
    <footer className="relative z-30 bg-brand-grey dark:bg-[#3F2C20] text-brand-navy-light/70 dark:text-brand-grey/90 pt-24 pb-24 md:pt-32 md:pb-28 px-6 md:px-12">
      {/*
        상단 페이드 존: 위 섹션 위로 겹쳐 올라가서 "투명 → 푸터색"으로 번지게 한다.
        덕분에 이전 섹션 배경색이 무엇이든 색 경계선 없이 자연스럽게 이어진다.
      */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-full h-32 md:h-40 pointer-events-none bg-[linear-gradient(to_bottom,rgba(214,175,138,0)_0%,rgba(214,175,138,0.55)_55%,rgba(214,175,138,1)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(63,44,32,0)_0%,rgba(63,44,32,0.55)_55%,rgba(63,44,32,1)_100%)]"
      />

      {/* 상단 골드 헤어라인 — Gemini Notebook 섹션과 동일한 경계 처리 */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[1px] pointer-events-none bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent"
      />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-8 justify-between">
        {/* Left Column: Brand and Slogan */}
        <Link href="/" className="flex items-start gap-3 lg:max-w-xs xl:max-w-sm shrink-0 group">
          <div className="shrink-0 mt-0.5">
            <img
              src="/images/church-logo-img.png"
              alt="분당한마음개혁교회 로고"
              className="h-8 md:h-9 w-auto object-contain dark:brightness-95"
            />
          </div>
          <div className="flex flex-col text-left w-[140px] md:w-[155px]">
            <div className="flex w-full justify-between text-sm md:text-base font-bold text-brand-navy dark:text-brand-grey group-hover:opacity-80 transition-opacity leading-tight">
              {"분당한마음개혁교회".split("").map((char, i) => (
                <span key={i}>{char}</span>
              ))}
            </div>
            <div className="flex w-full justify-between text-[8px] md:text-[9px] font-semibold text-brand-navy-light/80 dark:text-brand-grey/80 group-hover:opacity-80 transition-opacity leading-none mt-1.5">
              {"HANMAUM REFORMED CHURCH".split("").map((char, i) => (
                <span key={i} className={char === " " ? "w-[2.5px] md:w-[3px]" : ""}>
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>
            <p className="text-[10px] text-brand-navy-light/60 dark:text-brand-grey/40 leading-relaxed whitespace-nowrap mt-1.5 font-medium text-center w-full tracking-[0.16em]">
              대한예수교장로회(대신)
            </p>
          </div>
        </Link>

        {/* Right Column: Sitemap (5 columns) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10 w-full lg:ml-auto">
          {FOOTER_SITEMAP.map((section) => (
            <div key={section.title} className="flex flex-col gap-3.5">
              <Link href={section.href} className="font-bold text-brand-navy dark:text-brand-grey text-sm hover:opacity-80 transition-opacity">
                {section.title}
              </Link>
              <div className="flex flex-col gap-2.5 text-xs md:text-sm font-medium text-brand-navy-light/80 dark:text-brand-grey/70">
                {section.links.map((link) => (
                  <Link key={link.name} href={link.href} className="hover:text-brand-navy dark:hover:text-white transition-colors">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-14 pt-8 border-t border-brand-gold/15 flex flex-col xl:flex-row xl:items-center justify-between gap-6 text-xs text-brand-navy-light/80 dark:text-brand-grey/50">
        <div className="order-last flex flex-wrap items-center gap-x-3 gap-y-1 xl:order-first">
          <p className="whitespace-nowrap">
            © {currentYear} 분당한마음개혁교회. All rights reserved.
          </p>
          <Link
            href="/privacy"
            className="font-semibold text-brand-navy-light hover:text-brand-navy dark:text-brand-grey/70 dark:hover:text-white"
          >
            개인정보처리방침
          </Link>
        </div>

        {/* Address, Contact & Online Channels */}
        <div className="flex flex-col xl:flex-row xl:items-center gap-4 xl:gap-6 order-first xl:order-last">
          {/* 주소, 연락처 및 계좌 정보 */}
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-brand-navy-light dark:text-brand-grey">
              <div className="flex items-center gap-1.5 flex-wrap md:flex-nowrap">
                <span className="font-bold text-brand-navy dark:text-brand-grey whitespace-nowrap">주소:</span>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="cursor-pointer text-left text-brand-navy-light/85 dark:text-brand-grey/65 hover:text-black dark:hover:text-white transition-colors"
                  aria-label="교회 주소 복사"
                >
                  <span>{CHURCH_ADDRESS}</span>
                  <span className="inline-block text-xs opacity-75 ml-1 font-light">
                    <span className="hidden sm:inline">({CHURCH_LOT_ADDRESS})</span> · {isAddressCopied ? "복사됨" : "복사"}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="font-bold text-brand-navy dark:text-brand-grey">연락처:</span>
                <a
                  href={PASTOR_PHONE.href}
                  className="text-brand-navy-light/85 dark:text-brand-grey/65 hover:text-black dark:hover:text-white transition-colors"
                >
                  {PASTOR_PHONE.label}
                </a>
                <button
                  type="button"
                  onClick={copyPastorName}
                  className="cursor-pointer text-xs font-semibold text-brand-navy-light/70 hover:text-white dark:text-brand-grey/45 transition-colors"
                  aria-label="목사님 성함 복사"
                >
                  (신원균 목사님)
                </button>
                {isNameCopied && (
                  <span className="text-xs font-semibold text-brand-gold ml-1">
                    복사됨
                  </span>
                )}
              </div>
            </div>

            {/* 계좌 정보 */}
            <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-1.5 text-brand-navy-light dark:text-brand-grey">
              <span className="font-bold text-brand-navy dark:text-brand-grey whitespace-nowrap">헌금 및 후원 계좌:</span>
              <div className="relative group/ac-tooltip">
                {/* 툴팁 뱃지 */}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[10px] font-bold text-white dark:text-[#2A1B12] bg-[#583F2F] dark:bg-brand-gold rounded-md opacity-0 translate-y-1 group-hover/ac-tooltip:opacity-100 group-hover/ac-tooltip:translate-y-0 transition-all duration-300 pointer-events-none whitespace-nowrap z-30 shadow-md">
                  ※ 예금주명이 길어서 일부 잘려 보일 수 있습니다
                  {/* 말꼬리 화살표 */}
                  <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#583F2F] dark:border-t-brand-gold" />
                </span>

                <button
                  type="button"
                  onClick={copyAccount}
                  className="cursor-pointer text-left text-brand-navy-light/85 dark:text-brand-grey/65 hover:text-black dark:hover:text-white transition-colors"
                  aria-label="교회 계좌번호 복사"
                >
                  <span>우리은행 1005-002-316262</span>
                  <br className="inline sm:hidden" />
                  <span className="inline-block sm:inline whitespace-nowrap">
                    <span className="text-[11px] text-brand-navy-light/70 dark:text-brand-grey/50 ml-0 sm:ml-1.5">(예금주: 대한예수교장로회(대신)한마음교회)</span>
                    <span className="inline-block text-[11px] opacity-75 ml-1.5 font-light">
                      · {isAccountCopied ? "복사됨" : "복사"}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <span className="hidden xl:inline text-brand-gold/30">|</span>

          {/* 온라인 채널 (데스크톱에서는 위에 테마 전환 버튼 노출) */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 self-end">
              {/* 버그 제보 버튼 */}
              <button
                type="button"
                onClick={() => setIsBugModalOpen(true)}
                aria-label="익명 버그 제보"
                data-glass
                className="hidden xl:inline-flex relative isolate overflow-hidden cursor-pointer items-center gap-1.5 rounded-full border border-brand-gold/35 bg-white/40 dark:border-white/12 dark:bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-brand-navy-light dark:text-brand-grey transition-all duration-300 hover:border-brand-gold hover:text-brand-gold"
              >
                <Bug className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                <span>익명 버그 제보</span>
              </button>

              {/* 테마 전환 버튼 */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="테마 전환"
                aria-pressed={mounted && theme === "dark"}
                data-glass
                className="hidden xl:inline-flex relative isolate overflow-hidden cursor-pointer items-center gap-2.5 rounded-full border border-brand-gold/35 bg-white/40 dark:border-white/12 dark:bg-white/[0.06] px-3 py-1.5 text-brand-navy-light transition-all duration-300 hover:border-brand-gold/50"
              >
                <SunMedium
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-colors ${
                    mounted && theme === "light" ? "text-brand-gold" : "text-brand-navy-light/50 dark:text-brand-grey/50"
                  }`}
                />
                <span className="h-3 w-px bg-brand-gold/20" />
                <Moon
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-colors ${
                    mounted && theme === "dark" ? "text-brand-gold" : "text-brand-navy-light/50 dark:text-brand-grey/50"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center gap-x-3 text-xs">
              <span className="font-bold text-brand-navy dark:text-brand-grey mr-1 whitespace-nowrap">온라인 채널:</span>
              <div className="flex items-center gap-2.5">
              {[
                { name: "naverCafe", label: "네이버 카페", href: CHURCH_LINKS.naverCafe.href },
                { name: "youtube", label: "유튜브", href: CHURCH_LINKS.youtube.href },
                { name: "naverBand", label: "네이버 밴드", href: CHURCH_LINKS.naverBand.href },
                { name: "instagram", label: "인스타그램", href: CHURCH_LINKS.instagram.href },
                { name: "facebook", label: "페이스북", href: CHURCH_LINKS.facebook.href },
              ].map((channel) => (
                <div key={channel.name} className="relative group/tooltip">
                  {/* 툴팁 뱃지 */}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[10px] font-bold text-white dark:text-[#2A1B12] bg-[#583F2F] dark:bg-brand-gold rounded-md opacity-0 translate-y-1 group-hover/tooltip:opacity-100 group-hover/tooltip:translate-y-0 transition-all duration-300 pointer-events-none whitespace-nowrap z-30 shadow-md">
                    {channel.label}
                    {/* 말꼬리 화살표 */}
                    <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#583F2F] dark:border-t-brand-gold" />
                  </span>
                  
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-glass className="relative flex items-center justify-center w-6 h-6 flex-shrink-0 rounded-[6px] overflow-hidden opacity-90 dark:opacity-80 shadow-[0_2px_6px_rgba(0,0,0,0.28)] hover:opacity-100 hover:scale-110 hover:-translate-y-0.5 hover:shadow-[0_5px_12px_rgba(0,0,0,0.35)] transition-all duration-300"
                    title={`${channel.label} 바로가기`}
                  >
                    <ChannelIcon name={channel.name as ChannelIconName} className="w-full h-full rounded-[6px]" />
                    {/* 유리 광택 — 상단 하이라이트 + 하단 음영으로 입체감 */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-[6px] bg-gradient-to-b from-white/45 via-white/8 to-black/20"
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-[6px] ring-1 ring-inset ring-white/12"
                    />
                  </a>
                </div>
              ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
    <BugReportModal isOpen={isBugModalOpen} onClose={() => setIsBugModalOpen(false)} />
    </>
  );
}
