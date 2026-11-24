"use client";

// 신앙고백문서 상세 타임라인 섹션
// 믿음의 선조들(TheologicalLineageSection)과 동일한 스타일의 세로 연표로 구현되었으며, 
// 각 신조에 대한 상세 메타데이터(시기, 배경, 작성자, 의의)를 풍성하게 담고 있습니다.

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── 데이터 구조 정의 ──────────────────────────────────────────────────────
type ConfessionDoc = {
  year: number;
  yearLabel: string;
  name: string;
  nameEng: string;
  category: string;
  desc: string;
  image?: string;
  // 상세 메타데이터
  period: string;       // 작성 시기/기간
  author: string;       // 작성 주체 (주도 인물/회의)
  background: string;   // 작성 배경
  significance: string; // 역사적 의의
  detail: string;       // 핵심 내용 및 설명
};

const CONFESSION_DOCS: ConfessionDoc[] = [
  {
    year: 0,
    yearLabel: "초대교회",
    name: "성경",
    nameEng: "Holy Scripture",
    category: "최고 표준",
    desc: "하나님의 말씀, 신앙과 생활의 유일한 최종 권위",
    period: "구약(B.C. 1500년경 - 400년경) / 신약(A.D. 45년경 - 95년경)",
    author: "모세, 다윗, 선지자들 및 사도들을 포함한 약 40여 명의 기록자들",
    background: "인류를 향한 하나님의 점진적인 자기 계시를 보존하고 오고 오는 모든 세대에게 전달하기 위함",
    significance: "모든 교리와 신학적 전통을 판단하는 절대적이고 무오한 척도이며, 종교개혁의 핵심 원리인 '오직 성경(Sola Scriptura)'의 기반입니다.",
    detail: "성경은 성령의 영감으로 기록된 하나님의 무오한 말씀입니다. 구약 39권과 신약 27권은 예수 그리스도를 통한 하나님의 구원 역사를 완전하게 계시하며, 교회가 고백하는 모든 신조와 고백서의 궁극적인 기초이자 권위의 원천이 됩니다.",
  },
  {
    year: 100,
    yearLabel: "A.D. 2세기",
    image: "/images/confessions/apostles.jpg",
    name: "사도신경",
    nameEng: "Apostles' Creed",
    category: "초대교회 신조",
    desc: "초대교회가 고백한 신앙의 요약",
    period: "2세기경(초기 형태인 '로마 신조')부터 시작해 8세기경 현재 문항으로 최종 완성",
    author: "초대교회 사도적 전승에 기초한 속사도들과 교부들",
    background: "성부·성자·성령 삼위일체 교리를 왜곡하는 영지주의(Gnosticism)와 마르키온파 등 초대교회 이단을 분별하고, 세례자들의 신앙 고백을 점검하기 위함",
    significance: "기독교 신앙의 가장 본질적인 뼈대를 이룬 역사적인 신조로서, 전 세계 모든 정통 교회가 공통으로 인정하고 고백하는 보편교회의 유산입니다.",
    detail: "성부 하나님의 창조, 성자 예수 그리스도의 성육신과 십자가 고난 및 부활과 승천, 성령 하나님과 보편교회 및 성도의 교통과 부활 등 삼위일체론을 기초로 한 기독교의 기본 진리를 가장 함축적이고 암송하기 쉬운 형태로 선언합니다.",
  },
  {
    year: 325,
    yearLabel: "A.D. 325",
    image: "/images/confessions/nicaea.jpg",
    name: "니케아 신경",
    nameEng: "Nicene Creed",
    category: "공의회 신조",
    desc: "삼위일체와 그리스도의 신성을 고백하는 신조",
    period: "A.D. 325년 (제1차 니케아 공의회 기간 중 작성)",
    author: "로마 황제 콘스탄티누스 1세가 소집한 318명의 주교단 (아타나시우스가 신학적으로 주도)",
    background: "예수 그리스도가 성부와 동등한 신성을 가진 분이 아니라, 단지 피조물에 불과하다고 가르쳐 교회를 어지럽히던 아리우스(Arius) 파의 주장을 배격하기 위함",
    significance: "그리스도의 신성을 강력하게 변증하며, 교회가 공식적으로 소집하여 결정한 최초의 보편적(Ecumenical) 신경으로서 정통 기독론 수호의 초석이 되었습니다.",
    detail: "예수 그리스도는 성부와 '동일한 본질(Homoousios)'이시며, 창조된 분이 아니라 참 하나님이심을 고백합니다. 이는 이단 사상에 대한 정교한 신학적 반박이자 정통 삼위일체 정초의 핵심적인 도약이었습니다.",
  },
  {
    year: 381,
    yearLabel: "A.D. 381",
    image: "/images/confessions/constantinople.jpg",
    name: "니케아-콘스탄티노플 신경",
    nameEng: "Niceno-Constantinopolitan Creed",
    category: "공의회 신조",
    desc: "초대교회의 정통 신앙을 계승한 신조",
    period: "A.D. 381년 (제1차 콘스탄티노플 공의회)",
    author: "테오도시우스 1세 황제가 소집한 150명의 정통 교부들 (갑바도기아 교부들이 주도)",
    background: "성령을 성부와 성자보다 열등한 피조물로 간주하던 성령피조설(Pneumatomachianism)을 정죄하고, 니케아 신경의 문구들을 다듬어 확실히 정립하기 위함",
    significance: "성부, 성자뿐만 아니라 성령 하나님의 완전한 신성과 인격을 분명하게 명시함으로써 정통 삼위일체 교리를 최종 확립하고 고착화한 의의가 있습니다.",
    detail: "325년의 니케아 신경을 고도로 세련되게 발전시켰습니다. 특히 성령에 대하여 '생명을 주시는 분'이자 '성부와 성자와 더불어 동등하게 예배와 영광을 받으실 분'으로 고백하며 정통 삼위일체 신학의 마침표를 찍었습니다.",
  },
  {
    year: 451,
    yearLabel: "A.D. 451",
    image: "/images/confessions/chalcedon.jpg",
    name: "칼케돈 신조",
    nameEng: "Chalcedonian Creed",
    category: "공의회 신조",
    desc: "그리스도의 참 하나님·참 사람 되심을 고백하는 신조",
    period: "A.D. 451년 (제4차 칼케돈 공의회)",
    author: "마르키아누스 황제의 소집으로 모인 500~600여 명의 주교들",
    background: "그리스도의 인성이 신성에 흡수되었다고 주장한 유티케스(Eutyches)의 단성론(Monophysitism)과, 그리스도의 인성과 신성이 완전히 분리된 두 개의 인격이라고 본 네스토리우스(Nestorius) 학파의 잘못된 주장을 배격하기 위함",
    significance: "예수 그리스도가 성육신하셨을 때 지니셨던 신성과 인성의 올바른 관계를 규정하여, 기독교 역사 전체에서 정통 기독론(Christology)의 절대적인 표준이 되었습니다.",
    detail: "예수 그리스도는 한 인격(Person) 안에 참된 신성과 참된 인성을 가진 분이심을 선언합니다. 이 두 신·인성은 '혼합되지 않고(inconfuse), 변화되지 않고(immutabiliter), 분할되지 않고(indivise), 분리되지 않는다(inseparabiliter)'는 이른바 '칼케돈 4대 부정어'를 통해 성육신의 진리를 탁월하게 수호하였습니다.",
  },
  {
    year: 1563,
    yearLabel: "A.D. 1563",
    image: "/images/confessions/heidelberg.jpg",
    name: "하이델베르크 요리문답",
    nameEng: "Heidelberg Catechism",
    category: "개혁주의 교리문답",
    desc: "복음의 위로와 신앙생활을 가르치는 문답서",
    period: "A.D. 1562년 - 1563년 초 완성 및 출판",
    author: "선제후 프리드리히 3세의 주도 하에 젊은 신학자 자카리아스 우르시누스와 카스파르 올레비아누스를 포함한 위원회",
    background: "팔츠 선제후국 내에서 계속되던 루터파와 개혁파 간의 신학적 논쟁(특히 성찬 교리 관련)을 중재하고, 백성들과 학생들에게 따뜻하고 명확한 기독교 신앙 교육을 보급하기 위함",
    significance: "인간의 전폭적인 비참함 속에서 찾아오는 복음의 위로를 담아 가장 목회적이고 서술적으로 작성된 문서로서, 도르트 신조 및 벨직 신앙고백서와 함께 개혁교회 3대 표준문서(Three Forms of Unity) 중 하나로 꼽힙니다.",
    detail: "총 129개의 문답으로 이루어졌으며, '살아서나 죽어서나 당신의 유일한 위로는 무엇입니까?'로 시작합니다. 로마서의 구조를 따라 [1부: 인간의 죄와 비참함], [2부: 인간의 구원(사도신경)], [3부: 감사의 삶(십계명과 주기도문)]의 3부 구조로 구원의 은혜를 고백합니다.",
  },
  {
    year: 1619,
    yearLabel: "A.D. 1619",
    image: "/images/confessions/dort.jpg",
    name: "도르트 신조",
    nameEng: "Canons of Dort",
    category: "개혁주의 신조",
    desc: "하나님의 은혜와 구원의 교리를 정리한 신조",
    period: "A.D. 1618년 11월 - 1619년 5월 (네덜란드 도르트레흐트 총회)",
    author: "네덜란드 정통 개혁교회 목회자들과 전 유럽의 개혁주의 신학자 대표단 84명",
    background: "야코부스 알미니우스(Arminius)의 추종자들(항론파)이 '인간의 자유의지'를 앞세우며 하나님의 무조건적인 은혜의 선택과 견인을 부인하는 5개 조항의 항의서를 제출하자, 이에 신학적으로 답하기 위함",
    significance: "하나님의 절대적인 주권과 오직 하나님의 은혜로만 주어지는 인간 구원 방식을 방어함으로써, 오늘날 개혁주의 신학의 뼈대를 이루는 '칼빈주의 5대 교리(TULIP)'를 확립시켰습니다.",
    detail: "항론파의 주장을 성경에 기초하여 논리적으로 반박하며 5대 정통 교리([T] 전적 타락, [U] 무조건적 선택, [L] 제한 속죄, [I] 불가항력적 은혜, [P] 성도의 견인)를 조항별로 정교하게 규명하였습니다. 구원의 주체가 인간이 아닌 오직 삼위일체 하나님이심을 엄숙히 선포합니다.",
  },
  {
    year: 1647,
    yearLabel: "A.D. 1647",
    image: "/images/confessions/westminster-confession.jpg",
    name: "웨스트민스터 신앙고백서",
    nameEng: "Westminster Confession of Faith",
    category: "장로교 표준 문서",
    desc: "성경의 가르침을 체계적으로 정리한 장로교회의 표준 신앙고백",
    period: "A.D. 1643년 7월 - 1647년 (약 4년 동안 총 1,163회 이상의 회의를 거쳐 확정)",
    author: "영국 의회가 소집한 121명의 저명한 청교도 신학자들과 30명의 의원 및 스코틀랜드 대표 신학자들",
    background: "찰스 1세 치하의 청교도 혁명기에 영국(잉글랜드), 스코틀랜드, 아일랜드 세 나라 교회를 성경 말씀대로 개혁하고 교리와 예배, 정치를 하나로 통일하기 위함",
    significance: "기독교 역사상 가장 방대하고 정교하게 조직된 개혁주의 성경교리의 집대성이자 정수로서, 전 세계 장로교회가 신앙을 입증하고 보존하기 위해 채택한 최고의 표준문서입니다.",
    detail: "총 33장으로 구성되어 있으며, 성경론을 1장에 배치하여 '오직 성경'을 천명한 뒤 하나님의 주권, 언약 신학, 칭의, 성화, 양심의 자유, 교회 정치, 종말론 등 기독교 교리 전체를 매우 명징하고 체계적인 신학 용어로 설명합니다.",
  },
  {
    year: 1648,
    yearLabel: "A.D. 1648",
    image: "/images/confessions/westminster-catechism-v2.jpg",
    name: "대요리문답 · 소요리문답",
    nameEng: "Larger & Shorter Catechisms",
    category: "장로교 표준 문서",
    desc: "성경의 교리를 배우고 가르치기 위한 문답서",
    period: "A.D. 1647년 - 1648년",
    author: "웨스트민스터 총회 교리문답 특별 작성 위원회",
    background: "앞서 작성된 웨스트민스터 신앙고백서의 내용을 교회의 회중들과 자녀들에게 효과적으로 교육하고 전달하기 위해 문답(Q&A) 형태로 정립할 필요가 대두됨",
    significance: "소요리문답은 역사상 가장 탁월하고 깊이 있는 아동 및 청년 신앙 교육서로 활용되어 왔으며, 대요리문답은 성도와 설교자 모두에게 정교한 신학적 지침을 제공하여 교회의 건강성을 지켜왔습니다.",
    detail: "대요리문답(196문답)은 한 단계 높은 깊은 이해와 해설을 제공하며, 소요리문답(107문답)은 한눈에 이해하기 쉽게 축약되어 있습니다. '사람의 제일 되는 목적은 하나님을 영화롭게 하고 영원토록 그를 즐거워하는 것'이라는 유명한 정의에서 출발하여 십계명과 주기도문 해설을 매우 훌륭하게 다룹니다.",
  },
  {
    year: 1645,
    yearLabel: "A.D. 1645-48",
    image: "/images/confessions/westminster-directory.jpg",
    name: "예배모범 · 정치모범",
    nameEng: "Directory for Worship & Form of Government",
    category: "장로교 표준 문서",
    desc: "성경적 예배와 교회 질서를 위한 지침",
    period: "A.D. 1644년 - 1648년",
    author: "웨스트민스터 총회",
    background: "성경적 근거가 박약한 로마 가톨릭과 성공회의 인위적·의식주의적 예배와 계급적 감독 정치 체제를 배격하고, 성경이 직접 명령하고 명시한 원리대로만 예배하고 교회를 운영하기 위함",
    significance: "교회의 교리(신앙고백)뿐만 아니라 성도들이 모여 행하는 예배와 교회를 지탱하는 법(정치) 또한 하나님 말씀 위에 똑바로 세워져야 함을 선포하며 장로정치의 성경적 기초를 다졌습니다.",
    detail: "성경의 규정적 원리(Worship Principle)에 따른 참된 예배 가이드라인(설교, 성례, 기도 등)을 제시한 '예배모범'과, 평등한 목사와 장로들로 구성된 대의적 의회 치리(당회, 노회, 총회) 제도를 체계화한 '정치모범'을 정립했습니다. 이는 참된 장로교회가 세속 정권과 감독들의 지배에서 벗어나도록 보호해 주었습니다.",
  },
];

