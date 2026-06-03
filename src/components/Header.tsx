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
    <header
      className={`fixed top-0 left-0 right-0 z-50 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-black/[0.05] py-4"
          : "bg-white/40 backdrop-blur-sm py-6"
      } ${
        shouldShow ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      } transition-all duration-500`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl font-extrabold tracking-wider text-zinc-900 transition-colors group-hover:text-brand-gold">
            HANMAUM REFORMED
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand-gold group-hover:scale-150 transition-transform"></span>
          <span className="text-xs text-zinc-600 font-bold tracking-widest hidden sm:inline-block">
            분당한마음개혁교회
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm font-semibold tracking-wide text-zinc-700 hover:text-brand-gold transition-colors py-2"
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

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none z-50"
          aria-label="Toggle Menu"
        >
          <span
            className={`w-6 h-0.5 bg-zinc-800 transition-all duration-300 ${
              isMobileMenuOpen ? "transform rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-zinc-800 transition-all duration-300 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-zinc-800 transition-all duration-300 ${
              isMobileMenuOpen ? "transform -rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 left-0 right-0 bottom-0 bg-white dark:bg-brand-navy z-40 md:hidden flex flex-col justify-center items-center gap-8 px-6"
          >
            <div className="flex flex-col gap-6 text-center">
              {NAV_ITEMS.map((item, index) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <Link
                      href={item.href}
                      className={`text-2xl font-semibold ${
                        isActive
                          ? "text-brand-gold"
                          : "text-brand-navy dark:text-zinc-300"
                      } hover:text-brand-gold transition-colors`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
