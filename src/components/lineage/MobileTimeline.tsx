"use client";

// 믿음의 선조들 - 태블릿/모바일(<1250px) 전용 연표.
// 데스크탑(DesktopTimeline)과 완전히 분리된 신규 구현이다.
//  - 좌측 세로 라인: 단일 채움선이 스크롤에 "연속적으로" 연동되어 차오른다(게이지).
//  - 활성화는 게이지(채움선 끝)가 각 노드의 좌표에 닿는 순간 일어난다(데스크탑과 동일 개념).
//    → 커넥터(직선)·노드·연도·카드 글로우·뱃지가 게이지와 정확히 동기화되어 점등된다.
//  - 각 카드의 출생연도를 좌측 거터에 표시 / 라인-카드는 직선 커넥터로 연결(곡선 없음)
//  - 신학자 카드는 우측에 균등 간격 일렬 배치 / 시대 뱃지·연도 눈금은 라인 옆에 배치

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  MOBILE_TIMELINE_ITEMS,
  type LineageTimelineItem,
  type TheologicalLineagePerson,
} from "./lineageData";

// 노드의 행(row) 내부 세로 오프셋(px). CSS의 --node-top(72px) / 눈금 top-[18px]과 일치해야 한다.
const PERSON_NODE_OFFSET_PX = 72;
const MARK_NODE_OFFSET_PX = 18;
// 라인 트랙의 시작/끝 여백(px). CSS의 top-[calc(1.5rem+18px)], bottom-6(1.5rem)와 일치.
const TRACK_TOP_PX = 24 + MARK_NODE_OFFSET_PX;
const TRACK_BOTTOM_PAD_PX = 24;

const cardMotionVariants = {
  inactive: { opacity: 0.45, y: 16, filter: "blur(1.5px)" },
  active: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] as const },
  },
};

type SetRef = (el: HTMLDivElement | null) => void;

type RowSharedProps = {
  active: boolean;
  setRef: SetRef;
};

