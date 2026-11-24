"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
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
  inactive: { opacity: 0.45, y: 16 },
  active: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] as const },
  },
};

const RAIL_VARS = {
  "--mobile-rail": "84px",
  "--mobile-gap": "20px",
} as React.CSSProperties;

function DetailBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <span className="mb-1 block text-[11px] font-black uppercase tracking-wider text-brand-gold">
        {label}
      </span>
      <p className="text-sm leading-relaxed break-keep text-brand-navy-light dark:text-brand-grey/90">
        {children}
      </p>
    </div>
  );
}

export default function ConfessionTimelineSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeSet, setActiveSet] = useState<Set<number>>(new Set([0]));
  const [fillHeight, setFillHeight] = useState(0);
  const [isBibleExpanded, setIsBibleExpanded] = useState(false);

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
            초대교회의 신조부터 종교개혁 시대의 고백서까지,{" "}
            <br className="hidden md:inline" />
            믿음의 선조들이 피로써 지키고 전승해 온 신앙의 유산입니다.
          </p>
          <div className="mx-auto mt-4 h-1 w-8 bg-brand-gold" />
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
                        <div key={label} className="rounded-xl border border-brand-gold/25 bg-white/5 p-4">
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

          {/* 성경 카드 하단 중앙 → 타임라인 레일로 이어지는 연결선 + 핀 */}
          <div className="relative h-12">
            <div className="absolute left-[var(--mobile-rail)] top-0 flex h-full -translate-x-1/2 flex-col items-center lg:left-1/2">
              <div className="w-2.5 flex-1 rounded-full border border-white/70 bg-gradient-to-b from-brand-gold via-amber-200 to-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.8),0_0_35px_rgba(255,255,255,0.5)] dark:border-white/30" />
            </div>
          </div>
        </div>

        {/* 타임라인 본체 */}
        <div ref={trackRef} className="relative" style={RAIL_VARS}>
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

          {/* 데스크탑 중앙 레일 (>= lg) */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 hidden w-2 -translate-x-1/2 rounded-full border border-white/20 bg-brand-gold/15 shadow-[0_0_15px_rgba(212,175,55,0.15)] lg:block"
            style={{ height: `calc(100% - ${TRACK_BOTTOM_PAD_PX}px)` }}
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 hidden w-2.5 -translate-x-1/2 rounded-full border border-white/70 bg-gradient-to-b from-brand-gold via-amber-200 to-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.8),0_0_35px_rgba(255,255,255,0.5)] dark:border-white/30 lg:block"
            style={{ height: `${fillHeight}px` }}
          />

          {HISTORICAL_CONFESSIONS.map((doc, i) => {
            const isActive = activeSet.has(i);
            const imageLeft = i % 2 === 0;

            return (
              <div
                key={`${doc.name}-${i}`}
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                className="relative pb-16 lg:pb-24"
              >
                {/* 모바일 연도 라벨 */}
                <div className="absolute left-0 top-[40px] flex w-[calc(var(--mobile-rail)-18px)] -translate-y-1/2 flex-col items-end pr-1 text-right leading-none lg:hidden">
                  <span
                    className={`text-[10px] font-bold tracking-wider transition-colors duration-500 sm:text-xs ${
                      isActive ? "text-brand-gold" : "text-brand-navy-light/40 dark:text-brand-grey/40"
                    }`}
                  >
                    {doc.yearLabel.replace("A.D.", "").trim()}
                  </span>
                  {doc.yearLabel.includes("A.D.") && (
                    <span
                      className={`mt-0.5 text-[9px] font-bold tracking-widest transition-colors duration-500 ${
                        isActive ? "text-brand-gold/80" : "text-brand-navy-light/30 dark:text-brand-grey/30"
                      }`}
                    >
                      A.D.
                    </span>
                  )}
                </div>

                {/* 노드 (모바일: 좌측 레일, 데스크탑: 중앙 레일) */}
                <div className="absolute left-[var(--mobile-rail)] top-[40px] z-30 -translate-x-1/2 -translate-y-1/2 lg:left-1/2">
                  <div
                    className={`flex h-4 w-4 items-center justify-center rounded-full transition-all duration-300 ${
                      isActive
                        ? "scale-100 border-2 border-white/80 bg-gradient-to-br from-brand-gold/90 via-amber-300/80 to-brand-gold/60 opacity-100 shadow-[0_0_18px_5px_rgba(158,111,72,0.85),0_0_25px_rgba(212,175,55,0.7)] dark:border-white/40"
                        : "scale-90 border border-white/20 bg-[#2A1B12] opacity-35 dark:bg-[#170E09]"
                    }`}
                  >
                    <div
                      className={`rounded-full transition-all duration-300 ${
                        isActive ? "h-2 w-2 bg-white shadow-[0_0_8px_rgba(255,255,255,1)]" : "h-1.5 w-1.5 bg-brand-gold/50"
                      }`}
                    />
                  </div>
                </div>

                {/* 이미지 카드 + 설명 카드 */}
                <motion.div
                  variants={cardVariants}
                  initial="inactive"
                  animate={isActive ? "active" : "inactive"}
                  className="grid grid-cols-1 gap-5 pl-[calc(var(--mobile-rail)+var(--mobile-gap))] lg:grid-cols-2 lg:gap-x-20 lg:pl-0"
                >
                  {/* 이미지 전용 카드: 전체가 잘리지 않도록 object-contain */}
                  <div
                    className={`group relative flex min-h-[20rem] items-center justify-center overflow-hidden rounded-2xl border bg-gradient-to-br from-[#2A1D13] via-[#1F140C] to-[#14090A] p-3 shadow-lg lg:min-h-[28rem] ${
                      imageLeft ? "lg:order-1" : "lg:order-2"
                    } ${isActive ? "border-brand-gold/55 shadow-[0_0_35px_rgba(184,144,60,0.18)]" : "border-brand-gold/15"}`}
                  >
                    {doc.image && (
                      <Image
                        src={doc.image}
                        alt={doc.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 520px"
                        className="object-contain p-3"
                      />
                    )}
                    <span className="absolute right-3 top-3 z-10 rounded-full border border-brand-gold/40 bg-black/70 px-3 py-1 text-[11px] font-bold text-brand-gold backdrop-blur-md">
                      {doc.yearLabel}
                    </span>
                  </div>

                  {/* 설명 전용 카드 */}
                  <div
                    className={`rounded-2xl border bg-white p-6 shadow-sm dark:bg-[#2C1D13] md:p-8 ${
                      imageLeft ? "lg:order-2" : "lg:order-1"
                    } ${isActive ? "border-brand-gold/55 shadow-[0_0_35px_rgba(184,144,60,0.18)]" : "border-brand-navy-light/10 dark:border-brand-grey/10"}`}
                  >
                    <span className="inline-block rounded-full border border-brand-gold/30 bg-brand-gold/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-gold">
                      {doc.category}
                    </span>
                    <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-tight text-brand-navy dark:text-brand-grey sm:text-2xl">
                      {doc.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-brand-gold/90">
                      {doc.nameEng}
                    </p>

                    <blockquote className="mt-4 border-l-4 border-brand-gold bg-brand-gold/10 px-4 py-3 text-sm font-bold leading-relaxed break-keep text-brand-navy dark:text-brand-grey">
                      “{doc.summary}”
                    </blockquote>

                    <p className="mt-4 text-sm leading-relaxed break-keep text-brand-navy-light dark:text-brand-grey/90">
                      {doc.desc}
                    </p>

                    <DetailBlock label="채택 공의회 / 총회">{doc.council}</DetailBlock>
                    <DetailBlock label="문서의 성격">{doc.nature}</DetailBlock>
                    {doc.structure && <DetailBlock label="문서 구조 및 체계">{doc.structure}</DetailBlock>}
                    {doc.significance && <DetailBlock label="신학적 핵심 의의">{doc.significance}</DetailBlock>}

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {doc.tags.map((tag) => (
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
