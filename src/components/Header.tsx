"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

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

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initialTheme = savedTheme || systemTheme;
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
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

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // 메인 페이지일 경우 대문 오프닝 모션(약 2.4초)이 끝난 후 헤더가 페이드인 되도록 제어
  useEffect(() => {
    if (pathname === "/") {
      setShouldShow(false);
      const timer = setTimeout(() => {
        setShouldShow(true);
      }, 2400);
      return () => clearTimeout(timer);
    } else {
      setShouldShow(true);
    }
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
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl font-extrabold tracking-wider text-brand-navy dark:text-brand-grey transition-colors group-hover:text-brand-gold">
            HANMAUM REFORMED
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand-gold group-hover:scale-150 transition-transform"></span>
          <span className="text-xs text-brand-navy-light dark:text-brand-grey/70 font-bold tracking-widest hidden sm:inline-block">
            분당한마음개혁교회
          </span>
        </Link>

        {/* Desktop Navigation & Theme Switcher */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative text-sm font-semibold tracking-wide text-brand-navy-light dark:text-brand-grey/80 hover:text-brand-gold dark:hover:text-brand-gold transition-colors py-2"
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
        <div className="flex items-center gap-2 md:hidden">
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
            className={`w-6 h-0.5 bg-brand-navy dark:bg-brand-grey transition-all duration-300 ${
              isMobileMenuOpen ? "transform rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-brand-navy dark:bg-brand-grey transition-all duration-300 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-brand-navy dark:bg-brand-grey transition-all duration-300 ${
              isMobileMenuOpen ? "transform -rotate-45 -translate-y-2" : ""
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
              className="fixed inset-0 bg-black/45 backdrop-blur-xs z-30 md:hidden"
            />

            {/* 실제 메뉴 패널 (오른쪽 배치, 왼쪽 여백) */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed right-0 top-0 bottom-0 w-[80%] sm:w-[70%] max-w-[400px] h-full bg-brand-beige dark:bg-brand-navy z-40 md:hidden flex flex-col justify-between px-6 pt-24 pb-8 overflow-y-auto shadow-2xl border-l border-brand-gold/10 dark:border-brand-gold/5"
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
                  <span className="text-[11px] text-brand-navy-light/80 dark:text-brand-grey/60 leading-relaxed">
                    주소: 경기도 성남시 분당구 (상세위치 카페 문의)<br />
                    성경을 바르게 배우고, 성경의 원리대로 예배합니다.
                  </span>
                </div>

                {/* 빠른 바로가기 링크 버튼 */}
                <div className="flex flex-col gap-2">
                  <a
                    href="https://cafe.naver.com/hmchurch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-2.5 bg-[#03C75A] hover:bg-[#02b350] text-white font-semibold rounded-full text-[11px] tracking-wider transition-colors shadow-sm shadow-[#03C75A]/10 hover:shadow-[#03C75A]/20"
                  >
                    네이버 카페
                  </a>
                  <a
                    href="https://www.youtube.com/@hanmaumch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full text-[11px] tracking-wider transition-colors shadow-sm"
                  >
                    공식 유튜브
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
