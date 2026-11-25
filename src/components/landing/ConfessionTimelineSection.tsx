"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { Copy, Check, ChevronRight, LayoutGrid, List } from "lucide-react";
import React, { useState, useRef, useEffect, useCallback } from "react";

interface ConfessionDoc {
  name: string;
  nameEng: string;
  year: number;
  yearLabel: string;
  category: string;
  council: string;
  nature: string;
  summary: string;
  desc: string;
  structure?: string;
  significance?: string;
  tags: string[];
  image?: string;
}

// 성경 (최상단 중앙 단독 배치: 모든 신앙고백과 라인의 출발점)
const BIBLE_DOC: ConfessionDoc = {
  name: "성경 (신구약 66권)",
  nameEng: "The Holy Scripture (Old & New Testaments)",
  year: 0,
  yearLabel: "영원한 표준 (Norma Normans)",
  category: "정경 확정 및 최고 권위",
  council: "신앙과 생활의 유일무이한 최종 규범",
  nature: "모든 신조와 신앙고백을 시험하는 절대 무오한 하나님의 말씀",
  summary: "성령 하나님의 감동으로 기록된 정확무오한 하나님의 말씀",
  desc: "신구약 66권은 모든 신앙고백서와 교리 문답의 유일한 최고 원천이며, 교회의 모든 신조를 시험하는 궁극적이고 절대적인 표준입니다.",
  structure: "구약 39권(율법서·역사서·시가서·선지서) + 신약 27권(복음서·역사서·서신서·묵시록)",
  significance: "오직 성경(Sola Scriptura) — 신앙과 삶의 최고 무오한 법칙",
  tags: ["축자영감", "정경 66권", "무오성", "최고권위"],
};

