"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Images,
  Users,
  Home,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  BookOpen,
} from "lucide-react";
import { useEffect, useState } from "react";
import { adminLogout } from "@/lib/adminApi";

const NAV_ITEMS = [
  { href: "/admin", label: "대시보드", icon: LayoutDashboard, exact: true },
  { href: "/admin/users", label: "사용자 관리", icon: Users, exact: false },
  { href: "/admin/albums", label: "앨범 관리", icon: Images, exact: false },
  { href: "/admin/notebooks", label: "Gemini Notebook", icon: BookOpen, exact: false },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  // 어드민은 공개 사이트 Header가 없으므로 저장된 테마를 여기서 초기화한다.
  useEffect(() => {
    void Promise.resolve().then(() => {
      const saved = localStorage.getItem("theme") as "light" | "dark" | null;
      const system = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
      const initial = saved ?? system;
      document.documentElement.classList.toggle("dark", initial === "dark");
      setTheme(initial);
      setMounted(true);
    });
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    const css = document.createElement("style");
    css.appendChild(
      document.createTextNode(
        `* { -webkit-transition: none !important; -moz-transition: none !important; -o-transition: none !important; -ms-transition: none !important; transition: none !important; }`
      )
    );
    document.head.appendChild(css);

    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
    setTheme(next);

    window.getComputedStyle(css).opacity;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (document.head.contains(css)) {
          document.head.removeChild(css);
        }
      });
    });
  };

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const navContent = (
    <>
      <div className="px-6 py-6 border-b border-brand-gold/10">
        <Link href="/admin" className="flex flex-col" onClick={() => setMobileOpen(false)}>
          <span className="text-lg font-bold tracking-wider text-brand-gold">
            분당한마음개혁교회
          </span>
          <span className="text-xs font-medium text-brand-grey">관리자 콘솔</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href, item.exact);
          const Icon = item.icon;
          const isDashboard = item.href === "/admin";
          return (
            <div
              key={item.href}
              className={isDashboard ? "border-b border-dashed border-brand-gold/30 pb-2 mb-2" : ""}
            >
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                  active
                    ? "bg-brand-gold text-white dark:text-[#2C1D13] shadow-sm shadow-brand-gold/20"
                    : "text-brand-grey hover:bg-white/5 hover:text-white font-semibold"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            </div>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-brand-gold/10 space-y-1">
        <button
          onClick={toggleTheme}
          data-glass="glow"
          className="relative w-full cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-brand-grey hover:bg-white/5 hover:text-white transition-colors"
          aria-label="테마 전환"
        >
          {mounted && theme === "dark" ? (
            <Sun size={18} />
          ) : (
            <Moon size={18} />
          )}
          {mounted && theme === "dark" ? "라이트 모드" : "다크 모드"}
        </button>
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-brand-grey hover:bg-white/5 hover:text-white transition-colors"
        >
          <Home size={18} />
          홈페이지로 이동
        </Link>
        <button
          onClick={adminLogout}
          data-glass="glow"
          className="relative w-full cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-brand-grey hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut size={18} />
          로그아웃
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* 모바일 상단 바 */}
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between bg-brand-navy dark:bg-[#2A1B12] text-white px-4 h-14">
        <span className="text-base font-bold tracking-wider text-brand-gold">
          분당한마음개혁교회{" "}
          <span className="text-white font-medium">관리자</span>
        </span>
        <button
          onClick={() => setMobileOpen(true)}
          className="cursor-pointer p-2"
          aria-label="메뉴 열기"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* 데스크톱 사이드바 */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 bg-brand-navy dark:bg-[#2A1B12] text-white min-h-screen sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* 모바일 드로어 */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative flex flex-col w-64 bg-brand-navy dark:bg-[#2A1B12] text-white min-h-screen">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 cursor-pointer p-1"
              aria-label="메뉴 닫기"
            >
              <X size={20} />
            </button>
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
