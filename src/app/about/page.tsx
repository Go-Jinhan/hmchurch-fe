"use client";

import { motion, useScroll, useSpring, useMotionValueEvent, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { toBlob } from "html-to-image";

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
  birthPlace: string;
  activityPlace: string;
  keyWorks: string;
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
    birthPlace: "북아프리카 타가스테",
    activityPlace: "북아프리카 히포",
    keyWorks: "고백록, 신국론, 삼위일체론, 기독교 교양",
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
    influence: "개혁파 신학의 체계화",
    relation: "어거스틴의 은혜론 계승",
    birthPlace: "프랑스 누아용",
    activityPlace: "스위스 제네바",
    keyWorks: "기독교 강요, 제네바 요리문답, 성경 주석(로마서, 시편 등)",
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
    influence: "스코틀랜드 장로교회 설립",
    relation: "칼빈의 제자, 장로교 창시",
    birthPlace: "스코틀랜드 해딩턴",
    activityPlace: "스코틀랜드 에든버러",
    keyWorks: "스코틀랜드 종교개혁사, 제1 치리서, 예정론에 관한 소고",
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
    influence: "제네바 아카데미 발전",
    relation: "칼빈의 신학적 후계자",
    birthPlace: "프랑스 베즐레",
    activityPlace: "스위스 제네바",
    keyWorks: "신약성경 라틴어 번역 및 주석, 기독교 신앙고백",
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
    influence: "개혁파 정통주의 확립",
    relation: "도르트 신조 옹호자",
    birthPlace: "스위스 제네바",
    activityPlace: "스위스 제네바",
    keyWorks: "변증신학 강요 (전 3권), 그리스도의 만족에 관하여",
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
    birthPlace: "미국 필라델피아",
    activityPlace: "미국 프린스턴",
    keyWorks: "조직신학 (전 3권), 로마서 주석, 고린도전서 주석",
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
    influence: "성경 무오성 변증",
    relation: "핫지의 후계자",
    birthPlace: "미국 켄터키",
    activityPlace: "미국 프린스턴",
    keyWorks: "성경의 영감과 권위, 개혁신학과 정통주의, 칼빈과 칼빈주의",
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
    influence: "영역 주권 및 신칼빈주의 주창",
    relation: "네덜란드 개혁주의 부흥",
    birthPlace: "네덜란드 마슬라위스",
    activityPlace: "네덜란드 암스테르담",
    keyWorks: "칼빈주의 강연, 일반은혜론, 성령의 사역, 반혁명 국가학",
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
    influence: "개혁교의학 체계화",
    relation: "카이퍼와 함께 네덜란드 신학 주도",
    birthPlace: "네덜란드 호헤베인",
    activityPlace: "네덜란드 캄펜 & 암스테르담",
    keyWorks: "개혁교의학 (전 4권), 하나님의 큰 일, 찬양의 제사",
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
    influence: "조직신학 교과서 집필",
    relation: "바빙크의 신학을 미국에 전달",
    birthPlace: "네덜란드 에먼",
    activityPlace: "미국 그랜드래피즈",
    keyWorks: "조직신학 (Systematic Theology), 기독교 교리사",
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
    influence: "자유주의에 대항, 정통주의 수호",
    relation: "워필드의 제자, 웨스트민스터 신학교 설립",
    birthPlace: "미국 메릴랜드",
    activityPlace: "미국 웨스트민스터 신학교",
    keyWorks: "기독교와 자유주의, 바울 종교의 기원, 신약 헬라어 입문",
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
    influence: "전제론적 변증학 정립",
    relation: "메이첸과 함께 신학교 설립",
    birthPlace: "네덜란드 흐로테하스트",
    activityPlace: "미국 웨스트민스터 신학교",
    keyWorks: "변증학, 기독교 지식론, 칼빈주의 변증학",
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
    influence: "한국 보수신학 기틀 마련",
    relation: "메이첸과 반 틸의 제자",
    birthPlace: "평안북도 벽동",
    activityPlace: "대한민국 서울",
    keyWorks: "교의신학 (전 7권), 기독교 근대신학 난제 선평",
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
    influence: "성경 66권 주석 완간 및 개혁주의 전파",
    relation: "메이첸과 반 틸의 제자",
    birthPlace: "평안북도 철산",
    activityPlace: "대한민국 서울 & 부산",
    keyWorks: "성경 주석 (신구약 66권 전권), 개혁주의 신학, 성경신학",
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
    influence: "한국 개혁파 조직신학 발전 및 교육",
    relation: "한국 성경신앙신학회 창립 및 계승",
    birthPlace: "함경남도 함흥",
    activityPlace: "대한민국 안양",
    keyWorks: "조직신학 (상/하), 성경적 구원론, 개혁파 성령론",
    portrait: "/images/forefather/조석만박사.png",
  },
].sort((a, b) => a.birthYear - b.birthYear);

