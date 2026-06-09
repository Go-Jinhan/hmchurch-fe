export const ALL_BOOKS = [
  "개혁주의 신앙고백집 (1998)",
  "개혁주의 신조의 역사와 가치연구 (1999)",
  "개혁주의 서론 (2000)",
  "개혁주의 신론 (2000)",
  "개혁주의 인간론 (2001)",
  "개혁주의 기독론 (2001)",
  "개혁주의 구원론 (2002)",
  "개혁주의 교회론 (2002)",
  "개혁주의 종말론 (2003)",
  "새신자 신앙생활 안내서 (2001)",
  "청소년조직신학입문 (2012)",
  "WCC를 고발하다 (2013)",
  "개혁교회 신앙고백서 해설집 (2015)",
  "웨스트민스터 신앙고백서 해설 33가지 교리 (2017)",
  "웨스트민스터 신앙고백서 교재 33가지 교리 (2017)",
  "질문하는 십대, 대답하는 개혁신학 (2018)",
  "웨스트민스터 다섯 가지 표준문서 (2019)",
  "웨스트민스터 소요리문답 해설 (2020)",
  "어린이 세례와 성찬 (3-13세)에 대한 개혁주의적 비판 (2020)",
  "개혁주의에 기초한 구약성경해설 (교보문고, 2022)",
  "장로교회와 장로정치제도 (부크크, 2022)",
  "개혁주의에 기초한 신약성경해설 (교보문고, 2023)",
];

