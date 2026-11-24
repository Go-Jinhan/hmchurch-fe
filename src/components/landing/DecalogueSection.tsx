"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE, Reveal, Section, SectionHeader, SpotlightCard } from "./ui";

// ─── 제1~4계명: 하나님을 향한 신앙 윤리 데이터 ───────────────────────────────────────
const GOD_COMMANDMENTS = [
  {
    num: "I",
    title: '제1계명 "나 외에는 다른 신들을 네게 두지 말라"',
    keyword: "신앙의 대상",
    desc: "오직 성경이 말하는 삼위일체 하나님만이 참되고 유일하신 신임을 인정하는 계명입니다. 하나님보다 자신, 자녀, 돈, 권세 등 다른 것을 더 의지하거나 우선순위에 두는 모든 우상숭배와 혼합주의를 금지하며, 하나님의 절대 주권을 인정할 것을 요구합니다.",
    practical: [
      "돈, 자녀, 성공, 자기 합리화 등 내면에서 교묘하게 역사하는 우상의 우선순위를 거부합니다.",
      "기복주의 신앙과 사사로운 은사주의(환상, 꿈, 직통계시) 같은 주관적 혼합주의를 철저히 분별하고 차단합니다."
    ]
  },
  {
    num: "II",
    title: '제2계명 "우상을 만들지 말고 절하지 말라"',
    keyword: "예배의 방법",
    desc: "영이신 하나님을 인간의 생각대로 그림, 조각, 형상(이미지)으로 만들어 예배하는 것을 엄격히 금지합니다. 하나님이 기뻐하시는 예배는 시각적인 자극이나 인간의 자의적 고안이 아닌, 오직 성경이 명령하고 규정한 방식(규정적 원리)을 따라 순수하고 완전하게 드려야 함을 가르칩니다.",
    practical: [
      "예배와 교육 시 삼위일체 하나님(예수님, 성령님)을 그림, 만화, 조각, 영화 등으로 시각화하여 형상화하는 방식을 금지합니다. (WLC 109문)",
      "예배당의 인위적인 음향, 화려한 조명, 연출된 공연을 배격하고, 성령의 조명을 의지하여 '선포된 말씀'에만 집중합니다."
    ]
  },
  {
    num: "III",
    title: '제3계명 "여호와의 이름을 망령되게 부르지 말라"',
    keyword: "예배의 자세",
    desc: "하나님을 섬길 때 두렵고 떨리는 경건한 마음과 태도를 갖출 것을 요구합니다. 예배, 설교, 기도, 찬송, 성례 등 하나님의 이름을 배우는 '은혜의 수단'들을 가볍게 여기거나 경박하게 다루지 말아야 하며, 여호와의 이름으로 한 맹세나 서약을 신실하게 지킬 것을 명령합니다.",
    practical: [
      "예배, 설교, 기도, 찬송과 성례 등 공교회적인 은혜의 방편들을 장난스럽거나 기계적으로 다루지 않고 지극한 경외감으로 임합니다.",
      "하나님이 주권적 섭리 속에 내게 허락하신 환경이나 상황을 원망하고 불평하는 것은 섭리의 주인이신 하나님을 불신하는 간접적 3계명 범죄임을 기억하며, 고난 중에도 하나님의 절대 선하심을 찬양합니다."
    ]
  },
  {
    num: "IV",
    title: '제4계명 "안식일을 기억하여 거룩하게 지키라"',
    keyword: "예배의 시간/주일 성수",
    desc: "구약의 안식일은 신약에 와서 예수님의 부활을 기념하는 '주일'로 지켜집니다. 6일 동안은 힘써 일하고, 하루는 세상의 사사로운 노동과 오락을 쉬며 온전히 하나님을 예배하고 경건을 훈련하는 데 구별하여 바쳐야 합니다. 이를 온전히 지킬 때 하나님께서 영육 간의 혜택과 복을 부어주신다고 약속하십니다.",
    practical: [
      "주일을 부분적이거나 가볍게 지키지 않고 하루 전체를 공예배, 신앙 서적 탐독, 자비와 긍휼 사역으로 구별해 주일 성수합니다.",
      "주일 당일 사사로운 세속적 유흥, 상거래 및 비합리적 세속 노동을 삼가며 성도들과 영적으로 교제합니다."
    ]
  },
];

