"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

// ─── 계보 단계 데이터 (실존적 속사도 인물 포함) ───────────────────────────────
const LINEAGE_STEPS = [
  {
    label: "예수 그리스도",
    sub: "복음의 유일한 근원이시며 교회의 영원한 머리",
    icon: "✝️",
  },
  {
    label: "12사도",
    sub: "주께서 친히 부르시고 세우신 복음의 친필 증인들",
    icon: "🕊️",
  },
  {
    label: "사도들의 제자들 (속사도)",
    sub: "폴리카프·이그나티우스·이레니우스 등 사도로부터 가르침을 직접 받아 계승한 1~2세기 신앙의 수호자들",
    icon: "📜",
  },
];

// 각 단계가 등장하는 스크롤 진행도 구간
const STEP_RANGES: [number, number][] = [
  [0.08, 0.24],
  [0.34, 0.5],
  [0.6, 0.76],
];

function LineageStep({
  progress,
  step,
  range,
  isLast,
}: {
  progress: MotionValue<number>;
  step: (typeof LINEAGE_STEPS)[number];
  range: [number, number];
  isLast: boolean;
}) {
  const [start, end] = range;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [40, 0]);
  const scale = useTransform(progress, [start, end], [0.92, 1]);

  return (
    <div className="flex flex-col items-center w-full max-w-xl">
      <motion.div
        style={{ opacity, y, scale }}
        className="w-full rounded-3xl px-8 py-7 text-center border border-brand-gold/25 bg-white/[0.04] backdrop-blur-sm shadow-[0_0_40px_-12px_rgba(234,208,185,0.35)]"
      >
        <span className="text-2xl md:text-4xl block mb-3">{step.icon}</span>
        <h3 className="text-xl md:text-2xl font-bold text-white">
          {step.label}
        </h3>
        <p className="mt-3 text-sm md:text-base text-brand-grey/80 leading-relaxed">
          {step.sub}
        </p>
      </motion.div>

      {!isLast && (
        <motion.div
          style={{ opacity }}
          className="flex flex-col items-center gap-1 py-4"
        >
          <div className="w-px h-8 bg-brand-gold/40" />
          <svg
            className="w-4 h-4 text-brand-gold/70"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M8 12L2 6h12z" />
          </svg>
        </motion.div>
      )}
    </div>
  );
}

/**
 * "빛과 계보" — 도입부.
 * 어두운 배경 속에서 스크롤에 따라 중앙의 빛이 번지고,
 * 예수 → 12사도 → 속사도 계보가 순차적으로 빛 속에서 드러난다.
 */
export default function LightLineageSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 중앙 광원: 스크롤할수록 커지고 밝아진다
  const lightScale = useTransform(scrollYProgress, [0, 0.85], [0.6, 1.6]);
  const lightOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 0.55, 0.7, 0.55]
  );

  // 도입 문구: 초반에 떠올랐다가 계보가 등장하며 서서히 사라짐
  const introOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.12, 0.2],
    [0, 1, 1, 0]
  );
  const introY = useTransform(scrollYProgress, [0, 0.2], [0, -30]);

  return (
    <div
      ref={containerRef}
      id="lineage-section"
      className="relative h-[300vh] bg-brand-navy"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center px-6">
        {/* 중앙에서 번지는 빛 */}
        <motion.div
          aria-hidden
          style={{ scale: lightScale, opacity: lightOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
          initial={false}
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(234,208,185,0.9) 0%, rgba(214,175,138,0.35) 32%, rgba(158,111,72,0.12) 55%, rgba(44,29,19,0) 72%)",
            }}
          />
        </motion.div>

        {/* 도입 문구 */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute z-10 text-center max-w-2xl"
        >
          <span className="text-brand-gold text-xs font-bold tracking-[0.3em] uppercase">
            The Lineage
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
            장로교 개혁주의란<br />무엇인가요?
          </h2>
          <p className="mt-5 text-sm md:text-base text-brand-grey/80 leading-relaxed">
            이 신앙은 홀로 고립되어 생겨난 것이 아닙니다.<br />
            예수 그리스도로부터 시작된 가르침이<br className="md:hidden" />
            역사 속에서 면면히 이어져 내려온 것입니다.
          </p>
        </motion.div>

        {/* 계보 카드 (순차 등장) */}
        <div className="relative z-10 flex flex-col items-center gap-0 w-full max-w-xl">
          {LINEAGE_STEPS.map((step, i) => (
            <LineageStep
              key={step.label}
              progress={scrollYProgress}
              step={step}
              range={STEP_RANGES[i]}
              isLast={i === LINEAGE_STEPS.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
