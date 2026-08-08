"use client";

import { useEffect, useState } from "react";

export type ColorTheme = "light" | "dark";

/**
 * 라이트/다크 테마 상태와 전환 로직.
 * Header, Footer 등 여러 컴포넌트에서 동일한 테마 토글을 노출하기 위해 공유한다.
 */
export function useTheme() {
  const [theme, setTheme] = useState<ColorTheme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedTheme = localStorage.getItem("theme") as ColorTheme | null;
      // 사용자가 수동 설정한 테마가 없으면 기본값은 다크모드("dark")
      const initialTheme = savedTheme || "dark";
      setTheme(initialTheme);
      setMounted(true);
      document.documentElement.classList.toggle("dark", initialTheme === "dark");
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const setColorTheme = (nextTheme: ColorTheme) => {
    // 테마 토글 시 레이아웃/스크롤바 경련(flicker)을 방지하기 위해 찰나 동안 트랜지션을 끕니다.
    const css = document.createElement("style");
    css.appendChild(
      document.createTextNode(
        `* { -webkit-transition: none !important; -moz-transition: none !important; -o-transition: none !important; -ms-transition: none !important; transition: none !important; }`
      )
    );
    document.head.appendChild(css);

    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    localStorage.setItem("theme", nextTheme);

    window.getComputedStyle(css).opacity;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (document.head.contains(css)) {
          document.head.removeChild(css);
        }
      });
    });
  };

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setColorTheme(nextTheme);
  };

  return { theme, mounted, toggleTheme };
}
