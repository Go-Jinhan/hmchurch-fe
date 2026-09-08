export interface GeminiNotebookItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  url: string;
  badge: string;
  lastUpdated: string;
  docCount: number;
}

export const GOOGLE_DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1_hmchurch_gemini_notebook_archive";

export const GEMINI_NOTEBOOKS_DATA: GeminiNotebookItem[] = [
  {
    id: "old-testament",
    title: "성경강해(구약)",
    category: "구약 성경 39권",
    desc: "신원균 목사님의 구약 성경 강해 자막 및 카페 정리 자료 기반 학습 데이터",
    url: "https://notebooklm.google.com/notebook/53db2bb1-7bf7-4c9c-b17b-9c14f95f5f05",
    badge: "구약 전편 학습",
    lastUpdated: "2026.07.15",
    docCount: 42,
  },
  {
    id: "new-testament",
    title: "성경강해(신약)",
    category: "신약 성경 27권",
    desc: "신원균 목사님의 신약 성경 강해 자막 및 카페 정리 자료 기반 학습 데이터",
    url: "https://notebooklm.google.com/notebook/1906c021-2f0e-4eee-bdee-d424e36d19ea",
    badge: "신약 전편 학습",
    lastUpdated: "2026.07.18",
    docCount: 35,
  },
  {
    id: "institutes",
    title: "기독교 강요",
    category: "존 칼빈 명저",
    desc: "기독교 강요 강의 자막 및 핵심 요약 문서 기반 개혁주의 핵심 가치 데이터",
    url: "https://notebooklm.google.com/notebook/1d4880d3-20dc-49c8-9da7-5eff5b35c59a",
    badge: "존 칼빈 명저",
    lastUpdated: "2026.07.10",
    docCount: 28,
  },
  {
    id: "catechism",
    title: "교리문답 및 신조",
    category: "웨스트민스터 & 하이델베르크",
    desc: "장로교 표준 신조, 웨스트민스터 신앙고백서, 하이델베르크 교리문답 자막",
    url: "https://notebooklm.google.com/notebook/d04e63ef-8a23-49de-a655-a112c207b284",
    badge: "정통 교리 문답",
    lastUpdated: "2026.07.12",
    docCount: 31,
  },
  {
    id: "reformed-etc",
    title: "개혁주의(기타)",
    category: "교회사 & 신앙 상담",
    desc: "초대·중세 교회사, 청교도 신앙 역사, 시편 찬송 및 목회 상담 자료",
    url: "https://notebooklm.google.com/notebook/6f585385-87d9-4112-a74b-46f85d33dc16",
    badge: "개혁 신학 자료",
    lastUpdated: "2026.07.20",
    docCount: 24,
  },
  {
    id: "systematic-theology",
    title: "조직신학",
    category: "기독교 7대 교리",
    desc: "성경론, 신론, 인간론, 기독론, 구원론, 교회론, 종말론 핵심 강의 및 칼럼",
    url: "https://notebooklm.google.com/notebook/ebf5a88f-fba5-4482-816b-a0ff56c9282d",
    badge: "조직신학 교리",
    lastUpdated: "2026.07.22",
    docCount: 39,
  },
];

/**
 * 백엔드 이벤트 누락이나 네트워크 지연 시 프론트엔드에서 즉시 보완하는 안전망 노트북 추천 함수 (항상 1~2개 보장)
 */
export function getFallbackNotebookIds(question: string): string[] {
  const q = (question || "").replace(/\s+/g, "").toLowerCase();

  // 1. 신조 및 교리문답
  if (
    /(웨스트민스터|신앙고백|요리문답|소요리|대요리|교리문답|하이델베르크|도르트|벨직|사도신경|십계명|주기도문)/.test(
      q,
    )
  ) {
    return ["catechism", "systematic-theology"];
  }

  // 2. 기독교 강요 및 칼빈
  if (/(기독교강요|칼빈|칼뱅|칼빈주의)/.test(q)) {
    return ["institutes", "catechism"];
  }

  // 3. 조직신학 / 7대 교리
  if (
    /(조직신학|7대교리|칭의|이신칭의|성화|영화|구원|예정|삼위일체|신론|인간론|기독론|교회론|종말론|성례|세례|성찬|언약)/.test(
      q,
    )
  ) {
    return ["systematic-theology", "catechism"];
  }

  // 4. 구약
  if (
    /(구약|모세오경|창세기|출애굽|레위기|민수기|신명기|여호수아|사사기|룻기|사무엘|열왕기|역대|에스라|느헤미야|에스더|욥기|시편|잠언|전도서|아가|이사야|예레미야|에스겔|다니엘|호세아|요엘|아모스|요나|미가|하박국|말라기|아브라함|모세|다윗|솔로몬)/.test(
      q,
    )
  ) {
    return ["old-testament", "new-testament"];
  }

  // 5. 신약
  if (
    /(신약|복음서|마태|마가|누가|요한복음|사도행전|로마서|고린도|갈라디아|에베소|빌립보|골로새|데살로니가|디모데|디도|빌레몬|히브리|야고보|베드로|요한일서|요한계시록|바울)/.test(
      q,
    )
  ) {
    return ["new-testament", "systematic-theology"];
  }

  // 6. 교회사 / 신앙생활 / 청교도
  if (/(교회사|청교도|시편찬송|대신교단|결혼|가정|직업|경제|십일조|헌금|주일성수)/.test(q)) {
    return ["reformed-etc", "catechism"];
  }

  // 7. 기본값: 장로교 정통 개혁주의 핵심 두 축
  return ["catechism", "systematic-theology"];
}
