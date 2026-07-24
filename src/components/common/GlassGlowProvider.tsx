"use client";

import { useEffect } from "react";

/**
 * 글래스 표면의 스페큘러 하이라이트를 포인터 위치에 따라 움직이게 하는 전역 리스너.
 *
 * - `data-glass` 속성이 붙은 요소면 별도 설정 없이 자동으로 동작한다.
 * - 실제 빛 번짐은 globals.css 의 `[data-glass]::after` 가 그린다.
 * - 리스너는 문서 전체에 하나만 두고 rAF 로 스로틀한다.
 */
export default function GlassGlowProvider() {
  useEffect(() => {
    // 터치 기기에서는 포인터 추적이 의미가 없으므로 건너뛴다.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let activeEl: HTMLElement | null = null;
    let frame = 0;
    let pending: { el: HTMLElement; x: number; y: number } | null = null;

    const clearActive = () => {
      if (!activeEl) return;
      activeEl.removeAttribute("data-glass-active");
      activeEl = null;
    };

    const flush = () => {
      frame = 0;
      if (!pending) return;

      const { el, x, y } = pending;
      pending = null;

      if (activeEl !== el) {
        clearActive();
        activeEl = el;
        el.setAttribute("data-glass-active", "");
      }

      el.style.setProperty("--glass-x", `${x}%`);
      el.style.setProperty("--glass-y", `${y}%`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const el = target?.closest<HTMLElement>("[data-glass]") ?? null;

      if (!el) {
        if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
        pending = null;
        clearActive();
        return;
      }

      const rect = el.getBoundingClientRect();
      pending = {
        el,
        x: ((event.clientX - rect.left) / rect.width) * 100,
        y: ((event.clientY - rect.top) / rect.height) * 100,
      };

      if (!frame) frame = requestAnimationFrame(flush);
    };

    document.addEventListener("pointermove", handlePointerMove, { capture: true, passive: true });
    window.addEventListener("blur", clearActive);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove, { capture: true });
      window.removeEventListener("blur", clearActive);
      if (frame) cancelAnimationFrame(frame);
      clearActive();
    };
  }, []);

  return null;
}