// 역사적 신앙고백 문서 목록 (실제 public 에셋 매핑)
const HISTORICAL_CONFESSIONS: ConfessionDoc[] = [
  {
    name: "사도신경",
    nameEng: "Apostles' Creed",
    year: 140,
    yearLabel: "A.D. 140 ~",
    category: "초대교회 기본 신조",
    council: "로마교회 고대 세례 신조 기반",
    nature: "공교회의 가장 보편적인 신앙고백",
    summary: "삼위일체 하나님과 구속 사역의 핵심을 고백",
    desc: "사도들의 신앙 가르침에 뿌리를 둔 고대 공교회의 가장 오래된 신앙고백으로, 모든 정통 개혁교회가 신앙의 기초로 고백합니다.",
    structure: "제1부 성부 하나님 / 제2부 성자 예수 그리스도 / 제3부 성령 하나님과 공교회",
    significance: "교회의 일치와 정통 신앙의 기본 시금석",
    tags: ["삼위일체", "성육신", "부활", "교회의 일치"],
    image: "/images/confessions/apostles.jpg",
  },
  {
    name: "니케아-콘스탄티노플 신조",
    nameEng: "Niceno-Constantinopolitan Creed",
    year: 381,
    yearLabel: "A.D. 325 / 381",
    category: "4대 에큐메니칼 신조",
    council: "제1차 니케아 공의회(325) / 제1차 콘스탄티노플 공의회(381)",
    nature: "기독교 삼위일체 정통 교리의 초석",
    summary: "성자의 참된 신성과 성부와의 동일본질(Homoousios) 확증",
    desc: "아리우스주의에 맞서 예수 그리스도의 참된 신성과 성부와의 '동일본질'을 천명하고, 성령의 참된 신성을 정립한 정통 교회의 핵심 신조입니다.",
    structure: "성부·성자·성령 삼위일체 교리와 하나의 거룩하고 보편적이며 사도적인 교회",
    significance: "삼위일체 정통 신학의 불변의 기초",
    tags: ["동일본질", "참 하나님", "성령의 신성", "삼위일체"],
    image: "/images/confessions/constantinople.jpg",
  },
  {
    name: "칼케돈 신조",
    nameEng: "Chalcedonian Definition",
    year: 451,
    yearLabel: "A.D. 451",
    category: "4대 에큐메니칼 신조",
    council: "칼케돈 공의회 (Council of Chalcedon)",
    nature: "정통 기독론(그리스도의 양성)의 최종 정립",
    summary: "한 위격 안에 혼합·변화·분할·분리 없이 연합된 신성과 인성",
    desc: "그리스도께서 참 하나님이시며 참 사람으로서 '혼합 없이, 변화 없이, 분할 없이, 분리 없이' 한 인격 안에 신성과 인성을 지니심을 선언했습니다.",
    structure: "그리스도의 참 신성과 참 인성, 양성의 완전성과 한 인격(위격적 연합)",
    significance: "기독론 이단(단성론·네스토리우스주의)을 배격한 정통 기독론의 표준",
    tags: ["위격적 연합", "참 하나님 참 사람", "혼합없이", "분리없이"],
    image: "/images/confessions/chalcedon.jpg",
  },
  {
    name: "아타나시우스 신조",
    nameEng: "Athanasian Creed (Quicunque Vult)",
    year: 500,
    yearLabel: "A.D. 500경",
    category: "4대 에큐메니칼 신조",
    council: "갈리아 남부 정통 신학 전통",
    nature: "삼위일체론과 기독론의 가장 정밀하고 엄밀한 진술",
    summary: "삼위의 동일본질과 위격 구별, 그리스도의 성육신 신비",
    desc: "삼위일체 하나님과 예수 그리스도의 성육신에 대한 공교회의 교리를 가장 정교하고 체계적인 라틴 정통 신학 언어로 완성한 신조입니다.",
    structure: "제1부 삼위일체 하나님의 본질과 삼위의 구별 / 제2부 그리스도의 인격과 사역",
    significance: "구원 신앙으로서의 삼위일체 신앙의 절대적 중요성 천명",
    tags: ["삼위일체 완성", "위격적 연합", "구원과 교리"],
    image: "/images/confessions/nicaea.jpg",
  },
  {
    name: "벨직 신앙고백서",
    nameEng: "Belgic Confession",
    year: 1561,
    yearLabel: "A.D. 1561",
    category: "네덜란드 개혁교회 삼일치신조 (Three Forms of Unity)",
    council: "기 드 브레(Guido de Brès) 기초, 도르트 총회(1618-1619) 공인",
    nature: "박해 속에서 피로 쓴 정통 개혁주의 신앙고백",
    summary: "성경관부터 종말론까지 37개 조항으로 개혁 신앙을 명료하게 천명",
    desc: "스페인 필립 2세의 잔혹한 박해 속에서 저자 기 드 브레가 순교하며 지켜낸 고백서로, 개혁교회가 이단이 아닌 참된 성경적 교회임을 증명합니다.",
    structure: "총 37개 조항 (성경·하나님·창조·타락·그리스도·칭의·교회·성례·국가)",
    significance: "대륙 개혁주의 교회의 기틀을 다진 최초의 표준 고백서",
    tags: ["기드브레 순교", "37개조항", "참된교회의표지", "삼일치신조"],
    image: "/images/confessions/westminster-directory.jpg",
  },
  {
    name: "하이델베르크 요리문답",
    nameEng: "Heidelberg Catechism",
    year: 1563,
    yearLabel: "A.D. 1563",
    category: "네덜란드 개혁교회 삼일치신조 (Three Forms of Unity)",
    council: "프리드리히 3세 위촉, 우르시누스·올레비아누스 작성",
    nature: "따뜻한 목회적 위로와 견고한 교리의 조화",
    summary: "살아서나 죽어서나 유일한 위로인 그리스도께 속함",
    desc: "'살아서나 죽어서나 당신의 유일한 위로는 무엇입니까?'라는 제1문으로 시작하여, 죄와 비참, 구속의 은혜, 감사의 삶으로 이어지는 개혁교회의 대표 교육서입니다.",
    structure: "총 129문답, 52주 교육용 (1부 죄와 비참 / 2부 구원과 믿음 / 3부 감사의 삶과 십계명·주기도문)",
    significance: "전 세계 개혁교회 성도들에게 가장 사랑받는 목회적 요리문답",
    tags: ["유일한위로", "우르시누스", "129문답", "52주일교육", "삼일치신조"],
    image: "/images/confessions/heidelberg.jpg",
  },
  {
    name: "도르트 신조",
    nameEng: "Canons of Dort",
    year: 1619,
    yearLabel: "A.D. 1618 - 1619",
    category: "네덜란드 개혁교회 삼일치신조 (Three Forms of Unity)",
    council: "국제 도르트 총회 (Synod of Dort)",
    nature: "오직 하나님의 전적인 주권적 은혜 교리의 수호",
    summary: "알미니안주의 항론파에 맞선 칼빈주의 5대 교리(TULIP)의 원천",
    desc: "인간의 자유의지를 강조하는 알미니안주의에 맞서, 무조건적 선택과 오직 하나님의 주권적 구원 은혜를 천명한 국제 개혁교회 총회의 기념비적 결정문입니다.",
    structure: "5대 교리 교령 (무조건적 선택 / 그리스도의 죽음과 속죄 / 전적 타락과 회심 / 성도의 견인)",
    significance: "오직 은혜(Sola Gratia) 교리를 신학적으로 완전하게 방어",
    tags: ["칼빈주의5대교리", "TULIP", "도르트총회", "삼일치신조", "주권적은혜"],
    image: "/images/confessions/dort.jpg",
  },
  {
    name: "웨스트민스터 신앙고백서",
    nameEng: "Westminster Confession of Faith",
    year: 1647,
    yearLabel: "A.D. 1647",
    category: "영국·장로교회 표준문서 (Westminster Standards)",
    council: "영국 런던 웨스트민스터 총회 (1643-1649)",
    nature: "개혁주의 정통 조직신학의 최고봉 체계화",
    summary: "성경관부터 하나님 나라 종말론까지 33장에 걸친 완벽한 신학 체계",
    desc: "121명의 청교도 신학자들과 스코틀랜드 총대들이 모여 5년 이상 기도와 토론 끝에 집대성한, 역사상 가장 정확하고 균형 잡힌 장로교회의 표준 고백서입니다.",
    structure: "총 33장 (1장 성경론 ~ 33장 최후 심판, 언약신학의 완벽한 전개)",
    significance: "전 세계 정통 장로교회가 목사 임직 시 서약하는 헌법적 표준",
    tags: ["웨스트민스터총회", "언약신학", "33장체계", "장로교표준", "청교도"],
    image: "/images/confessions/westminster-confession.jpg",
  },
  {
    name: "웨스트민스터 대·소요리문답",
    nameEng: "Westminster Larger & Shorter Catechisms",
    year: 1648,
    yearLabel: "A.D. 1647 - 1648",
    category: "영국·장로교회 표준문서 (Westminster Standards)",
    council: "웨스트민스터 총회 (Westminster Assembly)",
    nature: "성도를 위한 정통 교리 문답 교육서의 금자탑",
    summary: "사람의 제일 되는 목적 — 하나님을 영화롭게 하고 영원토록 즐거워하는 것",
    desc: "목회자와 성인을 위한 대요리문답(196문)과 자녀와 초신자를 위한 소요리문답(107문)으로 구성되어, 평생에 걸쳐 개혁주의 신앙을 전수하는 교육 규범입니다.",
    structure: "소요리문답 107문 (1~38문 믿어야 할 것 / 39~107문 행할 의무, 십계명과 은혜의 방도) + 대요리문답 196문",
    significance: "가정과 교회의 순결한 개혁 신앙 전수를 위한 영원한 나침반",
    tags: ["소요리문답107문", "대요리문답196문", "사람의제일되는목적", "장로교교육표준"],
    image: "/images/confessions/westminster-catechism-v2.jpg",
  },
];


