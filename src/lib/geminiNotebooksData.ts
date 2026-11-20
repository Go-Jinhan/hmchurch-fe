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
  "https://drive.google.com/drive/folders/1RjKqmpG1DXkaUoR4MbI3a7WKQZutajG3";

export const GEMINI_NOTEBOOKS_DATA: GeminiNotebookItem[] = [
  {
    id: "old-testament",
    title: "성경강해(구약)",
    category: "구약 성경 39권",
    desc: "신원균 목사님의 구약 성경 강해 자막 및 카페 정리 자료 기반 학습 데이터",
    url: "https://notebooklm.google.com/notebook/53db2bb1-7bf7-4c9c-b17b-9c14f95f5f05",
    badge: "구약 전편 학습",
    lastUpdated: "2026.11.20",
    docCount: 44,
  },
  {
    id: "new-testament",
    title: "성경강해(신약)",
    category: "신약 성경 27권",
    desc: "신원균 목사님의 신약 성경 강해 자막 및 카페 정리 자료 기반 학습 데이터",
    url: "https://notebooklm.google.com/notebook/1906c021-2f0e-4eee-bdee-d424e36d19ea",
    badge: "신약 전편 학습",
    lastUpdated: "2026.10.12",
    docCount: 35,
  },
  {
    id: "institutes",
    title: "기독교 강요",
    category: "존 칼빈 명저",
    desc: "기독교 강요 강의 자막 및 핵심 요약 문서 기반 개혁주의 핵심 가치 데이터",
    url: "https://notebooklm.google.com/notebook/1d4880d3-20dc-49c8-9da7-5eff5b35c59a",
    badge: "존 칼빈 명저",
    lastUpdated: "2026.10.12",
    docCount: 28,
  },
  {
    id: "catechism",
    title: "교리문답 및 신조",
    category: "웨스트민스터 & 하이델베르크",
    desc: "장로교 표준 신조, 웨스트민스터 신앙고백서, 하이델베르크 교리문답 자막",
    url: "https://notebooklm.google.com/notebook/d04e63ef-8a23-49de-a655-a112c207b284",
    badge: "정통 교리 문답",
    lastUpdated: "2026.10.12",
    docCount: 31,
  },
  {
    id: "reformed-etc",
    title: "개혁주의(기타)",
    category: "교회사 & 신앙 상담",
    desc: "초대·중세 교회사, 청교도 신앙 역사, 시편 찬송 및 목회 상담 자료",
    url: "https://notebooklm.google.com/notebook/6f585385-87d9-4112-a74b-46f85d33dc16",
    badge: "개혁 신학 자료",
    lastUpdated: "2026.11.20",
    docCount: 25,
  },
  {
    id: "systematic-theology",
    title: "조직신학",
    category: "기독교 7대 교리",
    desc: "성경론, 신론, 인간론, 기독론, 구원론, 교회론, 종말론 핵심 강의 및 칼럼",
    url: "https://notebooklm.google.com/notebook/ebf5a88f-fba5-4482-816b-a0ff56c9282d",
    badge: "조직신학 교리",
    lastUpdated: "2026.11.20",
    docCount: 40,
  },
];

/**
 * 질문이 교회 일반 안내(위치/주차, 예배시간, 목사님 소개, 교회/교단 소개, 온라인 채널, 연락처/상담 등)인지 판별
 */
export function isChurchInfoQuestion(question: string): boolean {
  const q = (question || "").replace(/\s+/g, "").toLowerCase();
  if (!q) return false;

  return /(위치|주차|오시는길|찾아오는|약도|지하철|버스|주소|교통|예배시간|시간표|주일예배|수요예배|오전예배|오후예배|신원균|목사님이력|목사님소개|목사님경력|목사님학력|교회소개|교단소개|어떤교회|온라인채널|유튜브|유투브|네이버카페|밴드|페이스북|인스타|연락처|상담|전화번호|핸드폰|이메일|헌금|계좌|계좌번호|후원금|입금|송금)/.test(
    q,
  );
}

