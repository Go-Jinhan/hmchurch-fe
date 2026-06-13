export type FaqCategory = "worship" | "visit" | "register";

export type FaqItem = {
  category: FaqCategory;
  question: string;
  answer: string;
  // 이미 자세히 안내하는 페이지가 있을 경우 이동 링크
  link?: { href: string; label: string };
};

// 드로어 상단 인덱스(탭)에 표시되는 주제 목록. "전체"는 위젯에서 별도로 추가한다.
export const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: "worship", label: "예배 안내" },
  { id: "visit", label: "처음 방문" },
  { id: "register", label: "등록·문의" },
];

// 교회에 처음 오시는 분들이 자주 궁금해하시는 질문과 답변 (질문 하나당 한 가지 주제)
export const FAQ_ITEMS: FaqItem[] = [
  // ── 예배 안내 ──────────────────────────────
  {
    category: "worship",
    question: "예배는 몇 시에 드리나요?",
    answer:
      "주일 오전 예배는 오전 11시, 교리 문답 공부는 오후 1시 50분, 주일 오후 예배는 오후 2시 30분에 드립니다. 수요 예배는 오후 8시입니다. 처음 오시는 분은 예배 시작 10~20분 전에 도착하시어 기도와 찬양으로 준비하시길 권합니다.",
    link: { href: "/services#schedule", label: "예배 시간표 보기" },
  },
  {
    category: "worship",
    question: "예배는 얼마나 걸리나요?",
    answer:
      "주일 오전 예배는 찬송과 기도, 성경 봉독과 말씀 선포로 약 한 시간 안팎 진행됩니다. 이어서 오후에는 교리 문답 공부와 오후 예배가 있으니, 일정에 참고하시기 바랍니다.",
    link: { href: "/services#schedule", label: "예배 시간표 보기" },
  },
  {
    category: "worship",
    question: "먼저 설교를 들어보고 방문해도 되나요?",
    answer:
      "네, 좋습니다. 유튜브에서 예배 실황과 설교를 보실 수 있으니, 먼저 말씀을 들어보시고 마음이 정해지면 방문하셔도 괜찮습니다.",
  },
  {
    category: "worship",
    question: "온라인으로도 예배에 참여할 수 있나요?",
    answer:
      "네. 해외나 원거리에 계신 분들을 위해 유튜브 라이브로 예배를 생중계하고, 카페를 통해 교회 소식을 실시간으로 전합니다.",
    link: { href: "/contact#transport", label: "온라인 안내 보기" },
  },

  // ── 처음 방문 ──────────────────────────────
  {
    category: "visit",
    question: "처음 가면 어디로 가면 되나요?",
    answer:
      "예배는 본당에서 드립니다. 예배 시작 10~20분 전쯤 도착하시면 편안하게 안내를 받으실 수 있으니, 부담 없이 오셔서 자리에 앉으시면 됩니다.",
    link: { href: "/contact#location", label: "오시는 길 보기" },
  },
  {
    category: "visit",
    question: "무엇을 준비해야 하나요?",
    answer:
      "특별히 준비하실 것은 없습니다. 사전 등록이나 어색한 절차 없이 누구나 오셔서 예배에 참여하실 수 있습니다. 성경과 찬송가는 교회에 준비되어 있으니 편안한 마음으로 오시면 됩니다.",
    link: { href: "/services#newcomer", label: "처음 오신 분 안내" },
  },
  {
    category: "visit",
    question: "복장은 어떻게 하면 되나요?",
    answer:
      "복장에 특별한 규정은 없습니다. 예배에 집중하실 수 있는 단정하고 편안한 옷차림이면 충분합니다. 옷차림보다 예배하는 마음을 더 귀하게 여깁니다.",
  },
  {
    category: "visit",
    question: "아이와 함께 가도 되나요?",
    answer:
      "네, 자녀와 함께 오시는 것을 환영합니다. 온 가족이 함께 예배드릴 수 있으며, 자녀 동반과 관련해 궁금하신 점은 방문 시 목회자나 직분자에게 편하게 문의해 주세요.",
  },
  {
    category: "visit",
    question: "주차는 가능한가요?",
    answer:
      "주차 공간과 이용 방법은 '오시는 길' 페이지에서 안내하고 있으니, 방문 전에 확인하시면 편리합니다.",
    link: { href: "/contact#location", label: "오시는 길 보기" },
  },
  {
    category: "visit",
    question: "교회는 어디에 있나요?",
    answer:
      "경기도 성남시 분당구 야탑로 243에 위치해 있습니다. 지하철(수인분당선/신분당선)과 버스로 편리하게 오실 수 있습니다.",
    link: { href: "/contact#location", label: "오시는 길 보기" },
  },

  // ── 등록·문의 ──────────────────────────────
  {
    category: "register",
    question: "예배 후에 바로 등록해야 하나요?",
    answer:
      "바로 등록하실 필요는 없습니다. 먼저 예배를 드려보시면서 성경과 교리에 따라 교회가 건강한지 충분히 지켜보시고 신중히 결정하셔도 됩니다. 등록을 원하시면 목회자나 새가족 담당 직분자에게 편하게 말씀해 주세요.",
    link: { href: "/services#newcomer", label: "처음 오신 분 안내" },
  },
  {
    category: "register",
    question: "어떤 교단이고, 신학적으로 어떤 특징이 있나요?",
    answer:
      "장로교 개혁주의를 표방하는 교회로, 웨스트민스터 신앙고백서 등 역사적 신앙고백과 오직 성경 중심의 예배를 추구합니다. 교리와 예배 순서에 대해 궁금하신 점은 언제든 목회자에게 질문하실 수 있습니다.",
    link: { href: "/about#confession", label: "신앙고백 보기" },
  },
  {
    category: "register",
    question: "문의는 어디로 하면 되나요?",
    answer:
      "교리와 예배 순서, 신앙생활에 대해 궁금하신 점은 무엇이든 목회자 및 새가족 담당 직분자에게 편하게 질문하실 수 있습니다. 예배 후에 말씀해 주시면 안내해 드리며, 처음부터 모든 것을 알 필요는 없으니 천천히 하나씩 알아가시면 됩니다.",
    link: { href: "/contact#location", label: "연락처 보기" },
  },
];
