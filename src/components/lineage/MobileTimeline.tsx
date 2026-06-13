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

const getJosa = (word: string, josa: '은/는' | '을/를') => {
  if (!word) return '';
  const lastChar = word.charCodeAt(word.length - 1);
  if (lastChar < 0xac00 || lastChar > 0xd7a3) return josa.split('/')[0]; // 한글이 아니면 기본값 반환
  const hasJongseong = (lastChar - 0xac00) % 28 > 0;
  
  if (josa === '은/는') return hasJongseong ? '은' : '는';
  if (josa === '을/를') return hasJongseong ? '을' : '를';
  return '';
};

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
  copiedProfile,
  handleCopyProfileText,
}: RowSharedProps & {
  person: TheologicalLineagePerson;
  copiedProfile: boolean;
  handleCopyProfileText: (person: TheologicalLineagePerson) => void;
}) {
  return (
    <div ref={setRef} className="relative pb-12 pl-[calc(var(--rail)+var(--gap))] sm:pb-16">
      {/* 좌측 거터: 출생연도 */}
      <div className="absolute left-0 top-[var(--node-top)] flex w-[calc(var(--rail)-22px)] -translate-y-1/2 flex-col items-end pr-1 text-right leading-none">
        <span className={`text-xs font-bold tracking-wider transition-colors duration-500 sm:text-sm ${active ? "text-brand-gold/90" : "text-brand-navy-light/45 dark:text-brand-grey/45"}`}>
          A.D.
        </span>
        <span className={`mt-1.5 text-lg font-extrabold tabular-nums transition-colors duration-500 sm:text-2xl ${active ? "text-brand-gold" : "text-brand-navy-light/55 dark:text-brand-grey/55"}`}>
          {person.birthYear}
        </span>
      </div>

      {/* 직선 가로 커넥터 (게이지가 좌표에 닿으면 색/길이 변화, 곡선 없음) — 노드보다 아래 z */}
      <motion.div
        animate={active ? { scaleX: 1, opacity: 0.9 } : { scaleX: 0.45, opacity: 0.4 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`absolute left-[var(--rail)] top-[var(--node-top)] z-10 h-[2px] w-[var(--gap)] origin-left -translate-y-1/2 rounded-full ${
          active ? "bg-brand-gold shadow-[0_0_8px_rgba(212,175,55,0.7)]" : "bg-brand-gold/30"
        }`}
      />

      {/* 라인 위의 노드 — 커넥터보다 위 z */}
      <motion.div
        animate={active ? { scale: 1.15, backgroundColor: "#9e6f48", borderColor: "#9e6f48" } : { scale: 1, backgroundColor: "#071326", borderColor: "rgba(158,111,72,0.4)" }}
        transition={{ type: "spring", stiffness: 150, damping: 15 }}
        className={`absolute left-[var(--rail)] top-[var(--node-top)] z-20 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border ${
          active ? "shadow-[0_0_14px_4px_rgba(158,111,72,0.6)]" : ""
        }`}
      >
        <div className="h-1.5 w-1.5 rounded-full bg-white" />
      </motion.div>

      {/* 신학자 카드 (풀 상세) */}
      <motion.div variants={cardMotionVariants} initial="inactive" animate={active ? "active" : "inactive"} className="relative">
        {/* 카드 뒤 글로우 — 활성화 전에는 빛 없음(opacity 0), 활성화 시 점등 */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute -inset-1 -z-10 rounded-[24px] bg-brand-gold/12 blur-xl"
        />

        <motion.div
          animate={
            active
              ? { borderColor: "rgba(158,111,72,0.5)", boxShadow: "0 0 20px 2px rgba(158,111,72,0.15)" }
              : { borderColor: "rgba(158,111,72,0.25)", boxShadow: "0 10px 30px rgba(0,0,0,0.12)" }
          }
          transition={{ duration: 0.5 }}
          className="group relative flex flex-col overflow-hidden rounded-2xl border bg-white dark:bg-[#4A3527]"
        >
          {/* 복사 버튼 */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleCopyProfileText(person);
            }}
            className="absolute right-3.5 top-3.5 z-10 flex items-center gap-1.5 rounded-full border-0 bg-black/40 px-3 py-1.5 text-xs font-bold text-white shadow-sm backdrop-blur-md transition-colors hover:bg-brand-gold"
          >
            {copiedProfile ? (
              <>
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                복사됨
              </>
            ) : (
              <>
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                복사
              </>
            )}
          </button>

          {/* 상단 이미지 및 기본 정보 */}
          <div className="flex flex-row gap-4 border-b border-brand-gold/10 bg-brand-beige/30 p-4 dark:bg-[#38261B]/60">
            <div className="relative h-32 w-28 shrink-0 overflow-hidden rounded-xl border border-brand-gold/20 bg-[#1F1712] shadow-sm">
              {person.portrait && (
                <Image src={person.portrait} alt={`${person.name} 초상`} fill sizes="112px" className="object-cover object-top" />
              )}
            </div>
            <div className="flex flex-col justify-center">
              <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-brand-gold/15 px-2.5 py-0.5 text-xs font-bold text-brand-gold">{person.stream}</span>
                <span className="font-mono text-xs font-extrabold text-brand-navy-light/80 dark:text-brand-grey/80">{person.period}</span>
              </div>
              <h3 className="pr-6 text-2xl font-extrabold leading-tight text-brand-navy dark:text-brand-grey">{person.name}</h3>
              <p className="mt-1 text-xs font-bold text-brand-navy-light/70 dark:text-brand-grey/60">{person.eng}</p>
            </div>
          </div>

          {/* 상세 정보 영역 */}
          <div className="flex flex-col gap-4.5 p-4.5">
            <div className="grid grid-cols-2 gap-3 border-b border-brand-gold/10 pb-3">
              <div>
                <span className="block text-[10px] font-black uppercase tracking-widest text-brand-gold">출생 지역</span>
                <span className="text-sm font-semibold text-brand-navy dark:text-brand-grey">{person.birthPlace}</span>
              </div>
              <div>
                <span className="block text-[10px] font-black uppercase tracking-widest text-brand-gold">주 활동지</span>
                <span className="text-sm font-semibold text-brand-navy dark:text-brand-grey">{person.activityPlace}</span>
              </div>
            </div>

            <div>
              <p className="text-base font-extrabold text-brand-navy dark:text-brand-grey break-keep">{person.influence}</p>
              <p className="mt-2 border-l-2 border-brand-gold/40 pl-2 text-sm font-medium text-brand-navy-light dark:text-brand-grey/90 break-keep">{person.relation}</p>
            </div>

            <div className="rounded-xl border-l-2 border-brand-gold/50 bg-brand-beige/50 p-3.5 dark:bg-brand-navy-light/20">
              <span className="mb-1 block text-xs font-black uppercase tracking-wider text-brand-gold">Theological Focus</span>
              <p className="text-[15px] font-medium leading-relaxed text-brand-navy dark:text-brand-grey break-keep">
                {person.name}{getJosa(person.name, '은/는')} 장로교 개혁주의 신학의 흐름 위에서 <strong>{person.influence}</strong>{getJosa(person.influence, '을/를')} 정초하여 후대에 지대한 공헌을 하였으며, <strong>{person.relation}</strong>의 밀접한 신학적 계보를 잇고 있습니다.
              </p>
            </div>

            <div>
              <span className="mb-1 block text-xs font-black uppercase tracking-wider text-brand-gold">주요 저서 (Books)</span>
              <div className="flex items-start gap-1.5 rounded-lg bg-brand-beige/20 p-2.5 dark:bg-brand-navy-light/10">
                <span className="mt-0.5 text-xs text-brand-gold">📖</span>
                <p className="text-sm font-bold leading-snug text-brand-navy-light/95 dark:text-brand-grey/90 break-keep">
                  {person.keyWorks}
                </p>
              </div>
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
          active ? "border-brand-gold/55" : "border-brand-gold/25"
        }`}
      />

      {/* 라인 위의 마름모 노드 — 점선/뱃지보다 위 z */}
      <motion.div
        animate={active ? { scale: 1.1 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 15 }}
        className={`absolute left-[var(--rail)] top-[18px] z-20 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border transition-colors duration-500 ${
          active ? "border-brand-gold bg-brand-gold shadow-[0_0_10px_3px_rgba(158,111,72,0.5)]" : "border-brand-gold/40 bg-brand-beige dark:bg-[#38261B]"
        }`}
      />

      {/* 뱃지 (좌측, 라인 옆) — 활성화 시 점등 */}
      <motion.span
        initial={{ borderColor: "rgba(158,111,72,0.25)", color: "rgba(158,111,72,0.7)", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
        animate={
          active
            ? { borderColor: "#9e6f48", color: "#9e6f48", boxShadow: "0 0 22px 4px rgba(158,111,72,0.4)" }
            : { borderColor: "rgba(158,111,72,0.25)", color: "rgba(158,111,72,0.7)", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }
        }
        transition={{ type: "spring", stiffness: 120, damping: 12 }}
        className="relative z-10 inline-flex items-center gap-1.5 rounded-full border bg-brand-beige px-3.5 py-1.5 text-[10px] font-bold tracking-widest shadow-sm dark:bg-[#38261B] md:text-xs"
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
        <span className={`text-[11px] font-bold tracking-wider transition-colors duration-500 sm:text-xs ${active ? "text-brand-gold/90" : "text-brand-navy-light/45 dark:text-brand-grey/45"}`}>
          A.D.
        </span>
        <span className={`mt-1 text-base font-extrabold tabular-nums transition-colors duration-500 sm:text-xl ${active ? "text-brand-gold" : "text-brand-navy-light/55 dark:text-brand-grey/55"}`}>
          {label}
        </span>
      </div>

      {/* 라인 위의 노드 */}
      <motion.div
        animate={active ? { scale: 1.1 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 15 }}
        className={`absolute left-[var(--rail)] top-[18px] z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors duration-500 ${
          active ? "border-brand-gold bg-brand-gold shadow-[0_0_10px_3px_rgba(158,111,72,0.5)]" : "border-brand-gold/50 bg-brand-beige dark:bg-[#38261B]"
        }`}
      />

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
  copiedProfile: boolean;
  handleCopyProfileText: (person: TheologicalLineagePerson) => void;
};

export default function MobileTimeline({ copiedProfile, handleCopyProfileText }: MobileTimelineProps) {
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
        className="absolute bottom-6 left-[var(--rail)] top-[calc(1.5rem+18px)] w-[3px] -translate-x-1/2 rounded-full bg-brand-gold/12"
      />
      {/* 세로 라인 채움 (스크롤 연속 동기화 게이지) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
        className="absolute bottom-6 left-[var(--rail)] top-[calc(1.5rem+18px)] w-[3px] -translate-x-1/2 rounded-full bg-brand-gold shadow-[0_0_15px_rgba(212,175,55,0.7)]"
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
            copiedProfile={copiedProfile}
            handleCopyProfileText={handleCopyProfileText}
          />
        );
      })}
    </div>
  );
}
