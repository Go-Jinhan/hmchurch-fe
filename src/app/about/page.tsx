"use client";

import { motion, useScroll, useSpring, useMotionValueEvent, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";

const CONFESSION_DOCUMENTS = [
  { name: "성경", desc: "하나님의 말씀, 신앙과 생활의 유일한 최종 권위" },
  { name: "사도신경", desc: "초대교회가 고백한 신앙의 요약" },
  { name: "니케아 신경 (325)", desc: "삼위일체와 그리스도의 신성을 고백하는 신조" },
  { name: "니케아-콘스탄티노플 신경 (381)", desc: "초대교회의 정통 신앙을 계승한 신조" },
  { name: "칼케돈 신조 (451)", desc: "그리스도의 참 하나님 되심과 참 사람 되심을 고백하는 신조" },
  { name: "하이델베르크 요리문답 (1563)", desc: "복음의 위로와 신앙생활을 가르치는 문답서" },
  { name: "도르트 신조 (1619)", desc: "하나님의 은혜와 구원의 교리를 정리한 신조" },
  { name: "웨스트민스터 신앙고백서 (1647)", desc: "성경의 가르침을 체계적으로 정리한 장로교회의 표준 신앙고백" },
  { name: "대요리문답 · 소요리문답", desc: "성경의 교리를 배우고 가르치기 위한 문답서" },
  { name: "예배모범 · 정치모범", desc: "성경적 예배와 교회 질서를 위한 지침" },
];

type TheologicalLineagePerson = {
  name: string;
  eng: string;
  period: string;
  birthYear: number;
  deathYear: number;
  stream: string;
  depth: number;
  influence: string;
  relation: string;
  portrait?: string;
};

const THEOLOGICAL_LINEAGE: TheologicalLineagePerson[] = [
  {
    name: "어거스틴",
    eng: "Augustine of Hippo",
    period: "354-430",
    birthYear: 354,
    deathYear: 430,
    stream: "초대교회",
    depth: 0,
    influence: "서방교회 신학의 기초",
    relation: "원류",
    portrait: "/images/forefather/어거스틴.png",
  },
  {
    name: "칼빈",
    eng: "John Calvin",
    period: "1509-1564",
    birthYear: 1509,
    deathYear: 1564,
    stream: "종교개혁",
    depth: 1,
    influence: "개혁주의 교리 체계",
    relation: "아우구스티누스 전통 계승",
    portrait: "/images/forefather/존칼빈.png",
  },
  {
    name: "낙스",
    eng: "John Knox",
    period: "1514-1572",
    birthYear: 1514,
    deathYear: 1572,
    stream: "장로교",
    depth: 2,
    influence: "스코틀랜드 장로교",
    relation: "칼빈에게 배움",
    portrait: "/images/forefather/존낙스.png",
  },
  {
    name: "베자",
    eng: "Theodore Beza",
    period: "1519-1605",
    birthYear: 1519,
    deathYear: 1605,
    stream: "제네바",
    depth: 2,
    influence: "제네바 신학 계승",
    relation: "칼빈의 후계자",
    portrait: "/images/forefather/베자.png",
  },
  {
    name: "튜레틴",
    eng: "Francis Turretin",
    period: "1623-1687",
    birthYear: 1623,
    deathYear: 1687,
    stream: "정통주의",
    depth: 3,
    influence: "개혁파 정통주의",
    relation: "제네바 정통주의",
    portrait: "/images/forefather/튜레틴 (1).png",
  },
  {
    name: "핫지",
    eng: "A. A. Hodge",
    period: "1823-1886",
    birthYear: 1823,
    deathYear: 1886,
    stream: "프린스턴",
    depth: 4,
    influence: "장로교 조직신학",
    relation: "프린스턴 전통",
    portrait: "/images/forefather/핫지 (1).png",
  },
  {
    name: "워필드",
    eng: "B. B. Warfield",
    period: "1831-1921",
    birthYear: 1831,
    deathYear: 1921,
    stream: "프린스턴",
    depth: 5,
    influence: "성경 영감과 변증",
    relation: "프린스턴 계승",
    portrait: "/images/forefather/워필드.png",
  },
  {
    name: "카이퍼",
    eng: "Abraham Kuyper",
    period: "1837-1920",
    birthYear: 1837,
    deathYear: 1920,
    stream: "화란 개혁파",
    depth: 4,
    influence: "개혁주의 세계관",
    relation: "화란 개혁파",
    portrait: "/images/forefather/카이퍼.png",
  },
  {
    name: "바빙크",
    eng: "Herman Bavinck",
    period: "1854-1921",
    birthYear: 1854,
    deathYear: 1921,
    stream: "화란 개혁파",
    depth: 5,
    influence: "개혁교의학",
    relation: "카이퍼와 동시대",
    portrait: "/images/forefather/바빙크.png",
  },
  {
    name: "벌콥",
    eng: "Louis Berkhof",
    period: "1873-1957",
    birthYear: 1873,
    deathYear: 1957,
    stream: "조직신학",
    depth: 6,
    influence: "조직신학 교재 전통",
    relation: "화란 개혁파 계승",
    portrait: "/images/forefather/벌콥 (1).png",
  },
  {
    name: "메이첸",
    eng: "J. Gresham Machen",
    period: "1881-1937",
    birthYear: 1881,
    deathYear: 1937,
    stream: "프린스턴",
    depth: 6,
    influence: "자유주의 신학 비판",
    relation: "워필드의 제자",
    portrait: "/images/forefather/메이첸.png",
  },
  {
    name: "반 틸",
    eng: "Cornelius Van Til",
    period: "1895-1987",
    birthYear: 1895,
    deathYear: 1987,
    stream: "변증학",
    depth: 7,
    influence: "전제주의 변증학",
    relation: "메이첸과 웨스트민스터",
    portrait: "/images/forefather/반틸(1).png",
  },
  {
    name: "박형룡 박사",
    eng: "Park Hyung Ryong",
    period: "1897-1978",
    birthYear: 1897,
    deathYear: 1978,
    stream: "한국 장로교",
    depth: 7,
    influence: "한국 보수신학",
    relation: "정통 장로교 수용",
    portrait: "/images/forefather/박형룡박사.png",
  },
  {
    name: "박윤선 박사",
    eng: "Park Yun Sun",
    period: "1905-1988",
    birthYear: 1905,
    deathYear: 1988,
    stream: "한국 장로교",
    depth: 8,
    influence: "성경주석과 개혁신학",
    relation: "한국 개혁신학 계승",
    portrait: "/images/forefather/박윤선박사.png",
  },
  {
    name: "조석만 박사",
    eng: "Cho Seok Man",
    period: "1934-2017",
    birthYear: 1934,
    deathYear: 2017,
    stream: "한국 조직신학",
    depth: 9,
    influence: "조직신학 교육",
    relation: "한국 장로교 신학 계보",
    portrait: "/images/forefather/조석만박사.png",
  },
].sort((a, b) => a.birthYear - b.birthYear);

const LINEAGE_START_YEAR = 0;
const LINEAGE_END_YEAR = 2026;
const LINEAGE_YEAR_RANGE = LINEAGE_END_YEAR - LINEAGE_START_YEAR;
const LINEAGE_ERA_MARKS = [0, 200, 400, 1000, 1500, 1600, 1700, 1800, 1900, 2000, 2026];

const TIMELINE_SEGMENTS = [
  { year: 0, ratio: 0.0 },
  { year: 200, ratio: 0.035 },
  { year: 400, ratio: 0.07 },
  { year: 500, ratio: 0.08 },
  { year: 1500, ratio: 0.18 },
  { year: 1700, ratio: 0.45 },
  { year: 1900, ratio: 0.80 },
  { year: 2026, ratio: 1.00 },
];

function getYearY(year: number, height: number) {
  if (year <= 0) return 0;
  if (year >= 2026) return height;

  let prev = TIMELINE_SEGMENTS[0];
  let next = TIMELINE_SEGMENTS[1];

  for (let i = 0; i < TIMELINE_SEGMENTS.length - 1; i++) {
    if (year >= TIMELINE_SEGMENTS[i].year && year <= TIMELINE_SEGMENTS[i + 1].year) {
      prev = TIMELINE_SEGMENTS[i];
      next = TIMELINE_SEGMENTS[i + 1];
      break;
    }
  }

  const yearDiff = next.year - prev.year;
  const ratioDiff = next.ratio - prev.ratio;
  if (yearDiff === 0) return prev.ratio * height;
  const factor = (year - prev.year) / yearDiff;
  const ratio = prev.ratio + factor * ratioDiff;
  return ratio * height;
}

function getYearPosition(year: number) {
  return (getYearY(year, 1000) / 1000) * 100;
}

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
    opacity: 0,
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
    boxShadow: "0 20px 50px rgba(44, 29, 19, 0.15)",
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

function TheologicalLineageSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1152);
  const [viewMode, setViewMode] = useState<"timeline" | "gallery">("timeline");

  const [hoveredGalleryIndex, setHoveredGalleryIndex] = useState<number | null>(null);
  const galleryTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleGalleryMouseEnter = (index: number) => {
    if (galleryTimeoutRef.current) {
      clearTimeout(galleryTimeoutRef.current);
      galleryTimeoutRef.current = null;
    }
    setHoveredGalleryIndex(index);
  };

  const handleGalleryMouseLeave = () => {
    galleryTimeoutRef.current = setTimeout(() => {
      setHoveredGalleryIndex(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (galleryTimeoutRef.current) {
        clearTimeout(galleryTimeoutRef.current);
      }
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end 72%"],
  });

  const timelineScaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.001,
  });

  const [isBreakActive, setIsBreakActive] = useState(false);
  const [isBreakHovered, setIsBreakHovered] = useState(false);
  const [activeLineage, setActiveLineage] = useState<boolean[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const originalScrollY = useRef<number | null>(null);
  const hoverMousePos = useRef<{ x: number; y: number } | null>(null);
  const isAutoScrolling = useRef(false);

  useEffect(() => {
    setActiveLineage(new Array(THEOLOGICAL_LINEAGE.length).fill(false));
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const triggerOffset = 0.005;
    const targetRatio = getYearY(1000, totalHeight) / totalHeight;
    setIsBreakActive(latest >= targetRatio - triggerOffset);

    const newActive = THEOLOGICAL_LINEAGE.map((person) => {
      const targetRatio = getYearY(person.birthYear, totalHeight) / totalHeight;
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
      setHoveredIndex(null);
    }
  }, [activeLineage, hoveredIndex]);

  useEffect(() => {
    setMounted(true);
    if (!containerRef.current) return;
    const updateWidth = () => {
      setContainerWidth(containerRef.current?.offsetWidth || 1152);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const isDesktop = containerWidth >= 768;
  const cardHeight = isDesktop ? 340 : 280;
  const totalHeight = isDesktop ? 5800 : 4500;
  const gap = isDesktop ? 60 : 30;

  const handleMouseEnter = (index: number, e: React.MouseEvent) => {
    if (!activeLineage[index]) return;
    setHoveredIndex(index);
    originalScrollY.current = window.scrollY;
    hoverMousePos.current = { x: e.clientX, y: e.clientY };

    const person = THEOLOGICAL_LINEAGE[index];
    const birthY = getYearY(person.birthYear, totalHeight);
    const deathY = getYearY(person.deathYear, totalHeight);
    if (containerRef.current) {
      const absoluteTop = containerRef.current.getBoundingClientRect().top + window.scrollY;
      const centerY = absoluteTop + (birthY + deathY) / 2;
      
      isAutoScrolling.current = true;
      window.scrollTo({ top: centerY - window.innerHeight / 2, behavior: "smooth" });
      setTimeout(() => { isAutoScrolling.current = false; }, 1000);
    }
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    originalScrollY.current = null;
  };

  const handleGlobalMouseMove = (e: React.MouseEvent) => {
    if (hoveredIndex === null || !hoverMousePos.current || isAutoScrolling.current) return;
    const dx = e.clientX - hoverMousePos.current.x;
    const dy = e.clientY - hoverMousePos.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > 150) { // 호버 후 마우스를 150px 이상 이동하면 원래 상태로 복귀
      handleMouseLeave();
    }
  };

  const cardPositions: number[] = [];
  let lastY = 60;

  THEOLOGICAL_LINEAGE.forEach((person) => {
    const cardCenterYOffset = isDesktop ? 130 : 115;
    const idealY = getYearY(person.birthYear, totalHeight) - cardCenterYOffset;
    const gapLimit = isDesktop ? 160 : cardHeight;
    const y = Math.max(idealY, lastY + gapLimit);
    cardPositions.push(y);
    lastY = y;
  });

  const timelineMaxHeight = getYearY(2026, totalHeight);
  const timelineHeight = useTransform(timelineScaleY, [0, 1], [0, timelineMaxHeight]);

  if (!mounted) {
    return (
      <section className="overflow-hidden bg-brand-beige px-6 py-24 dark:bg-[#38261B] md:px-12 min-h-screen">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">Theological Lineage</span>
          <h2 className="mt-2 text-3xl font-bold text-brand-navy dark:text-brand-grey">믿음의 선조들</h2>
          <div className="mx-auto mt-4 h-1 w-8 bg-brand-gold" />
          <p className="mt-8 text-sm text-brand-navy-light/60 dark:text-brand-grey/55">역사적 연대기 타임라인을 불러오는 중...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden bg-brand-beige px-6 pt-24 pb-48 dark:bg-[#38261B] md:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center relative"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">Theological Lineage</span>
          <div className="relative mt-2 flex flex-col items-center justify-center gap-4 md:flex-row md:justify-center">
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey">믿음의 선조들</h2>
            <div className="md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 inline-flex rounded-full bg-brand-gold/10 p-1 dark:bg-black/20 z-10">
              <button
                onClick={() => setViewMode("timeline")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300 ${
                  viewMode === "timeline"
                    ? "bg-brand-gold text-white shadow-md"
                    : "text-brand-navy-light hover:text-brand-gold dark:text-brand-grey/80 dark:hover:text-brand-gold"
                }`}
              >
                연표 보기
              </button>
              <button
                onClick={() => setViewMode("gallery")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300 ${
                  viewMode === "gallery"
                    ? "bg-brand-gold text-white shadow-md"
                    : "text-brand-navy-light hover:text-brand-gold dark:text-brand-grey/80 dark:hover:text-brand-gold"
                }`}
              >
                갤러리 보기
              </button>
            </div>
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-brand-navy-light dark:text-brand-grey/90 md:text-sm">
            A.D. 0년부터 현재까지 개혁주의 전통과 신학의 대를 이어간 선조들의 역사적 생애를 {viewMode === "timeline" ? "타임라인으로" : "갤러리로"} 탐색합니다.
          </p>
          <div className="mx-auto mt-4 h-1 w-8 bg-brand-gold" />
        </motion.div>

        {viewMode === "timeline" ? (
          <div
            ref={containerRef}
            className="relative mx-auto max-w-6xl"
            style={{ height: `${lastY + 400}px` }}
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
              onMouseMove={handleGlobalMouseMove} 
              onClick={handleMouseLeave}
            />
          )}
          <div
            aria-hidden="true"
            className={`absolute z-0 w-1.5 rounded-full bg-brand-gold/10 shadow-[0_0_0_8px_rgba(158,111,72,0.05)] ${
              isDesktop ? "left-1/2 -translate-x-1/2" : "left-6 -translate-x-1/2"
            }`}
            style={{ top: "0px", height: `${getYearY(2026, totalHeight)}px` }}
          />
          <motion.div
            aria-hidden="true"
            style={{ height: timelineHeight }}
            className={`absolute z-0 w-1.5 origin-top rounded-full transition-[background-color,box-shadow] duration-500 ${
              isDesktop ? "left-1/2 -translate-x-1/2" : "left-6 -translate-x-1/2"
            } ${
              hoveredIndex !== null
                ? "bg-brand-gold/30 shadow-none"
                : "bg-brand-gold shadow-[0_0_15px_rgba(212,175,55,0.8),0_0_30px_rgba(212,175,55,0.4)]"
            }`}
          />

          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: hoveredIndex !== null ? 75 : 10 }}
          >
            {THEOLOGICAL_LINEAGE.map((person, index) => {
              const isLeft = index % 2 === 0;
              const nodeY = getYearY(person.birthYear, totalHeight);
              const cardY = cardPositions[index];
              const cardCenterY = isDesktop ? 130 : 115;
              const absoluteCardCenterY = cardY + cardCenterY;

              let startX = 0;
              let endX = 0;

              if (isDesktop) {
                startX = containerWidth / 2;
                endX = isLeft ? containerWidth * 0.34 : containerWidth * 0.66;
              } else {
                startX = 24;
                endX = 24 + gap;
              }

              let absolutePath = "";
              const baseMidX = (startX + endX) / 2;
              const verticalOffset = isDesktop
                ? (isLeft ? -12 - (index * 2) : 12 + (index * 2))
                : 0;
              const midX = baseMidX + verticalOffset;
              const r = 24;
              const isUp = absoluteCardCenterY > nodeY;

              if (Math.abs(absoluteCardCenterY - nodeY) > r * 2) {
                const toMidDir = midX > startX ? 1 : -1;
                const toEndDir = endX > midX ? 1 : -1;
                const turnY1 = nodeY + (isUp ? r : -r);
                const turnY2 = absoluteCardCenterY - (isUp ? r : -r);

                absolutePath = `
                  M ${startX} ${nodeY}
                  H ${midX - toMidDir * r}
                  Q ${midX} ${nodeY}, ${midX} ${turnY1}
                  V ${turnY2}
                  Q ${midX} ${absoluteCardCenterY}, ${midX + toEndDir * r} ${absoluteCardCenterY}
                  H ${endX}
                `.trim().replace(/\s+/g, " ");
              } else {
                if (Math.abs(absoluteCardCenterY - nodeY) < 1) {
                  absolutePath = `M ${startX} ${nodeY} H ${endX}`;
                } else {
                  absolutePath = `M ${startX} ${nodeY} H ${midX} V ${absoluteCardCenterY} H ${endX}`;
                }
              }

              const isActive = activeLineage[index] || false;

              return (
                <g key={`path-group-${person.name}`}>
                  <defs>
                    <linearGradient id={`grad-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#9e6f48" stopOpacity="0.4" />
                      <stop offset="50%" stopColor="#d4af37" stopOpacity="1" />
                      <stop offset="100%" stopColor="#9e6f48" stopOpacity="0.4" />
                    </linearGradient>
                    <filter id={`glow-${index}`} x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <path
                    d={absolutePath}
                    fill="none"
                    stroke="rgba(158, 111, 72, 0.28)"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    className="transition-all duration-300"
                    style={{
                      opacity: hoveredIndex !== null ? (hoveredIndex === index ? 1 : 0) : 1,
                    }}
                  />

                  <motion.path
                    d={absolutePath}
                    fill="none"
                    stroke={`url(#grad-${index})`}
                    filter={`url(#glow-${index})`}
                    variants={pathVariants}
                    animate={
                      hoveredIndex !== null
                        ? hoveredIndex === index
                          ? "hovered"
                          : "dimmed"
                        : isActive
                        ? "active"
                        : "inactive"
                    }
                  />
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
                      className="relative z-10 bg-brand-beige dark:bg-[#38261B] px-4 py-1.5 text-[9px] font-bold tracking-widest border rounded-full flex items-center gap-1.5 shadow-sm pointer-events-auto transition-colors duration-300 cursor-pointer"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                      A.D. 500 - 1500 중세 침묵기
                    </motion.span>
                  </div>
                </motion.div>
              );
            }

            return (
              <div
                key={year}
                className={`absolute flex items-center z-20 -translate-y-1/2 ${
                  isDesktop ? "left-1/2 -translate-x-1/2" : "left-6 -translate-x-1/2"
                }`}
                style={{ top: `${y}px` }}
              >
                <div className="w-3 h-3 rounded-full border-2 border-brand-gold bg-brand-beige dark:bg-[#38261B] flex items-center justify-center shadow-sm">
                  <div className="w-1 h-1 rounded-full bg-brand-gold" />
                </div>
                <span className="absolute left-6 font-semibold text-xs tracking-wide text-brand-navy-light/70 dark:text-brand-grey/65 whitespace-nowrap bg-brand-beige/85 px-2 py-0.5 rounded dark:bg-[#38261B]/85">
                  A.D. {year === 2026 ? "2026 (현재)" : year}
                </span>
              </div>
            );
          })}

          {THEOLOGICAL_LINEAGE.map((person, index) => {
            const isLeft = index % 2 === 0;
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
                  zIndex: hoveredIndex !== null ? (hoveredIndex === index ? 70 : 10) : 10,
                }}
              >
                <motion.div
                  variants={nodeVariants}
                  animate={isActive ? "active" : "inactive"}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border bg-[#071326] pointer-events-auto flex items-center justify-center"
                  style={{
                    left: `${startX}px`,
                    top: `${nodeY}px`,
                    width: isDesktop ? "22px" : "16px",
                    height: isDesktop ? "22px" : "16px",
                    opacity: hoveredIndex !== null ? (hoveredIndex === index ? 1 : 0.15) : 1,
                    zIndex: hoveredIndex !== null ? (hoveredIndex === index ? 40 : 10) : 30,
                  }}
                  title={`${person.name} 탄생 (${person.birthYear}년)`}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </motion.div>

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

                <motion.div
                  initial={{ opacity: 0.2, filter: "blur(2px)" }}
                  animate={isActive ? "active" : "inactive"}
                  variants={{
                    inactive: { opacity: 0.2, filter: "blur(2px)" },
                    active: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.3 } },
                  }}
                  className={`absolute font-extrabold text-brand-gold text-base md:text-xl -translate-y-1/2 pointer-events-none tracking-wide ${
                    isDesktop
                      ? isLeft
                        ? "left-[calc(50%+1.5rem)] text-left"
                        : "right-[calc(50%+1.5rem)] text-right"
                      : "left-[calc(24px+1.5rem)] text-left"
                  }`}
                  style={{
                    top: `${nodeY}px`,
                    opacity: hoveredIndex !== null ? (hoveredIndex === index ? 1 : 0.15) : isActive ? 1 : 0.2,
                    zIndex: hoveredIndex !== null ? (hoveredIndex === index ? 40 : 10) : 30,
                  }}
                >
                  A.D. {person.birthYear}
                </motion.div>

                {/* 호버 시 사망 연도 표시 */}
                {hoveredIndex === index && (
                  <>
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand-gold bg-[#071326] pointer-events-none flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.6)] z-[40]"
                      style={{
                        left: `${startX}px`,
                        top: `${getYearY(person.deathYear, totalHeight)}px`,
                        width: isDesktop ? "16px" : "12px",
                        height: isDesktop ? "16px" : "12px",
                      }}
                    >
                      <div className="w-1 h-1 rounded-full bg-brand-gold" />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: isDesktop ? (isLeft ? -10 : 10) : -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`absolute font-extrabold text-brand-gold/90 text-base md:text-xl -translate-y-1/2 pointer-events-none tracking-wide ${
                        isDesktop
                          ? isLeft
                            ? "left-[calc(50%+1.5rem)] text-left"
                            : "right-[calc(50%+1.5rem)] text-right"
                          : "left-[calc(24px+1.5rem)] text-left"
                      }`}
                      style={{
                        top: `${getYearY(person.deathYear, totalHeight)}px`,
                        zIndex: 40,
                      }}
                    >
                      A.D. {person.deathYear}
                    </motion.div>
                  </>
                )}

                <motion.div
                  variants={cardVariants}
                  animate={isActive ? "active" : "inactive"}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  onMouseEnter={(e) => handleMouseEnter(index, e)}
                  className={`absolute pointer-events-auto transition-all duration-300 ${
                    hoveredIndex !== null
                      ? hoveredIndex === index
                        ? "z-[70] scale-[1.03]"
                        : "z-10 opacity-20 filter blur-[1px]"
                      : "z-20"
                  }`}
                  style={{
                    top: `${cardY}px`,
                    width: isDesktop ? "32%" : `calc(100% - ${24 + gap + 16}px)`,
                    left: isDesktop ? (isLeft ? "2%" : "auto") : `${24 + gap}px`,
                    right: isDesktop ? (isLeft ? "auto" : "2%") : "auto",
                  }}
                >
                  <div className="group grid min-h-[220px] grid-cols-[120px_1fr] overflow-hidden rounded-2xl border border-brand-gold/15 bg-white shadow-sm dark:bg-[#4A3527] dark:shadow-black/20 sm:grid-cols-[160px_1fr]">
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
                      <div className="absolute inset-x-2 bottom-2 rounded-lg border border-brand-gold/20 bg-[#071326]/80 px-2 py-1.5 text-center shadow">
                        <span className="block text-[9px] font-semibold tracking-widest text-brand-gold">{person.birthYear}</span>
                        <span className="block text-xs font-bold text-white whitespace-nowrap overflow-hidden text-ellipsis">{person.name}</span>
                      </div>
                    </div>

                    <div className="relative flex flex-col justify-between gap-4 p-4 sm:p-5">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-brand-gold/10 px-2.5 py-0.5 text-[9px] font-bold text-brand-gold">
                            {person.stream}
                          </span>
                          <span className="text-[9px] font-mono tracking-wider text-brand-navy-light/60 dark:text-brand-grey/55">
                            {person.period}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-brand-navy transition-colors group-hover:text-brand-gold dark:text-brand-grey">
                          {person.name}
                        </h3>
                        <p className="text-[10px] leading-tight text-brand-navy-light/75 dark:text-brand-grey/60 font-medium">{person.eng}</p>
                      </div>

                      <div className="space-y-1.5 pt-1">
                        <p className="text-xs font-semibold leading-normal text-brand-navy dark:text-brand-grey">
                          {person.influence}
                        </p>
                        <p className="border-l-2 border-brand-gold/30 pl-2 text-[10px] leading-relaxed text-brand-navy-light dark:text-brand-grey/70">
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
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className={`absolute pointer-events-none flex flex-col justify-center transition-all duration-300 ${
                      hoveredIndex === index ? "z-[70]" : "z-10"
                    }`}
                    style={{
                      top: `${cardY}px`,
                      width: "32%",
                      left: isLeft ? "66%" : "2%",
                    }}
                  >
                    <div className="rounded-2xl border-2 border-brand-gold/45 bg-white/95 dark:bg-[#4A3527]/95 p-5 shadow-[0_25px_60px_rgba(0,0,0,0.5)] dark:shadow-black/60 backdrop-blur-md">
                      <span className="text-[10px] font-black uppercase tracking-wider text-brand-gold">Theological Focus</span>
                      <h4 className="mt-1 text-base font-extrabold text-brand-navy dark:text-brand-grey">{person.name}의 영향과 유산</h4>
                      <p className="mt-2 text-xs leading-relaxed text-brand-navy-light/95 dark:text-brand-grey/85 font-medium">
                        {person.influence}을(를) 정초하여 후대에 지대한 공헌을 하였으며, 신학적 흐름상 <strong>{person.relation}</strong>의 밀접한 계보를 이루고 있습니다.
                      </p>
                      <div className="mt-4 flex items-center gap-2">
                        <span className="text-[10px] font-bold text-brand-gold">생애 연도</span>
                        <span className="text-[10px] font-bold text-brand-navy-light/85 dark:text-brand-grey/70">A.D. {person.period}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-6xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 px-4 sm:px-0"
          >
            {THEOLOGICAL_LINEAGE.map((person, index) => {
              const portraitTone = index % 5;
              return (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  onMouseEnter={() => handleGalleryMouseEnter(index)}
                  onMouseLeave={handleGalleryMouseLeave}
                  className="group overflow-hidden rounded-2xl border border-brand-gold/15 bg-white shadow-md dark:bg-[#4A3527] dark:shadow-black/20 flex flex-col transition-all duration-300 hover:border-brand-gold/40 hover:shadow-xl dark:hover:shadow-black/40 cursor-pointer"
                >
                  {/* 이미지 영역 */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1F1712]">
                    <div
                      className={`absolute inset-0 transition-transform duration-700 group-hover:scale-105 ${
                        person.portrait ? "" : `lineage-portrait lineage-portrait-${portraitTone}`
                      }`}
                    >
                      {person.portrait && (
                        <Image
                          src={person.portrait}
                          alt={`${person.name} 초상`}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 200px"
                          className="object-cover object-top"
                        />
                      )}
                    </div>
                    {/* 그라데이션 오버레이 */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0502]/70 via-transparent to-transparent opacity-80" />
                    
                    {/* 좌측 상단 스트림 태그 */}
                    <span className="absolute left-3 top-3 rounded-full bg-brand-gold/90 px-2.5 py-0.5 text-[9px] font-bold text-white shadow-md tracking-wider">
                      {person.stream}
                    </span>
                  </div>

                  {/* 정보 영역 */}
                  <div className="p-4 flex flex-col justify-between flex-grow bg-white dark:bg-[#4A3527]">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-mono tracking-wider text-brand-gold font-bold">
                        A.D. {person.period}
                      </span>
                      <h3 className="text-base font-bold text-brand-navy dark:text-brand-grey group-hover:text-brand-gold transition-colors duration-200">
                        {person.name}
                      </h3>
                      <p className="text-[10px] text-brand-navy-light/70 dark:text-brand-grey/65 font-medium tracking-wide">
                        {person.eng}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* 갤러리 상세 모달 팝업 */}
        <AnimatePresence>
          {viewMode === "gallery" && hoveredGalleryIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              {/* 뒷배경 오버레이 (클릭 시 닫기 용도이나, hover 상태 유지를 위해 pointer-events-none 처리) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#0c0502]/60 backdrop-blur-sm"
              />
              
              {/* 모달 박스 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: "spring", duration: 0.4 }}
                onMouseEnter={() => {
                  if (galleryTimeoutRef.current) {
                    clearTimeout(galleryTimeoutRef.current);
                    galleryTimeoutRef.current = null;
                  }
                }}
                onMouseLeave={handleGalleryMouseLeave}
                className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-brand-gold/25 bg-white shadow-2xl dark:bg-[#4A3527] dark:shadow-black/60 pointer-events-auto"
              >
                {(() => {
                  const person = THEOLOGICAL_LINEAGE[hoveredGalleryIndex];
                  return (
                    <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] min-h-[280px]">
                      {/* 이미지 영역 */}
                      <div className="relative h-48 sm:h-auto overflow-hidden bg-[#1F1712]">
                        {person.portrait && (
                          <Image
                            src={person.portrait}
                            alt={`${person.name} 초상`}
                            fill
                            sizes="(max-width: 640px) 100vw, 160px"
                            className="object-cover object-top"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent sm:from-black/40" />
                        <div className="absolute inset-x-2 bottom-3 rounded-lg border border-brand-gold/20 bg-[#071326]/85 px-2 py-1.5 text-center shadow">
                          <span className="block text-[10px] font-semibold text-brand-gold font-mono">A.D. {person.birthYear}</span>
                          <span className="block text-xs font-bold text-white truncate">{person.name}</span>
                        </div>
                      </div>

                      {/* 정보 영역 */}
                      <div className="p-6 flex flex-col justify-between bg-white dark:bg-[#4A3527]">
                        <div className="flex flex-col gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                              <span className="rounded-full bg-brand-gold/15 px-2.5 py-0.5 text-[9px] font-bold text-brand-gold tracking-wider">
                                {person.stream}
                              </span>
                              <span className="text-[10px] font-mono tracking-wider text-brand-navy-light/60 dark:text-[#DBCAB9]">
                                {person.period}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold text-brand-navy dark:text-brand-grey">
                              {person.name}
                            </h3>
                            <p className="text-xs text-brand-navy-light/70 dark:text-brand-grey/65 font-medium tracking-wide">
                              {person.eng}
                            </p>
                          </div>

                          <div className="space-y-3 pt-3 border-t border-brand-gold/10">
                            <div>
                              <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block">신학적 유산</span>
                              <p className="text-sm font-semibold leading-relaxed text-brand-navy dark:text-brand-grey mt-0.5">
                                {person.influence}
                              </p>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block">계보 및 연결</span>
                              <p className="text-xs leading-relaxed text-brand-navy-light/90 dark:text-[#DBCAB9]/90 mt-0.5">
                                {person.relation}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28">
      {/* 1. Header Banner */}
      <section className="py-20 px-6 md:px-12 bg-brand-grey dark:bg-[#DBCAB9] border-b border-brand-gold/15 dark:border-[#7A5333]/20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 dark:opacity-20 bg-[radial-gradient(var(--brand-gold)_1px,transparent_1px)] dark:bg-[radial-gradient(#7A5333_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-brand-gold dark:text-[#7A5333] text-xs font-bold tracking-widest uppercase"
          >
            Introduction
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-brand-navy dark:text-[#2C1D13]"
          >
            교회 소개
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-brand-navy-light dark:text-[#583F2F] font-normal text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed"
          >
            성경을 배우고, 성경대로 예배하는 분당한마음개혁교회입니다.
          </motion.p>
        </div>
      </section>

      {/* 2. Core Vision Detail */}
      <section className="py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <span className="text-brand-gold text-sm font-semibold tracking-wider">Vision & Identity</span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-brand-grey leading-tight">
              역사적 개혁주의 전통을<br />묵묵히 계승하는 교회
            </h2>
            <div className="h-1 w-12 bg-brand-gold"></div>
            <p className="text-brand-navy-light dark:text-brand-grey text-sm md:text-base leading-relaxed">
              분당한마음개혁교회는 삼위일체 하나님을 온전히 예배하며, 성경의 권위에 절대 복종하는 정통 장로교회입니다.
              사람의 생각과 유행이 아닌, 오직 하나님의 말씀인 성경 66권이 가르치는 바를 성경적 질서와 원리 그대로 순종하기 위해 몸부림치는 공동체입니다.
            </p>
            <p className="text-brand-navy-light dark:text-brand-grey text-sm md:text-base leading-relaxed">
              성도 한 명 한 명이 교리적으로 확고히 세워져 흔들리지 않는 신앙의 기준을 가지도록 체계적인 교리 교육을 가르치고 있습니다.
              신앙의 선조들이 걸었던 정통 신앙의 유산을 배우고자 하시는 모든 분들을 따뜻하게 맞이합니다.
            </p>
            <p className="text-brand-navy-light dark:text-brand-grey text-sm md:text-base leading-relaxed">
              저희 분당한마음개혁교회는 대한예수교장로회(대신)총회 소속이며 장로교 개혁주의와 우파정치를 추구하고 WCC, WEA, NCCK를 반대합니다.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[300px] md:h-[400px] w-full rounded-3xl overflow-hidden bg-brand-grey dark:bg-[#4A3527] shadow-lg border border-brand-gold/10 flex flex-col justify-end p-8 text-white"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy via-brand-navy-light to-brand-gold/10 dark:from-black dark:via-[#1a110b] dark:to-transparent" />
            <div className="relative z-10">
              <span className="text-brand-gold text-xs font-semibold tracking-wider mb-2 block">Core Slogan</span>
              <h3 className="text-xl md:text-2xl font-bold mb-2 text-white">성경을 배우고, 성경대로 예배한다</h3>
              <p className="text-white/80 text-xs md:text-sm font-normal leading-relaxed">
                오직 성경, 오직 은혜, 오직 믿음, 오직 그리스도, 오직 하나님께 영광을 드리는 역사적 개혁교회의 핵심 강령을 목회와 삶 속에서 실천합니다.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Confession Documents Section */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Creeds & Confessions</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey mt-2">교회가 사용하는 신앙고백 문서</h2>
            <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONFESSION_DOCUMENTS.map((doc, index) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-brand-grey/40 dark:bg-[#4A3527] p-6 rounded-2xl border border-brand-gold/10 shadow-sm flex flex-col gap-2 hover:border-brand-gold/30 transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey flex items-start gap-2">
                  <span className="w-1.5 h-4 bg-brand-gold rounded mt-1.5 shrink-0" />
                  {doc.name}
                </h3>
                <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed">
                  {doc.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Theological Lineage (믿음의 선조들) */}
      <TheologicalLineageSection />
    </div>
  );
}