const LINEAGE_START_YEAR = 0;
const LINEAGE_END_YEAR = 2026;
const LINEAGE_YEAR_RANGE = LINEAGE_END_YEAR - LINEAGE_START_YEAR;
const LINEAGE_ERA_MARKS = [0, 200, 400, 1000, 1500, 1517, 1600, 1700, 1800, 1900, 1945, 1948, 2000, 2026];

const TIMELINE_SEGMENTS = [
  { year: 0, ratio: 0.0 },
  { year: 200, ratio: 0.042 },
  { year: 354, ratio: 0.080 },
  { year: 400, ratio: 0.102 },
  { year: 500, ratio: 0.132 },
  { year: 1000, ratio: 0.138 },
  { year: 1500, ratio: 0.180 },
  { year: 1509, ratio: 0.200 },
  { year: 1514, ratio: 0.228 },
  { year: 1517, ratio: 0.260 },
  { year: 1520, ratio: 0.296 },
  { year: 1600, ratio: 0.368 },
  { year: 1700, ratio: 0.470 },
  { year: 1800, ratio: 0.572 },
  { year: 1850, ratio: 0.630 },
  { year: 1900, ratio: 0.750 },
  { year: 1905, ratio: 0.765 },
  { year: 1934, ratio: 0.820 },
  { year: 1945, ratio: 0.885 },
  { year: 1948, ratio: 0.920 },
  { year: 2000, ratio: 0.950 },
  { year: 2026, ratio: 1.000 },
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

function TheologicalLineageSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1152);
  const [windowWidth, setWindowWidth] = useState(1280);

  const [viewMode, setViewMode] = useState<"timeline" | "gallery">("timeline");
  const galleryCaptureRef = useRef<HTMLDivElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [selectedPersonIndex, setSelectedPersonIndex] = useState<number | null>(null);
  const [copiedProfile, setCopiedProfile] = useState<boolean>(false);

  const handleCopyProfileText = async (person: TheologicalLineagePerson) => {
    const textToCopy = `[신학자 프로필]
이름: ${person.name} (${person.eng})
생애: A.D. ${person.birthYear} - A.D. ${person.deathYear}
분류: ${person.stream}
출생 지역: ${person.birthPlace}
주 활동지: ${person.activityPlace}
신학적 유산: ${person.influence}
계보 및 연결: ${person.relation}
신학적 조명: ${person.name}은(는) 개혁주의 정통 신학적 흐름 위에서 ${person.influence}을(를) 정초하여 후대에 지대한 공헌을 하였으며, ${person.relation}의 밀접한 신학적 계보를 잇고 있습니다.
주요 저서: ${person.keyWorks}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedProfile(true);
      setTimeout(() => setCopiedProfile(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const handleCopyImage = async () => {
    if (!galleryCaptureRef.current) return;
    setCopyStatus("loading");
    
    try {
      const copyPromise = (async () => {
        const blob = await toBlob(galleryCaptureRef.current!, {
          backgroundColor: document.documentElement.classList.contains("dark") ? "#38261B" : "#fbf9f4",
          style: {
            borderRadius: "0px",
          },
          quality: 0.98,
          cacheBust: true,
        });
        if (!blob) throw new Error("Blob generation failed");
        return blob;
      })();

      await navigator.clipboard.write([
        new ClipboardItem({
          "image/png": copyPromise
        })
      ]);

      setCopyStatus("success");
      setTimeout(() => setCopyStatus("idle"), 2500);
    } catch (error) {
      console.error("이미지 복사 중 에러 발생:", error);
      setCopyStatus("error");
      setTimeout(() => setCopyStatus("idle"), 2000);
    }
  };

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
  
  const originalScrollY = useRef<number | null>(null);
  const hoverMousePos = useRef<{ x: number; y: number } | null>(null);
  const isAutoScrolling = useRef(false);
  const containerHeightRef = useRef<number>(4000);
  const totalHeightRef = useRef<number>(4000);

  useEffect(() => {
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
      setHoveredIndex(null);
    }
  }, [activeLineage, hoveredIndex]);

  useEffect(() => {
    setMounted(true);
    if (!containerRef.current) return;
    const updateWidth = () => {
      setContainerWidth(containerRef.current?.offsetWidth || 1152);
      setWindowWidth(window.innerWidth);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const isDesktop = windowWidth >= 1250;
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
      const isLeft = index % 2 === 0;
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
  
  containerHeightRef.current = containerHeight;
  totalHeightRef.current = totalHeight;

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
        scrollTargetY += 200; // 살짝 위쪽으로 타협 조정 (기존 280)
      } else if (person.name === "박형룡 박사") {
        scrollTargetY -= 80; // 조금 위쪽으로 포커싱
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
            <div className="md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 flex items-center gap-3 z-10">
              {viewMode === "gallery" && (
                <button 
                  onClick={handleCopyImage}
                  disabled={copyStatus === "loading"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold bg-brand-gold/10 px-4 py-2 text-xs font-bold text-brand-gold shadow-sm transition-all duration-300 hover:bg-brand-gold hover:text-white cursor-pointer disabled:opacity-50"
                >
                  {copyStatus === "loading" ? (
                    <>
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-brand-gold border-t-transparent animate-spin" />
                      복사 중...
                    </>
                  ) : copyStatus === "success" ? (
                    <>
                      <svg className="w-3.5 h-3.5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                      복사 완료!
                    </>
                  ) : copyStatus === "error" ? (
                    <>
                      <svg className="w-3.5 h-3.5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      실패
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                      이미지 복사
                    </>
                  )}
                </button>
              )}
              <button
                onClick={() => setViewMode(viewMode === "timeline" ? "gallery" : "timeline")}
                className="inline-flex items-center gap-2 rounded-full border border-brand-gold bg-brand-gold/10 px-5 py-2 text-xs font-bold text-brand-gold shadow-sm transition-all duration-300 hover:bg-brand-gold hover:text-white dark:bg-black/20 cursor-pointer"
              >
                {viewMode === "timeline" ? (
                  <>
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    갤러리 보기
                  </>
                ) : (
                  <>
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16M12 7H6M12 12h6M12 17H6" />
                    </svg>
                    연표 보기
                  </>
                )}
              </button>
            </div>
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-brand-navy-light dark:text-brand-grey/90 md:text-sm">
            A.D. 0년부터 현재까지 개혁주의 전통과 신학의 대를 이어간 선조들의 역사적 생애를 타임라인으로 탐색합니다.
          </p>
          <div className="mx-auto mt-4 h-1 w-8 bg-brand-gold" />
        </motion.div>

        <div style={{ display: viewMode === "timeline" ? "block" : "none" }}>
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
            className={`absolute z-0 w-1.5 rounded-full bg-brand-gold/10 shadow-[0_0_0_8px_rgba(158,111,72,0.05)] ${
              isDesktop ? "left-1/2 -translate-x-1/2" : "left-6 -translate-x-1/2"
            }`}
            style={{ top: "0px", height: `${timelineMaxHeight}px` }}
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
                let cPercent = 2;
                if (person.birthYear >= 1800) {
                  cPercent = Math.floor(index / 2) % 2 === 0 ? 5 : 1;
                }
                if (person.name === "박형룡 박사") {
                  cPercent = 0; // 박형룡 박사의 카드는 더 바깥(0%)으로 뺌
                } else if (person.name === "조석만 박사") {
                  cPercent = 8; // 조석만 박사의 카드는 약간 안쪽(8%)으로 들임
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

              if (person.name === "조석만 박사") {
                // 조석만 박사의 선은 카드의 오른쪽 윗면 모서리를 타고 들어가 윗면과 연결되도록 드로잉
                const endXPosition = isDesktop ? containerWidth * 0.40 : 24 + gap;
                const safeMidX = endXPosition;
                const turnY1 = nodeY - r;
                const turnY2 = cardY + r;
                
                absolutePath = isDesktop ? `
                  M ${startX} ${nodeY}
                  H ${safeMidX + r}
                  Q ${safeMidX} ${nodeY}, ${safeMidX} ${turnY1}
                  V ${turnY2}
                  Q ${safeMidX} ${cardY}, ${safeMidX - r} ${cardY}
                  H ${safeMidX - 30}
                `.trim().replace(/\s+/g, " ") : `
                  M ${startX} ${nodeY}
                  H ${safeMidX}
                  V ${cardY}
                `.trim().replace(/\s+/g, " ");
              } else {
                // 기본적으로 중앙 부근에서 꺾이도록 함
                let baseMidX = (startX + endX) / 2;
                let minSafeDist = isDesktop ? 140 : 12;

                const verticalOffset = isDesktop
                  ? (isLeft ? -12 - (index * 2) : 12 + (index * 2))
                  : 0;
                const midX = baseMidX + verticalOffset;
                const isUp = absoluteCardCenterY > nodeY;

                if (Math.abs(absoluteCardCenterY - nodeY) > r * 2) {
                  const toMidDir = midX > startX ? 1 : -1;
                  const toEndDir = endX > midX ? 1 : -1;
                  
                  // Ensure the bending point is safely past the text
                  let safeMidX = midX;
                  if (isLeft && startX - safeMidX < minSafeDist) {
                    safeMidX = startX - minSafeDist;
                  } else if (!isLeft && safeMidX - startX < minSafeDist) {
                    safeMidX = startX + minSafeDist;
                  }

                  const turnY1 = nodeY + (isUp ? r : -r);
                  const turnY2 = absoluteCardCenterY - (isUp ? r : -r);

                  absolutePath = `
                    M ${startX} ${nodeY}
                    H ${safeMidX - toMidDir * r}
                    Q ${safeMidX} ${nodeY}, ${safeMidX} ${turnY1}
                    V ${turnY2}
                    Q ${safeMidX} ${absoluteCardCenterY}, ${safeMidX + toEndDir * r} ${absoluteCardCenterY}
                    H ${endX}
                  `.trim().replace(/\s+/g, " ");
                } else {
                  if (Math.abs(absoluteCardCenterY - nodeY) < 1) {
                    absolutePath = `M ${startX} ${nodeY} H ${endX} l 0 0.01`;
                  } else {
                    // Add a safe straight horizontal line before starting the C curve
                    const minSafeDist = isDesktop ? 140 : 12;
                    const curveStartX = isLeft ? startX - minSafeDist : startX + minSafeDist;
                    const curveMidX = isLeft ? Math.min(midX, curveStartX - 10) : Math.max(midX, curveStartX + 10);
                    
                    absolutePath = `M ${startX} ${nodeY} H ${curveStartX} C ${curveMidX} ${nodeY}, ${curveMidX} ${absoluteCardCenterY}, ${endX} ${absoluteCardCenterY}`;
                  }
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
                    <filter id={`glow-${index}`} filterUnits="userSpaceOnUse" x="-50%" y="-50%" width="200%" height="200%">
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
                      className="relative z-10 bg-brand-beige dark:bg-[#38261B] px-3.5 py-1.5 text-[10px] md:text-xs font-bold tracking-widest border rounded-full flex items-center gap-1.5 shadow-sm pointer-events-auto transition-colors duration-300 cursor-pointer"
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
                      className="relative z-10 bg-brand-beige dark:bg-[#38261B] px-3.5 py-1.5 text-[10px] md:text-xs font-bold tracking-widest border rounded-full flex items-center gap-1.5 shadow-sm pointer-events-auto transition-colors duration-300 cursor-pointer"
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
                      className="relative z-10 bg-brand-beige dark:bg-[#38261B] w-[180px] py-1 text-[9px] md:text-[10px] font-bold tracking-widest border rounded-full flex items-center justify-center gap-1.5 shadow-sm pointer-events-auto transition-colors duration-300 cursor-pointer text-center"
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
                      className="relative z-10 bg-brand-beige dark:bg-[#38261B] w-[180px] py-1 text-[9px] md:text-[10px] font-bold tracking-widest border rounded-full flex items-center justify-center gap-1.5 shadow-sm pointer-events-auto transition-colors duration-300 cursor-pointer text-center"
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
                  zIndex: hoveredIndex !== null ? (hoveredIndex === index ? 80 : 10) : 10,
                }}
              >
                <motion.div
                  variants={nodeVariants}
                  animate={isActive ? "active" : "inactive"}
                  onClick={(e) => handleClick(index, e)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border bg-[#071326] pointer-events-auto flex items-center justify-center cursor-pointer"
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
                  whileHover={{ 
                    y: -8, 
                    scale: 1.05,
                    zIndex: 60,
                    boxShadow: "0 0 50px 10px rgba(158, 111, 72, 0.4)", 
                    borderColor: "rgba(158, 111, 72, 1)",
                    transition: { type: "spring", stiffness: 700, damping: 20 } 
                  }}
                  onClick={(e) => handleClick(index, e)}
                  className={`absolute rounded-2xl pointer-events-auto cursor-pointer transition-all duration-150 hover:z-[60] ${
                    hoveredIndex !== null
                      ? hoveredIndex === index
                        ? "z-[80] scale-[1.03]"
                        : "z-10 opacity-20 filter blur-[1px]"
                      : "z-20"
                  }`}
                  style={{
                    top: `${cardY}px`,
                    width: isDesktop ? "32%" : `calc(100% - ${24 + gap + 16}px)`,
                    left: isDesktop ? (isLeft ? (person.name === "박형룡 박사" ? "0%" : person.name === "조석만 박사" ? "8%" : (person.birthYear >= 1800 ? (Math.floor(index / 2) % 2 === 0 ? "5%" : "1%") : "2%")) : "auto") : `${24 + gap}px`,
                    right: isDesktop ? (isLeft ? "auto" : (person.name === "박형룡 박사" ? "0%" : person.name === "조석만 박사" ? "8%" : (person.birthYear >= 1800 ? (Math.floor(index / 2) % 2 === 0 ? "5%" : "1%") : "2%"))) : "auto",
                  }}
                >
                  {isDesktop ? (
                    // 기존 데스크탑용 작은 카드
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
                          <p className="border-l-2 border-brand-gold/40 pl-2 text-xs leading-relaxed text-brand-navy-light/90 dark:text-brand-grey/90 font-medium break-keep">
                            {person.relation}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // 모바일용 풀-상세 카드
                    <div className="group flex flex-col overflow-hidden rounded-2xl border border-brand-gold/25 bg-white shadow-xl dark:bg-[#4A3527] dark:shadow-black/60 relative">
                      {/* 복사 버튼 */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyProfileText(person);
                        }}
                        className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-bold text-white transition-colors hover:bg-brand-gold border-0 shadow-sm backdrop-blur-md"
                      >
                        {copiedProfile ? (
                          <>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            복사됨
                          </>
                        ) : (
                          <>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                            복사
                          </>
                        )}
                      </button>

                      {/* 상단 이미지 및 기본 정보 */}
                      <div className="flex flex-row p-4 gap-4 bg-brand-beige/30 dark:bg-[#38261B]/60 border-b border-brand-gold/10">
                        <div className="relative w-24 h-28 shrink-0 overflow-hidden rounded-xl border border-brand-gold/20 shadow-sm bg-[#1F1712]">
                          {person.portrait && (
                            <Image src={person.portrait} alt={`${person.name} 초상`} fill sizes="96px" className="object-cover object-top" />
                          )}
                        </div>
                        <div className="flex flex-col justify-center">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                            <span className="rounded-full bg-brand-gold/15 px-2 py-0.5 text-[10px] font-bold text-brand-gold">{person.stream}</span>
                            <span className="text-[10px] font-mono font-extrabold text-brand-navy-light/80 dark:text-brand-grey/80">{person.period}</span>
                          </div>
                          <h3 className="text-xl font-extrabold text-brand-navy dark:text-brand-grey pr-6 leading-tight">{person.name}</h3>
                          <p className="text-[11px] font-bold text-brand-navy-light/70 dark:text-brand-grey/60 mt-1">{person.eng}</p>
                        </div>
                      </div>
                      
                      {/* 상세 정보 영역 */}
                      <div className="p-4 flex flex-col gap-4">
                        <div className="grid grid-cols-2 gap-2 pb-3 border-b border-brand-gold/10">
                          <div>
                            <span className="text-[9px] font-black uppercase tracking-widest text-brand-gold block">출생 지역</span>
                            <span className="text-xs font-semibold text-brand-navy dark:text-brand-grey">{person.birthPlace}</span>
                          </div>
                          <div>
                            <span className="text-[9px] font-black uppercase tracking-widest text-brand-gold block">주 활동지</span>
                            <span className="text-xs font-semibold text-brand-navy dark:text-brand-grey">{person.activityPlace}</span>
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-bold text-brand-navy dark:text-brand-grey break-keep">{person.influence}</p>
                          <p className="text-xs font-medium text-brand-navy-light/80 dark:text-brand-grey/70 break-keep mt-1.5 border-l-2 border-brand-gold/40 pl-2">{person.relation}</p>
                        </div>

                        <div className="bg-brand-beige/50 dark:bg-black/20 rounded-xl p-3 border-l-2 border-brand-gold/50">
                          <span className="text-[9px] font-black uppercase tracking-wider text-brand-gold block mb-1">Theological Focus</span>
                          <p className="text-xs leading-relaxed text-brand-navy-light/95 dark:text-brand-grey/90 font-medium break-keep">
                            {person.name}은(는) 개혁주의 정통 신학적 흐름 위에서 <strong>{person.influence}</strong>을(를) 정초하여 후대에 지대한 공헌을 하였으며, <strong>{person.relation}</strong>의 밀접한 신학적 계보를 잇고 있습니다.
                          </p>
                        </div>

                        <div>
                          <span className="text-[10px] font-black uppercase tracking-wider text-brand-gold block mb-1">주요 저서 (Books)</span>
                          <div className="flex items-start gap-1.5 bg-brand-beige/20 dark:bg-black/10 rounded-lg p-2.5">
                            <span className="text-[10px] text-brand-gold mt-0.5">📖</span>
                            <p className="text-xs font-bold leading-snug text-brand-navy-light/95 dark:text-brand-grey/90 break-keep">
                              {person.keyWorks}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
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
                    className={`absolute flex flex-col justify-center transition-all duration-150 ${
                      hoveredIndex === index ? "z-[70] pointer-events-auto" : "z-10 pointer-events-none"
                    }`}
                    style={{
                      top: `${cardY}px`,
                      width: "32%",
                      left: isLeft ? "66%" : "2%",
                    }}
                  >
                    <div className="rounded-2xl border-2 border-brand-gold/45 bg-white/95 dark:bg-[#4A3527]/95 p-5 shadow-[0_25px_60px_rgba(0,0,0,0.5)] dark:shadow-black/60 backdrop-blur-md relative">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyProfileText(person);
                        }}
                        className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-brand-gold/15 px-2.5 py-1 text-[10px] font-bold text-brand-gold transition-colors hover:bg-brand-gold/30 hover:text-brand-navy dark:hover:text-white cursor-pointer border border-brand-gold/30 shadow-sm"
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
                      <span className="text-[10px] font-black uppercase tracking-wider text-brand-gold">Theological Focus</span>
                      <h4 className="mt-1 text-base font-extrabold text-brand-navy dark:text-brand-grey break-keep pr-14">{person.name}의 영향과 유산</h4>
                      <p className="mt-2 text-xs leading-relaxed text-brand-navy-light/95 dark:text-brand-grey/85 font-medium break-keep">
                        {person.influence}을(를) 정초하여 후대에 지대한 공헌을 하였으며, 신학적 흐름상 <strong>{person.relation}</strong>의 밀접한 계보를 이루고 있습니다.
                      </p>
                      <div className="mt-3.5 pt-3.5 border-t border-brand-gold/20">
                        <span className="text-[10px] font-black uppercase tracking-wider text-brand-gold">주요 저서 (BOOKS)</span>
                        <div className="mt-1 flex items-start gap-1.5">
                          <span className="mt-0.5 text-[10px] text-brand-gold">📖</span>
                          <span className="text-xs font-bold text-brand-navy-light/95 dark:text-brand-grey/90 leading-snug break-keep">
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
      </div>
        
      <div style={{ display: viewMode === "gallery" ? "block" : "none" }}>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-6xl"
          >
            <div 
              ref={galleryCaptureRef} 
              className="bg-[#F5F2EB] dark:bg-[#2A1B12] p-8 sm:p-12 rounded-[28px] border-[16px] border-[#38261B] dark:border-[#1F1712] shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-colors duration-300 relative outline outline-2 outline-brand-gold/45 -outline-offset-[16px]"
            >
              <div className="mb-10 text-center select-none pointer-events-none">
                <span className="font-serif text-[10px] font-bold tracking-[0.4em] text-brand-gold/90 uppercase block">THEOLOGICAL LINEAGE OF REFORMED TRADITION</span>
                <h3 className="font-serif text-2xl font-black text-brand-navy dark:text-brand-grey mt-2 tracking-widest">믿음의 선조들 계보</h3>
                <div className="mx-auto mt-3 h-[1.5px] w-24 bg-brand-gold/45" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 min-[1250px]:grid-cols-4 min-[1440px]:grid-cols-5 gap-5">
                {THEOLOGICAL_LINEAGE.map((person, index) => {
                  const portraitTone = index % 5;
                  return (
                    <div
                      key={person.name}
                      onClick={() => setSelectedPersonIndex(index)}
                      className="group overflow-hidden rounded-2xl border border-brand-gold/10 bg-white shadow-sm dark:bg-[#2C1D13] dark:border-brand-gold/15 flex flex-col transition-all duration-300 hover:border-brand-gold/30 hover:shadow-md cursor-pointer"
                    >
                      {/* 이미지 */}
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1F1712]">
                        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                          {person.portrait && (
                            <img
                              src={typeof window !== "undefined" ? `${window.location.origin}${person.portrait}` : person.portrait}
                              alt={`${person.name} 초상`}
                              className="w-full h-full object-cover object-top"
                            />
                          )}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0502]/40 via-transparent to-transparent opacity-60" />
                      </div>

                      {/* 정보 */}
                      <div className="p-3.5 flex flex-col justify-between flex-grow bg-white dark:bg-[#2C1D13] rounded-b-2xl border-t border-brand-gold/10">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-xs font-mono tracking-wider text-brand-gold font-extrabold">
                            A.D. {person.period}
                          </span>
                          <div className="flex items-center justify-between gap-1.5 mt-1">
                            <h4 className="text-base font-extrabold text-brand-navy dark:text-brand-grey group-hover:text-brand-gold transition-colors duration-200 truncate">
                              {person.name}
                            </h4>
                            <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-gold/10 border border-brand-gold/20 px-2.5 py-1 text-[10px] font-bold text-brand-gold tracking-wider dark:bg-[#4A3527] dark:text-[#E5D5C5] dark:border-brand-gold/30">
                              {person.stream}
                            </span>
                          </div>
                          <p className="text-[10px] text-brand-navy-light/75 dark:text-[#DBCAB9] font-bold truncate mt-0.5 tracking-wide">
                            {person.eng}
                          </p>
                          <ul className="mt-2 flex flex-col gap-1 text-[9px] font-medium text-brand-navy-light/70 dark:text-[#DBCAB9]/80 pl-0.5">
                            <li className="truncate flex items-center gap-1.5"><span className="w-0.5 h-0.5 rounded-full bg-brand-gold/60 shrink-0"></span><span>출생: {person.birthPlace}</span></li>
                            <li className="truncate flex items-center gap-1.5"><span className="w-0.5 h-0.5 rounded-full bg-brand-gold/60 shrink-0"></span><span>활동: {person.activityPlace}</span></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 신학자 상세 프로필 모달 */}
        <AnimatePresence>
          {selectedPersonIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 pointer-events-auto">
              {/* 백드롭 오버레이 (클릭 시 닫힘) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPersonIndex(null)}
                className="absolute inset-0 bg-[#0c0502]/60 backdrop-blur-sm cursor-pointer"
              />
              
              {/* 모달 창 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-brand-gold/25 bg-white shadow-2xl dark:bg-[#4A3527] dark:shadow-black/60 flex flex-col max-h-[90vh] pointer-events-auto"
              >
                {/* 모달 우측 상단 액션 버튼 */}
                <div className="absolute right-4 top-4 z-20 flex gap-2">
                  <button
                    onClick={() => {
                      if (selectedPersonIndex !== null) {
                        handleCopyProfileText(THEOLOGICAL_LINEAGE[selectedPersonIndex]);
                      }
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-brand-gold border-0 cursor-pointer shadow-sm backdrop-blur-md"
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
                        프로필 복사
                      </>
                    )}
                  </button>
                  <button 
                    onClick={() => setSelectedPersonIndex(null)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-brand-gold border-0 cursor-pointer shadow-sm backdrop-blur-md"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* 모달 내용 */}
                {(() => {
                  const person = THEOLOGICAL_LINEAGE[selectedPersonIndex];
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] overflow-y-auto max-h-[90vh] custom-scrollbar bg-white dark:bg-[#4A3527]">
                      {/* 이미지 영역 */}
                      <div className="relative h-64 md:h-auto min-h-[300px] overflow-hidden bg-[#1F1712] shrink-0">
                        {person.portrait && (
                          <Image
                            src={person.portrait}
                            alt={`${person.name} 초상`}
                            fill
                            sizes="(max-width: 768px) 100vw, 320px"
                            className="object-cover object-top"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:from-black/40" />
                        <div className="absolute inset-x-4 bottom-4 rounded-xl border border-brand-gold/20 bg-[#071326]/90 px-3 py-2.5 text-center shadow">
                          <span className="block text-xs font-bold text-brand-gold font-mono">A.D. {person.birthYear} - A.D. {person.deathYear}</span>
                          <span className="block text-lg font-bold text-white mt-0.5">{person.name}</span>
                        </div>
                      </div>

                      {/* 정보 영역 */}
                      <div className="p-6 md:p-8 flex flex-col justify-between dark:text-brand-grey text-brand-navy">
                        <div className="flex flex-col gap-5">
                          <div>
                            <span className="rounded-full bg-brand-gold/15 px-3.5 py-1.5 text-[11px] font-bold text-brand-gold tracking-wider">
                              {person.stream}
                            </span>
                            <h3 className="text-3xl font-extrabold mt-3.5 text-brand-navy dark:text-brand-grey">
                              {person.name}
                            </h3>
                            <p className="text-sm text-brand-navy-light/70 dark:text-brand-grey/65 font-medium tracking-wide mt-1.5">
                              {person.eng}
                            </p>
                          </div>

                          <div className="space-y-4 pt-4 border-t border-brand-gold/15">
                            {/* 지역 정보 */}
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <span className="text-[11px] font-black text-brand-gold uppercase tracking-widest block">출생 지역 (Birth)</span>
                                <p className="text-sm font-semibold leading-relaxed text-brand-navy dark:text-brand-grey mt-1">
                                  {person.birthPlace}
                                </p>
                              </div>
                              <div>
                                <span className="text-[11px] font-black text-brand-gold uppercase tracking-widest block">주 활동지 (Activity)</span>
                                <p className="text-sm font-semibold leading-relaxed text-brand-navy dark:text-brand-grey mt-1">
                                  {person.activityPlace}
                                </p>
                              </div>
                            </div>

                            {/* 신학적 영향과 유산 */}
                            <div>
                              <span className="text-[11px] font-black text-brand-gold uppercase tracking-widest block">신학적 유산 (Influence)</span>
                              <p className="text-base font-semibold leading-relaxed text-brand-navy dark:text-brand-grey mt-1 break-keep">
                                {person.influence}
                              </p>
                            </div>
                            
                            {/* 계보 및 계승 관계 */}
                            <div>
                              <span className="text-[11px] font-black text-brand-gold uppercase tracking-widest block">계보 및 연결 (Relation)</span>
                              <p className="text-sm leading-relaxed text-brand-navy-light/90 dark:text-brand-grey/80 mt-1 break-keep">
                                {person.relation}
                              </p>
                            </div>

                            {/* Theological Focus (연표 호버 상세 문구) */}
                            <div className="bg-brand-beige/30 dark:bg-black/20 border-l-3 border-brand-gold/60 p-4 rounded-r-xl mt-4">
                              <span className="text-[11px] font-black text-brand-gold uppercase tracking-widest block">신학적 조명 (Theological Focus)</span>
                              <p className="text-sm leading-relaxed text-brand-navy-light/95 dark:text-brand-grey/90 font-medium mt-1.5 break-keep">
                                {person.name}은(는) 개혁주의 정통 신학적 흐름 위에서 <strong>{person.influence}</strong>을(를) 정초하여 후대에 지대한 공헌을 하였으며, <strong>{person.relation}</strong>의 밀접한 신학적 계보를 잇고 있습니다.
                              </p>
                            </div>

                            {/* Books (주요 저서) */}
                            <div className="bg-brand-beige/30 dark:bg-black/20 border-l-3 border-brand-gold/60 p-4 rounded-r-xl mt-3">
                              <span className="text-[11px] font-black text-brand-gold uppercase tracking-widest block">주요 저서 (Books)</span>
                              <div className="mt-2 flex items-start gap-1.5">
                                <span className="mt-0.5 text-xs text-brand-gold">📖</span>
                                <p className="text-sm leading-relaxed text-brand-navy-light/95 dark:text-brand-grey/90 font-bold break-keep">
                                  {person.keyWorks}
                                </p>
                              </div>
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
              <strong className="font-bold">분당한마음개혁교회는 삼위일체 하나님을 온전히 예배하며, 성경의 권위에 절대 복종하는 정통 장로교회입니다.</strong>{" "}
              사람의 생각과 유행이 아닌, 오직 하나님의 말씀인 성경 66권이 가르치는 바를 성경적 질서와 원리 그대로 순종하기 위해 몸부림치는 공동체입니다.
            </p>
            <p className="text-brand-navy-light dark:text-brand-grey text-sm md:text-base leading-relaxed">
              성도 한 명 한 명이 교리적으로 확고히 세워져 흔들리지 않는 신앙의 기준을 가지도록 체계적인 교리 교육을 가르치고 있습니다.
              신앙의 선조들이 걸었던 정통 신앙의 유산을 배우고자 하시는 모든 분들을 따뜻하게 맞이합니다.
            </p>
            <p className="text-brand-navy-light dark:text-brand-grey text-sm md:text-base leading-relaxed font-bold">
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
