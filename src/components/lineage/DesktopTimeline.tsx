"use client";

// 믿음의 선조들 - 데스크탑(≥1250px) 전용 연표.
// 기존 about/page.tsx 의 데스크탑 연표 로직을 동작 변경 없이 그대로 이전한 것이다.
// 부모(TheologicalLineageSection)가 1250px 이상에서만 마운트하므로 isDesktop 은 항상 true.
// (내부 분기는 원본을 보존하기 위해 그대로 둔다 — 데스크탑 경로로만 평가된다.)

import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import {
  THEOLOGICAL_LINEAGE,
  LINEAGE_ERA_MARKS,
  getYearY,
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

const nodeVariants = {
  inactive: {
    scale: 0.8,
    borderColor: "rgba(158, 111, 72, 0.4)",
    boxShadow: "0 0 0 0px rgba(158,111,72,0)",
    backgroundColor: "#071326",
  },
  active: {
    scale: 1.25,
    borderColor: "#9e6f48",
    boxShadow: "0 0 14px 4px rgba(158, 111, 72, 0.6)",
    backgroundColor: "#9e6f48",
    transition: { type: "spring" as const, stiffness: 150, damping: 15 },
  },
};

const pathVariants = {
  inactive: {
    pathLength: 0,
    strokeDasharray: "4 4",
    opacity: 0.15,
    strokeWidth: 1.5,
  },
  active: {
    pathLength: 1,
    strokeDasharray: "0 0",
    opacity: 0.8,
    strokeWidth: 2,
    transition: {
      pathLength: { duration: 0.6, ease: "easeOut" as const },
      strokeDasharray: { duration: 0.3 },
      strokeWidth: { duration: 0.3 },
      opacity: { duration: 0.3 },
    },
  },
  hovered: {
    pathLength: 1,
    strokeDasharray: "0 0",
    opacity: 1,
    strokeWidth: 3.5,
    transition: {
      strokeWidth: { duration: 0.2, ease: "easeOut" as const },
      opacity: { duration: 0.2 },
    },
  },
  dimmed: {
    pathLength: 0,
    strokeDasharray: "4 4",
    opacity: 0,
    strokeWidth: 1.5,
    transition: { duration: 0.3 },
  },
};

const cardVariants = {
  inactive: {
    opacity: 0.35,
    scale: 0.95,
    y: 20,
    filter: "blur(2px)",
    borderColor: "rgba(158,111,72,0.15)",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
  },
  active: {
    opacity: 1,
    scale: 1.0,
    y: 0,
    filter: "blur(0px)",
    borderColor: "rgba(158,111,72,0.58)",
    boxShadow: "0 0 40px 5px rgba(158, 111, 72, 0.25)",
    transition: {
      duration: 0.5,
      ease: [0.25, 1, 0.5, 1] as const,
    },
  },
};

const breakVariants = {
  inactive: {
    opacity: 1,
    scale: 1.0,
    borderColor: "rgba(158, 111, 72, 0.25)",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
    color: "rgba(158, 111, 72, 0.7)",
  },
  active: {
    opacity: 1,
    scale: 1.06,
    borderColor: "#9e6f48",
    color: "#9e6f48",
    boxShadow: "0 0 25px 5px rgba(158, 111, 72, 0.45), inset 0 0 8px rgba(158, 111, 72, 0.2)",
    transition: { type: "spring" as const, stiffness: 120, damping: 12 },
  },
};

const breakLineVariants = {
  inactive: { scaleX: 0.8, opacity: 0.3 },
  active: { scaleX: 1.0, opacity: 0.8, transition: { duration: 0.5, ease: "easeOut" as const } },
};

type DesktopTimelineProps = {
  copiedProfile: boolean;
  handleCopyProfileText: (person: TheologicalLineagePerson) => void;
};

export default function DesktopTimeline({ copiedProfile, handleCopyProfileText }: DesktopTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1152);

  // 부모가 1250px 이상에서만 이 컴포넌트를 마운트한다.
  const isDesktop = true;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end 72%"],
  });

  const timelineScaleY = scrollYProgress;

  const [isBreakActive, setIsBreakActive] = useState(false);
  const [isBreakHovered, setIsBreakHovered] = useState(false);
  const [isReformationActive, setIsReformationActive] = useState(false);
  const [isReformationHovered, setIsReformationHovered] = useState(false);
  const [isGwangbokActive, setIsGwangbokActive] = useState(false);
  const [isGwangbokHovered, setIsGwangbokHovered] = useState(false);
  const [isFoundationActive, setIsFoundationActive] = useState(false);
  const [isFoundationHovered, setIsFoundationHovered] = useState(false);
  const [activeLineage, setActiveLineage] = useState<boolean[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mouseOverIndex, setMouseOverIndex] = useState<number | null>(null);

  const originalScrollY = useRef<number | null>(null);
  const hoverMousePos = useRef<{ x: number; y: number } | null>(null);
  const isAutoScrolling = useRef(false);
  const containerHeightRef = useRef<number>(4000);
  const totalHeightRef = useRef<number>(4000);

  useEffect(() => {
    // 원본 데스크탑 로직 보존 (마운트 시 1회 초기화) — 거동 변경 없음
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveLineage(new Array(THEOLOGICAL_LINEAGE.length).fill(false));
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isAutoScrolling.current) return;
    const triggerOffset = 0.005;
    const th = totalHeightRef.current;
    const ch = containerHeightRef.current;
    const targetRatio = getYearY(1000, th) / ch;
    setIsBreakActive(latest >= targetRatio - triggerOffset);

    const targetRatio1517 = getYearY(1517, th) / ch;
    setIsReformationActive(latest >= targetRatio1517 - triggerOffset);

    const targetRatio1945 = getYearY(1945, th) / ch;
    setIsGwangbokActive(latest >= targetRatio1945 - triggerOffset);

    const targetRatio1948 = getYearY(1948, th) / ch;
    setIsFoundationActive(latest >= targetRatio1948 - triggerOffset);

    const newActive = THEOLOGICAL_LINEAGE.map((person) => {
      const targetRatio = getYearY(person.birthYear, th) / ch;
      return latest >= targetRatio - triggerOffset;
    });

    setActiveLineage((prev) => {
      if (prev.length === 0) return newActive;
      const isChanged = prev.some((val, idx) => val !== newActive[idx]);
      return isChanged ? newActive : prev;
    });
  });

  useEffect(() => {
    if (hoveredIndex !== null && activeLineage.length > 0 && !activeLineage[hoveredIndex]) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHoveredIndex(null);
    }
  }, [activeLineage, hoveredIndex]);

  // 활성화(클릭/선택)된 상태에서 사용자가 스크롤하면 활성화 자동 해제
  useEffect(() => {
    if (hoveredIndex === null) return;

    const handleScroll = () => {
      // 클릭 시 수행되는 자동 포커스 스크롤 애니메이션 중일 때는 해제되지 않도록 보호
      if (isAutoScrolling.current) return;
      setHoveredIndex(null);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hoveredIndex]);

  useEffect(() => {
    if (!containerRef.current) return;
    const updateWidth = () => {
      setContainerWidth(containerRef.current?.offsetWidth || 1152);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const cardHeight = isDesktop ? 340 : 580;
  const totalHeight = isDesktop ? 4000 : 7500;
  const gap = isDesktop ? 60 : 30;

  const cardPositions: number[] = [];
  let lastLeftY = 60;
  let lastRightY = 60;
  let lastMobileY = 60;

  THEOLOGICAL_LINEAGE.forEach((person, index) => {
    const cardCenterYOffset = isDesktop ? 130 : 115;
    let idealY = getYearY(person.birthYear, totalHeight) - cardCenterYOffset;

    // 특정 인물 위치 강제 조정 (호버 포커스 및 곡선 제어용)
    if (person.name === "프란시스 튜레틴") {
      idealY += 80; // 카드를 아래로 내려서 곡선이 아래쪽으로 부드럽게 향하게 함
    }
    if (person.name === "베자") {
      idealY += 75; // 베자 카드를 조금더 밑으로 내려서 ㄱ, ㄴ 형태의 꺾임선이 자연스럽게 연출되도록 합니다.
    }
    if (person.name === "폴라누스") {
      idealY += 75; // 폴라누스도 베자 밑으로 꺾이는 곡선 연출
    }
    if (person.name === "핫지") {
      idealY -= 120; // 핫지의 카드를 위쪽으로 올려서 곡선이 위쪽으로 꺾이게 함
    }
    if (person.name === "워필드") {
      idealY += 100; // 워필드의 카드를 아래쪽으로 내려서 곡선이 살짝 아래쪽으로 꺾이게 함
    }
    if (["메이첸", "반틸", "박형룡 박사", "박윤선 박사", "조석만 박사"].includes(person.name)) {
      idealY -= isDesktop ? 800 : 200; // 오프셋을 강력하게 주어 앞 사람 카드 쪽으로 위로 확 당김 (모바일은 덜 당김)
    }

    let y = idealY;
    if (isDesktop) {
      let effectiveIndex = index;
      if (person.birthYear >= 1561 && person.name !== "폴라누스") effectiveIndex = index - 1;
      let isLeft = effectiveIndex % 2 === 0;
      if (person.name === "폴라누스") isLeft = false;
      // 1800년대 이전은 예전 코드로 복구하여 넉넉하게, 이후는 260으로 타이트하게 설정
      let gapLimit = person.birthYear >= 1800 ? 260 : cardHeight + 40;

      if (person.name === "박형룡 박사") {
        gapLimit = 300; // 메이첸과 간격을 약간만 더 넓힘
      }

      if (isLeft) {
        y = Math.max(idealY, lastLeftY === 60 ? 60 : lastLeftY + gapLimit);
        lastLeftY = y;
      } else {
        y = Math.max(idealY, lastRightY === 60 ? 60 : lastRightY + gapLimit);
        lastRightY = y;
      }
    } else {
      // 모바일도 마찬가지로 분기 적용하되, 풀 카드가 되므로 간격을 훨씬 넓힘
      let gapLimit = person.birthYear >= 1800 ? 550 : cardHeight + 60;

      if (person.name === "박형룡 박사") {
        gapLimit = 580; // 모바일에서도 이전 카드와 여유를 살짝만 둠
      }

      y = Math.max(idealY, lastMobileY === 60 ? 60 : lastMobileY + gapLimit);
      lastMobileY = y;
    }
    cardPositions.push(y);
  });

  const maxLastY = isDesktop ? Math.max(lastLeftY, lastRightY) : lastMobileY;
  const containerHeight = Math.max(totalHeight, maxLastY + cardHeight);

  // 원본 데스크탑 로직 보존: useMotionValueEvent 콜백이 최신 값을 읽도록 렌더 시 동기화한다.
  /* eslint-disable react-hooks/refs */
  containerHeightRef.current = containerHeight;
  totalHeightRef.current = totalHeight;
  /* eslint-enable react-hooks/refs */

  const handleClick = (index: number, e: React.MouseEvent) => {
    // 아직 활성화되지 않은 신학자를 클릭한 경우, 해당 신학자까지 활성화 처리
    if (!activeLineage[index]) {
      setActiveLineage((prev) => {
        const nextActive = [...prev];
        for (let i = 0; i <= index; i++) {
          nextActive[i] = true;
        }
        return nextActive;
      });
    }

    setHoveredIndex(index);
    originalScrollY.current = window.scrollY;
    hoverMousePos.current = { x: e.clientX, y: e.clientY };

    if (containerRef.current) {
      const absoluteTop = containerRef.current.getBoundingClientRect().top + window.scrollY;

      // 신학자 카드의 중심이 화면 중앙에 오도록 스크롤 위치 계산
      const cardCenterY = absoluteTop + cardPositions[index] + (cardHeight / 2);
      let scrollTargetY = cardCenterY - window.innerHeight / 2;

      const person = THEOLOGICAL_LINEAGE[index];
      if (person.name === "핫지" || person.name === "워필드") {
        // 핫지, 워필드를 클릭했을 때는 화면을 더 아래로 스크롤하여 연표 끝이 잘 보이도록 조정 (카드는 위로 올라감)
        scrollTargetY += 200;
      } else if (person.name === "칼빈") {
        scrollTargetY += 150; // 아래쪽으로 포커싱
      } else if (person.name === "낙스") {
        scrollTargetY += 80; // 살짝 아래쪽으로 포커싱
      } else if (person.name === "카이퍼") {
        scrollTargetY += 200; // 화면을 더 넉넉히 아래로 내려서 포커싱
      } else if (person.name === "바빙크") {
        scrollTargetY += 50; // 살짝 아래쪽으로 포커싱
      } else if (person.name === "벌콥") {
        scrollTargetY += 250; // 많이 아래쪽으로 포커싱
      } else if (person.name === "반 틸") {
        scrollTargetY += 230; // 약간만 더 아래쪽으로 포커싱 (기존 200)
      } else if (person.name === "박형룡 박사") {
        scrollTargetY -= 80; // 조금 위쪽으로 포커싱
      } else if (person.name === "조석만 박사") {
        scrollTargetY -= 80; // 살짝 위쪽으로 포커싱
      }

      isAutoScrolling.current = true;
      window.scrollTo({ top: scrollTargetY, behavior: "smooth" });
      setTimeout(() => { isAutoScrolling.current = false; }, 1000);
    }
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    originalScrollY.current = null;
  };

  // 컨테이너 전체 높이를 기준으로 선이 채워지도록 하여 스크롤과 완벽하게 동기화합니다.
  const timelineMaxHeight = containerHeight;
  const timelineHeight = useTransform(timelineScaleY, [0, 1], [0, timelineMaxHeight]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto max-w-6xl"
      style={{ height: `${containerHeight}px` }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: hoveredIndex !== null ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none fixed inset-0 z-[60] bg-[#0c0502]/60 backdrop-blur-[1px]"
      />
      {hoveredIndex !== null && (
        <div
          className="fixed inset-0 z-[65] cursor-default"
          onClick={handleMouseLeave}
        />
      )}
      <div
        aria-hidden="true"
        className={`absolute z-0 w-2 rounded-full bg-brand-gold/15 backdrop-blur-sm border border-white/20 shadow-[0_0_15px_rgba(212,175,55,0.15)] ${
          isDesktop ? "left-1/2 -translate-x-1/2" : "left-6 -translate-x-1/2"
        }`}
        style={{ top: "0px", height: `${timelineMaxHeight}px` }}
      />
      {/* 기본 스크롤 진행 세로 축 줄 */}
      <motion.div
        aria-hidden="true"
        style={{ height: timelineHeight }}
        className={`absolute z-0 w-2.5 origin-top rounded-full backdrop-blur-md border border-white/70 dark:border-white/30 transition-[background-color,box-shadow] duration-500 ${
          isDesktop ? "left-1/2 -translate-x-1/2" : "left-6 -translate-x-1/2"
        } bg-gradient-to-b from-brand-gold via-amber-200 to-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.8),0_0_35px_rgba(255,255,255,0.5)]`}
      />

      {/* ⭐ [선택된 신학자 전용] 출생년도(birthYear) ~ 사망년도(deathYear) 생애 구간만 정확히 핀포인트 발광하는 세로관 */}
      {hoveredIndex !== null && (() => {
        const person = THEOLOGICAL_LINEAGE[hoveredIndex];
        if (!person) return null;
        const startY = getYearY(person.birthYear, totalHeight);
        const endY = getYearY(person.deathYear, totalHeight);
        const lifespanHeight = Math.max(endY - startY, 40);

        return (
          <motion.div
            key={`lifespan-glow-${person.name}`}
            initial={{ opacity: 0, scaleY: 0.8 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            aria-hidden="true"
            style={{
              top: `${startY}px`,
              height: `${lifespanHeight}px`,
              zIndex: 70,
            }}
            className={`absolute origin-top rounded-full backdrop-blur-md w-3.5 bg-gradient-to-b from-[#FFA834] via-[#FFFFFF] to-[#FFA834] border-2 border-white shadow-[0_0_30px_rgba(255,168,52,1),0_0_50px_rgba(255,255,255,0.95)] ${
              isDesktop ? "left-1/2 -translate-x-1/2" : "left-6 -translate-x-1/2"
            }`}
          />
        );
      })()}

      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: hoveredIndex !== null ? 75 : 10 }}
      >
        {THEOLOGICAL_LINEAGE.map((person, index) => {
          let effectiveIndex = index;
          if (person.birthYear >= 1561 && person.name !== "폴라누스") effectiveIndex = index - 1;
          let isLeft = effectiveIndex % 2 === 0;
          if (person.name === "폴라누스") isLeft = false;

          const nodeY = getYearY(person.birthYear, totalHeight);
          const cardY = cardPositions[index];
          const cardCenterY = isDesktop ? 130 : 115;
          const absoluteCardCenterY = cardY + cardCenterY;

          let startX = 0;
          let endX = 0;

          if (isDesktop) {
            startX = containerWidth / 2;
            let cPercent = 0;
            if (person.birthYear >= 1800) {
              cPercent = Math.floor(effectiveIndex / 2) % 2 === 0 ? 3 : -1;
            }
            if (person.name === "박형룡 박사") {
              cPercent = -2; // 박형룡 박사의 카드는 더 바깥으로 뺌
            } else if (person.name === "조석만 박사") {
              cPercent = 0; // 조석만 박사의 카드도 바깥으로 이동
            }
            // 카드의 폭이 32%이지만, 선이 확실히 닿도록 약간 안쪽(30%)까지 그어줌
            const cardEdgePercent = cPercent + 30;
            endX = isLeft ? containerWidth * (cardEdgePercent / 100) : containerWidth * ((100 - cardEdgePercent) / 100);
          } else {
            startX = 24;
            endX = 24 + gap;
          }

          let absolutePath = "";
          const r = isDesktop ? 24 : 8;
          const targetY = absoluteCardCenterY;

          // 기본적으로 중앙 부근에서 꺾이도록 함
          let baseMidX = (startX + endX) / 2;
          let minSafeDist = isDesktop ? 140 : 12;

          if (person.name === "조석만 박사") {
            // 조석만 박사님 선만 유독 가로로 너무 길게 나가는 것을 방지하기 위해 일찍 세로로 꺾이도록 예외 처리
            baseMidX = startX + (endX - startX) * 0.45;
            minSafeDist = isDesktop ? 90 : 12;
          }

          const verticalOffset = isDesktop
            ? (isLeft ? -12 - (index * 2) : 12 + (index * 2))
            : 0;
          const midX = baseMidX + verticalOffset;
          const isUp = targetY > nodeY;

          if (Math.abs(targetY - nodeY) > r * 2) {
            const toMidDir = midX > startX ? 1 : -1;
            const toEndDir = endX > midX ? 1 : -1;

            let safeMidX = midX;
            if (isLeft && startX - safeMidX < minSafeDist) {
              safeMidX = startX - minSafeDist;
            } else if (!isLeft && safeMidX - startX < minSafeDist) {
              safeMidX = startX + minSafeDist;
            }

            const turnY1 = nodeY + (isUp ? r : -r);
            const turnY2 = targetY - (isUp ? r : -r);

            absolutePath = `
              M ${startX} ${nodeY}
              H ${safeMidX - toMidDir * r}
              Q ${safeMidX} ${nodeY}, ${safeMidX} ${turnY1}
              V ${turnY2}
              Q ${safeMidX} ${targetY}, ${safeMidX + toEndDir * r} ${targetY}
              H ${endX}
            `.trim().replace(/\s+/g, " ");
          } else {
            if (Math.abs(targetY - nodeY) < 1) {
              absolutePath = `M ${startX} ${nodeY} H ${endX} l 0 0.01`;
            } else {
              const minSafeDist = isDesktop ? 140 : 12;
              const curveStartX = isLeft ? startX - minSafeDist : startX + minSafeDist;
              const curveMidX = isLeft ? Math.min(midX, curveStartX - 10) : Math.max(midX, curveStartX + 10);

              absolutePath = `M ${startX} ${nodeY} H ${curveStartX} C ${curveMidX} ${nodeY}, ${curveMidX} ${targetY}, ${endX} ${targetY}`;
            }
          }

          const isActive = activeLineage[index] || false;

          return (
            <g
              key={`path-group-${person.name}`}
              className="pointer-events-auto cursor-pointer"
              onMouseEnter={() => setMouseOverIndex(index)}
              onMouseLeave={() => setMouseOverIndex(null)}
              onClick={(e) => handleClick(index, e)}
            >
              {/* 클릭/선택 모드 조건부 투명도 계산 */}
              {(() => {
                const isAnySelected = hoveredIndex !== null;
                const isThisSelected = hoveredIndex === index;
                const isThisHovered = mouseOverIndex === index;

                // 클릭되어 있을 때는 오직 내 라인만 1.0, 타 라인은 0.04 소등
                const baseOpacity = isAnySelected
                  ? (isThisSelected ? 1.0 : 0.04)
                  : (isThisHovered ? 1.0 : (isActive ? 0.7 : 0.12));

                return (
                  <>
                    {/* 0. 투명 클릭/호버 팽창 히트박스 영역 (Hitbox - 24px) */}
                    <path
                      d={absolutePath}
                      fill="none"
                      stroke="transparent"
                      strokeWidth={24}
                      strokeLinecap="round"
                    />

                    {/* 1. ⭐ [오직 선택/호버 활성화 될 때만 켜지는] 앰버-골드 빛 아우라 발광 레이어 (Radiant Glow) */}
                    <path
                      d={absolutePath}
                      fill="none"
                      strokeWidth={9.5}
                      strokeLinecap="round"
                      className="transition-all duration-300 stroke-[#FFA834] dark:stroke-[#F5D089] drop-shadow-[0_0_24px_rgba(255,168,52,1)] dark:drop-shadow-[0_0_18px_rgba(245,208,137,0.85)]"
                      style={{
                        opacity: (isThisSelected || isThisHovered) ? 1.0 : 0,
                      }}
                    />

                    {/* 2. 외곽 맑은 샴페인 백색 림 관 (Outer Glass Rim - 이미지 31768.png 원본 림) */}
                    <path
                      d={absolutePath}
                      fill="none"
                      strokeWidth={5.5}
                      strokeLinecap="round"
                      className="transition-all duration-300 stroke-white/95 dark:stroke-white/70 drop-shadow-[0_1px_4px_rgba(0,0,0,0.15)]"
                      style={{
                        opacity: baseOpacity,
                      }}
                    />

                    {/* 3. 중심 영롱한 카라멜 앰버 코어 (Caramel Amber Core - 이미지 31768.png 세로축과 100% 동일 원본 코어!) */}
                    <path
                      d={absolutePath}
                      fill="none"
                      strokeWidth={3.8}
                      strokeLinecap="round"
                      className="transition-all duration-300 stroke-[#B87B4B] dark:stroke-[#D4A05D] drop-shadow-[0_0_8px_rgba(184,123,75,0.6)]"
                      style={{
                        opacity: isAnySelected
                          ? (isThisSelected ? 1.0 : 0.03)
                          : (isThisHovered ? 1.0 : (isActive ? 0.9 : 0.08)),
                      }}
                    />

                    {/* 4. ⭐ [오직 선택/호버 활성화 될 때만 켜지는] 정중앙 퓨어 화이트 코어 빔 (White Core Beam) */}
                    <path
                      d={absolutePath}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      className="transition-all duration-300 drop-shadow-[0_0_12px_rgba(255,255,255,1)]"
                      style={{
                        opacity: (isThisSelected || isThisHovered) ? 1.0 : 0,
                      }}
                    />
                  </>
                );
              })()}
            </g>
          );
        })}
      </svg>

      {LINEAGE_ERA_MARKS.map((year) => {
        const y = getYearY(year, totalHeight);

        if (year === 1000) {
          return (
            <motion.div
              key={year}
              animate={isBreakActive || isBreakHovered ? "active" : "inactive"}
              className="absolute flex items-center justify-center z-20 -translate-y-1/2 w-full pointer-events-none"
              style={{ top: `${y}px` }}
            >
              <div className="w-full max-w-lg flex items-center justify-center relative">
                <motion.div
                  variants={breakLineVariants}
                  className="absolute inset-x-0 border-t border-dashed border-brand-gold/40 origin-center"
                />
                <motion.span
                  variants={breakVariants}
                  onMouseEnter={() => setIsBreakHovered(true)}
                  onMouseLeave={() => setIsBreakHovered(false)}
                  data-glass="sm" className="relative z-10 bg-white/55 dark:bg-[#38261B]/80 ring-1 ring-inset ring-white/40 dark:ring-white/12 backdrop-blur-xl backdrop-saturate-150 px-3.5 py-1.5 text-[10px] md:text-xs font-bold tracking-widest border border-white/70 dark:border-white/20 rounded-full flex items-center gap-1.5 shadow-md pointer-events-auto transition-all duration-300 cursor-pointer text-brand-navy dark:text-brand-grey"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                  A.D. 500 - 1500 중세 암흑기
                </motion.span>
              </div>
            </motion.div>
          );
        }

        if (year === 1517) {
          return (
            <motion.div
              key={year}
              animate={isReformationActive || isReformationHovered ? "active" : "inactive"}
              className="absolute flex items-center justify-center z-20 -translate-y-1/2 w-full pointer-events-none"
              style={{ top: `${y}px` }}
            >
              <div className="w-full max-w-lg flex items-center justify-center relative">
                <motion.div
                  variants={breakLineVariants}
                  className="absolute inset-x-0 border-t border-dashed border-brand-gold/40 origin-center"
                />
                <motion.span
                  variants={breakVariants}
                  onMouseEnter={() => setIsReformationHovered(true)}
                  onMouseLeave={() => setIsReformationHovered(false)}
                  data-glass="sm" className="relative z-10 bg-white/55 dark:bg-[#38261B]/80 ring-1 ring-inset ring-white/40 dark:ring-white/12 backdrop-blur-xl backdrop-saturate-150 px-3.5 py-1.5 text-[10px] md:text-xs font-bold tracking-widest border border-white/70 dark:border-white/20 rounded-full flex items-center gap-1.5 shadow-md pointer-events-auto transition-all duration-300 cursor-pointer text-brand-navy dark:text-brand-grey"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                  A.D. 1517 종교개혁
                </motion.span>
              </div>
            </motion.div>
          );
        }

        if (year === 1945) {
          return (
            <motion.div
              key={year}
              animate={isGwangbokActive || isGwangbokHovered ? "active" : "inactive"}
              className="absolute flex items-center justify-center z-20 -translate-y-1/2 w-full pointer-events-none"
              style={{ top: `${y}px` }}
            >
              <div className="w-full max-w-lg flex items-center justify-center relative">
                <motion.span
                  variants={breakVariants}
                  onMouseEnter={() => setIsGwangbokHovered(true)}
                  onMouseLeave={() => setIsGwangbokHovered(false)}
                  data-glass="sm" className="relative z-10 bg-white/55 dark:bg-[#38261B]/80 ring-1 ring-inset ring-white/40 dark:ring-white/12 backdrop-blur-xl backdrop-saturate-150 w-[140px] py-1 text-[10px] md:text-[11px] font-bold tracking-widest border border-white/70 dark:border-white/20 rounded-full flex items-center justify-center gap-1.5 shadow-md pointer-events-auto transition-all duration-300 cursor-pointer text-center text-brand-navy dark:text-brand-grey"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                  A.D. 1945 광복
                </motion.span>
              </div>
            </motion.div>
          );
        }

        if (year === 1948) {
          return (
            <motion.div
              key={year}
              animate={isFoundationActive || isFoundationHovered ? "active" : "inactive"}
              className="absolute flex items-center justify-center z-20 -translate-y-1/2 w-full pointer-events-none"
              style={{ top: `${y}px` }}
            >
              <div className="w-full max-w-lg flex items-center justify-center relative">
                <motion.span
                  variants={breakVariants}
                  onMouseEnter={() => setIsFoundationHovered(true)}
                  onMouseLeave={() => setIsFoundationHovered(false)}
                  data-glass="sm" className="relative z-10 bg-white/55 dark:bg-[#38261B]/80 ring-1 ring-inset ring-white/40 dark:ring-white/12 backdrop-blur-xl backdrop-saturate-150 w-[180px] py-1 text-[10px] md:text-[11px] font-bold tracking-widest border border-white/70 dark:border-white/20 rounded-full flex items-center justify-center gap-1.5 shadow-md pointer-events-auto transition-all duration-300 cursor-pointer text-center text-brand-navy dark:text-brand-grey"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                  A.D. 1948 대한민국 건국
                </motion.span>
              </div>
            </motion.div>
          );
        }

        return (
          <div
            key={year}
            className={`absolute flex items-center z-10 -translate-y-1/2 ${
              isDesktop ? "left-1/2 -translate-x-1/2" : "left-6 -translate-x-1/2"
            }`}
            style={{ top: `${y}px` }}
          >
            <div className="w-3.5 h-3.5 rounded-full border border-brand-gold/60 dark:border-brand-gold/40 bg-[#2A1B12] dark:bg-[#1A110B] backdrop-blur-md shadow-[0_2px_8px_rgba(0,0,0,0.35)] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-gold shadow-[0_0_6px_rgba(212,160,93,0.85)]" />
            </div>
            <span data-glass="sm" className="absolute left-6 font-semibold text-xs tracking-wide text-brand-navy dark:text-brand-grey whitespace-nowrap bg-white/60 dark:bg-[#38261B]/85 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/50 dark:border-white/20 shadow-sm">
              A.D. {year === 2026 ? "2026 (현재)" : year}
            </span>
          </div>
        );
      })}

      {THEOLOGICAL_LINEAGE.map((person, index) => {
        let effectiveIndex = index;
        if (person.birthYear >= 1561 && person.name !== "폴라누스") effectiveIndex = index - 1;
        let isLeft = effectiveIndex % 2 === 0;
        if (person.name === "폴라누스") isLeft = false;

        const nodeY = getYearY(person.birthYear, totalHeight);
        const cardY = cardPositions[index];
        const portraitTone = index % 5;
        const isActive = activeLineage[index] || false;

        let startX = 0;
        if (isDesktop) {
          startX = containerWidth / 2;
        } else {
          startX = 24;
        }

        return (
          <div
            key={person.name}
            className="absolute left-0 w-full pointer-events-none"
            style={{
              top: "0px",
              height: `${totalHeight}px`,
              zIndex: hoveredIndex !== null ? (hoveredIndex === index ? 80 : 10) : 10,
            }}
          >
              {(() => {
                const isAnySelected = hoveredIndex !== null;
                const isThisSelected = hoveredIndex === index;
                const isThisHovered = mouseOverIndex === index;
                const isNodeLit = isAnySelected ? isThisSelected : (isThisHovered || isActive);

                return (
                  <motion.div
                    variants={nodeVariants}
                    animate={isNodeLit ? "active" : "inactive"}
                    onClick={(e) => handleClick(index, e)}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-auto flex items-center justify-center cursor-pointer transition-all duration-300 ${
                      isNodeLit
                        ? "border-2 border-white/80 dark:border-white/40 bg-gradient-to-br from-brand-gold/90 via-amber-300/80 to-brand-gold/60 backdrop-blur-xl backdrop-saturate-150 shadow-[0_0_20px_rgba(212,175,55,0.85),0_0_30px_rgba(255,255,255,0.5)] opacity-100 scale-100"
                        : "border border-white/20 bg-[#2A1B12] dark:bg-[#170E09] shadow-none opacity-30 scale-90"
                    }`}
                    style={{
                      left: `${startX}px`,
                      top: `${nodeY}px`,
                      width: isDesktop ? "16px" : "13px",
                      height: isDesktop ? "16px" : "13px",
                      opacity: isAnySelected ? (isThisSelected ? 1 : 0.08) : (isThisHovered ? 1 : (isActive ? 1 : 0.35)),
                      zIndex: isThisSelected ? 40 : 10,
                    }}
                    title={`${person.name} 탄생 (${person.birthYear}년)`}
                  >
                    {/* 활성화 시에만 퓨어 화이트 펄 도트 온 / 비활성화 시 앰버 오프 도트 */}
                    <div className={`rounded-full transition-all duration-300 ${
                      isNodeLit
                        ? "w-2 h-2 bg-white shadow-[0_0_8px_rgba(255,255,255,1)]"
                        : "w-1.5 h-1.5 bg-brand-gold/50"
                    }`} />
                  </motion.div>
                );
              })()}

            {/* 호버 시 생애 기간(Life Span) 빛나는 라인 */}
            {hoveredIndex === index && (
              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="absolute bg-brand-gold shadow-[0_0_15px_rgba(212,175,55,0.8)] z-20 origin-top"
                style={{
                  left: `${startX - 2}px`,
                  width: "4px",
                  top: `${nodeY}px`,
                  height: `${getYearY(person.deathYear, totalHeight) - nodeY}px`,
                  borderRadius: "4px",
                }}
              />
            )}

            {/* 탄생 연도 표시 (A.D. birthYear) - 활성화 시 딤 배경 위 z-[75] 승격 및 눈부신 네온 발광 */}
            <motion.div
              initial={{ opacity: 0.2, filter: "blur(2px)" }}
              animate={isActive ? "active" : "inactive"}
              variants={{
                inactive: { opacity: 0.2, filter: "blur(2px)" },
                active: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.3 } },
              }}
              className={`absolute font-extrabold -translate-y-1/2 pointer-events-none tracking-wide transition-all duration-300 ${
                isDesktop
                  ? isLeft
                    ? "left-[calc(50%+1.5rem)] text-left"
                    : "right-[calc(50%+1.5rem)] text-right"
                  : "left-[calc(24px+1.5rem)] text-left"
              } ${
                hoveredIndex === index
                  ? "text-[#FFA834] dark:text-[#F5D089] text-lg md:text-2xl drop-shadow-[0_0_14px_rgba(255,168,52,1)] drop-shadow-[0_0_24px_rgba(255,255,255,0.9)] scale-105"
                  : "text-brand-gold text-base md:text-xl drop-shadow-none opacity-80"
              }`}
              style={{
                top: `${nodeY}px`,
                opacity: hoveredIndex !== null ? (hoveredIndex === index ? 1 : 0.15) : isActive ? 1 : 0.2,
                zIndex: hoveredIndex === index ? 75 : 30,
              }}
            >
              A.D. {person.birthYear}
            </motion.div>

            {/* 선택/호버 시 사망 연도 표시 점 & 텍스트 (A.D. deathYear) */}
            {hoveredIndex === index && (
              <>
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-gradient-to-br from-[#FFA834] to-[#B87B4B] pointer-events-none flex items-center justify-center shadow-[0_0_18px_rgba(255,168,52,1)] z-[75]"
                  style={{
                    left: `${startX}px`,
                    top: `${getYearY(person.deathYear, totalHeight)}px`,
                    width: isDesktop ? "14px" : "11px",
                    height: isDesktop ? "14px" : "11px",
                  }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,1)]" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: isDesktop ? (isLeft ? -10 : 10) : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`absolute font-extrabold text-[#FFA834] dark:text-[#F5D089] text-lg md:text-2xl -translate-y-1/2 pointer-events-none tracking-wide drop-shadow-[0_0_14px_rgba(255,168,52,1)] drop-shadow-[0_0_24px_rgba(255,255,255,0.9)] scale-105 ${
                    isDesktop
                      ? isLeft
                        ? "left-[calc(50%+1.5rem)] text-left"
                        : "right-[calc(50%+1.5rem)] text-right"
                      : "left-[calc(24px+1.5rem)] text-left"
                  }`}
                  style={{
                    top: `${getYearY(person.deathYear, totalHeight)}px`,
                    zIndex: 75,
                  }}
                >
                  A.D. {person.deathYear}
                </motion.div>
              </>
            )}

            <motion.div
              variants={cardVariants}
              animate={isActive ? "active" : "inactive"}
              whileHover={{
                y: -8,
                scale: 1.05,
                zIndex: 60,
                boxShadow: "0 0 50px 10px rgba(158, 111, 72, 0.4)",
                borderColor: "rgba(158, 111, 72, 1)",
                transition: { type: "tween", duration: 0.15, ease: "easeOut" }
              }}
              onClick={(e) => handleClick(index, e)}
              onMouseEnter={() => setMouseOverIndex(index)}
              onMouseLeave={() => setMouseOverIndex(null)}
              className={`absolute rounded-2xl pointer-events-auto cursor-pointer transition-opacity duration-300 ease-out hover:z-[60] ${
                hoveredIndex !== null
                  ? hoveredIndex === index
                    ? "z-[80] scale-[1.03]"
                    : "z-10 opacity-20 filter blur-[1px]"
                  : "z-20"
              }`}
              style={{
                top: `${cardY}px`,
                width: isDesktop ? "32%" : `calc(100% - ${24 + gap + 16}px)`,
                left: isDesktop ? (isLeft ? (person.name === "박형룡 박사" ? "-2%" : person.name === "조석만 박사" ? "0%" : (person.birthYear >= 1800 ? (Math.floor(effectiveIndex / 2) % 2 === 0 ? "3%" : "-1%") : "0%")) : "auto") : `${24 + gap}px`,
                right: isDesktop ? (isLeft ? "auto" : (person.name === "박형룡 박사" ? "-2%" : person.name === "조석만 박사" ? "0%" : (person.birthYear >= 1800 ? (Math.floor(effectiveIndex / 2) % 2 === 0 ? "3%" : "-1%") : "0%"))) : "auto",
              }}
            >
              {/* 데스크탑용 작은 카드 (활성화 시 뒤쪽 50px 앰버-골드 백드롭 후광 피어남) */}
              <div
                data-glass="glow"
                className={`group relative grid min-h-[240px] grid-cols-[120px_1fr] overflow-hidden rounded-3xl transition-all duration-300 sm:grid-cols-[160px_1fr] ${
                  hoveredIndex === index
                    ? "border-2 border-white dark:border-white/80 bg-white dark:bg-[#4A3527] shadow-[0_0_50px_12px_rgba(255,168,52,0.55),0_0_90px_25px_rgba(255,255,255,0.4)] dark:shadow-[0_0_50px_12px_rgba(245,208,137,0.45)]"
                    : "border border-brand-gold/40 bg-white shadow-sm dark:bg-[#4A3527] dark:shadow-black/20"
                }`}
              >
                <div className="relative overflow-hidden bg-[#1F1712]">
                  <motion.div
                    initial={{ scale: 1.15, y: 10 }}
                    variants={{
                      inactive: { scale: 1.15, y: 10, filter: "grayscale(1) contrast(0.9) sepia(0.3)" },
                      active: { scale: 1, y: 0, filter: "grayscale(0) contrast(1.1) sepia(0.25)", transition: { duration: 0.8, ease: "easeOut" } },
                    }}
                    className={`absolute inset-0 ${person.portrait ? "" : `lineage-portrait lineage-portrait-${portraitTone}`}`}
                  >
                    {person.portrait && (
                      <Image
                        src={person.portrait}
                        alt={`${person.name} 초상`}
                        fill
                        priority={index < 4}
                        sizes="(max-width: 768px) 120px, 160px"
                        className="object-cover object-top"
                      />
                    )}
                  </motion.div>
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: ["-120%", "130%"], opacity: [0, 0.25, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, delay: index * 0.23, ease: "easeInOut" }}
                    className="absolute inset-y-0 w-12 rotate-12 bg-white/20 blur-md"
                  />
                </div>

                <div className="relative flex flex-col justify-between gap-4 p-4 sm:p-5">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-brand-gold/10 px-2.5 py-0.5 text-[11px] font-bold text-brand-gold">
                        {person.stream}
                      </span>
                      <span className="text-xs font-mono font-extrabold tracking-wider text-brand-navy-light/80 dark:text-brand-grey/80">
                        {person.period}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-brand-navy transition-colors group-hover:text-brand-gold dark:text-brand-grey">
                      {person.name}
                    </h3>
                    <p className="text-[11px] leading-tight text-brand-navy-light/75 dark:text-brand-grey/60 font-bold tracking-wide mt-0.5">{person.eng}</p>
                    <ul className="mt-2 flex flex-col gap-1 text-[10px] text-brand-navy-light/70 dark:text-brand-grey/70 pl-0.5">
                      <li className="truncate flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-brand-gold/60 shrink-0"></span><span>출생: {person.birthPlace}</span></li>
                      <li className="truncate flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-brand-gold/60 shrink-0"></span><span>활동: {person.activityPlace}</span></li>
                    </ul>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <p className="text-sm font-bold leading-snug text-brand-navy dark:text-brand-grey break-keep">
                      {person.influence}
                    </p>
                    <p className="border-l-2 border-brand-gold/40 pl-2 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey font-medium break-keep">
                      {person.relation}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {isDesktop && (
              <motion.div
                initial={{ opacity: 0, x: isLeft ? 45 : -45 }}
                animate={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  x: hoveredIndex === index ? 0 : isLeft ? 45 : -45,
                  scale: hoveredIndex === index ? 1.02 : 0.95,
                }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className={`absolute flex flex-col justify-center ${
                  hoveredIndex === index ? "z-[70] pointer-events-auto" : "z-10 pointer-events-none"
                }`}
                style={{
                  top: `${cardY}px`,
                  width: "36%",
                  left: isLeft ? "64%" : "0%",
                }}
              >
                <div data-glass className="rounded-3xl border-2 border-white dark:border-white/80 bg-white/97 dark:bg-[#4A3527]/97 p-7 md:p-8 shadow-[0_0_50px_12px_rgba(255,168,52,0.5),0_0_90px_25px_rgba(255,255,255,0.35)] dark:shadow-[0_0_50px_12px_rgba(245,208,137,0.4)] backdrop-blur-2xl relative overflow-hidden transition-all duration-300">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyProfileText(person);
                    }}
                    className="absolute right-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-brand-gold/15 px-3 py-1.5 text-xs font-bold text-brand-gold transition-colors hover:bg-brand-gold/30 hover:text-brand-navy dark:hover:text-white cursor-pointer border border-brand-gold/55 shadow-sm"
                    title="프로필 복사"
                  >
                    {copiedProfile ? (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        복사됨
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                        </svg>
                        복사
                      </>
                    )}
                  </button>
                  <span className="text-xs font-black uppercase tracking-wider text-brand-gold">Theological Focus</span>
                  <h4 className="mt-1.5 text-lg font-extrabold text-brand-navy dark:text-brand-grey break-keep pr-14">{person.name}의 영향과 유산</h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-navy dark:text-brand-grey font-medium break-keep">
                    <strong>{person.name}</strong>{getJosa(person.name, '은/는')} {person.influence}{getJosa(person.influence, '을/를')} 정초하여 후대에 지대한 공헌을 하였으며, 신학적 흐름상 <strong>{person.relation}</strong>의 밀접한 계보를 이루고 있습니다.
                  </p>
                  <div className="mt-4 pt-4 border-t border-brand-gold/55">
                    <span className="text-xs font-black uppercase tracking-wider text-brand-gold">주요 저서 (BOOKS)</span>
                    <div className="mt-1.5 flex items-start gap-2">
                      <span className="mt-0.5 text-xs text-brand-gold">📖</span>
                      <span className="text-sm font-bold text-brand-navy dark:text-brand-grey leading-snug break-keep">
                        {person.keyWorks}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}