// ─── 제5~10계명: 이웃을 향한 생활 윤리 데이터 ───────────────────────────────────────
const NEIGHBOR_COMMANDMENTS = [
  {
    num: "V",
    title: '제5계명 "네 부모를 공경하라"',
    keyword: "권위와 질서 존중",
    desc: "육신의 부모뿐만 아니라 가정, 교회, 직장, 국가 등 하나님이 세우신 모든 사회적 창조 질서와 윗사람의 권위를 존중하고 복종하라는 계명입니다. 이 질서를 잘 지킬 때 땅에서 잘 되고 장수하는 복을 약속받습니다.",
    practical: [
      "가정의 부모 공경뿐만 아니라 교회 정직 직분(목사, 장로), 직장의 합법적 상사, 국가 위정자를 향한 존중과 바른 순종을 유지합니다.",
      "동성애를 합법화하려는 차별금지법, NAP 등 성경적 가치관에 위배되는 세상의 그릇된 정책에 대해 정당한 권위로 성경적 목소리를 냅니다."
    ]
  },
  {
    num: "VI",
    title: '제6계명 "살인하지 말라"',
    keyword: "생명 존중과 자비",
    desc: "인간은 하나님의 형상으로 창조되었으므로 모든 생명을 고귀하게 여기고 보호해야 함을 명령합니다. 직접적인 살인이나 낙태뿐만 아니라 마음으로 미워하고 분노하며 폭언을 일삼는 내적 살인도 금지하며, 적극적으로는 이웃에게 자비와 긍휼을 베풀 것을 요구합니다.",
    practical: [
      "외적인 해함, 자살, 낙태, 안락사를 단호히 반대하고 생명을 사수합니다.",
      "마음의 보이지 않는 미움, 시기, SNS상에서의 날선 비방과 무례한 폭언을 멈추고 고통받는 이웃을 적극 돕고 변호합니다."
    ]
  },
  {
    num: "VII",
    title: '제7계명 "간음하지 말라"',
    keyword: "결혼 and 성의 순결",
    desc: "하나님께서 짝지어 주신 한 남자와 한 여자의 일부일처제 결혼 제도를 거룩하게 지키며, 부부간의 신의와 성적인 순결을 보존할 것을 요구합니다. 마음의 음욕은 물론, 동성애, 근친상간 등 성경에 위배되는 모든 불법적 타락을 엄격히 금지합니다.",
    practical: [
      "음욕을 유발하는 음란한 매체, 문화적 콘텐츠 시청을 철저히 차단하고 단정치 못하게 유혹하는 복장과 말씨를 배격합니다.",
      "일부일처제 가정을 신실하게 지키며, 성경적 진리를 훼손하는 정체성 혼란과 혼외 음행을 막고 부부의 서약을 영광스럽게 보존합니다."
    ]
  },
  {
    num: "VIII",
    title: '제8계명 "도둑질하지 말라"',
    keyword: "경제와 노동 윤리",
    desc: "불법적인 방법이나 투기, 사기 등으로 남의 재산을 빼앗는 것을 금지하고, 사유재산을 존중합니다. 긍정적으로는 합법적이고 성실한 노동과 근검절약을 통해 경제적 자립을 이루며, 더 나아가 가난한 자를 돕고 구제할 것을 명령합니다.",
    practical: [
      "예배나 신앙 활동을 핑계 삼아 업무 시간이나 고용인의 정당한 노동 대가를 가로채는 '시간 및 물질 도둑질'을 하지 않습니다. (마이클 호튼)",
      "정직한 소득의 십일조 실천을 통해 내면의 이기심과 탐욕의 독을 중화시키고, 세상에서 탁월하고 책임감 있는 청지기로 살아갑니다."
    ]
  },
  {
    num: "IX",
    title: '제9계명 "네 이웃에 대하여 거짓 증거하지 말라"',
    keyword: "정직과 신용",
    desc: "타인의 명예를 훼손하는 험담, 거짓말, 위증을 금지합니다. 가정과 사회를 지탱하는 힘인 정직함과 신용의 가치를 높이 사며, 자신이 내뱉은 말과 약속에 책임을 지는 신실한 언어생활을 요구합니다.",
    practical: [
      "사소한 가식적 포장, 거짓말, 공동체 내의 험담(뒷담화)을 단절하고, 하나님이 선물로 주신 고귀한 언어적 특권을 오직 살리는 데만 씁니다.",
      "이웃이 모함이나 억울한 오해를 받을 때, 비겁하게 침묵으로 공조하지 않고 진실을 증언하며 사랑으로 이웃의 평판을 지켜줍니다."
    ]
  },
  {
    num: "X",
    title: '제10계명 "네 이웃의 소유를 탐내지 말라"',
    keyword: "탐심 금지와 자족",
    desc: "겉으로 드러나는 행동 이전에, 모든 죄의 뿌리가 되는 '마음의 내적 욕망'을 다루는 포괄적 계명입니다. 남의 것을 시기하거나 질투하는 탐욕과 불평을 금하며, 하나님이 주신 현재의 형편에 자족하고 감사하는 삶을 살 것을 명령합니다.",
    practical: [
      "타인과 나의 지위, 환경, 물질을 끊임없이 비교함으로써 발생하는 심연의 불평과 질투심을 적극 거부합니다.",
      "하나님이 지금 나에게 허락하신 현실의 모든 여건과 분복에 대해 진심으로 깊이 감사하는 참된 자족(Contentment)의 영성을 훈련합니다."
    ]
  },
];

