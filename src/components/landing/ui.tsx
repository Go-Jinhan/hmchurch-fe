"use client";

// 랜딩 전용 공통 디자인 시스템.
// 다크 슬레이트 + 웜 골드(amber) 팔레트, 글래스 카드, 스포트라이트 호버, 스크롤 연동 라인을 제공한다.

import { useRef, type ReactNode, type MouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

// ─── 스크롤 진입 리빌 ─────────────────────────────────────────────────────
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── 그라데이션 텍스트 ───────────────────────────────────────────────────
export function GradientText({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`bg-gradient-to-r from-amber-200 via-white to-amber-400 bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
}

// ─── 섹션 헤더 ─────────────────────────────────────────────────────────────
export function SectionHeader({
  eyebrow,
  title,
  desc,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  desc?: ReactNode;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <Reveal className={`mb-14 md:mb-20 ${center ? "text-center" : "text-left"}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300 backdrop-blur">
        <span className="h-1 w-1 rounded-full bg-amber-400 shadow-[0_0_8px_2px_rgba(251,191,36,0.7)]" />
        {eyebrow}
      </span>
      <h2 className="mt-6 break-keep text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-6xl">
        {title}
      </h2>
      {desc && (
        <p
          className={`mt-6 max-w-2xl break-keep text-sm leading-relaxed text-slate-400 md:text-lg ${
            center ? "mx-auto" : ""
          }`}
        >
          {desc}
        </p>
      )}
    </Reveal>
  );
}

// ─── 섹션 래퍼 (앰비언트 글로우 포함) ────────────────────────────────────
export function Section({
  children,
  id,
  tone = "base",
  className = "",
}: {
  children: ReactNode;
  id?: string;
  tone?: "base" | "alt";
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden px-5 py-24 md:px-8 md:py-32 ${
        tone === "alt" ? "bg-[#0F172A]" : "bg-[#0B0F17]"
      } ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-amber-500/[0.07] blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[520px] rounded-full bg-emerald-500/[0.05] blur-[120px]"
      />
      <div className="relative z-10 mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

// ─── 스포트라이트 글래스 카드 ────────────────────────────────────────────
// 마우스 위치를 따라 빛이 번지고, 선택(active) 시 골드 보더로 강조된다.
export function SpotlightCard({
  children,
  className = "",
  active = false,
  as = "div",
  onClick,
}: {
  children: ReactNode;
  className?: string;
  active?: boolean;
  as?: "div" | "button";
  onClick?: () => void;
}) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const glow = useMotionTemplate`radial-gradient(360px circle at ${mx}px ${my}px, rgba(251,191,36,0.14), transparent 70%)`;
  const edge = useMotionTemplate`radial-gradient(240px circle at ${mx}px ${my}px, rgba(251,191,36,0.55), transparent 70%)`;

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  const onLeave = () => {
    mx.set(-300);
    my.set(-300);
  };

  const Comp = as === "button" ? motion.button : motion.div;

  return (
    <Comp
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      type={as === "button" ? "button" : undefined}
      className={`group relative isolate overflow-hidden rounded-3xl border bg-white/[0.03] backdrop-blur-md transition-colors duration-500 ${
        active ? "border-amber-400/40" : "border-white/10 hover:border-white/20"
      } ${className}`}
    >
      {/* 보더 하이라이트 */}
      <motion.div
        aria-hidden
        style={{
          background: edge,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
          padding: 1,
        }}
        className="pointer-events-none absolute inset-0 -z-10 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* 내부 스포트라이트 */}
      <motion.div
        aria-hidden
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </Comp>
  );
}

// ─── 스크롤 연동 세로 빛 라인 ────────────────────────────────────────────
// 부모(target)가 화면을 지나가는 정도에 따라 위에서 아래로 빛이 채워진다.
export function GlowLine({
  className = "",
  targetRef,
}: {
  className?: string;
  targetRef: React.RefObject<HTMLElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const headTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className={`absolute w-px bg-white/10 ${className}`} aria-hidden>
      <motion.div
        style={{ scaleY, transformOrigin: "top" }}
        className="absolute inset-0 bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600/40"
      />
      <motion.div
        style={{ top: headTop }}
        className="absolute -left-[5px] h-[11px] w-[11px] -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_18px_6px_rgba(251,191,36,0.55)]"
      />
    </div>
  );
}

// ─── 내러티브 브릿지 (섹션 전환 문구) ────────────────────────────────────
export function NarrativeBridge({ text, subText }: { text: string; subText?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0.15, 0.4, 0.6, 0.85], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0.15, 0.4], [40, 0]);
  const lineH = useTransform(scrollYProgress, [0.1, 0.5], ["0%", "100%"]);

  return (
    <div
      ref={ref}
      className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-[#0B0F17] px-6 py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.08] blur-[110px]"
      />
      <motion.div
        aria-hidden
        style={{ height: lineH }}
        className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-amber-400/60 to-amber-400/0"
      />
      <motion.div style={{ opacity, y }} className="relative z-10 max-w-3xl text-center">
        <p className="break-keep text-2xl font-bold leading-snug tracking-tight text-white md:text-5xl">
          <GradientText>{text}</GradientText>
        </p>
        {subText && (
          <p className="mx-auto mt-8 max-w-2xl break-keep font-serif text-sm italic leading-relaxed text-slate-400 md:text-lg">
            {subText}
          </p>
        )}
      </motion.div>
    </div>
  );
}

// ─── 최상단 스크롤 진행 바 ───────────────────────────────────────────────
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed left-0 right-0 top-0 z-[70] h-[2px] bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600"
    />
  );
}
