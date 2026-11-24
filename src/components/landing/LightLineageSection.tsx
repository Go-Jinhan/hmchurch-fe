"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { Particles } from "./Particles";

// 렌더 중 무작위 값으로 광선을 생성하므로 서버/클라이언트 하이드레이션 불일치를 피하기 위해 클라이언트 전용으로 로드
const LightRays = dynamic(() => import("./LightRays").then((m) => m.LightRays), {
  ssr: false,
});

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

  // 마우스를 따라 기울어지는 3D 틸트 (perspective + rotateX/Y)
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springTiltX = useSpring(tiltX, { stiffness: 200, damping: 18 });
  const springTiltY = useSpring(tiltY, { stiffness: 200, damping: 18 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 14);
    tiltX.set(py * -14);
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-xl">
      <motion.div style={{ opacity, y, scale, perspective: 800 }} className="w-full">
        <motion.div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ rotateX: springTiltX, rotateY: springTiltY, transformStyle: "preserve-3d" }}
          className="w-full rounded-3xl px-8 py-7 text-center border border-amber-400/20 bg-white/[0.04] backdrop-blur-md shadow-[0_0_50px_-14px_rgba(251,191,36,0.35)] transition-shadow duration-300 hover:shadow-[0_0_70px_-10px_rgba(251,191,36,0.55)] hover:border-amber-400/40"
        >
          <span className="text-2xl md:text-4xl block mb-3" style={{ transform: "translateZ(30px)" }}>
            {step.icon}
          </span>
          <h3
            className="text-xl md:text-2xl font-bold text-white"
            style={{ transform: "translateZ(20px)" }}
          >
            {step.label}
          </h3>
          <p
            className="mt-3 text-sm md:text-base text-slate-300 leading-relaxed"
            style={{ transform: "translateZ(10px)" }}
          >
            {step.sub}
          </p>
        </motion.div>
      </motion.div>

      {!isLast && (
        <motion.div
          style={{ opacity }}
          className="flex flex-col items-center gap-1 py-4"
        >
          <div className="w-px h-8 bg-gradient-to-b from-amber-400/70 to-amber-400/10" />
          <svg
            className="w-4 h-4 text-amber-400/70"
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
 * LightRays(움직이는 빛줄기) + Particles(마우스 반응 입자) + 카드 3D 틸트로 인터랙티브함을 더했다.
 */
export default function LightLineageSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 중앙 광원: 스크롤할수록 커지고 밝아진다 (화면 전체를 덮지 않도록 절제된 스포트라이트 크기로 유지)
  const lightScale = useTransform(scrollYProgress, [0, 0.85], [0.35, 1.0]);
  const lightOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 0.4, 0.5, 0.4]
  );

  // 빛줄기/입자 레이어도 스크롤에 따라 서서히 드러남
  const raysOpacity = useTransform(scrollYProgress, [0, 0.15, 1], [0, 1, 1]);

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
      className="relative h-[300vh] bg-[#0B0F17]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center px-6">
        {/* 위에서 쏟아지는 움직이는 빛줄기 */}
        <motion.div style={{ opacity: raysOpacity }} className="absolute inset-0 z-[1]">
          <LightRays
            count={7}
            color="rgba(251,191,36,0.45)"
            blur={22}
            speed={9}
            length="90vh"
          />
        </motion.div>

        {/* 마우스를 따라 반응하는 금빛 먼지 입자 */}
        <Particles
          className="absolute inset-0 z-[2]"
          quantity={70}
          staticity={40}
          ease={35}
          size={0.6}
          color="#FCD34D"
        />

        {/* 중앙에서 번지는 빛 */}
        <motion.div
          aria-hidden
          style={{ scale: lightScale, opacity: lightOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-[3] h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
          initial={false}
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(252,211,77,0.55) 0%, rgba(251,191,36,0.2) 32%, rgba(180,120,30,0.08) 55%, rgba(11,15,23,0) 72%)",
            }}
          />
        </motion.div>

        {/* 도입 문구 */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute z-10 text-center max-w-2xl"
        >
          <span className="text-amber-300 text-xs font-bold tracking-[0.3em] uppercase">
            The Lineage
          </span>
          <h2 className="mt-4 text-3xl md:text-6xl font-bold text-white leading-tight tracking-tight">
            장로교 개혁주의란<br />무엇인가요?
          </h2>
          <p className="mt-5 text-sm md:text-base text-slate-300 leading-relaxed">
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
