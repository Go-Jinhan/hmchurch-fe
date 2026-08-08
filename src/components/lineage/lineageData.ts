// 믿음의 선조들(Theological Lineage) 공유 데이터/유틸
// 데스크탑(DesktopTimeline)과 모바일(MobileTimeline)이 함께 사용하는 순수 데이터 모듈.
// 이 파일은 렌더링 로직을 포함하지 않으며, 의존 방향은 단방향(컴포넌트 → 데이터)이다.

export type TheologicalLineagePerson = {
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

export const THEOLOGICAL_LINEAGE: TheologicalLineagePerson[] = [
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
    portrait: "/images/forefather/어거스틴.jpg",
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
    portrait: "/images/forefather/존칼빈.jpg",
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
    portrait: "/images/forefather/존낙스.jpg",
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
    portrait: "/images/forefather/베자.jpg",
  },
  {
    name: "폴라누스",
    eng: "Amandus Polanus",
    period: "1561-1610",
    birthYear: 1561,
    deathYear: 1610,
    stream: "정통주의",
    depth: 3,
    influence: "초기 개혁파 정통주의 신학의 체계화",
    relation: "베자의 신학적 유산 계승",
    birthPlace: "독일 트로파우",
    activityPlace: "스위스 바젤",
    keyWorks: "기독교 신학 체계 (Syntagma Theologiae Christianae)",
    portrait: "/images/forefather/폴라누스.jpg",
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
    portrait: "/images/forefather/튜레틴.jpg",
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
    portrait: "/images/forefather/핫지.jpg",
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
    portrait: "/images/forefather/워필드.jpg",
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
    portrait: "/images/forefather/카이퍼.jpg",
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
    portrait: "/images/forefather/바빙크.jpg",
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
    portrait: "/images/forefather/벌콥.jpg",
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
    portrait: "/images/forefather/메이첸.jpg",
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
    portrait: "/images/forefather/반틸.jpg",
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
    portrait: "/images/forefather/박형룡박사.jpg",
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
    portrait: "/images/forefather/박윤선박사.jpg",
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
    portrait: "/images/forefather/조석만박사.jpg",
  },
].sort((a, b) => a.birthYear - b.birthYear);

export const LINEAGE_START_YEAR = 0;
export const LINEAGE_END_YEAR = 2026;
export const LINEAGE_YEAR_RANGE = LINEAGE_END_YEAR - LINEAGE_START_YEAR;
export const LINEAGE_ERA_MARKS = [0, 200, 400, 1000, 1500, 1517, 1600, 1700, 1800, 1900, 1945, 1948, 2000, 2026];

export const TIMELINE_SEGMENTS = [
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
  { year: 1934, ratio: 0.800 },
  { year: 1945, ratio: 0.835 },
  { year: 1948, ratio: 0.865 },
  { year: 1957, ratio: 0.875 },
  { year: 2000, ratio: 0.950 },
  { year: 2026, ratio: 1.000 },
];

export function getYearY(year: number, height: number) {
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

export function getYearPosition(year: number) {
  return (getYearY(year, 1000) / 1000) * 100;
}

// 모바일 연표에서 인물 카드 사이에 연도순으로 끼워 넣는 시대 뱃지.
// 각 뱃지의 year를 기준으로 THEOLOGICAL_LINEAGE와 병합 정렬한다.
export type EraBadge = {
  id: string;
  year: number;
  label: string;
};

export const ERA_BADGES: EraBadge[] = [
  { id: "darkages", year: 1000, label: "A.D. 500 - 1500 중세 암흑기" },
  { id: "reformation", year: 1517, label: "A.D. 1517 종교개혁" },
  { id: "liberation", year: 1945, label: "A.D. 1945 광복" },
  { id: "foundation", year: 1948, label: "A.D. 1948 대한민국 건국" },
];

// 모바일 연표 끝부분에 표기할 연도 눈금(인물·카드 없이 연도만 표시)
export type YearMark = {
  year: number;
  label: string; // 연도 숫자 부분(거터 표기)
  note?: string; // 우측에 덧붙일 부가 표기 (예: 현재)
};

export const YEAR_MARKS: YearMark[] = [
  { year: 0, label: "0" },
  { year: 200, label: "200" },
  { year: 2000, label: "2000" },
  { year: 2026, label: "2026", note: "현재" },
];

// 모바일 연표용: 인물 + 시대 뱃지 + 연도 눈금을 연도순으로 병합한 단일 시퀀스.
export type LineageTimelineItem =
  | { type: "person"; year: number; person: TheologicalLineagePerson; personIndex: number }
  | { type: "era"; year: number; badge: EraBadge }
  | { type: "yearmark"; year: number; mark: YearMark };

function itemSortRank(type: LineageTimelineItem["type"]) {
  // 같은 연도면 인물 → 시대 뱃지 → 연도 눈금 순으로 배치
  if (type === "person") return 0;
  if (type === "era") return 1;
  return 2;
}

export const MOBILE_TIMELINE_ITEMS: LineageTimelineItem[] = [
  ...THEOLOGICAL_LINEAGE.map((person, personIndex) => ({
    type: "person" as const,
    year: person.birthYear,
    person,
    personIndex,
  })),
  ...ERA_BADGES.map((badge) => ({ type: "era" as const, year: badge.year, badge })),
  ...YEAR_MARKS.map((mark) => ({ type: "yearmark" as const, year: mark.year, mark })),
].sort((a, b) => {
  if (a.year !== b.year) return a.year - b.year;
  return itemSortRank(a.type) - itemSortRank(b.type);
});