/**
 * 인사, 감사, 작별 등 일상 대화 발화인지 판별
 */
export function isChitchatQuestion(question: string): boolean {
  const q = (question || "").replace(/\s+/g, "").toLowerCase();
  if (!q) return false;

  return (
    /^(안녕|안녕하세요|반가워|반갑습니다|하이|헬로|hello|hi|hey|고마워|고맙습니다|감사합니다|감사해요|thx|thanks|수고|수고하셨습니다|잘가|바이|bye|좋은아침|좋은하루|샬롬)$/.test(
      q,
    ) ||
    /(안녕(하세요|하십니까|해요)?|반갑(습니다|네요|군)?|감사(합니다|해요|드립니다)|고맙(습니다|네요)|수고(하세요|하셨습니다))/i.test(
      q,
    )
  );
}

/**
 * AI 자신의 정체성, 이름, 역할, 자기소개 질문인지 판별
 */
export function isAboutSelfQuestion(question: string): boolean {
  const q = (question || "").replace(/\s+/g, "").toLowerCase();
  if (!q) return false;

  return /(너는누구|누구니|누구야|누구세요|누구인가|자기소개|소개해줘|소개해봐|역할이|무슨역할|정체가|너의역할|네역할|너는뭐하는|뭐하는ai|무슨ai|오직ai|ozic|무슨일해|어떤일을해|무엇을할수|할수있는일|기능이뭐|뭘도와)/i.test(
    q,
  );
}

/**
 * 명백한 성경·신학·교리·신앙생활 관련 지식 질문인지 판별
 * 인사, 역할/자기소개, 교회 일반 안내 등 비신학 질문은 제외한다.
 */
export function isTheologyQuestion(question: string): boolean {
  const q = (question || "").replace(/\s+/g, "").toLowerCase();
  if (!q) return false;

  if (isChurchInfoQuestion(q) || isChitchatQuestion(q) || isAboutSelfQuestion(q)) {
    return false;
  }

  return /(성경|구약|신약|말씀|창세기|출애굽|레위|민수|신명|여호수아|사사|룻기|사무엘|열왕|역대|에스라|느헤미야|에스더|욥기|시편|잠언|전도서|아가|이사야|예레미야|에스겔|다니엘|호세아|요엘|아모스|요나|미가|하박국|말라기|복음서|마태|마가|누가|요한|사도행전|로마서|고린도|갈라디아|에베소|빌립보|골로새|데살로니가|디모데|디도|빌레몬|히브리|야고보|베드로|계시록|바울|아브라함|모세|다윗|솔로몬|예수님|그리스도|십자가|부활|구원|이신칭의|칭의|성화|영화|예정|선택|삼위일체|성령|신론|인간론|기독론|교회론|종말론|성례|세례|성찬|유아세례|웨스트민스터|신앙고백|요리문답|소요리|대요리|교리문답|하이델베르크|도르트|벨직|사도신경|십계명|주기도문|기독교강요|칼빈|칼뱅|칼빈주의|개혁주의|청교도|교회사|율법|복음|은혜|믿음|죄|회개|회심|중생|언약|천국|지옥|심판|주일성수|안식일|십일조|헌금)/.test(
    q,
  );
}

/**
 * 백엔드 이벤트 누락이나 네트워크 지연 시 프론트엔드에서 신학/교리 주제에 맞춰 보완하는 안전망 노트북 추천 함수
 * 성경·신학·교리 질문이 아닌 일반 대화(인사, 역할/소개, 교회 시설/안내 등)에는 빈 배열([])을 반환한다.
 */
export function getFallbackNotebookIds(question: string): string[] {
  if (!question || !isTheologyQuestion(question)) {
    return [];
  }

  const q = question.replace(/\s+/g, "").toLowerCase();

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
  if (/(교회사|청교도|시편찬송|결혼관|가정관|직업관|경제관|십일조|헌금|주일성수)/.test(q)) {
    return ["reformed-etc", "catechism"];
  }

  // 신학/교리 키워드가 매칭되지 않는 일반 질문에는 노트북을 추천하지 않음
  return [];
}
