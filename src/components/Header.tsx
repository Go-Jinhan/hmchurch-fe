"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Moon, RotateCcw, SunMedium, Bug } from "lucide-react";
import BugReportModal from "@/components/common/BugReportModal";
import {
  CHURCH_ADDRESS,
  CHURCH_LOT_ADDRESS,
  PASTOR_PHONE,
  CHURCH_LINKS,
  PRIMARY_ONLINE_LINKS,
} from "@/data/churchLinks";
import ChannelIcon from "@/components/ChannelIcon";
import { DesktopAuth, MobileAuth } from "@/components/auth/HeaderAuth";
import { useTheme } from "@/hooks/useTheme";
import dynamic from "next/dynamic";

const OzicRing3D = dynamic(() => import("@/components/ozic/OzicRing3D"), {
  ssr: false,
});

const NAV_ITEMS = [
  {
    name: "교회 소개",
    href: "/about",
    sections: [
      { name: "교회 정체성", id: "identity" },
      { name: "교회 사명", id: "vision" },
      { name: "온라인 채널", id: "online-channels" },
      { name: "성도의 교제", id: "fellowship" },
    ],
  },
  {
    name: "목사님 소개",
    href: "/pastor",
    sections: [
      { name: "인사 및 프로필", id: "profile" },
      { name: "안내 영상", id: "intro-video" },
      { name: "주요 저서", id: "books" },
      { name: "설교 및 강의", id: "sermons" },
      { name: "Gemini Notebook", id: "notebook-lm" },
    ],
  },
  {
    name: "예배 안내",
    href: "/services",
    sections: [
      { name: "예배 일정", id: "schedule" },
      { name: "예배 안내", id: "worship-features" },
      { name: "교리 교육", id: "curriculum" },
      { name: "처음 오신 분", id: "newcomer" },
    ],
  },
  {
    name: "찾아오시는 길",
    href: "/contact",
    sections: [
      { name: "위치 및 연락처", id: "location" },
      { name: "주차 및 대중교통", id: "transport" },
    ],
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [headerRingHovered, setHeaderRingHovered] = useState(false);
  const [mobileRingHovered, setMobileRingHovered] = useState(false);
  const [activeDesktopNavHref, setActiveDesktopNavHref] = useState<string | null>(null);
  const [expandedMobileNavHref, setExpandedMobileNavHref] = useState<string | null>(null);
  const pathname = usePathname();
  const [shouldShow, setShouldShow] = useState(pathname !== "/");
  const [isAddressCopied, setIsAddressCopied] = useState(false);
  const [showNewChatTooltip, setShowNewChatTooltip] = useState(false);
  const [isOzicStreaming, setIsOzicStreaming] = useState(false);
  const [isTooltipHovered, setIsTooltipHovered] = useState(false);
  const [isBugModalOpen, setIsBugModalOpen] = useState(false);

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

  const [isNameCopied, setIsNameCopied] = useState(false);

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

  const { theme, mounted, toggleTheme } = useTheme();

  const toggleMobileMenu = () => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      return;
    }

    const activeItem = NAV_ITEMS.find((item) => item.href === pathname);
    setExpandedMobileNavHref(activeItem?.href ?? null);
    setIsMobileMenuOpen(true);
  };

  // 모바일 메뉴 열림 시 뒷배경(body/html) 스크롤 차단
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
    };
  }, [isMobileMenuOpen]);

  // 페이지 이동 시 열려 있는 모바일 메뉴 자동 닫기 및 헤더 링 호버 상태 리셋
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setHeaderRingHovered(false);
    setMobileRingHovered(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 메인 페이지일 경우 대문 오프닝 모션(약 2.4초)이 끝난 후 헤더가 페이드인 되도록 제어
  useEffect(() => {
    if (pathname === "/") {
      const hideTimer = window.setTimeout(() => {
        setShouldShow(false);
      }, 0);
      const showTimer = window.setTimeout(() => {
        setShouldShow(true);
      }, 2400);
      return () => {
        window.clearTimeout(hideTimer);
        window.clearTimeout(showTimer);
      };
    }

    const timer = window.setTimeout(() => {
      setShouldShow(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  // OZic 답변 생성 중에는 좌측 상단 로고를 천천히 회전시킨다
  useEffect(() => {
    const onStreamingChange = (e: Event) => {
      setIsOzicStreaming(Boolean((e as CustomEvent<{ isStreaming: boolean }>).detail?.isStreaming));
    };
    window.addEventListener("ozic-streaming-change", onStreamingChange);
    return () => window.removeEventListener("ozic-streaming-change", onStreamingChange);
  }, []);

  // /ozic 페이지 진입 시 "새 대화 시 클릭!" 가이드 말풍선 툴팁을 주기적으로 노출
  useEffect(() => {
    if (!pathname?.startsWith("/ozic")) {
      const resetTimer = setTimeout(() => setShowNewChatTooltip(false), 0);
      return () => clearTimeout(resetTimer);
    }

    let hideTimer: NodeJS.Timeout | null = null;

    // 페이지 진입 후 2초 뒤 첫 등장 (5초간 유지)
    const initialShowTimer = setTimeout(() => {
      setShowNewChatTooltip(true);
      hideTimer = setTimeout(() => {
        setShowNewChatTooltip(false);
      }, 5000);
    }, 2000);

    // 이후 25초마다 5초간 주기적으로 노출
    const interval = setInterval(() => {
      setShowNewChatTooltip(true);
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        setShowNewChatTooltip(false);
      }, 5000);
    }, 25000);

    return () => {
      clearTimeout(initialShowTimer);
      if (hideTimer) clearTimeout(hideTimer);
      clearInterval(interval);
    };
  }, [pathname]);

  return (
    <>
      <header
      className={`fixed top-0 left-0 right-0 z-50 ${
        isScrolled
          ? "bg-white/92 dark:bg-brand-navy/92 backdrop-blur-md shadow-md border-b border-brand-gold/10 py-4.5"
          : "bg-white/90 dark:bg-brand-navy/90 backdrop-blur-sm py-6"
      } ${
        shouldShow ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      } transition-all duration-500`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2.5 md:gap-3">
          <Link href="/" className="flex items-center gap-2.5 md:gap-3 group">
            <img
              src="/images/church-logo-img.png"
              alt="분당한마음개혁교회 로고"
              style={{ animationPlayState: isOzicStreaming ? "running" : "paused" }}
              className={`h-8 md:h-9 w-auto object-contain dark:brightness-95 ${
                pathname?.startsWith("/ozic") ? "ozic-logo-spin" : ""
              }`}
            />
            <div className="flex flex-col text-left max-lg:items-center max-lg:text-center w-[130px] min-[400px]:w-[140px] md:w-auto">
              {/* 모바일에서는 글자를 쪼개서 w-full justify-between으로 꽉 채움, 데스크톱에서는 기존과 동일하게 tracking 적용 */}
              <span className="hidden md:inline-block text-base lg:text-lg font-bold tracking-[0.27em] lg:tracking-[0.24em] text-brand-navy dark:text-brand-grey transition-colors group-hover:text-brand-gold whitespace-nowrap leading-tight">
                분당한마음개혁교회
              </span>
              <div className="flex md:hidden w-full justify-between text-[13px] max-[390px]:text-[11.5px] min-[400px]:text-sm font-bold text-brand-navy dark:text-brand-grey transition-colors group-hover:text-brand-gold leading-tight">
                {"분당한마음개혁교회".split("").map((char, i) => (
                  <span key={i}>{char}</span>
                ))}
              </div>
              
              <span className="text-[9.5px] max-[390px]:text-[8.5px] min-[400px]:text-[10px] md:text-[10px] lg:text-[11px] font-semibold tracking-wider text-brand-navy-light/80 dark:text-brand-grey/80 transition-colors group-hover:text-brand-gold/90 whitespace-nowrap leading-none mt-0.5 md:mt-1 w-full text-center max-lg:hidden">
                HANMAUM REFORMED CHURCH
              </span>
              {/* md 이상 lg 미만 (태블릿): 우측에 한글 교단명이 노출되므로 아래에는 영어만 꽉 차게 노출 (우측 자간 여백 대응 pr-[0.27em] 추가) */}
              <div className="hidden md:flex lg:hidden mt-1.5 h-3 justify-between text-[7px] max-[390px]:text-[6.2px] min-[400px]:text-[7.5px] font-semibold text-brand-navy-light/80 dark:text-brand-grey/80 transition-colors group-hover:text-brand-gold/90 leading-none w-full pr-[0.27em]">
                {"HANMAUM REFORMED CHURCH".split("").map((char, i) => (
                  <span key={i} className={char === " " ? "w-[2.5px]" : ""}>
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </div>

              {/* md 미만 (모바일): 우측 한글 교단명이 사라지므로 아래 텍스트가 한글 <-> 영어로 스크롤 전환됨 */}
              <div className="md:hidden mt-1.5 h-3 flex items-center justify-center relative overflow-visible w-full">
                <AnimatePresence mode="popLayout">
                  {isScrolled ? (
                    <motion.div
                      key="english-sub-mobile"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute w-full flex justify-between text-[7px] max-[390px]:text-[6.2px] min-[400px]:text-[7.5px] font-semibold text-brand-navy-light/80 dark:text-brand-grey/80 transition-colors group-hover:text-brand-gold/90 leading-none"
                    >
                      {"HANMAUM REFORMED CHURCH".split("").map((char, i) => (
                        <span key={i} className={char === " " ? "w-[2.5px]" : ""}>
                          {char === " " ? "\u00A0" : char}
                        </span>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="korean-sub-mobile"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute w-full flex justify-between text-[10px] max-[390px]:text-[9px] min-[400px]:text-[11.2px] font-bold text-brand-navy-light/80 dark:text-brand-grey/80 transition-colors group-hover:text-brand-gold/90 leading-none"
                    >
                      {"대한예수교장로회(대신)".split("").map((char, i) => (
                        <span key={i}>{char}</span>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Link>
          <span className="h-1.5 w-1.5 rounded-full bg-brand-gold hidden md:inline-block"></span>
          <span className="text-[10px] md:text-xs text-brand-navy-light dark:text-brand-grey/90 font-bold tracking-widest hidden md:inline-block select-none cursor-default">
            대한예수교장로회(대신)
          </span>
          {pathname?.startsWith("/ozic") && (
            <div
              className="relative flex items-center gap-1.5 shrink-0 ml-1"
              onMouseEnter={() => setIsTooltipHovered(true)}
              onMouseLeave={() => setIsTooltipHovered(false)}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowNewChatTooltip(false);
                  setIsTooltipHovered(false);
                  window.dispatchEvent(new CustomEvent("ozic-new-chat"));
                }}
                className="flex items-center gap-1 rounded-full border border-brand-gold/40 bg-[#FBF5EB] px-2 py-0.5 text-[10px] font-bold text-brand-navy-light shadow-sm transition-all hover:bg-white dark:bg-[#4A3524] dark:text-brand-grey dark:hover:bg-[#5A422E] cursor-pointer"
                title="새 대화 시작"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                <span>새 대화</span>
              </button>

              {/* 새 대화 가이드 말풍선 (힌트 툴팁) */}
              <AnimatePresence>
                {(showNewChatTooltip || isTooltipHovered) && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.96 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setShowNewChatTooltip(false);
                      setIsTooltipHovered(false);
                      window.dispatchEvent(new CustomEvent("ozic-new-chat"));
                    }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold text-white dark:text-[#2A1B12] bg-[#583F2F] dark:bg-brand-gold rounded-md shadow-md cursor-pointer whitespace-nowrap hover:scale-[1.02] transition-transform"
                    title="클릭 시 새 대화가 시작됩니다"
                  >
                    {/* 말꼬리 화살표 */}
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-[#583F2F] dark:border-b-brand-gold" />

                    <span>새 대화 시 클릭!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Desktop Navigation & Theme Switcher */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const isDesktopSubmenuOpen = activeDesktopNavHref === item.href;

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setActiveDesktopNavHref(item.href)}
                  onMouseLeave={() => setActiveDesktopNavHref(null)}
                  onFocus={() => setActiveDesktopNavHref(item.href)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setActiveDesktopNavHref(null);
                    }
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setActiveDesktopNavHref(null)}
                    className="relative inline-flex items-center gap-1.5 py-2 text-sm font-semibold tracking-wide text-brand-navy-light transition-colors hover:text-brand-gold dark:text-brand-grey dark:hover:text-brand-gold"
                  >
                    <span className="relative inline-block">
                      {item.name}
                      {isActive && (
                        <motion.span
                          layoutId="activeNavBorder"
                          className="absolute -bottom-2 left-0 right-0 h-0.5 bg-brand-gold"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 text-brand-navy-light/45 transition-all dark:text-brand-grey/45 ${
                        isDesktopSubmenuOpen ? "rotate-180 text-brand-gold" : ""
                      }`}
                    />
                  </Link>

                  {isDesktopSubmenuOpen && item.sections.length > 0 && (
                    <div className="absolute left-1/2 top-full w-44 -translate-x-1/2 pt-3">
                      <div data-glass className="relative overflow-hidden rounded-xl border border-brand-gold/40 bg-white/95 py-2 shadow-[0_12px_28px_-6px_rgba(88,63,47,0.28),0_4px_10px_-2px_rgba(88,63,47,0.16)] ring-1 ring-inset ring-white/60 backdrop-blur-md dark:bg-brand-navy/95 dark:border-brand-gold/10 dark:ring-white/10 dark:shadow-[0_14px_32px_-6px_rgba(0,0,0,0.55),0_4px_10px_-2px_rgba(0,0,0,0.4)]">
                        {item.sections.map((section) => (
                          <Link
                            key={section.id}
                            href={`${item.href}#${section.id}`}
                            onClick={() => setActiveDesktopNavHref(null)}
                            className="block px-4 py-2.5 text-sm font-semibold text-brand-navy-light transition-colors hover:text-brand-gold dark:text-brand-grey dark:hover:text-white"
                          >
                            {section.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* OZic AI 바로가기 */}
          {!pathname?.startsWith("/ozic") && (
            <div className="relative group/ozic-tooltip">
              {/* 툴팁 뱃지 — 헤더가 화면 최상단에 고정돼 있어 버튼 아래쪽으로 노출 */}
              <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 text-[11px] font-semibold text-white dark:text-[#2A1B12] bg-[#583F2F] dark:bg-brand-gold rounded-md opacity-0 -translate-y-1 group-hover/ozic-tooltip:opacity-100 group-hover/ozic-tooltip:translate-y-0 transition-all duration-300 pointer-events-none whitespace-nowrap z-30 shadow-md">
                분당한마음개혁교회 AI 챗봇입니다
                {/* 말꼬리 화살표 */}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-[#583F2F] dark:border-b-brand-gold" />
              </span>

              <Link
                href="/ozic"
                onClick={() => setHeaderRingHovered(false)}
                onMouseEnter={() => setHeaderRingHovered(true)}
                onMouseLeave={() => setHeaderRingHovered(false)}
                className={`group/ozic-btn inline-flex items-center gap-2 py-1.5 px-2 text-xs font-bold tracking-wide text-brand-navy transition-colors duration-300 hover:text-brand-gold dark:text-brand-grey dark:hover:text-brand-gold`}
              >
                <OzicRing3D size={24} hovered={headerRingHovered} autoRotateSpeed={0.4} fastRotateSpeed={2.4} />
                <span className="whitespace-nowrap">OZic AI</span>
              </Link>
            </div>
          )}

          <DesktopAuth
            mounted={mounted}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <MobileAuth onNavigate={() => setIsMobileMenuOpen(false)} />

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="flex flex-col gap-1.5 p-2 focus:outline-none z-50"
            aria-label="Toggle Menu"
          >
          <span
            className={`w-6 h-0.5 bg-brand-navy dark:bg-brand-grey transition-all duration-300 origin-center ${
              isMobileMenuOpen ? "transform rotate-45 translate-y-2" : "transform rotate-0 translate-y-0"
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-brand-navy dark:bg-brand-grey transition-all duration-300 origin-center ${
              isMobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-brand-navy dark:bg-brand-grey transition-all duration-300 origin-center ${
              isMobileMenuOpen ? "transform -rotate-45 -translate-y-2" : "transform rotate-0 translate-y-0"
            }`}
          />
        </button>
      </div>
    </div>
  </header>

      {/* Mobile Drawer Menu (헤더 바깥에 위치하여 viewport 기준 fixed 작동) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* 배경 딤드 레이어 (배경 터치 제스처 시 뒤쪽 스크롤 원천 차단) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
              onTouchMove={(e) => e.preventDefault()}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs z-30 lg:hidden touch-none"
            />

            {/* 실제 메뉴 패널 (오른쪽 배치, overscroll-y-contain 및 touch-pan-y로 메뉴 자체만 스크롤되도록 제어) */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="fixed right-0 top-0 bottom-0 w-[80%] sm:w-[70%] max-w-[400px] h-full bg-brand-beige/85 dark:bg-brand-navy/85 backdrop-blur-2xl backdrop-saturate-150 z-40 lg:hidden flex flex-col justify-between px-6 pt-24 pb-16 overflow-y-auto overscroll-y-contain touch-pan-y shadow-2xl border-l border-white/25 dark:border-white/10"
            >
              {/* 메뉴 목록 & 관련 링크 */}
              <div className="flex flex-col gap-5">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = pathname === item.href;
                  const isExpanded = expandedMobileNavHref === item.href;
                  const panelId = `mobile-nav-sections-${item.href.replace("/", "")}`;
                  const isLastItem = index === NAV_ITEMS.length - 1;

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div
                        className={`border-brand-gold/10 dark:border-brand-grey/10 ${
                          isLastItem ? "pb-4 border-b" : "border-b"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 py-3">
                          <Link
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="group min-w-0 flex-1 text-left"
                          >
                          <span
                            className={`text-xl font-bold tracking-wide transition-colors ${
                              isActive
                                ? "text-brand-gold"
                                : "text-brand-navy dark:text-brand-grey group-hover:text-brand-gold"
                            }`}
                          >
                            {item.name}
                          </span>
                          </Link>

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMobileNavHref((current) =>
                                current === item.href ? null : item.href
                              )
                            }
                            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center transition-colors ${
                              isExpanded
                                ? "text-brand-gold"
                                : "text-brand-navy/45 hover:text-brand-gold dark:text-brand-grey/45"
                            }`}
                            aria-label={`${item.name} 하위 섹션 ${isExpanded ? "닫기" : "열기"}`}
                            aria-expanded={isExpanded}
                            aria-controls={panelId}
                          >
                            {isExpanded ? (
                              <ChevronUp aria-hidden="true" className="h-4 w-4" />
                            ) : (
                              <ChevronDown aria-hidden="true" className="h-4 w-4" />
                            )}
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              id={panelId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: "easeOut" }}
                              className="overflow-hidden"
                            >
                              <div className="flex flex-col gap-1 pb-3 pl-3">
                                {item.sections.map((section) => (
                                  <Link
                                    key={section.id}
                                    href={`${item.href}#${section.id}`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-navy-light transition-colors hover:bg-brand-gold/10 hover:text-brand-gold dark:text-brand-grey/80 dark:hover:text-brand-gold"
                                  >
                                    {section.name}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })}

                {/* 빠른 바로가기 링크 버튼 ('찾아오시는 길' 아래 쪽에 위치) */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: NAV_ITEMS.length * 0.05 }}
                  className="grid grid-cols-2 gap-2 pt-1"
                >
                  {/* 좌측 열: 카페, 밴드, 인스타 */}
                  {/* 우측 열: 유튜브, 페이스북, OZic AI */}
                  {[
                    CHURCH_LINKS.naverCafe,
                    CHURCH_LINKS.youtube,
                    CHURCH_LINKS.naverBand,
                    CHURCH_LINKS.facebook,
                    CHURCH_LINKS.instagram,
                  ].map((link) => {
                    const iconName =
                      link.shortLabel === "카페"
                        ? "naverCafe"
                        : link.shortLabel === "유튜브"
                        ? "youtube"
                        : link.shortLabel === "밴드"
                        ? "naverBand"
                        : link.shortLabel === "페이스북"
                        ? "facebook"
                        : link.shortLabel === "인스타"
                        ? "instagram"
                        : "message";

                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-glass
                        className="relative isolate overflow-hidden w-full flex items-center justify-center gap-1.5 py-2.5 bg-gradient-to-br from-white/70 via-white/35 to-white/15 dark:from-white/14 dark:via-white/6 dark:to-white/[0.03] border border-white/50 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_2px_8px_rgba(88,63,47,0.12)] text-brand-navy dark:text-brand-grey hover:text-brand-gold dark:hover:text-brand-gold font-bold rounded-full text-[11px] tracking-wider transition-all duration-300 hover:border-brand-gold/50"
                      >
                        <ChannelIcon name={iconName} className="h-3.5 w-3.5 rounded-[4px] flex-shrink-0" />
                        <span>{link.shortLabel}</span>
                      </a>
                    );
                  })}

                  {/* OZic AI 바로가기: 페이스북 바로 아래(우측 열 3번째) */}
                  {!pathname?.startsWith("/ozic") && (
                    <Link
                      href="/ozic"
                      onClick={() => {
                        setMobileRingHovered(false);
                        setIsMobileMenuOpen(false);
                      }}
                      onMouseEnter={() => setMobileRingHovered(true)}
                      onMouseLeave={() => setMobileRingHovered(false)}
                      onTouchEnd={() => setMobileRingHovered(false)}
                      data-glass="button"
                      className="relative isolate overflow-hidden w-full flex items-center justify-center py-2.5 bg-gradient-to-br from-brand-gold/25 via-brand-gold/10 to-transparent border border-brand-gold/55 dark:border-brand-gold/40 ring-1 ring-inset ring-brand-gold/45 dark:ring-brand-gold/30 shadow-[0_2px_8px_rgba(88,63,47,0.12)] text-brand-navy dark:text-brand-grey hover:border-brand-gold/70 font-bold rounded-full text-[11px] tracking-wider transition-all duration-300"
                    >
                      <span className="inline-flex items-center gap-2">
                        <OzicRing3D size={20} hovered={mobileRingHovered} autoRotateSpeed={0.4} fastRotateSpeed={2.4} />
                        <span>OZic AI</span>
                      </span>
                    </Link>
                  )}
                </motion.div>
              </div>

              {/* 하단 정보 및 화이트/다크모드 버튼 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col gap-5 border-t border-brand-gold/55 dark:border-brand-gold/10 pt-6 mt-8"
              >
                {/* 로고 이미지 추가 및 한글 교단명을 교회명 하단에 배치 */}
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/church-logo-img.png"
                    alt="분당한마음개혁교회 로고"
                    className="h-7 w-auto object-contain dark:brightness-95"
                  />
                  <div className="flex flex-col text-left min-w-0">
                    <span className="text-sm font-extrabold text-brand-navy dark:text-brand-grey leading-tight whitespace-nowrap">
                      분당한마음개혁교회
                    </span>
                    <div className="w-full flex justify-between text-[9px] text-brand-gold dark:text-[#EAD0B9] font-bold leading-none mt-1.5">
                      {"대한예수교장로회(대신)".split("").map((char, i) => (
                        <span key={i}>{char}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-[11.5px] text-brand-navy-light dark:text-brand-grey/85 leading-relaxed space-y-1.5 mt-1.5">
                  <div>
                    <button
                      type="button"
                      onClick={copyAddress}
                      className="text-left hover:text-brand-gold dark:hover:text-brand-gold transition-colors cursor-pointer group/addr"
                      aria-label="교회 주소 복사"
                    >
                      <span className="font-extrabold text-brand-gold dark:text-[#EAD0B9] mr-1.5">주소</span>
                      <span className="font-semibold text-brand-navy dark:text-brand-grey group-hover/addr:text-brand-gold">
                        경기 성남시 분당구 야탑로 243, 부건프라자
                      </span>{" "}
                      <span className="inline-block">
                        <span className="font-semibold text-brand-navy dark:text-brand-grey group-hover/addr:text-brand-gold">
                          501호
                        </span>
                        <span className="text-[10px] text-brand-navy-light/65 dark:text-brand-grey/60 ml-1">
                          ({CHURCH_LOT_ADDRESS})
                          <span className="text-brand-gold font-bold ml-1 text-[9.5px]">
                            {isAddressCopied ? " · 복사됨" : " · 복사"}
                          </span>
                        </span>
                      </span>
                    </button>
                  </div>
                  <div>
                    <span className="font-extrabold text-brand-gold dark:text-[#EAD0B9] mr-1.5">연락처</span>
                    <a href={PASTOR_PHONE.href} className="font-semibold text-brand-navy dark:text-brand-grey hover:text-brand-gold transition-colors">
                      {PASTOR_PHONE.label}
                    </a>{" "}
                    <button
                      type="button"
                      onClick={copyPastorName}
                      className="hover:text-brand-gold dark:hover:text-brand-gold transition-colors cursor-pointer text-[10px] font-semibold text-brand-navy-light/60 dark:text-brand-grey/60 ml-1"
                      aria-label="목사님 성함 복사"
                    >
                      (신원균 목사님)
                      {isNameCopied && (
                        <span className="text-[9px] ml-0.5 text-brand-gold font-bold">
                          복사됨
                        </span>
                      )}
                    </button>
                  </div>
                  <div className="text-[10px] text-brand-navy-light/60 dark:text-brand-grey/50 pt-1 font-medium">
                    성경을 바르게 배우고, 성경의 원리대로 예배합니다.
                  </div>
                </div>

                {/* 버그 제보 & 테마 전환 버튼 */}
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-brand-gold/15 dark:border-brand-gold/10">
                  {/* 버그 제보 버튼 */}
                  <button
                    type="button"
                    onClick={() => setIsBugModalOpen(true)}
                    data-glass
                    className="relative isolate overflow-hidden inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/50 dark:border-white/12 bg-gradient-to-br from-white/70 via-white/35 to-white/15 dark:from-white/14 dark:via-white/6 dark:to-white/[0.03] ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_2px_8px_rgba(88,63,47,0.12)] py-2 px-3 text-xs font-semibold text-brand-navy transition-all duration-300 hover:border-brand-gold/50 dark:text-brand-grey"
                    aria-label="버그 제보"
                  >
                    <Bug className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <span>버그 제보</span>
                  </button>

                  {/* 테마 전환 버튼 */}
                  <button
                    type="button"
                    onClick={toggleTheme}
                    data-glass
                    className="relative isolate overflow-hidden inline-flex flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full border border-white/50 dark:border-white/12 bg-gradient-to-br from-white/70 via-white/35 to-white/15 dark:from-white/14 dark:via-white/6 dark:to-white/[0.03] ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_2px_8px_rgba(88,63,47,0.12)] py-2 px-3 text-brand-navy transition-all duration-300 hover:border-brand-gold/50 dark:text-brand-grey"
                    aria-label="테마 전환"
                    aria-pressed={mounted && theme === "dark"}
                  >
                    <SunMedium
                      aria-hidden="true"
                      className={`h-4 w-4 transition-colors ${
                        mounted && theme === "light" ? "text-brand-gold" : "text-brand-navy-light/60 dark:text-brand-grey/60"
                      }`}
                    />
                    <span className="h-3.5 w-px bg-brand-gold/20" />
                    <Moon
                      aria-hidden="true"
                      className={`h-4 w-4 transition-colors ${
                        mounted && theme === "dark" ? "text-brand-gold" : "text-brand-navy-light/60 dark:text-brand-grey/60"
                      }`}
                    />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <BugReportModal isOpen={isBugModalOpen} onClose={() => setIsBugModalOpen(false)} />
    </>
  );
}