export const BOOK_ITEMS = [
  {
    slug: "westminster-shorter-catechism",
    title: "웨스트민스터 소요리문답 해설",
    category: "교리 해설",
    year: "2020",
    publisher: "퍼플 · 부크크",
    isbn: "9788924083002",
    pages: "315쪽",
    price: "전자책 8,000원",
    description:
      "장로교회의 표준문서인 웨스트민스터 소요리문답을 1647년 초판과 총회 회의록에 기초해 번역하고, 개혁파 신학의 관점에서 해설한 교리 교육서입니다.",
    detail:
      "부크크 상품 소개에 따르면 본서는 1647년 초판을 기본으로 저자가 직접 번역하고, 웨스트민스터 총회 회의록과 칼빈, 바빙크, 핫지, 벌콥, 박형룡, 조석만 등의 조직신학을 참고해 소요리문답 107문답을 설명합니다. 교리교육을 장로교회의 선택 사항이 아니라 교회의 기초로 제시합니다.",
    image: "/images/books/book_1.jpg",
    topics: ["웨스트민스터 소요리문답", "1647년 초판", "교리교육", "장로교 표준문서"],
    readers: ["소요리문답을 처음 배우는 성도", "가정예배와 교리문답 교육을 준비하는 부모", "장로교 신앙의 기본을 정리하려는 분"],
    usage: ["107문답 순서에 따른 교리 학습", "새가족 및 직분자 기초 교리 교육", "가정과 소그룹 문답 공부"],
    purchaseLinks: [
      {
        label: "교보문고",
        href: "https://product.kyobobook.co.kr/detail/S000060617195",
      },
      {
        label: "부크크 전자책",
        href: "https://bookk.co.kr/bookStore/646abc584222b24502d38761",
      },
    ],
  },
  {
    slug: "old-testament-reformed-commentary",
    title: "개혁주의에 기초한 구약성경해설",
    category: "성경 연구서",
    year: "2022",
    publisher: "퍼플 · 부크크",
    isbn: "9788924094381",
    pages: "645쪽",
    price: "전자책 18,000원",
    description:
      "창세기부터 말라기까지 구약 39권의 중심 흐름과 난해 본문을 개혁주의 성경해석 원리에 따라 정리한 성경 연구서입니다.",
    detail:
      "부크크 소개에 따르면 저자가 30여 년의 장로교 목회와 신학 연구를 바탕으로 정리한 책입니다. 히브리어 원문과 여러 번역본, 칼빈·매튜 풀·카일/델리취·박윤선 등 주석 전통, 개혁교회 신조들의 관점을 참고해 구약 전체 맥락과 각 권의 주요 초점을 안내합니다.",
    image: "/images/books/book_2.jpg",
    topics: ["구약 39권", "개혁주의 성경해석", "언약신학", "난해구절"],
    readers: ["구약 전체의 흐름을 정리하고 싶은 성도", "성경공부 인도자", "개혁주의 성경해석을 배우려는 분"],
    usage: ["구약 통독 동반 자료", "권별 핵심 메시지 정리", "개혁주의 성경해석 원리 학습"],
    purchaseLinks: [
      {
        label: "교보문고",
        href: "https://search.kyobobook.co.kr/search?keyword=9788924094381",
      },
      {
        label: "부크크 전자책",
        href: "https://bookk.co.kr/bookStore/646aecdf4222b24502d4651f",
      },
    ],
  },
  {
    slug: "new-testament-reformed-commentary",
    title: "개혁주의에 기초한 신약성경해설",
    category: "성경 연구서",
    year: "2023",
    publisher: "퍼플 · 부크크",
    isbn: "9788924108026",
    pages: "543쪽",
    price: "전자책 17,000원",
    description:
      "마태복음부터 요한계시록까지 신약 27권의 메시지를 개혁주의 신조와 성경신학의 흐름 안에서 요약한 성경 연구서입니다.",
    detail:
      "부크크 소개는 이 책이 칼빈, 매튜 풀, W. 헨드릭슨, 박윤선, 이상근 주석과 보스, 브루스, 테니 등 신약 연구, 그리고 튜레틴·핫지·바빙크·워필드·메이첸·반틸·박형룡·조석만 등의 조직신학 전통을 참고해 신약을 개혁주의 관점으로 요약했다고 밝힙니다.",
    image: "/images/books/book_3.jpg",
    topics: ["신약 27권", "복음서와 서신서", "개혁주의 성경신학", "요한계시록"],
    readers: ["신약 27권의 구조를 잡고 싶은 성도", "복음서와 서신서를 함께 이해하려는 분", "성경공부 교재를 찾는 인도자"],
    usage: ["신약 통독 보조 자료", "권별 핵심 메시지 정리", "소그룹 성경공부 참고서"],
    purchaseLinks: [
      {
        label: "교보문고",
        href: "https://search.kyobobook.co.kr/search?keyword=9788924108026",
      },
      {
        label: "부크크 전자책",
        href: "https://bookk.co.kr/bookStore/646af9784222b24502d49f29",
      },
    ],
  },
  {
    slug: "westminster-five-standards",
    title: "웨스트민스터 다섯 가지 표준문서",
    category: "번역 및 해설서",
    year: "2019",
    publisher: "디다스코",
    isbn: "9791189397043",
    pages: "348쪽",
    price: "15,000원",
    description:
      "웨스트민스터 신앙고백서, 대요리문답, 소요리문답, 예배모범, 정치형태를 한 권에 담은 장로교 표준문서 번역·해설서입니다.",
    detail:
      "YES24 소개에 따르면 1645-48년에 형성된 다섯 표준문서가 지난 400여 년 동안 정통신앙을 지켜온 대표적인 개혁파 교회의 신앙고백서라는 점을 전제로 합니다. 신앙고백, 교리문답, 예배와 교회 정치가 서로 분리되지 않는 장로교회의 정체성을 함께 보여줍니다.",
    image: "/images/books/book_4.jpg",
    topics: ["신앙고백서", "대요리문답", "소요리문답", "교회정치", "예배모범"],
    readers: ["장로교 정체성을 깊이 배우려는 성도", "직분자 교육을 준비하는 교회", "웨스트민스터 문서를 비교해 읽고 싶은 독자"],
    usage: ["직분자 교육", "교회 헌법과 예배 원리 학습", "신앙고백 문서 입문"],
    purchaseLinks: [
      {
        label: "YES24",
        href: "https://www.yes24.com/Product/Goods/78517354",
      },
      {
        label: "교보문고",
        href: "https://product.kyobobook.co.kr/detail/S000001926515",
      },
      {
        label: "알라딘",
        href: "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=205855380",
      },
      {
        label: "라이프북",
        href: "https://www.lifebook.co.kr/goods/detail.asp?gno=50490",
      },
      {
        label: "갓피플몰",
        href: "https://mall.godpeople.com/?G=9791189397043",
      },
    ],
  },
  {
    slug: "westminster-confession-33-doctrines",
    title: "웨스트민스터 신앙고백서 해설 33가지 성경 핵심교리",
    category: "교리 해설서",
    year: "2017",
    publisher: "디다스코",
    isbn: "9791195656141",
    pages: "314쪽",
    price: "15,000원",
    description:
      "웨스트민스터 신앙고백서 33개 장을 1647년 초판과 총회 회의록을 참고해 번역·해설한 장로교 핵심교리 해설서입니다.",
    detail:
      "YES24 책소개는 본서가 1647년 초판을 기본으로 원문을 번역하고, 1658년 영문판·1659년 라틴판·웨스트민스터 총회 회의록을 참고했다고 설명합니다. 장로교 신앙 개념, 각 장의 논리적 연관성, 신조가 제시한 성경구절을 함께 따라가도록 구성했습니다.",
    image: "/images/books/book_5.png",
    topics: ["웨스트민스터 신앙고백서", "조직신학", "핵심교리", "장로교"],
    readers: ["신앙고백서 입문자", "교리반과 새가족 교육 담당자", "성경 핵심교리를 체계적으로 배우려는 성도"],
    usage: ["교리반 주교재", "개인 교리 독서", "신앙고백서 조항별 학습"],
    purchaseLinks: [
      {
        label: "YES24",
        href: "https://www.yes24.com/Product/Goods/52894259",
      },
      {
        label: "알라딘",
        href: "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=118796625",
      },
      {
        label: "라이프북",
        href: "https://www.lifebook.co.kr/goods/detail.asp?gno=43303",
      },
      {
        label: "갓피플몰",
        href: "https://mall.godpeople.com/?G=9791195656141",
      },
    ],
  },
  {
    slug: "westminster-confession-33-doctrines-workbook",
    title: "웨스트민스터 신앙고백서 교재 33가지 성경 핵심교리",
    category: "교리 공부 교재",
    year: "2017",
    publisher: "디다스코",
    isbn: "9791195656158",
    pages: "216쪽",
    price: "7,000원",
    description:
      "웨스트민스터 신앙고백서 해설서와 함께 공부하도록 만든 교재로, 300여 개 질문을 통해 신조의 내용을 핵심적으로 익히게 합니다.",
    detail:
      "YES24와 라이프북 소개에 따르면 신조를 처음 접하는 분들과 새신자를 위해 만든 교재입니다. 각 항목의 내용을 질문으로 다시 정리하고, 웨스트민스터 신앙고백서 초판에 소개된 대표 성경구절을 추가해 신앙고백서 학습의 이해 폭을 넓히도록 구성했습니다.",
    image: "/images/books/book_9.png",
    topics: ["웨스트민스터 신앙고백서", "교리 교재", "조직신학", "성경 핵심교리"],
    readers: ["교리반에 참여하는 성도", "신앙고백서 학습을 인도하는 교사", "해설서와 함께 공부할 교재가 필요한 독자"],
    usage: ["교리반 학습 교재", "소그룹 토론 자료", "신앙고백서 조항별 복습"],
    purchaseLinks: [
      {
        label: "YES24",
        href: "https://www.yes24.com/Product/Goods/52894286",
      },
      {
        label: "알라딘",
        href: "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=118796088",
      },
      {
        label: "라이프북",
        href: "https://www.lifebook.co.kr/goods/detail.asp?gno=43304",
      },
      {
        label: "갓피플몰",
        href: "https://mall.godpeople.com/?G=9791195656158",
      },
    ],
  },
  {
    slug: "questions-from-teens-reformed-theology",
    title: "질문하는 십대, 대답하는 개혁신학",
    category: "초신자 교리서",
    year: "2018",
    publisher: "디다스코",
    isbn: "9791195656196",
    pages: "240쪽",
    price: "12,000원",
    description:
      "청소년 조직신학 입문을 개정증보한 책으로, 십대들의 질문에 성경론과 신론을 중심으로 개혁신학의 답을 제시합니다.",
    detail:
      "YES24 소개에 따르면 이 책은 「청소년 조직신학 입문」의 개정증보판이며, 조직신학 7개 분야 중 성경론과 신론을 확대했습니다. 성경론에서는 해석과 적용을 넓혀 청소년들이 신앙 질문을 성경적·교리적으로 정리하도록 돕습니다.",
    image: "/images/books/book_8.jpg",
    topics: ["청소년 신앙", "문답식 교리교육", "개혁신학", "성경적 세계관"],
    readers: ["신앙의 질문이 많은 청소년", "자녀와 교리를 대화하고 싶은 부모", "중고등부 교리교육을 준비하는 교사"],
    usage: ["중고등부 소그룹 교재", "가정 신앙 대화 자료", "청소년 교리 입문서"],
    purchaseLinks: [
      {
        label: "YES24",
        href: "https://www.yes24.com/Product/Goods/64442785",
      },
      {
        label: "알라딘",
        href: "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=168242032",
      },
      {
        label: "라이프북",
        href: "https://www.lifebook.co.kr/goods/detail.asp?gno=44621&cate=67",
      },
      {
        label: "갓피플몰",
        href: "https://mall.godpeople.com/?G=9791195656196",
      },
    ],
  },
  {
    slug: "children-baptism-communion-reformed-critique",
    title: "어린이 세례와 성찬에 대한 개혁주의적 비판",
    category: "교리 비평서",
    year: "2020",
    publisher: "퍼플 · 부크크",
    isbn: "9788924077889",
    pages: "120쪽",
    price: "전자책 5,000원",
    description:
      "어린이 세례와 성찬 문제를 개혁주의 성례론과 교회정치의 관점에서 비판적으로 검토한 연구서입니다.",
    detail:
      "부크크 소개는 어린이 성례가 종교개혁 이후 장로교회에서 허락되지 않았고, 유아세례와 성찬 이해 및 교회정치 질서 전체에 심각한 위협이 될 수 있다는 문제의식에서 출발한다고 설명합니다. 신원균·김진국 공저로, 성례론과 교회사·교회정치 관점을 함께 다룹니다.",
    image: "/images/books/book_7.jpg",
    topics: ["성례론", "어린이 세례", "어린이 성찬", "교회정치", "개혁주의 비평"],
    readers: ["성례 문제를 신학적으로 정리하려는 성도", "직분자와 교회 교육 담당자", "개혁주의 성례론을 연구하는 독자"],
    usage: ["성례론 학습 참고서", "직분자 교육 자료", "교회교육 정책 검토 자료"],
    purchaseLinks: [
      {
        label: "교보문고",
        href: "https://product.kyobobook.co.kr/detail/S000060617389",
      },
      {
        label: "부크크 전자책",
        href: "https://bookk.co.kr/bookStore/646ad3fe4222b24502d3f374",
      },
    ],
  },
  {
    slug: "presbyterian-polity",
    title: "장로교회와 장로정치제도",
    category: "교회 제도서",
    year: "2022",
    publisher: "부크크",
    isbn: "9791137289048",
    pages: "256쪽",
    price: "종이책 15,000원 · 전자책 8,000원",
    description:
      "장로교회 역사, 신조, 헌법, 권징, 예배모범, 장로정치 원리를 함께 정리한 장로교 정치제도 연구서입니다.",
    detail:
      "부크크 소개는 장로정치를 단순한 민주주의가 아니라 그리스도가 머리이시고 성경이 지배하는 신적 권위에 복종하는 정치로 설명합니다. 감독정치와 회중정치의 위험을 비교하고, 당회·노회·총회의 상회적 질서와 목사·장로 교직평등 원리를 강조합니다.",
    image: "/images/books/book_6.png",
    topics: ["장로정치", "교회론", "직분", "노회", "교회 질서"],
    readers: ["장로교 정치 원리를 배우려는 성도", "직분자와 후보자", "교회 질서와 치리를 연구하는 독자"],
    usage: ["직분자 후보 교육", "교회정치 세미나", "장로교 교회론 참고 자료"],
    purchaseLinks: [
      {
        label: "부크크 종이책",
        href: "https://bookk.co.kr/bookStore/646adbc24222b24502d41792",
      },
      {
        label: "부크크 전자책",
        href: "https://bookk.co.kr/bookStore/646ae8244222b24502d44f49",
      },
    ],
  },
] as const;

export type PastorBook = (typeof BOOK_ITEMS)[number];

export function getPastorBook(slug: string) {
  return BOOK_ITEMS.find((book) => book.slug === slug);
}