function PersonRow({
  active,
  setRef,
  person,
  personIndex,
  onPersonClick,
}: RowSharedProps & {
  person: TheologicalLineagePerson;
  personIndex: number;
  onPersonClick: (index: number) => void;
}) {
  return (
    <div ref={setRef} className="relative pb-12 pl-[calc(var(--rail)+var(--gap))] sm:pb-16">
      {/* 좌측 거터: 출생연도 */}
      <div className="absolute left-0 top-[var(--node-top)] flex w-[calc(var(--rail)-22px)] -translate-y-1/2 flex-col items-end pr-1 text-right leading-none">
        <span className={`text-xs font-bold tracking-wider transition-colors duration-500 sm:text-sm ${active ? "text-brand-gold" : "text-brand-navy-light/45 dark:text-brand-grey/45"}`}>
          A.D.
        </span>
        <span className={`mt-1.5 text-lg font-extrabold tabular-nums transition-colors duration-500 sm:text-2xl ${active ? "text-brand-gold dark:text-[#D4A05D]" : "text-brand-navy-light/55 dark:text-brand-grey/55"}`}>
          {person.birthYear}
        </span>
      </div>

      {/* 직선 가로 커넥터 — 활성화 시 화사한 앰버 골드 빔으로 점등 */}
      <motion.div
        animate={active ? { scaleX: 1, opacity: 1 } : { scaleX: 0.45, opacity: 0.4 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`absolute left-[var(--rail)] top-[var(--node-top)] z-10 w-[var(--gap)] origin-left -translate-y-1/2 rounded-full transition-all duration-300 ${
          active ? "h-[3.5px] bg-[#F5C26B] shadow-[0_0_14px_4px_rgba(245,194,107,0.8)]" : "h-[2px] bg-brand-gold/30"
        }`}
      />

      {/* 노드 교차점 조명 (이미지 48991.png와 동일하게 교차점 주변으로 영롱한 골드 빛 아우라 방사) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute left-[var(--rail)] top-[var(--node-top)] z-15 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5C26B]/45 blur-md shadow-[0_0_24px_8px_rgba(245,194,107,0.85)]"
      />

      {/* 라인 위의 노드 (이미지 48991.png와 100% 동일: 밝고 눈부시게 빛나는 화이트-골드 펄 링 노드, 내부 칙칙한 검은색 완벽 제거) */}
      <motion.div
        animate={
          active
            ? { scale: 1.3, backgroundColor: "#FFFFFF", borderColor: "#E2B76D" }
            : { scale: 1, backgroundColor: "#071326", borderColor: "rgba(158,111,72,0.4)" }
        }
        transition={{ type: "spring", stiffness: 150, damping: 15 }}
        className={`absolute left-[var(--rail)] top-[var(--node-top)] z-20 flex h-4.5 w-4.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[2.5px] transition-all duration-300 ${
          active
            ? "border-[#E2B76D] bg-white shadow-[0_0_15px_4px_rgba(255,255,255,1),0_0_24px_8px_rgba(245,194,107,0.85)]"
            : "border-brand-gold/40"
        }`}
      >
        <div className={`rounded-full transition-all duration-300 ${active ? "h-2 w-2 bg-white shadow-[0_0_8px_rgba(255,255,255,1)]" : "h-1 w-1 bg-brand-gold/50"}`} />
      </motion.div>

      {/* 신학자 카드 (기본 정보 노출, 클릭 시 모달 열기) */}
      <motion.div
        variants={cardMotionVariants}
        initial="inactive"
        animate={active ? "active" : "inactive"}
        className="relative cursor-pointer"
        onClick={() => onPersonClick(personIndex)}
      >
        {/* 카드 뒤 글로우 — 부드럽고 자연스러운 골드 아우라 */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute -inset-1.5 -z-10 rounded-[26px] bg-brand-gold/18 blur-xl"
        />

        <motion.div
          animate={
            active
              ? {
                  borderColor: "rgba(158,111,72,0.58)",
                  boxShadow: "0 0 35px 4px rgba(158, 111, 72, 0.22)",
                }
              : { borderColor: "rgba(158,111,72,0.25)", boxShadow: "0 10px 30px rgba(0,0,0,0.12)" }
          }
          transition={{ duration: 0.5 }}
          data-glass="glow"
          className="group relative flex flex-col overflow-hidden rounded-2xl border bg-white dark:bg-[#4A3527] transition-all hover:border-brand-gold/55"
        >
          {/* 상단 이미지 및 기본 정보 */}
          <div className="flex flex-row gap-4 bg-brand-beige/30 p-4 dark:bg-[#38261B]/60">
            <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-brand-gold/55 bg-[#1F1712] shadow-sm">
              {person.portrait && (
                <Image
                  src={person.portrait}
                  alt={`${person.name} 초상`}
                  fill
                  priority={personIndex < 3}
                  sizes="80px"
                  className="object-cover object-top"
                />
              )}
            </div>
            <div className="flex flex-col justify-center select-none">
              <div className="mb-1 flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-brand-gold/15 px-2 py-0.5 text-[10px] font-bold text-brand-gold">{person.stream}</span>
                <span className="font-mono text-[10px] font-extrabold text-brand-navy-light/80 dark:text-brand-grey/80">{person.period}</span>
              </div>
              <h3 className="pr-6 text-xl font-extrabold leading-tight text-brand-navy dark:text-brand-grey group-hover:text-brand-gold transition-colors">{person.name}</h3>
              <p className="mt-0.5 text-[10px] font-bold text-brand-navy-light/70 dark:text-brand-grey/60">{person.eng}</p>
              <span className="mt-2 text-[10px] font-black uppercase tracking-wider text-brand-gold inline-flex items-center gap-0.5">
                자세히 보기 <span className="transform group-hover:translate-x-0.5 transition-transform">→</span>
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function EraRow({ active, setRef, label }: RowSharedProps & { label: string }) {
  return (
    <div ref={setRef} className="relative pb-12 pl-[calc(var(--rail)+var(--gap))] sm:pb-16">
      {/* 전체 폭 점선 구분선 (뱃지 뒤) */}
      <div
        className={`absolute left-[var(--rail)] right-0 top-[18px] -translate-y-1/2 border-t border-dashed transition-colors duration-500 ${
          active ? "border-brand-gold/70" : "border-brand-gold/40"
        }`}
      />

      {/* 라인 위의 마름모 노드 — 점선/뱃지보다 위 z */}
      <motion.div
        animate={active ? { scale: 1.2 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 15 }}
        className={`absolute left-[var(--rail)] top-[18px] z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 transition-colors duration-500 ${
          active ? "border-white bg-[#9e6f48] shadow-[0_0_14px_4px_rgba(158,111,72,0.6)]" : "border-brand-gold/40 bg-brand-beige dark:bg-[#38261B]"
        }`}
      />

      {/* 뱃지 (좌측, 라인 옆) — 데스크탑 breakVariants.active와 100% 동일 */}
      <motion.span
        initial={{ borderColor: "rgba(158,111,72,0.25)", color: "rgba(158,111,72,0.7)", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
        animate={
          active
            ? { borderColor: "#9e6f48", color: "#9e6f48", boxShadow: "0 0 25px 5px rgba(158, 111, 72, 0.45), inset 0 0 8px rgba(158, 111, 72, 0.2)" }
            : { borderColor: "rgba(158,111,72,0.25)", color: "rgba(158,111,72,0.7)", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }
        }
        transition={{ type: "spring", stiffness: 120, damping: 12 }}
        data-glass
        className="relative z-10 inline-flex items-center gap-1.5 rounded-full border bg-brand-beige/80 px-3.5 py-1.5 text-[10px] font-bold tracking-widest shadow-sm ring-1 ring-inset ring-white/30 backdrop-blur-md dark:bg-[#38261B]/80 dark:ring-white/8 md:text-xs"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-gold" />
        {label}
      </motion.span>
    </div>
  );
}

function YearMarkRow({ active, setRef, label, note }: RowSharedProps & { label: string; note?: string }) {
  return (
    <div ref={setRef} className="relative pb-12 pl-[calc(var(--rail)+var(--gap))] sm:pb-16">
      {/* 좌측 거터: 연도 */}
      <div className="absolute left-0 top-[18px] flex w-[calc(var(--rail)-22px)] -translate-y-1/2 flex-col items-end pr-1 text-right leading-none">
        <span className={`text-[11px] font-bold tracking-wider transition-colors duration-500 sm:text-xs ${active ? "text-brand-gold" : "text-brand-navy-light/45 dark:text-brand-grey/45"}`}>
          A.D.
        </span>
        <span className={`mt-1 text-base font-extrabold tabular-nums transition-colors duration-500 sm:text-xl ${active ? "text-brand-gold dark:text-[#D4A05D]" : "text-brand-navy-light/55 dark:text-brand-grey/55"}`}>
          {label}
        </span>
      </div>

      {/* 노드 교차점 조명 */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute left-[var(--rail)] top-[18px] z-15 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5C26B]/40 blur-md shadow-[0_0_20px_6px_rgba(245,194,107,0.8)]"
      />

      {/* 라인 위의 노드 */}
      <motion.div
        animate={
          active
            ? { scale: 1.25, backgroundColor: "#FFFFFF", borderColor: "#E2B76D" }
            : { scale: 1, backgroundColor: "#071326", borderColor: "rgba(158,111,72,0.4)" }
        }
        transition={{ type: "spring", stiffness: 150, damping: 15 }}
        className={`absolute left-[var(--rail)] top-[18px] z-20 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[2.5px] transition-all duration-300 ${
          active
            ? "border-[#E2B76D] bg-white shadow-[0_0_14px_4px_rgba(255,255,255,1),0_0_20px_6px_rgba(245,194,107,0.8)]"
            : "border-brand-gold/50 bg-brand-beige dark:bg-[#38261B]"
        }`}
      >
        <div className={`rounded-full transition-all duration-300 ${active ? "h-1.5 w-1.5 bg-white shadow-[0_0_6px_rgba(255,255,255,1)]" : "h-0.5 w-0.5 bg-brand-gold/50"}`} />
      </motion.div>

      {/* 우측 부가 표기 (예: 현재) */}
      {note && (
        <span
          className={`absolute left-[calc(var(--rail)+var(--gap))] top-[18px] z-10 -translate-y-1/2 rounded-full border border-brand-gold/40 bg-brand-gold/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-brand-gold transition-opacity duration-500 ${
            active ? "opacity-100" : "opacity-60"
          }`}
        >
          {note}
        </span>
      )}
    </div>
  );
}

type MobileTimelineProps = {
  onPersonClick: (index: number) => void;
};

export default function MobileTimeline({ onPersonClick }: MobileTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const metricsRef = useRef<{ trackHeight: number; nodeYs: number[] }>({ trackHeight: 1, nodeYs: [] });

  const [activeFlags, setActiveFlags] = useState<boolean[]>(() => MOBILE_TIMELINE_ITEMS.map(() => false));

  // 스크롤에 연속적으로 연동되는 게이지: 섹션이 뷰포트를 지나가는 동안 0 → 1
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // 각 노드의 컨테이너 기준 세로 위치(px)를 측정한다.
  const measure = useCallback(() => {
    const c = containerRef.current;
    if (!c) return;
    const trackHeight = Math.max(1, c.clientHeight - TRACK_BOTTOM_PAD_PX - TRACK_TOP_PX);
    const nodeYs = MOBILE_TIMELINE_ITEMS.map((item, i) => {
      const el = itemRefs.current[i];
      const offset = item.type === "person" ? PERSON_NODE_OFFSET_PX : MARK_NODE_OFFSET_PX;
      return (el?.offsetTop ?? 0) + offset;
    });
    metricsRef.current = { trackHeight, nodeYs };
  }, []);

  // 게이지(채움선 끝)가 각 노드 좌표에 닿았는지로 활성화 여부를 계산한다.
  const recompute = useCallback(() => {
    const { trackHeight, nodeYs } = metricsRef.current;
    const fillTip = TRACK_TOP_PX + scrollYProgress.get() * trackHeight;
    setActiveFlags((prev) => {
      let changed = prev.length !== nodeYs.length;
      const next = nodeYs.map((y, i) => {
        const a = fillTip >= y - 4;
        if (a !== prev[i]) changed = true;
        return a;
      });
      return changed ? next : prev;
    });
  }, [scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", () => recompute());

  useEffect(() => {
    const onResize = () => {
      measure();
      recompute();
    };
    // 초기 측정은 레이아웃 확정 후(다음 프레임)에 수행
    const raf = requestAnimationFrame(onResize);
    const ro = new ResizeObserver(onResize);
    const el = containerRef.current;
    if (el) ro.observe(el);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [measure, recompute]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto max-w-2xl py-6 [--gap:16px] [--node-top:72px] [--rail:66px] sm:[--gap:26px] sm:[--rail:96px]"
    >
      {/* 세로 라인 트랙 (배경) — 첫 노드(연도 눈금) 지점부터 시작 */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-[var(--rail)] top-[calc(1.5rem+18px)] w-[5px] -translate-x-1/2 rounded-full bg-brand-gold/20"
      />
      {/* 세로 라인 채움 (스크롤 연속 동기화 게이지 — 이미지 48991.png와 동기화된 화사하게 빛나는 앰버 골드 빔) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
        className="absolute bottom-6 left-[var(--rail)] top-[calc(1.5rem+18px)] w-[5px] -translate-x-1/2 rounded-full bg-[#FFE5A3] shadow-[0_0_18px_5px_rgba(245,194,107,0.9)]"
      />

      {MOBILE_TIMELINE_ITEMS.map((item: LineageTimelineItem, idx) => {
        const setRef: SetRef = (el) => {
          itemRefs.current[idx] = el;
        };
        const active = activeFlags[idx] ?? false;

        if (item.type === "era") {
          return <EraRow key={`era-${item.badge.id}`} active={active} setRef={setRef} label={item.badge.label} />;
        }
        if (item.type === "yearmark") {
          return <YearMarkRow key={`mark-${item.mark.year}`} active={active} setRef={setRef} label={item.mark.label} note={item.mark.note} />;
        }
        return (
          <PersonRow
            key={item.person.name}
            active={active}
            setRef={setRef}
            person={item.person}
            personIndex={item.personIndex}
            onPersonClick={onPersonClick}
          />
        );
      })}
    </div>
  );
}
