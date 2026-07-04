"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import TheologicalLineageSection from "@/components/lineage/TheologicalLineageSection";
import ConfessionTimelineSection from "@/components/landing/ConfessionTimelineSection";
import SevenDoctrinesSection from "@/components/landing/SevenDoctrinesSection";
import DecalogueSection from "@/components/landing/DecalogueSection";
import PolitySection from "@/components/landing/PolitySection";
import ChristianConservatismSection from "@/components/landing/ChristianConservatismSection";
import ChurchMarksSection from "@/components/home/ChurchMarksSection";
import { CAFE_FAQ_ITEMS, CafeFaqItem } from "@/data/cafeFaqItems";


// ─── 말씀 구절 데이터 (개혁한글성경) ───────────────────────────────────────
const DOCTRINE_VERSES = [
  {
    ref: "디모데후서 3장 16절",
    text: "모든 성경은 하나님의 감동으로 된 것으로 교훈과 책망과 바르게 함과 의로 교육하기에 유익하니",
  },
  {
    ref: "디도서 1장 9절",
    text: "미쁜 말씀의 가르침을 그대로 지켜야 하리니 이는 능히 바른 교훈으로 권면하고 거슬러 말하는 자들을 책망하게 하려 함이라",
  },
  {
    ref: "베드로후서 1장 20절",
    text: "먼저 알 것은 경의 모든 예언은 사사로이 풀 것이 아니니 예언은 언제든지 사람의 뜻으로 낸 것이 아니요 오직 성령의 감동하심을 입은 사람들이 하나님께 받아 말한 것임이니라",
  },
  {
    ref: "디도서 2장 1절",
    text: "오직 너는 바른 교훈에 합당한 것을 말하여",
  },
];

// ─── 계보 단계 데이터 (실존적 속사도 인물 포함) ───────────────────────────────────
const LINEAGE_STEPS = [
  {
    label: "예수 그리스도",
    sub: "복음의 유일한 근원이시며 교회의 영원한 머리",
    icon: "✝️",
  },
  {
    label: "12사도",
    sub: "주께서 친히 부르시고 세우신 복음의 친필 증인들",
    icon: "🕊️",
  },
  {
    label: "사도들의 제자들 (속사도)",
    sub: "폴리카프·이그나티우스·이레니우스 등 사도로부터 가르침을 직접 받아 계승한 1~2세기 신앙의 수호자들",
    icon: "📜",
  },
];

// ─── 성경 해석 및 교육의 공교회적 4대 표준 기둥 ─────────────────────────────────
const FOUR_PILLARS = [
  {
    title: "1. 사도신경 (Credo)",
    desc: "믿음(기독교 교리)의 공적 표준",
    detail: "성부, 성자, 성령, 교회로 이어지는 삼위일체 정통 신앙의 골격입니다. 2~3세기 속사도 교부 시절, 성경을 어긋나게 풀던 수많은 이단을 배격하고 성도들을 지키기 위해 성경의 핵심만을 수집·요약하여 정립된 유서 깊은 고백문입니다.",
    icon: "🛡️",
  },
  {
    title: "2. 십계명 (Decalogue)",
    desc: "행실(기독교 윤리)의 실천 표준",
    detail: "하나님 사랑과 이웃 사랑이라는 율법의 도리입니다. 구원받은 성도들이 삶의 모든 현장에서 어떻게 거룩하게 반응하고 순종해야 하는지 명료하게 비춰주는 하나님 나라의 거울이자 생활 규범입니다.",
    icon: "⚖️",
  },
  {
    title: "3. 주기도문 (Lord's Prayer)",
    desc: "경건(기도와 은혜)의 영적 표준",
    detail: "예수님께서 제자들에게 친히 가르쳐 주신 기도의 완전한 가이드입니다. 사사로운 욕망을 버리고 오직 하나님의 나라와 그 뜻과 영광을 구하며, 하나님과 올바른 영적 관계 속에서 호흡하는 경건의 기준선입니다.",
    icon: "🙏",
  },
  {
    title: "4. 성례와 교회 (Sacraments)",
    desc: "질서(예배와 정치)의 제도적 표준",
    detail: "주일성수와 세례, 성찬 그리고 교회의 공적인 질서와 직분에 관한 도리입니다. 성도들이 사사로이 고립되지 않고, 예수님이 친히 제정하신 공적 예배와 공동체 안에서 삼위 하나님의 은혜를 누리게 하는 거룩한 통로입니다.",
    icon: "🏛️",
  },
];

