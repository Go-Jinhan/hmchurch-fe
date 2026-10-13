export type AgeTierId =
  | "general"
  | "toddler"
  | "elementary_low"
  | "elementary_high"
  | "middle";

export interface AgeTier {
  id: AgeTierId;
  label: string;
  subLabel: string;
  badge: string;
  emoji: string;
  description: string;
  promptInstruction: string;
}

export const AGE_TIERS: AgeTier[] = [
  {
    id: "general",
    label: "일반 (기본)",
    subLabel: "고등학생 ~ 성인",
    badge: "일반 모드",
    emoji: "📖",
    description: "기존 OZic의 깊이 있고 풍부한 정통 개혁주의 신학 해설",
    promptInstruction: "",
  },
  {
    id: "toddler",
    label: "유아 · 어린이",
    subLabel: "미취학 4~7세",
    badge: "유아·어린이",
    emoji: "🐣",
    description: "성경 동화 구연하듯 아주 쉽고 친근하며 따뜻한 설명",
    promptInstruction:
      "[답변 대상 및 눈높이 지침: 4~7세 미취학 유아·어린이의 눈높이에 맞춰 성경 동화 구연하듯 아주 쉽고 친근하며 따뜻한 '해요체'로 설명해 주세요. 어려운 신학 교리 용어나 한자어는 완전히 배제하고, 동물이나 가족, 친구 등 일상적이고 친숙한 비유와 쉬운 우리말 단어를 사용해 주세요. 문장은 짧고 다정하게 구성해 주세요.]",
  },
  {
    id: "elementary_low",
    label: "초등학교 저학년",
    subLabel: "1~3학년 (8~10세)",
    badge: "초등 저학년",
    emoji: "🐥",
    description: "일상의 친숙한 예시와 쉬운 우리말 풀이",
    promptInstruction:
      "[답변 대상 및 눈높이 지침: 초등학교 저학년(8~10세, 1~3학년) 어린이의 눈높이에 맞춰 다정하고 친절하게 설명해 주세요. 어려운 한자어 교리 용어는 쉬운 우리말로 풀어서 설명하고, 학교생활이나 놀이 등 아이들이 공감하기 쉬운 친숙한 예시를 들어 이해를 도와주세요.]",
  },
  {
    id: "elementary_high",
    label: "초등학교 고학년",
    subLabel: "4~6학년 (11~13세)",
    badge: "초등 고학년",
    emoji: "🎒",
    description: "또래 눈높이에 맞춘 비유와 논리적인 설명",
    promptInstruction:
      "[답변 대상 및 눈높이 지침: 초등학교 고학년(11~13세, 4~6학년) 학생의 눈높이에 맞춰 알기 쉽게 설명해 주세요. 교리 개념을 단계적이고 논리적으로 설명하되, 지나치게 어려운 전문 신학 용어는 쉬운 말로 풀어서 설명하고, 또래 아이들의 일상이나 학교생활 예시를 들어 설명해 주세요.]",
  },
  {
    id: "middle",
    label: "중학생 (청소년)",
    subLabel: "14~16세",
    badge: "중학생",
    emoji: "🏫",
    description: "체계적인 설명과 학업·친구 고민에 맞닿은 삶의 적용",
    promptInstruction:
      "[답변 대상 및 눈높이 지침: 중학생(14~16세 청소년)의 눈높이에 맞춰 체계적이고 설득력 있게 설명해 주세요. 성경적·교리적 배경을 논리적으로 짚어주되, 사춘기 청소년들의 학업, 교우 관계, 신앙적 고민과 연결하여 현실감 있고 친근하게 적용해 주세요.]",
  },
];

export function getAgeTier(id: AgeTierId): AgeTier {
  return AGE_TIERS.find((t) => t.id === id) ?? AGE_TIERS[0];
}

/**
 * 선택된 연령대에 따라 백엔드 AI 모델로 전송할 프롬프트를 조합합니다.
 * 'general'(기본값)인 경우 원본 질문을 그대로 유지합니다.
 */
export function injectAgePrompt(question: string, ageId: AgeTierId): string {
  const tier = getAgeTier(ageId);
  if (!tier.promptInstruction || ageId === "general") {
    return question;
  }
  return `${question}\n\n${tier.promptInstruction}`;
}