type Commandment = (typeof GOD_COMMANDMENTS)[number];

const TABLETS = [
  { id: "god", label: "제1돌판", sub: "하나님을 향한 신앙 윤리 · 제1~4계명", list: GOD_COMMANDMENTS },
  { id: "neighbor", label: "제2돌판", sub: "이웃을 향한 생활 윤리 · 제5~10계명", list: NEIGHBOR_COMMANDMENTS },
] as const;

function CommandmentCard({ item, open, onToggle }: { item: Commandment; open: boolean; onToggle: () => void }) {
  return (
    <SpotlightCard active={open} className="w-full">
      <button type="button" onClick={onToggle} className="flex w-full items-start gap-5 p-6 text-left md:p-7">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 font-serif text-base font-bold text-amber-200">
          {item.num}
        </span>
        <span className="min-w-0 flex-1">
          <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-300">
            {item.keyword}
          </span>
          <span className="mt-2 block break-keep text-base font-bold leading-snug text-white md:text-lg">
            {item.title}
          </span>
          <span className="mt-3 block break-keep text-sm leading-relaxed text-slate-400">{item.desc}</span>
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-lg leading-none text-amber-300"
          aria-hidden
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="mx-6 mb-6 rounded-2xl border border-amber-400/15 bg-amber-400/[0.04] p-5 md:mx-7 md:mb-7">
              <p className="mb-3 text-xs font-bold tracking-wide text-amber-300">💡 한마음 개혁주의적 삶의 행동 지침</p>
              <ul className="space-y-3">
                {item.practical.map((t) => (
                  <li key={t} className="flex gap-3 break-keep text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SpotlightCard>
  );
}

export default function DecalogueSection() {
  const [tablet, setTablet] = useState<"god" | "neighbor">("god");
  const [openKey, setOpenKey] = useState<string | null>("I");
  const current = TABLETS.find((t) => t.id === tablet)!;

  return (
    <Section>
      <SectionHeader
        eyebrow="The Decalogue"
        title="십계명 (Moral Law)"
        desc="구원받은 은혜의 감사함으로 지키는 거룩한 삶의 척도입니다. 하나님을 향한 온전한 신앙과 이웃을 향한 참된 생활 윤리를 두 돌판의 정신으로 확인하십시오."
      />

      {/* 돌판 전환 세그먼트 */}
      <Reveal className="mb-10 flex justify-center">
        <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur">
          {TABLETS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTablet(t.id);
                setOpenKey(null);
              }}
              className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors md:px-8 ${
                tablet === t.id ? "text-[#0B0F17]" : "text-slate-400 hover:text-white"
              }`}
            >
              {tablet === t.id && (
                <motion.span
                  layoutId="tablet-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-b from-amber-200 to-amber-400"
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={tablet}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <p className="mb-8 text-center text-sm font-semibold tracking-wide text-amber-300/90">{current.sub}</p>
          <div className="mx-auto grid max-w-4xl gap-4">
            {current.list.map((c) => (
              <CommandmentCard
                key={c.num}
                item={c}
                open={openKey === c.num}
                onToggle={() => setOpenKey(openKey === c.num ? null : c.num)}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