// ─── 공통 애니메이션 variant ──────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay: number) => ({
    opacity: 1,
    transition: { duration: 0.9, delay, ease: "easeOut" as const },
  }),
};

// ─── 내러티브 구분선 (전환 문구) ─────────────────────────────────────────
function NarrativeBridge({ text, subText }: { text: string; subText?: string }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      custom={0}
      viewport={{ once: true, margin: "-80px" }}
      className="py-24 px-6 flex flex-col items-center gap-6 bg-brand-grey/10 dark:bg-[#1a1208]"
    >
      <div className="flex items-center gap-4 w-full max-w-2xl">
        <div className="flex-1 h-px bg-brand-gold/20" />
        <span className="text-brand-gold text-xs font-bold tracking-widest uppercase shrink-0">
          ↓
        </span>
        <div className="flex-1 h-px bg-brand-gold/20" />
      </div>
      <p className="text-center text-2xl md:text-3xl font-extrabold text-brand-navy dark:text-brand-grey leading-relaxed max-w-3xl">
        {text}
      </p>
      {subText && (
        <p className="text-center text-sm md:text-base text-gray-500 dark:text-gray-400 italic max-w-2xl mt-1 leading-relaxed">
          {subText}
        </p>
      )}
    </motion.div>
  );
}

// ─── 메인 컴포넌트 ────────────────────────────────────────────────────────
export default function LandingPage() {
  const [selectedFaq, setSelectedFaq] = useState<CafeFaqItem | null>(null);

  return (
    <div className="bg-white dark:bg-[#1a1208] overflow-x-hidden">

      <section className="h-screen bg-brand-navy" aria-label="hero" />

      {/* 2. 계보 흐름 */}
      <section className="py-32 px-6 bg-white dark:bg-[#1a1208]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-20"
          >
            <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
              The Lineage
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-brand-navy dark:text-brand-grey leading-tight">
              장로교 개혁주의란 무엇인가요?
            </h2>
            <p className="mt-5 text-base md:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              이 신앙은 역사적 뿌리 없이 갑자기 고립되어 생겨난 것이 아닙니다. <br className="hidden md:block" />
              예수 그리스도로부터 시작된 가르침이 역사 속에서 사도와 그 제자들을 통해 면면히 이어져 내려온 것입니다.
            </p>
          </motion.div>

          <div className="flex flex-col items-center gap-0">
            {LINEAGE_STEPS.map((step, i) => (
              <div key={step.label} className="flex flex-col items-center w-full max-w-xl">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  custom={i * 0.18}
                  viewport={{ once: true, margin: "-60px" }}
                  className="w-full bg-white dark:bg-[#261a0d] border border-brand-gold/20 rounded-3xl px-8 py-7 shadow-sm hover:shadow-md hover:border-brand-gold/50 transition-all duration-300 text-center"
                >
                  <span className="text-4xl block mb-3">{step.icon}</span>
                  <h3 className="text-xl md:text-2xl font-bold text-brand-navy dark:text-brand-grey">
                    {step.label}
                  </h3>
                  <p className="mt-3 text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed">
                    {step.sub}
                  </p>
                </motion.div>

                {i < LINEAGE_STEPS.length - 1 && (
                  <motion.div
                    variants={fadeIn}
                    initial="hidden"
                    whileInView="visible"
                    custom={i * 0.18 + 0.2}
                    viewport={{ once: true }}
                    className="flex flex-col items-center gap-1 py-4"
                  >
                    <div className="w-px h-8 bg-brand-gold/40" />
                    <svg className="w-4 h-4 text-brand-gold/60" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 12L2 6h12z" />
                    </svg>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 교훈(Doctrine) — 가르침의 본질 */}
      <section className="py-28 px-6 bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
              The Doctrine
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold leading-tight">
              내 멋대로 해석하는 신앙에서 <br />
              <span className="text-brand-gold font-extrabold">공교회적 바른 교훈</span>으로
            </h2>
            <p className="mt-6 text-base md:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
              성경은 사사로이 어거지로 풀다가 스스로 영적인 위기와 멸망에 이르는 책이 아닙니다.<br className="hidden md:block" />
              초기 기독교 시절부터 거짓된 가르침에 맞서 성도들의 영혼과 교회를 지키기 위해,<br className="hidden md:block" />
              예수님과 사도들의 교훈을 충실히 보존해온 공교회적 표준이 바로 교리이며 가르침입니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. 말씀 구절 */}
      <section className="py-28 px-6 bg-white dark:bg-[#1a1208]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
              Scripture
            </span>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold text-brand-navy dark:text-brand-grey">
              가르침에 대한 성경의 준엄한 권고
            </h2>
            <p className="mt-2 text-sm text-gray-400">개혁한글성경</p>
          </motion.div>

          <div className="flex flex-col gap-6">
            {DOCTRINE_VERSES.map((v, i) => (
              <motion.blockquote
                key={v.ref}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={i * 0.12}
                viewport={{ once: true, margin: "-40px" }}
                className="relative pl-6 border-l-4 border-brand-gold/50 py-3 bg-brand-grey/10 dark:bg-[#1f160c] pr-6 rounded-r-2xl"
              >
                <p className="text-base md:text-lg text-brand-navy dark:text-brand-grey leading-relaxed font-semibold italic">
                  &ldquo;{v.text}&rdquo;
                </p>
                <footer className="mt-3 text-sm text-brand-gold font-bold tracking-wide">
                  — {v.ref}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 디다스칼리아 & 4대 표준 기둥 */}
      <section className="py-28 px-6 bg-brand-grey/30 dark:bg-[#261a0d]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
              Didaskalia · 디다스칼리아
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-brand-navy dark:text-brand-grey">
              교훈이란 무엇인가?
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0.15}
            viewport={{ once: true, margin: "-60px" }}
            className="bg-white dark:bg-[#1a1208] rounded-3xl p-8 md:p-12 border border-brand-gold/15 shadow-sm mb-16"
          >
            <div className="flex items-start gap-5 mb-8 pb-8 border-b border-brand-gold/15">
              <div className="shrink-0 w-14 h-14 rounded-2xl bg-brand-gold/10 flex items-center justify-center">
                <span className="text-brand-gold text-xl font-bold">α</span>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-brand-navy dark:text-brand-grey tracking-wide">
                  διδασκαλία
                </p>
                <p className="mt-1 text-sm text-gray-400 font-medium tracking-widest">
                  디다스칼리아 (Didaskalia)
                </p>
              </div>
            </div>

            <div className="space-y-5 text-gray-700 dark:text-gray-300 leading-relaxed text-base md:text-lg">
              <p>
                <strong className="text-brand-navy dark:text-white">&ldquo;바른 교훈, 공적 가르침&rdquo;</strong>을
                뜻하는 헬라어 원어로, 신약성경에서 주로{" "}
                <strong className="text-brand-navy dark:text-white">
                  개인의 사사로운 생각과 구별되는 객관적이고 체계적인 교리적 가르침
                </strong>
                을 지칭할 때 사용됩니다.
              </p>
              <p>
                이 단어는 단순한 정보 전달이 아닙니다. 성경에 근거하여 신앙 공동체 안에서
                권위 있게{" "}
                <strong className="text-brand-navy dark:text-white">
                  전승(傳承)되어야 할 진리
                </strong>
                를 의미합니다. 사도 바울이 디모데와 디도에게 반복하여 당부한 것이 바로 이 교훈을 붙들고 전하는 일이었습니다.
              </p>
              <p>
                루터와 칼빈을 비롯한 종교개혁자들은 성도들이 제각기 성경을 잘못 해석하여 교회가 무질서해지는 방종을 막고, 참된 신앙의 객관적인 기준을 교육하기 위해 다음과 같은 **네 가지 교리적 표준 기둥**을 수립하고 준수했습니다.
              </p>
            </div>
          </motion.div>

          {/* 4대 표준 기둥 카드 그리드 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {FOUR_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={idx * 0.12}
                viewport={{ once: true, margin: "-50px" }}
                className="bg-white dark:bg-[#1a1208] border border-brand-gold/15 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-brand-gold/40 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center text-2xl shrink-0">
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="text-lg md:text-xl font-bold text-brand-navy dark:text-brand-grey">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-brand-gold font-bold uppercase tracking-wider mt-0.5">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
                <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                  {pillar.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-5. 개혁주의 7대 교리 */}
      <SevenDoctrinesSection />

      {/* 6. 전환 멘트 → 믿음의 선조들 */}
      <NarrativeBridge 
        text="역사 속에서 이 가르침을 고수하고 계승해온 믿음의 선조들" 
        subText="“우리는 성경의 정통 교회를 계승하는 역사적 교회이며, 앞선 선조들이 고백한 그 아름다운 고백의 터 위에 서 있습니다.”"
      />

      {/* 7. 믿음의 선조들 (기존 컴포넌트 재사용) */}
      <div className="bg-white dark:bg-[#1a1208]">
        <TheologicalLineageSection />
      </div>

      {/* 8. 전환 멘트 → 신앙고백문서 */}
      <NarrativeBridge 
        text="진리를 보전하기 위해 선조들이 작성한 신앙고백서" 
        subText="“사도신경은 모든 성도가 하나 됨을 묶는 끊을 수 없는 황금 사슬이며, 우리의 모든 신앙 체계가 가장 순수하고 질서 정연하게 요약된 성경적 보증의 이정표입니다.” — 존 칼빈 & 헤르만 바빙크"
      />

      {/* 9. 신앙고백문서 (연도 타임라인) */}
      <ConfessionTimelineSection />

      {/* 10. 전환 멘트 → 십계명 */}
      <NarrativeBridge 
        text="구원받은 성도의 거룩한 사랑의 고백이자 생활 규범" 
        subText="“율법은 신자에게 형벌의 공포로 다가오는 채찍이 아니라, 우리를 위해 생명을 주신 하나님을 기쁘시게 해드리기 위한 행복한 사랑의 고백서입니다.”"
      />

      {/* 11. 십계명 (두 돌판 생활 윤리) */}
      <DecalogueSection />

      {/* 12. 전환 멘트 → 장로정치 */}
      <NarrativeBridge 
        text="교회 질서의 근간이자 그리스도의 통치 실현, 장로정치" 
        subText="“교회의 교리(신앙고백)뿐만 아니라 성도들이 모여 행하는 예배와 교회를 지탱하는 법(정치) 또한 하나님 말씀 위에 똑바로 세워져야 함을 선포하며 장로정치의 성경적 기초를 다졌습니다.”"
      />

      {/* 13. 장로정치 (대의제 및 3단계 치리회 질서) */}
      <PolitySection />

      {/* 14. 전환 멘트 → 참된 교회의 3대 표지 (강해설교, 성례, 권징) */}
      <NarrativeBridge 
        text="참된 교회를 지탱하는 3대 기둥, 은혜의 구체적 표준" 
        subText="“말씀의 순수한 전파(강해설교)와 성례의 순수한 거행(세례와 성찬), 그리고 신실한 권징(치리)은 이 땅 위에서 참된 교회가 그 신앙의 정결함을 지켜내는 거룩한 무기이자 은혜의 표지입니다.”"
      />

      {/* 15. 참된 교회의 3대 표지 (말씀 선포, 성례 준행, 권징 시행) */}
      <ChurchMarksSection />

      {/* 16. 전환 멘트 → 국가와 기독교인의 성경적 양심 */}
      <NarrativeBridge 
        text="조국을 향한 기독교인의 성경적 양심과 책임 의식" 
        subText="“성도는 하늘의 시민권을 지닌 동시에 이 땅의 빛과 소금으로서, 하나님의 권위를 조롱하는 무신론적 가르침에 맞서 성경적 창조 질서와 신앙 양심을 굳건히 파수할 위엄 있는 사명을 감당합니다.”"
      />

      {/* 17. 기독교와 보수·우파 가치 수호 (국가 및 사회 윤리 파트) */}
      <ChristianConservatismSection />

      {/* 18. 카페 자주하는 질문과 답변 (Q&A) */}
      <section className="py-24 px-6 bg-brand-grey/20 dark:bg-[#1f160c] border-t border-brand-gold/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
              Cafe Q&A
            </span>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold text-brand-navy dark:text-brand-grey">
              카페 자주하는 질문과 답변
            </h2>
            <p className="mt-3 text-xs md:text-sm text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              교우들이 신앙 생활과 개혁신학에 대해 카페에서 나누었던 실제 질문과 답변들입니다.<br />
              카드를 클릭하시면 상세한 답변 내용을 확인하실 수 있습니다.
            </p>
          </div>

          {/* 가로 스크롤 카드 컨테이너 */}
          <div className="relative">
            <div className="flex flex-nowrap gap-5 overflow-x-auto pb-8 pt-2 px-2 scroll-smooth snap-x snap-mandatory scrollbar-thin scrollbar-thumb-brand-gold/30 scrollbar-track-transparent">
              {CAFE_FAQ_ITEMS.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedFaq(item)}
                  className="w-48 h-48 md:w-56 md:h-56 min-w-[192px] md:min-w-[224px] shrink-0 bg-white dark:bg-[#261a0d] border border-brand-gold/15 hover:border-brand-gold/50 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:scale-[1.03] transition-all duration-300 cursor-pointer snap-start flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-5 h-5 rounded-md bg-brand-gold/10 flex items-center justify-center text-brand-gold text-[10px] font-extrabold group-hover:bg-brand-gold/20 transition-colors">
                        Q
                      </span>
                      <span className="text-[9px] text-gray-400 font-semibold">글번호 {item.id}</span>
                    </div>
                    <h3 className="text-xs md:text-sm font-bold text-brand-navy dark:text-brand-grey line-clamp-4 md:line-clamp-5 leading-snug group-hover:text-brand-gold transition-colors break-keep">
                      {item.question}
                    </h3>
                  </div>
                  
                  <div className="flex items-center justify-end text-[10px] font-bold text-brand-gold group-hover:translate-x-1 transition-transform">
                    <span>답변 읽기 &rarr;</span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* 좌우 그라데이션 페이드 효과 */}
            <div className="absolute top-0 bottom-8 left-0 w-8 bg-gradient-to-r from-brand-grey/20 dark:from-[#1f160c] to-transparent pointer-events-none" />
            <div className="absolute top-0 bottom-8 right-0 w-8 bg-gradient-to-l from-brand-grey/20 dark:from-[#1f160c] to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* 모달 포털 / 오버레이 */}
      <AnimatePresence>
        {selectedFaq && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFaq(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white dark:bg-[#1a1208] border border-brand-gold/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
            >
              {/* 모달 헤더 */}
              <div className="p-6 md:p-8 border-b border-brand-gold/10 flex justify-between items-start gap-4">
                <div>
                  <span className="inline-block text-xs font-bold text-brand-gold tracking-widest uppercase mb-1">
                    Question & Answer (글번호 {selectedFaq.id})
                  </span>
                  <h3 className="text-xl md:text-2xl font-extrabold text-brand-navy dark:text-brand-grey leading-snug">
                    {selectedFaq.question}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedFaq(null)}
                  className="w-8 h-8 rounded-full bg-gray-100 dark:bg-brand-navy/30 hover:bg-gray-200 dark:hover:bg-brand-navy/60 flex items-center justify-center text-gray-500 dark:text-gray-300 transition-colors shrink-0"
                >
                  ✕
                </button>
              </div>

              {/* 모달 바디 (스크롤 가능한 답변 영역) */}
              <div className="p-6 md:p-8 overflow-y-auto flex-1 leading-relaxed text-sm md:text-base text-gray-700 dark:text-gray-300 whitespace-pre-wrap scrollbar-thin scrollbar-thumb-brand-gold/20">
                {selectedFaq.answer}
              </div>

              {/* 모달 푸터 */}
              <div className="p-6 border-t border-brand-gold/10 bg-gray-50 dark:bg-brand-navy/20 flex justify-between items-center text-xs md:text-sm text-gray-500 dark:text-gray-400">
                <span>출처: 분당한마음개혁교회 네이버 카페</span>
                <a
                  href={`https://cafe.naver.com/hmchurch/${selectedFaq.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-gold font-bold hover:underline"
                >
                  원문 링크 보기 &rarr;
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
