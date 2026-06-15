"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CHURCH_ADDRESS,
  CHURCH_LOT_ADDRESS,
  PASTOR_PHONE,
  PRIMARY_ONLINE_LINKS,
} from "@/data/churchLinks";
import ChannelIcon from "@/components/ChannelIcon";

const NAV_ITEMS = [
  { name: "교회 소개", href: "/about" },
  { name: "목사님 소개", href: "/pastor" },
  { name: "예배 안내", href: "/services" },
  { name: "찾아오시는 길", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [shouldShow, setShouldShow] = useState(pathname !== "/");
  const [isAddressCopied, setIsAddressCopied] = useState(false);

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

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      const initialTheme = savedTheme || systemTheme;
      setTheme(initialTheme);
      setMounted(true);
      document.documentElement.classList.toggle("dark", initialTheme === "dark");
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    localStorage.setItem("theme", nextTheme);
  };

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
        <Link href="/" className="flex items-center gap-2.5 md:gap-3 group">
          <img
            src="/images/church-logo-img.png"
            alt="분당한마음개혁교회 로고"
            className="h-8 md:h-9 w-auto object-contain dark:brightness-95"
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
            <div className="flex lg:hidden w-full justify-between text-[7px] max-[390px]:text-[6.2px] min-[400px]:text-[7.5px] font-semibold text-brand-navy-light/80 dark:text-brand-grey/80 transition-colors group-hover:text-brand-gold/90 leading-none mt-1">
              {"HANMAUM REFORMED CHURCH".split("").map((char, i) => (
                <span key={i} className={char === " " ? "w-[3px]" : ""}>
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>
          </div>
          <span className="h-1.5 w-1.5 rounded-full bg-brand-gold group-hover:scale-150 transition-transform hidden md:inline-block"></span>
          <span className="text-[10px] md:text-xs text-brand-navy-light dark:text-brand-grey/90 font-bold tracking-widest hidden md:inline-block">
            대한예수교장로회(대신)
          </span>
        </Link>

        {/* Desktop Navigation & Theme Switcher */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative text-sm font-semibold tracking-wide text-brand-navy-light dark:text-brand-grey hover:text-brand-gold dark:hover:text-brand-gold transition-colors py-2"
                >
                  {item.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBorder"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full hover:bg-brand-grey dark:hover:bg-brand-navy-light text-brand-navy dark:text-brand-grey transition-colors focus:outline-none"
            aria-label="Toggle Theme"
          >
            {mounted && theme === "dark" ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-brand-grey dark:hover:bg-brand-navy-light text-brand-navy dark:text-brand-grey transition-colors focus:outline-none"
            aria-label="Toggle Theme"
          >
            {mounted && theme === "dark" ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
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
            {/* 배경 딤드 레이어 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs z-30 lg:hidden"
            />

            {/* 실제 메뉴 패널 (오른쪽 배치, 왼쪽 여백) */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 300 }}
              dragElastic={{ left: 0.05, right: 0.85 }}
              onDragEnd={(event, info) => {
                // 오른쪽으로 100px 이상 밀었거나 밀어내는 속도가 빠를 때 드로어 닫기
                if (info.offset.x > 100 || info.velocity.x > 400) {
                  setIsMobileMenuOpen(false);
                }
              }}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed right-0 top-0 bottom-0 w-[80%] sm:w-[70%] max-w-[400px] h-full bg-brand-beige dark:bg-brand-navy z-40 lg:hidden flex flex-col justify-between px-6 pt-24 pb-16 overflow-y-auto shadow-2xl border-l border-brand-gold/10 dark:border-brand-gold/5 touch-pan-y"
            >
              {/* 메뉴 목록 */}
              <div className="flex flex-col gap-5 my-auto">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="group relative flex items-center justify-between py-3 border-b border-brand-gold/10 dark:border-brand-grey/10"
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
                        
                        {isActive ? (
                          <span className="w-2 h-2 rounded-full bg-brand-gold shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
                        ) : (
                          <svg
                            className="w-4 h-4 text-brand-navy/30 dark:text-brand-grey/30 group-hover:text-brand-gold transition-colors transform group-hover:translate-x-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                          </svg>
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* 하단 정보 및 유틸리티 버튼 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col gap-5 border-t border-brand-gold/20 dark:border-brand-gold/10 pt-6 mt-auto"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-brand-gold font-bold tracking-widest uppercase">
                    대한예수교장로회(대신)
                  </span>
                  <span className="text-sm font-extrabold text-brand-navy dark:text-brand-grey">
                    분당한마음개혁교회
                  </span>
                  <span className="text-[11px] text-brand-navy-light dark:text-brand-grey/85 leading-relaxed">
                    <button
                      type="button"
                      onClick={copyAddress}
                      className="text-left hover:text-brand-gold dark:hover:text-brand-gold transition-colors cursor-pointer"
                      aria-label="교회 주소 복사"
                    >
                      주소: {CHURCH_ADDRESS}
                      <br />
                      ({CHURCH_LOT_ADDRESS})
                      <span className="text-[10px] ml-1 text-brand-gold font-bold">
                        {isAddressCopied ? " · 복사됨" : " · 복사"}
                      </span>
                    </button><br />
                    연락처:{" "}
                    <a href={PASTOR_PHONE.href} className="hover:text-brand-gold transition-colors">
                      {PASTOR_PHONE.label}
                    </a>{" "}
                    <button
                      type="button"
                      onClick={copyPastorName}
                      className="hover:text-brand-gold dark:hover:text-brand-gold transition-colors cursor-pointer text-xs font-semibold"
                      aria-label="목사님 성함 복사"
                    >
                      (신원균 목사님)
                      {isNameCopied && (
                        <span className="text-[10px] ml-1 text-brand-gold font-bold">
                          복사됨
                        </span>
                      )}
                    </button>
                    <br />
                    성경을 바르게 배우고, 성경의 원리대로 예배합니다.
                  </span>
                </div>

                {/* 빠른 바로가기 링크 버튼 */}
                <div className="grid grid-cols-2 gap-2">
                  {PRIMARY_ONLINE_LINKS.map((link) => {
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
                        className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-[#D6AF8A] dark:bg-[#4A3527] border border-brand-gold/20 hover:border-brand-gold text-brand-navy dark:text-brand-grey hover:text-brand-gold dark:hover:text-brand-gold font-semibold rounded-full text-[11px] tracking-wider transition-all shadow-xs"
                      >
                        <ChannelIcon name={iconName} className="h-3.5 w-3.5 rounded-[4px] flex-shrink-0" />
                        <span>{link.shortLabel}</span>
                      </a>
                    );
                  })}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