// 연도순 정렬
const SORTED_DOCS = [...CONFESSION_DOCS].sort((a, b) => a.year - b.year);

// ─── 상수 ────────────────────────────────────────────────────────────────
const NODE_OFFSET_PX = 60;
const TRACK_TOP_PX = 42;
const TRACK_BOTTOM_PAD_PX = 24;

// ─── 카드 모션 variant ────────────────────────────────────────────────────
const cardVariants = {
  inactive: { opacity: 0.45, x: 16, filter: "blur(1.5px)" },
  active: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] as const },
  },
};

// ─── 메인 컴포넌트 ────────────────────────────────────────────────────────
export default function ConfessionTimelineSection() {
  const [activeSet, setActiveSet] = useState<Set<number>>(new Set());
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [fillHeight, setFillHeight] = useState(0);

  // 스크롤 진행도 추적
  const { scrollY } = useScroll();

  const recalc = useCallback(() => {
    if (!trackRef.current) return;
    const trackRect = trackRef.current.getBoundingClientRect();
    const trackTop = trackRect.top + window.scrollY + TRACK_TOP_PX;
    const viewBottom = window.scrollY + window.innerHeight * 0.72;
    const raw = viewBottom - trackTop;
    const trackH =
      trackRef.current.offsetHeight - TRACK_TOP_PX - TRACK_BOTTOM_PAD_PX;
    const clamped = Math.min(Math.max(raw, 0), trackH);
    setFillHeight(clamped);

    // 활성 노드 판별
    const next = new Set<number>();
    nodeRefs.current.forEach((el, i) => {
      if (!el || !trackRef.current) return;
      const nodeTop =
        el.offsetTop + NODE_OFFSET_PX - TRACK_TOP_PX;
      if (clamped >= nodeTop) next.add(i);
    });
    setActiveSet(next);
  }, []);

  useMotionValueEvent(scrollY, "change", recalc);

  useEffect(() => {
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, [recalc]);

  return (
    <section className="overflow-hidden bg-brand-beige px-6 pt-24 pb-40 dark:bg-[#38261B] md:px-12">
      <div className="mx-auto max-w-5xl">
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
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

        {/* 타임라인 본체 */}
        <div
          ref={trackRef}
          className="relative"
          style={
            {
              "--rail": "98px",
              "--gap": "24px",
              "--node-top": `${NODE_OFFSET_PX}px`,
            } as React.CSSProperties
          }
        >
          {/* 배경 트랙 (믿음의 선조들과 100% 동일한 고급 발광 레일) */}
          <div
            aria-hidden="true"
            className="absolute left-[var(--rail)] top-[calc(1.5rem+18px)] w-2 -translate-x-1/2 rounded-full bg-brand-gold/15 backdrop-blur-sm border border-white/20 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
            style={{
              height: `calc(100% - ${TRACK_TOP_PX + TRACK_BOTTOM_PAD_PX}px)`,
            }}
          />
          {/* 게이지 채움선 (빛나는 골드 라인 & 아우라 글로우 - 믿음의 선조들 원본 동일) */}
          <motion.div
            aria-hidden="true"
            className="absolute left-[var(--rail)] top-[calc(1.5rem+18px)] w-2.5 origin-top -translate-x-1/2 rounded-full backdrop-blur-md border border-white/70 dark:border-white/30 transition-[background-color,box-shadow] duration-500 bg-gradient-to-b from-brand-gold via-amber-200 to-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.8),0_0_35px_rgba(255,255,255,0.5)]"
            style={{ height: `${fillHeight}px` }}
          />

          {/* 문서 카드 목록 */}
          {SORTED_DOCS.map((doc, i) => {
            const isActive = activeSet.has(i);
            const isExpanded = expandedIndex === i;

            return (
              <div
                key={`${doc.name}-${i}`}
                ref={(el) => { nodeRefs.current[i] = el; }}
                className="relative pb-10 pl-[calc(var(--rail)+var(--gap))]"
              >
                {/* 좌측 거터: 연도 */}
                <div className="absolute left-0 top-[var(--node-top)] flex w-[calc(var(--rail)-22px)] -translate-y-1/2 flex-col items-end pr-1 text-right leading-none">
                  <span
                    className={`text-[10px] font-bold tracking-wider transition-colors duration-500 md:text-xs ${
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

                {/* 직선 가로 커넥터 (믿음의 선조들과 100% 동일) */}
                <motion.div
                  animate={isActive ? { scaleX: 1, opacity: 0.95 } : { scaleX: 0.45, opacity: 0.3 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className={`absolute left-[var(--rail)] top-[var(--node-top)] z-10 h-[2px] w-[var(--gap)] origin-left -translate-y-1/2 rounded-full ${
                    isActive
                      ? "bg-brand-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                      : "bg-brand-gold/30"
                  }`}
                />

                {/* 라인 위의 노드 (믿음의 선조들: 골드-앰버 그라데이션 + 화이트 코어 + 아우라 조명) */}
                <motion.div
                  className={`absolute left-[var(--rail)] top-[var(--node-top)] z-20 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full pointer-events-auto cursor-pointer transition-all duration-300 ${
                    isActive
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

                {/* 카드 */}
                <div className="relative">
                  {/* 카드 뒤 글로우 (믿음의 선조들 원본 동일) */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.6 }}
                    className="pointer-events-none absolute -inset-1 -z-10 rounded-[24px] bg-brand-gold/15 blur-xl"
                  />

                  <motion.div
                    variants={cardVariants}
                    initial="inactive"
                    animate={isActive ? "active" : "inactive"}
                    className={`rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 dark:bg-[#2C1D13] md:p-6 ${
                      isActive
                        ? "border-brand-gold/55 shadow-[0_0_35px_rgba(184,144,60,0.18)] hover:shadow-md cursor-pointer"
                        : "border-brand-navy-light/8 dark:border-brand-grey/8"
                    }`}
                    onClick={() =>
                      isActive && setExpandedIndex(isExpanded ? null : i)
                    }
                >
                  {/* 카드 상단: 카테고리 뱃지 + 이름 + 우측 톤앤매너 이미지 */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-widest uppercase transition-colors duration-300 ${
                            isActive
                              ? "bg-brand-gold/10 border border-brand-gold/55 text-brand-gold dark:bg-[#4A3527] dark:text-[#E5D5C5]"
                              : "bg-brand-navy-light/5 border border-brand-navy-light/10 text-brand-navy-light/50 dark:text-brand-grey/40"
                          }`}
                        >
                          {doc.category}
                        </span>
                        {isActive && (
                          <span
                            className="text-brand-gold/60 transition-transform duration-300 sm:hidden shrink-0"
                            style={{
                              transform: isExpanded
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                            }}
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2.5"
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </span>
                        )}
                      </div>
                      <h3
                        className={`text-lg font-extrabold md:text-xl transition-colors duration-300 ${
                          isActive
                            ? "text-brand-navy dark:text-brand-grey"
                            : "text-brand-navy/50 dark:text-brand-grey/50"
                        }`}
                      >
                        {doc.name}
                      </h3>
                      <p
                        className={`text-xs md:text-sm font-medium tracking-wide mt-0.5 transition-colors duration-300 ${
                          isActive
                            ? "text-brand-navy-light/60 dark:text-brand-grey/60"
                            : "text-brand-navy-light/30 dark:text-brand-grey/30"
                        }`}
                      >
                        {doc.nameEng}
                      </p>
                    </div>

                    {/* 우측 톤앤매너 이미지 프레임 (믿음의 선조들과 동일한 고풍스러운 양피지/성화 스타일) */}
                    <div className="flex items-center gap-3 shrink-0">
                      {doc.image && (
                        <div
                          className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border transition-all duration-500 shadow-md ${
                            isActive
                              ? "border-brand-gold/60 shadow-[0_0_15px_rgba(184,144,60,0.3)] ring-1 ring-brand-gold/40"
                              : "border-brand-navy-light/10 dark:border-brand-grey/10 opacity-60"
                          } bg-[#1A120B]`}
                        >
                          <Image
                            src={doc.image}
                            alt={doc.name}
                            fill
                            sizes="(max-width: 640px) 64px, 80px"
                            className={`object-cover transition-all duration-700 ${
                              isActive
                                ? "sepia-[0.25] contrast-105 scale-100"
                                : "sepia-[0.5] contrast-90 grayscale-[0.3]"
                            }`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                        </div>
                      )}
                      {isActive && (
                        <span
                          className="text-brand-gold/60 transition-transform duration-300 hidden sm:inline-block shrink-0"
                          style={{
                            transform: isExpanded
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                          }}
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2.5"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 한 줄 설명 */}
                  <p
                    className={`mt-3 text-sm leading-relaxed transition-colors duration-300 ${
                      isActive
                        ? "text-brand-navy-light dark:text-brand-grey/80"
                        : "text-brand-navy-light/40 dark:text-brand-grey/40"
                    }`}
                  >
                    {doc.desc}
                  </p>

                  {/* 펼쳐지는 상세 설명 */}
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="mt-5 pt-5 border-t border-brand-gold/15 space-y-4 text-xs md:text-sm leading-relaxed"
                    >
                      {/* 메타데이터 표 스타일 레이아웃 */}
                      <div data-glass className="relative grid grid-cols-1 md:grid-cols-2 gap-4 bg-brand-beige/40 dark:bg-brand-navy-light/25 p-4 rounded-xl border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8">
                        <div>
                          <span className="text-[10px] font-black text-brand-gold uppercase tracking-widest block">작성 시기 / 기간</span>
                          <p className="font-semibold text-brand-navy dark:text-brand-grey mt-0.5">
                            {doc.period}
                          </p>
                        </div>
                        <div>
                          <span className="text-[10px] font-black text-brand-gold uppercase tracking-widest block">작성 주체 (주도 회의)</span>
                          <p className="font-semibold text-brand-navy dark:text-brand-grey mt-0.5">
                            {doc.author}
                          </p>
                        </div>
                        <div className="md:col-span-2">
                          <span className="text-[10px] font-black text-brand-gold uppercase tracking-widest block">작성 배경</span>
                          <p className="font-medium text-brand-navy-light dark:text-[#DBCAB9] mt-0.5 break-keep">
                            {doc.background}
                          </p>
                        </div>
                        <div className="md:col-span-2">
                          <span className="text-[10px] font-black text-brand-gold uppercase tracking-widest block">역사적 의의</span>
                          <p className="font-semibold text-brand-navy dark:text-[#DBCAB9] mt-0.5 break-keep">
                            {doc.significance}
                          </p>
                        </div>
                      </div>

                      {/* 핵심 상세 정보 */}
                      <div className="pl-1 text-brand-navy-light/95 dark:text-brand-grey/90 font-medium">
                        <span className="text-[10px] font-black text-brand-gold uppercase tracking-widest block mb-1">핵심 내용</span>
                        <p className="text-sm md:text-base leading-relaxed break-keep">
                          {doc.detail}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </div>
          );
          })}
        </div>
      </div>
    </section>
  );
}