const NODE_OFFSET_PX = 40;
const TRACK_BOTTOM_PAD_PX = 40;

const cardVariants = {
  inactive: {
    opacity: 0.55,
    y: 12,
    filter: "blur(0.5px)",
    transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] as const },
  },
  active: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] as const },
  },
};

const RAIL_VARS = {
  "--mobile-rail": "84px",
  "--mobile-gap": "20px",
} as React.CSSProperties;

export default function ConfessionTimelineSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeSet, setActiveSet] = useState<Set<number>>(new Set([0]));
  const [fillHeight, setFillHeight] = useState(0);
  const [isBibleExpanded, setIsBibleExpanded] = useState(false);
  const [selected, setSelected] = useState<{ doc: ConfessionDoc; imageLeft: boolean } | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"timeline" | "gallery">("timeline");

  // 모달 설명 내용을 클립보드에 복사 (2초 후 상태 원복)
  const handleCopy = useCallback(async (doc: ConfessionDoc) => {
    const lines = [
      `[${doc.name} (${doc.nameEng})] - ${doc.yearLabel}`,
      `"${doc.summary}"`,
      "",
      doc.desc,
      "",
      `채택 공의회 / 총회: ${doc.council}`,
      `문서의 성격과 의의: ${doc.nature}`,
    ];
    if (doc.structure) lines.push(`문서 구조 및 체계: ${doc.structure}`);
    if (doc.significance) lines.push(`신학적 핵심 의의: ${doc.significance}`);
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, []);

  // 모달 열림 시 ESC 닫기 + 배경 스크롤 잠금
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  // 스크롤 연동 게이지
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 60%"],
  });

  const updateGauge = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackH = track.getBoundingClientRect().height;
    if (trackH <= 0) return;

    const progress = scrollYProgress.get();
    const maxTravel = Math.max(0, trackH - TRACK_BOTTOM_PAD_PX);
    const targetFill = progress * maxTravel;
    setFillHeight(targetFill);

    const next = new Set<number>();
    nodeRefs.current.forEach((el, i) => {
      if (!el) return;
      const nodeY = el.offsetTop + NODE_OFFSET_PX;
      if (targetFill >= nodeY - 10) {
        next.add(i);
      }
    });

    if (next.size === 0) next.add(0);
    setActiveSet(next);
  }, [scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", updateGauge);

  useEffect(() => {
    const timer = setTimeout(updateGauge, 100);
    window.addEventListener("resize", updateGauge);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateGauge);
    };
  }, [updateGauge]);

  const isApostles = selected
    ? selected.doc.name.includes("사도신경") || selected.doc.nameEng.toLowerCase().includes("apostles")
    : false;

  return (
    <section className="overflow-hidden bg-brand-beige px-4 pt-24 pb-40 dark:bg-[#38261B] sm:px-6 md:px-12">
      <div className="mx-auto max-w-6xl">
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
            Creeds &amp; Confessions
          </span>
          <h2 className="mt-2 text-3xl font-bold text-brand-navy dark:text-brand-grey">
            교회가 사용하는 신앙고백 문서
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-brand-navy-light dark:text-brand-grey/90 md:text-sm">
            초대교회의 사도신경부터 종교개혁 시대의 고백서까지,{" "}
            <br className="hidden md:inline" />
            믿음의 선조들이 피로써 지키고 전승해 온 신앙의 유산입니다.
          </p>
          <div className="mx-auto mt-4 h-1 w-8 bg-brand-gold" />

          {/* 데스크톱 전용 뷰 모드 토글 (타임라인 / 갤러리) */}
          <div className="mt-8 hidden items-center justify-center lg:flex">
            <div className="flex items-center gap-1 rounded-full border border-brand-gold/30 bg-white/70 p-1.5 shadow-sm backdrop-blur-md dark:border-brand-gold/20 dark:bg-black/40">
              <button
                type="button"
                onClick={() => setViewMode("timeline")}
                className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  viewMode === "timeline"
                    ? "bg-brand-gold text-brand-navy shadow-md"
                    : "text-brand-navy/60 hover:text-brand-navy dark:text-brand-grey/60 dark:hover:text-brand-grey"
                }`}
              >
                <List className="h-4 w-4" />
                <span>타임라인 뷰</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  viewMode === "gallery"
                    ? "bg-brand-gold text-brand-navy shadow-md"
                    : "text-brand-navy/60 hover:text-brand-navy dark:text-brand-grey/60 dark:hover:text-brand-grey"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
                <span>갤러리 뷰</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* 성경 드롭다운 카드 */}
        <div className="relative" style={RAIL_VARS}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-brand-gold/60 bg-gradient-to-br from-[#2A1D13] via-[#38261B] to-[#1F140C] text-white shadow-[0_0_35px_rgba(212,175,55,0.25)] ring-1 ring-brand-gold/40"
          >
            <div className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-brand-gold/15 blur-3xl" />
            <div className="pointer-events-none absolute -left-12 -top-12 h-44 w-44 rounded-full bg-amber-500/10 blur-3xl" />

            <button
              type="button"
              onClick={() => setIsBibleExpanded((v) => !v)}
              aria-expanded={isBibleExpanded}
              aria-controls="bible-detail"
              className="relative flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left sm:p-8"
            >
              <div className="min-w-0">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/60 bg-brand-gold/25 px-3.5 py-1 text-xs font-black uppercase tracking-widest text-brand-gold">
                    최고 권위 (Norma Normans)
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-semibold text-white/90">
                    정경 확정 A.D. 397
                  </span>
                </div>
                <h3 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {BIBLE_DOC.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-gold/90 sm:text-sm">
                  {BIBLE_DOC.nameEng}
                </p>
                <p className="mt-3 text-sm font-medium leading-relaxed break-keep text-brand-grey/95">
                  {BIBLE_DOC.summary}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/60 bg-brand-gold/15 text-brand-gold">
                <svg
                  className={`h-5 w-5 transition-transform duration-300 ${isBibleExpanded ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isBibleExpanded && (
                <motion.div
                  id="bible-detail"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                  className="relative overflow-hidden"
                >
                  <div className="space-y-4 border-t border-brand-gold/30 px-6 pb-8 pt-6 sm:px-8">
                    <p className="text-sm leading-relaxed break-keep text-brand-grey/95 sm:text-base">
                      {BIBLE_DOC.desc}
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        ["문서의 성격", BIBLE_DOC.nature],
                        ["최종 규범", BIBLE_DOC.council],
                        ["성경의 구조", BIBLE_DOC.structure],
                        ["신학적 핵심", BIBLE_DOC.significance],
                      ].map(([label, text]) => (
                        <div key={label} className="rounded-2xl border border-brand-gold/25 bg-white/5 p-4">
                          <span className="mb-1 block text-[10px] font-black uppercase tracking-wider text-brand-gold">
                            {label}
                          </span>
                          <p className="text-sm font-semibold leading-relaxed break-keep text-white/90">{text}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed break-keep text-brand-grey/90">
                      성경은 성령 하나님의 조명으로 읽힐 때 그 뜻이 드러나며, 아래 모든 신조와 신앙고백은
                      이 성경의 가르침을 요약하고 시험받는 하위 규범입니다.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {BIBLE_DOC.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-2.5 py-0.5 text-[11px] font-medium text-brand-gold"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* 성경 카드 하단 중앙 → 타임라인 레일로 이어지는 연결선 */}
          <div className="relative h-12">
            {/* 배경 레일 가이드선 */}
            <div
              aria-hidden="true"
              className="absolute left-[var(--mobile-rail)] top-0 h-full w-2 -translate-x-1/2 rounded-full border border-white/20 bg-brand-gold/15 shadow-[0_0_15px_rgba(212,175,55,0.15)] lg:hidden"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 hidden h-full w-2 -translate-x-1/2 rounded-full border border-white/20 bg-brand-gold/15 shadow-[0_0_15px_rgba(212,175,55,0.15)] lg:block"
            />
            {/* 활성화 골드 글로우 레일 */}
            <div className="absolute left-[var(--mobile-rail)] top-0 flex h-full -translate-x-1/2 flex-col items-center lg:left-1/2">
              <div className="w-2.5 flex-1 rounded-full border border-white/70 bg-gradient-to-b from-brand-gold via-amber-200 to-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.8),0_0_35px_rgba(255,255,255,0.5)] dark:border-white/30" />
            </div>
          </div>
        </div>

        {/* 타임라인 본체 */}
        <div ref={trackRef} className="relative -mt-1" style={RAIL_VARS}>
          {/* 중앙 레일 SVG 그라디언트 정의 (믿음의 선조들과 동일한 골드 발광) */}
          <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
            <defs>
              <linearGradient id="confession-connector-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFA834" stopOpacity="1" />
                <stop offset="50%" stopColor="#FFE8B5" stopOpacity="1" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="1" />
              </linearGradient>
            </defs>
          </svg>

          {/* 모바일 좌측 레일 (< lg) */}
          <div
            aria-hidden="true"
            className="absolute left-[var(--mobile-rail)] top-0 w-2 -translate-x-1/2 rounded-full border border-white/20 bg-brand-gold/15 shadow-[0_0_15px_rgba(212,175,55,0.15)] lg:hidden"
            style={{ height: `calc(100% - ${TRACK_BOTTOM_PAD_PX}px)` }}
          />
          <div
            aria-hidden="true"
            className="absolute left-[var(--mobile-rail)] top-0 w-2.5 -translate-x-1/2 rounded-full border border-white/70 bg-gradient-to-b from-brand-gold via-amber-200 to-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.8),0_0_35px_rgba(255,255,255,0.5)] dark:border-white/30 lg:hidden"
            style={{ height: `${fillHeight}px` }}
          />

          {/* 데스크톱 중앙 레일 (>= lg) */}
          <div
            aria-hidden="true"
            className={`absolute left-1/2 top-0 hidden w-2 -translate-x-1/2 rounded-full border border-white/20 bg-brand-gold/15 shadow-[0_0_15px_rgba(212,175,55,0.15)] ${viewMode === "gallery" ? "lg:hidden" : "lg:block"}`}
            style={{ height: `calc(100% - ${TRACK_BOTTOM_PAD_PX}px)` }}
          />
          <div
            aria-hidden="true"
            className={`absolute left-1/2 top-0 hidden w-2.5 -translate-x-1/2 rounded-full border border-white/70 bg-gradient-to-b from-brand-gold via-amber-200 to-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.8),0_0_35px_rgba(255,255,255,0.5)] dark:border-white/30 ${viewMode === "gallery" ? "lg:hidden" : "lg:block"}`}
            style={{ height: `${fillHeight}px` }}
          />

          {/* 데스크톱 갤러리 뷰 (lg 이상) */}
          {viewMode === "gallery" && (
            <div className="hidden lg:grid grid-cols-2 gap-6 xl:grid-cols-3 xl:gap-8 pt-8">
              {HISTORICAL_CONFESSIONS.map((doc, i) => (
                <motion.div
                  key={`gallery-${doc.name}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelected({ doc, imageLeft: i % 2 === 0 })}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-brand-gold/30 bg-white/80 shadow-md backdrop-blur-md transition-all duration-300 hover:border-brand-gold/70 hover:shadow-2xl dark:bg-[#2C1D13]/70"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-brand-navy">
                    {doc.image && (
                      <Image
                        src={doc.image}
                        alt={doc.name}
                        fill
                        sizes="(max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-brand-gold/60 bg-black/60 px-3 py-1 text-xs font-black tracking-widest text-brand-gold backdrop-blur-md">
                      {doc.yearLabel}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold leading-snug text-brand-navy transition-colors group-hover:text-brand-gold dark:text-white">
                      {doc.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-brand-gold/90">
                      {doc.nameEng}
                    </p>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-brand-navy-light/90 dark:text-brand-grey/80">
                      {doc.summary}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-brand-gold/15 pt-3 text-xs font-semibold text-brand-gold">
                      <span className="text-[11px] text-brand-navy-light/70 dark:text-brand-grey/60">상세 정보 보기</span>
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* 역사적 문서 카드 목록 (타임라인 모드) */}
          <div className={viewMode === "gallery" ? "lg:hidden" : ""}>
          {HISTORICAL_CONFESSIONS.map((doc, i) => {
            const isActive = activeSet.has(i);
            const isHovered = hoveredIndex === i;
            const isHot = isActive || isHovered;
            const isLeft = i % 2 === 0;

            return (
              <div
                key={`${doc.name}-${i}`}
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                className={`relative pb-10 sm:pb-12 lg:pb-24 ${
                  isLeft
                    ? "lg:flex lg:flex-row-reverse lg:justify-end"
                    : "lg:flex lg:flex-row lg:justify-end"
                }`}
              >
                {/* [모바일 전용] 좌측 연도 라벨 (< lg) */}
                <div className="absolute left-0 top-[40px] flex w-[calc(var(--mobile-rail)-18px)] -translate-y-1/2 flex-col items-end pr-1 text-right leading-none lg:hidden">
                  <span
                    className={`text-[10px] font-bold tracking-wider transition-colors duration-500 sm:text-xs ${
                      isActive
                        ? "text-brand-gold"
                        : "text-brand-navy-light/40 dark:text-brand-grey/40"
                    }`}
                  >
                    {doc.yearLabel.includes("A.D.")
                      ? doc.yearLabel.replace("A.D.", "").trim()
                      : doc.yearLabel}
                  </span>
                  {doc.yearLabel.includes("A.D.") && (
                    <span
                      className={`mt-0.5 text-[9px] font-bold tracking-widest transition-colors duration-500 ${
                        isActive
                          ? "text-brand-gold/80"
                          : "text-brand-navy-light/30 dark:text-brand-grey/30"
                      }`}
                    >
                      A.D.
                    </span>
                  )}
                </div>

                {/* [모바일 전용] 가로 커넥터 (< lg) */}
                <motion.div
                  animate={isHot ? { scaleX: 1, opacity: 0.95 } : { scaleX: 0.45, opacity: 0.3 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className={`absolute left-[var(--mobile-rail)] top-[40px] z-0 h-[2px] w-[calc(var(--mobile-gap)+8px)] origin-left -translate-y-1/2 rounded-full lg:hidden ${
                    isHot
                      ? "bg-brand-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                      : "bg-brand-gold/30"
                  }`}
                />

                {/* [모바일 전용] 라인 위 노드 (< lg) */}
                <motion.div
                  className={`absolute left-[var(--mobile-rail)] top-[40px] z-20 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full pointer-events-auto cursor-pointer transition-all duration-300 lg:hidden ${
                    isHot
                      ? "border-2 border-white/80 dark:border-white/40 bg-gradient-to-br from-brand-gold/90 via-amber-300/80 to-brand-gold/60 backdrop-blur-xl backdrop-saturate-150 shadow-[0_0_16px_5px_rgba(158,111,72,0.8),0_0_25px_rgba(212,175,55,0.65),0_0_35px_rgba(255,255,255,0.4)] opacity-100 scale-100"
                      : "border border-white/20 bg-[#2A1B12] dark:bg-[#170E09] shadow-none opacity-35 scale-90"
                  }`}
                >
                  <div
                    className={`rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-2 h-2 bg-white shadow-[0_0_8px_rgba(255,255,255,1)]"
                        : "w-1.5 h-1.5 bg-brand-gold/50"
                    }`}
                  />
                </motion.div>

                {/* [데스크탑 전용] 중앙 라인 위 노드 & 연도 라벨 (>= lg) */}
                <div className="absolute left-1/2 top-[40px] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center z-30 lg:flex">
                  <motion.div
                    className={`flex h-4 w-4 items-center justify-center rounded-full pointer-events-auto cursor-pointer transition-all duration-300 ${
                      isHot
                        ? "border-2 border-white/80 dark:border-white/40 bg-gradient-to-br from-brand-gold/90 via-amber-300/80 to-brand-gold/60 backdrop-blur-xl backdrop-saturate-150 shadow-[0_0_18px_5px_rgba(158,111,72,0.85),0_0_25px_rgba(212,175,55,0.7),0_0_30px_rgba(255,255,255,0.5)] opacity-100 scale-100"
                        : "border border-white/20 bg-[#2A1B12] dark:bg-[#170E09] shadow-none opacity-35 scale-90"
                    }`}
                  >
                    <div
                      className={`rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-2 h-2 bg-white shadow-[0_0_8px_rgba(255,255,255,1)]"
                          : "w-1.5 h-1.5 bg-brand-gold/50"
                    }`}
                  />
                </motion.div>

                  <div
                    className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-extrabold tracking-wide transition-all duration-300 ${
                      isLeft
                        ? "left-7 text-left"
                        : "right-7 text-right"
                    } ${
                      isHot
                        ? "opacity-100 text-brand-gold text-base md:text-lg drop-shadow-[0_0_12px_rgba(212,175,55,0.7)]"
                        : "opacity-40 text-brand-navy-light/40 dark:text-brand-grey/40 text-sm"
                    }`}
                  >
                    {doc.yearLabel}
                  </div>
                </div>

                {/* [데스크탑 전용] 중앙 라인에서 카드로 이어지는 직선 커넥터 */}
                <div
                  className={`absolute top-[40px] z-0 hidden h-[2px] w-[calc(2%+72px)] -translate-y-1/2 rounded-full transition-all duration-300 lg:block ${
                    isLeft
                      ? "right-1/2 origin-right"
                      : "left-1/2 origin-left"
                  } ${
                    isHot
                      ? "scale-x-100 opacity-100 bg-brand-gold shadow-[0_0_12px_rgba(212,175,55,0.9),0_0_20px_rgba(255,255,255,0.6)]"
                      : "scale-x-50 opacity-25 bg-brand-gold/30 shadow-none"
                  }`}
                />

                {/* 카드 본체 */}
                <div
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex((cur) => (cur === i ? null : cur))}
                  className={`relative z-10 w-full pl-[calc(var(--mobile-rail)+var(--mobile-gap))] lg:w-[calc(48%-48px)] lg:pl-0 ${
                    isLeft ? "lg:mr-[48px]" : "lg:ml-[48px]"
                  }`}
                >
                  {/* 카드 뒷배경 앰비언트 골드 후광: 호버 시 강한 발광, 활성화 시 은은한 후광, 그 전에는 아주 약간만 점등 */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-[calc(var(--mobile-rail)+var(--mobile-gap))] right-0 top-0 bottom-0 lg:-inset-3 -z-10 rounded-[24px] lg:rounded-[32px] transition-all duration-500 ease-out ${
                      isHot
                        ? "bg-gradient-to-r from-[#FFA834]/40 via-[#F5D089]/30 to-[#FFA834]/40 blur-md lg:blur-2xl opacity-80 lg:opacity-100 scale-[1.01] lg:scale-105 shadow-[0_0_20px_4px_rgba(255,168,52,0.25)] lg:shadow-[0_0_45px_12px_rgba(255,168,52,0.45)]"
                        : isActive
                        ? "bg-brand-gold/20 blur-sm lg:blur-xl opacity-40 lg:opacity-60 scale-100"
                        : "bg-brand-gold/10 blur-sm lg:blur-lg opacity-15 lg:opacity-25 scale-95"
                    }`}
                  />

                  <motion.div
                    variants={cardVariants}
                    initial="inactive"
                    animate={isActive ? "active" : "inactive"}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelected({ doc, imageLeft: isLeft })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected({ doc, imageLeft: isLeft });
                      }
                    }}
                    className={`cursor-pointer overflow-hidden rounded-3xl border bg-white shadow-sm transition-all duration-300 ease-out hover:scale-[1.025] hover:-translate-y-1 dark:bg-[#2C1D13] ${
                      isHovered
                        ? "border-2 border-[#FFA834] shadow-md lg:shadow-[0_0_28px_rgba(255,168,52,0.45)] dark:lg:shadow-[0_0_35px_rgba(255,168,52,0.4)]"
                        : isActive
                        ? "border-2 border-brand-gold/70 shadow-sm lg:shadow-[0_0_20px_rgba(184,144,60,0.25)]"
                        : "border border-brand-navy-light/10 dark:border-brand-grey/10"
                    }`}
                  >
                    {/* [1. 카드 상단] 선명한 역사 에셋 이미지 (오버레이 없이 순수 이미지 전면 노출) */}
                    {doc.image && (
                      <div className="relative h-36 w-full overflow-hidden bg-[#1A120B] sm:h-44 md:h-52 border-b border-brand-gold/20">
                        <Image
                          src={doc.image}
                          alt={doc.name}
                          fill
                          sizes="(max-width: 1024px) 100vw, 480px"
                          className={`object-cover object-top transition-transform duration-500 ease-out ${
                            isHot ? "contrast-105 scale-105" : "contrast-95 grayscale-[0.15] scale-100"
                          }`}
                        />
                        {/* 이미지 우측 상단 깔끔한 연도 태그 하나만 작게 유지 */}
                        <div className="absolute top-2 right-2 z-10">
                          <span className="rounded-full bg-black/75 px-2 py-0.5 text-[9px] font-bold text-brand-gold backdrop-blur-md border border-brand-gold/30 shadow-sm">
                            {doc.yearLabel}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* [2. 카드 본문 상단] 문서 이름 및 영문명 박스 */}
                    <div className="p-3.5 sm:p-4 md:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                        <span className="inline-block rounded-full bg-brand-gold/15 px-2 py-0.5 text-[8.5px] font-bold tracking-widest uppercase text-brand-gold border border-brand-gold/30">
                          {doc.category}
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-brand-navy dark:text-brand-grey sm:text-lg md:text-xl tracking-tight leading-snug">
                        {doc.name}
                      </h3>
                      <p className="text-[10px] font-semibold text-brand-gold/90 mt-0.5 tracking-wide uppercase sm:text-[11px]">
                        {doc.nameEng}
                      </p>

                      {/* [3. 한 줄 설명] */}
                      <p
                        className={`mt-2 sm:mt-3 text-[11px] sm:text-xs md:text-sm leading-relaxed transition-colors duration-300 break-keep ${
                          isHot
                            ? "text-brand-navy-light dark:text-brand-grey/90"
                            : "text-brand-navy-light/50 dark:text-brand-grey/50"
                        }`}
                      >
                        {doc.summary}
                      </p>

                      <div className="mt-3 flex items-center justify-between border-t border-brand-gold/15 pt-2.5 text-[11px] sm:text-xs">
                        <span className="font-bold text-brand-gold">자세히 보기 →</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </div>
      {/* 상세 모달: 카드가 있던 쪽에 이미지, 반대편에 상세 정보 */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 lg:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 cursor-pointer bg-black/80 backdrop-blur-md"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label={selected.doc.name}
              className={`relative z-10 flex w-full flex-col h-[88dvh] max-h-[88dvh] sm:h-[86vh] sm:max-h-[86vh] md:h-auto md:max-h-[85vh] ${
                isApostles
                  ? "max-w-2xl sm:max-w-3xl lg:max-w-4xl gap-2.5 sm:gap-3 md:gap-4"
                  : `max-w-xl sm:max-w-3xl lg:max-w-5xl gap-3 sm:gap-4 md:gap-8 lg:gap-10 md:items-stretch ${selected.imageLeft ? "md:flex-row" : "md:flex-row-reverse"}`
              }`}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="닫기"
                className="absolute -top-3.5 right-0 z-20 flex h-7 w-7 sm:h-8 sm:w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-brand-gold/85"
              >
                <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* 이미지 영역 (전체가 보이도록 contain) */}
              <motion.div
                initial={{ x: selected.imageLeft ? 30 : -30, opacity: 0, scale: 0.95 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                exit={{ x: selected.imageLeft ? 30 : -30, opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className={`relative shrink-0 rounded-3xl ${
                  isApostles
                    ? "h-28 max-h-[20vh] w-full sm:h-36 md:h-44 lg:h-52"
                    : "h-40 max-h-[28vh] sm:h-52 md:max-h-none md:h-auto md:min-h-[420px] md:w-[40%]"
                }`}
              >
                {/* 이미지 뒤에 고정된 후광 */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-r from-brand-gold/30 via-amber-200/35 to-brand-gold/30 blur-2xl sm:-inset-5"
                />
                {selected.doc.image ? (
                  <div className="relative h-full w-full overflow-hidden rounded-3xl border border-brand-gold/30 bg-black/30 p-2 shadow-2xl ring-1 ring-brand-gold/40 md:p-3">
                    <div className="relative h-full w-full overflow-hidden rounded-2xl">
                      <Image
                        src={selected.doc.image}
                        alt={selected.doc.name}
                        fill
                        sizes={isApostles ? "(max-width: 896px) 100vw, 896px" : "(max-width: 768px) 100vw, 420px"}
                        className="rounded-xl object-contain md:rounded-2xl"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold/30 blur-3xl" />
                )}
              </motion.div>

              {/* 상세 정보 영역 (이미지 카드와 분리된 독립 카드) */}
              <motion.div
                initial={{ x: selected.imageLeft ? -30 : 30, opacity: 0, scale: 0.95 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                exit={{ x: selected.imageLeft ? -30 : 30, opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 300, delay: 0.05 }}
                className={`relative flex min-h-0 flex-1 flex-col rounded-3xl ${isApostles ? "w-full" : ""}`}
              >
                {/* 설명 카드 뒤에 고정된 후광 */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-r from-brand-gold/30 via-amber-200/35 to-brand-gold/30 blur-2xl sm:-inset-5"
                />
                <div className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-brand-gold/30 bg-white/95 text-brand-navy shadow-2xl backdrop-blur-xl dark:bg-[#2C1D13]/95 dark:text-brand-grey">
                <button
                  type="button"
                  onClick={() => handleCopy(selected.doc)}
                  aria-label={copied ? "복사됨" : "내용 복사하기"}
                  className="absolute right-3 top-3 z-20 flex cursor-pointer items-center gap-1 rounded-full border border-brand-gold/40 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-brand-gold backdrop-blur-md transition-colors hover:bg-brand-gold/15 dark:bg-black/30"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "복사됨" : "복사하기"}
                </button>
                <div className={`flex-1 min-h-0 overflow-y-auto rounded-3xl overscroll-contain touch-pan-y ${
                    isApostles ? "p-4 sm:p-5 md:p-6 pb-8 md:pb-6" : "p-4 sm:p-6 md:p-8 pb-10 md:pb-8"
                  }`}>
                  <p className="pr-24 text-xs font-bold tracking-widest text-brand-gold">{selected.doc.yearLabel}</p>
                  <h3 className="mt-1 pr-24 text-xl font-extrabold leading-snug">{selected.doc.name}</h3>
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-wide text-brand-gold/90">
                    {selected.doc.nameEng}
                  </p>
                <blockquote className="rounded-2xl border-l-4 border-brand-gold bg-brand-gold/10 px-4 py-3 text-sm font-bold leading-relaxed break-keep overflow-hidden">
                  “{selected.doc.summary}”
                </blockquote>

                <p className={`${isApostles ? "mt-3" : "mt-5"} text-sm leading-relaxed break-keep text-brand-navy-light dark:text-brand-grey/90`}>
                  {selected.doc.desc}
                </p>

                <div
                  className={`rounded-2xl border border-brand-gold/20 bg-brand-navy-light/5 dark:bg-white/5 ${
                    isApostles ? "mt-3 grid grid-cols-1 gap-3 p-3 md:grid-cols-2 md:gap-4" : "mt-5 space-y-3 p-4"
                  }`}
                >
                  <div className={isApostles ? "" : "border-b border-brand-gold/15 pb-3"}>
                    <span className="mb-1 block text-[10px] font-black uppercase tracking-wider text-brand-gold">
                      채택 공의회 / 총회
                    </span>
                    <p className="text-sm font-semibold leading-relaxed break-keep">{selected.doc.council}</p>
                  </div>
                  <div>
                    <span className="mb-1 block text-[10px] font-black uppercase tracking-wider text-brand-gold">
                      문서의 성격과 의의
                    </span>
                    <p className="text-sm font-semibold leading-relaxed break-keep">{selected.doc.nature}</p>
                  </div>
                </div>

                <div className={isApostles ? "mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4" : ""}>
                {selected.doc.structure && (
                  <div className={`rounded-2xl border border-brand-gold/20 bg-brand-navy-light/5 dark:bg-white/5 p-4 ${isApostles ? "" : "mt-4"}`}>
                    <span className="mb-1 block text-[11px] font-black uppercase tracking-wider text-brand-gold">
                      문서 구조 및 체계
                    </span>
                    <p className="text-sm leading-relaxed break-keep text-brand-navy-light dark:text-brand-grey/90">
                      {selected.doc.structure}
                    </p>
                  </div>
                )}
                {selected.doc.significance && (
                  <div className={`rounded-2xl border border-brand-gold/20 bg-brand-navy-light/5 dark:bg-white/5 p-4 ${isApostles ? "" : "mt-4"}`}>
                    <span className="mb-1 block text-[11px] font-black uppercase tracking-wider text-brand-gold">
                      신학적 핵심 의의
                    </span>
                    <p className="text-sm leading-relaxed break-keep text-brand-navy-light dark:text-brand-grey/90">
                      {selected.doc.significance}
                    </p>
                  </div>
                )}
                </div>

                <div className={`${isApostles ? "mt-3" : "mt-5"} flex flex-wrap gap-1.5`}>
                  {selected.doc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-2.5 py-0.5 text-[11px] font-medium text-brand-gold"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
