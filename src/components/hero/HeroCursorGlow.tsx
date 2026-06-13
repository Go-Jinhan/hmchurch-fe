"use client";

import { useRef, useEffect } from "react";

/**
 * 커서를 따라다니는 은은한 흰 빛.
 * - 마우스 위치에 부드러운 원형 흰색 광원을 띄우고, screen 블렌드로 이미지를 살짝 밝힌다.
 * - 영역 밖으로 나가면 서서히 사라진다.
 */
export default function HeroCursorGlow({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const glow = glowRef.current;
    if (!wrap || !glow) return;

    let raf = 0;
    let pending = false;
    let x = 0;
    let y = 0;
    let visible = false;

    const apply = () => {
      pending = false;
      glow.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      glow.style.opacity = visible ? "1" : "0";
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (nx < 0 || nx > rect.width || ny < 0 || ny > rect.height) {
        visible = false;
      } else {
        visible = true;
        x = nx;
        y = ny;
      }
      if (!pending) {
        pending = true;
        raf = requestAnimationFrame(apply);
      }
    };

    window.addEventListener("pointermove", onPointerMove);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-[300px] w-[300px] rounded-full opacity-0 transition-opacity duration-700 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 40%, rgba(255,255,255,0) 74%)",
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
}
