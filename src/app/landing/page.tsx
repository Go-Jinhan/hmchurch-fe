"use client";

import { motion } from "framer-motion";
import TheologicalLineageSection from "@/components/lineage/TheologicalLineageSection";
import ConfessionTimelineSection from "@/components/landing/ConfessionTimelineSection";

// ─── 말씀 구절 데이터 (개혁한글성경) ───────────────────────────────────────
const DOCTRINE_VERSES = [
  {
    ref: "디모데후서 3장 16절",
    text: "모든 성경은 하나님의 감동으로 된 것으로 교훈과 책망과 바르게 함과 의로 교육하기에 유익하니",
  },
  {
    ref: "디모데전서 4장 16절",
    text: "네 자신과 가르침을 살펴 이 일을 계속하라 이것을 행함으로 네 자신과 네게 듣는 자를 구원하리라",
  },
  {
    ref: "디도서 1장 9절",
    text: "미쁜 말씀의 가르침을 그대로 지켜야 하리니 이는 능히 바른 교훈으로 권면하고 거슬러 말하는 자들을 책망하게 하려 함이라",
  },
  {
    ref: "디모데후서 1장 13절",
    text: "그리스도 예수 안에 있는 믿음과 사랑으로써 내게 들은 바 바른 말을 본받아 지키고",
  },
  {
    ref: "디도서 2장 1절",
    text: "오직 너는 바른 교훈에 합당한 것을 말하여",
  },
];

// ─── 계보 단계 데이터 ─────────────────────────────────────────────────────
const LINEAGE_STEPS = [
  {
    label: "예수 그리스도",
    sub: "복음의 근원이시며 교회의 머리",
    icon: "✝️",
  },
  {
    label: "12사도",
    sub: "주께서 친히 세우신 복음의 증인들",
    icon: "🕊️",
  },
  {
    label: "사도들의 제자들",
    sub: "사도로부터 직접 가르침을 받아 계승한 신앙의 전수자들",
    icon: "📜",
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
function NarrativeBridge({ text }: { text: string }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      custom={0}
      viewport={{ once: true, margin: "-80px" }}
      className="py-20 px-6 flex flex-col items-center gap-5"
    >
      <div className="flex items-center gap-4 w-full max-w-xl">
        <div className="flex-1 h-px bg-brand-gold/30" />
        <span className="text-brand-gold text-xs font-bold tracking-widest uppercase shrink-0">
          ↓
        </span>
        <div className="flex-1 h-px bg-brand-gold/30" />
      </div>
      <p className="text-center text-xl md:text-2xl font-semibold text-brand-navy dark:text-brand-grey leading-relaxed">
        {text}
      </p>
    </motion.div>
  );
}

// ─── 메인 컴포넌트 ────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div className="bg-white dark:bg-[#1a1208] overflow-x-hidden">

      {/* ══════════════════════════════════════════════════════════════
          1. Hero — 비워둠 (기존 교회 이미지로 추후 교체)
      ══════════════════════════════════════════════════════════════ */}
      <section className="h-screen bg-brand-navy" aria-label="hero" />

      {/* ══════════════════════════════════════════════════════════════
          2. 계보 흐름 — 예수 그리스도 → 12사도 → 사도들의 제자들
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-32 px-6 bg-white dark:bg-[#1a1208]">
        <div className="max-w-4xl mx-auto">
          {/* 섹션 서두 */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-20"
          >
            <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
              The Origin
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-brand-navy dark:text-brand-grey leading-tight">
              장로교 개혁주의란 무엇인가요?
            </h2>
            <p className="mt-5 text-base md:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              이 신앙은 어느 날 갑자기 생겨난 것이 아닙니다. <br className="hidden md:block" />
              예수 그리스도로부터 시작된 가르침이 역사 속에서 면면히 이어져 내려온 것입니다.
            </p>
          </motion.div>

          {/* 계보 단계 */}
          <div className="flex flex-col items-center gap-0">
            {LINEAGE_STEPS.map((step, i) => (
              <div key={step.label} className="flex flex-col items-center w-full max-w-lg">
                {/* 카드 */}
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
                  <p className="mt-2 text-sm md:text-base text-gray-500 dark:text-gray-400">
                    {step.sub}
                  </p>
                </motion.div>

                {/* 화살표 연결선 (마지막 제외) */}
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
                    <svg
                      className="w-4 h-4 text-brand-gold/60"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M8 12L2 6h12z" />
                    </svg>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          3. 교훈(Doctrine) — 가르침의 본질
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-28 px-6 bg-brand-navy text-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
              Doctrine · 교훈
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold leading-snug">
              사도들의 제자들로부터 내려온 <br className="hidden md:block" />
              가르침, 그 교훈
            </h2>
            <p className="mt-6 text-base md:text-lg text-gray-300 leading-relaxed">
              그들은 눈으로 보고, 귀로 들으며, 직접 받은 가르침을 다음 세대에 전달했습니다.
              단순한 지식의 전달이 아니라, 성경에 근거하여 신앙 공동체 안에서 권위 있게
              전승되어야 할 진리의 위임이었습니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          4. 교훈과 관련된 말씀 구절들 (개혁한글성경)
      ══════════════════════════════════════════════════════════════ */}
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
              교훈에 대한 성경의 증언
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
                className="relative pl-6 border-l-4 border-brand-gold/50 py-2"
              >
                <p className="text-base md:text-lg text-brand-navy dark:text-brand-grey leading-relaxed font-medium italic">
                  &ldquo;{v.text}&rdquo;
                </p>
                <footer className="mt-2 text-sm text-brand-gold font-semibold tracking-wide">
                  — {v.ref}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          5. 교훈의 어원과 교리적 의미
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-28 px-6 bg-brand-grey/30 dark:bg-[#261a0d]">
        <div className="max-w-3xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
              Etymology · 어원
            </span>
            <h2 className="mt-4 text-2xl md:text-3xl font-bold text-brand-navy dark:text-brand-grey">
              교훈이란 무엇인가?
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0.15}
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 bg-white dark:bg-[#1a1208] rounded-3xl p-8 md:p-12 border border-brand-gold/15 shadow-sm"
          >
            {/* 헬라어 원어 */}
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

            {/* 의미 설명 */}
            <div className="space-y-5 text-gray-700 dark:text-gray-300 leading-relaxed text-base md:text-lg">
              <p>
                <strong className="text-brand-navy dark:text-white">&ldquo;가르침, 교훈&rdquo;</strong>을
                뜻하는 헬라어 원어로, 신약성경에서 주로{" "}
                <strong className="text-brand-navy dark:text-white">
                  교리적이고 체계적인 가르침
                </strong>
                을 지칭할 때 사용됩니다.
              </p>
              <p>
                이 단어는 단순한 정보 전달이 아닙니다. 성경에 근거하여 신앙 공동체 안에서
                권위 있게{" "}
                <strong className="text-brand-navy dark:text-white">
                  전승(傳承)되어야 할 진리
                </strong>
                를 의미합니다. 사도 바울이 디모데와 디도에게 반복하여 당부한 것이
                바로 이 교훈을 붙들고 전하는 일이었습니다.
              </p>
              <p>
                이것이 개혁주의 신앙이 교리와 가르침을 그토록 중시하는 이유입니다. 교훈은
                과거의 유물이 아니라, 오늘날에도 살아 전달되어야 하는{" "}
                <strong className="text-brand-navy dark:text-white">
                  살아있는 신앙의 유산
                </strong>
                입니다.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          6. 전환 멘트 → 믿음의 선조들
      ══════════════════════════════════════════════════════════════ */}
      <NarrativeBridge text="이 가르침을 계승해온 믿음의 선조들" />

      {/* ══════════════════════════════════════════════════════════════
          7. 믿음의 선조들 (기존 컴포넌트 재사용)
      ══════════════════════════════════════════════════════════════ */}
      <div className="bg-white dark:bg-[#1a1208]">
        <TheologicalLineageSection />
      </div>

      {/* ══════════════════════════════════════════════════════════════
          8. 전환 멘트 → 신앙고백문서
      ══════════════════════════════════════════════════════════════ */}
      <NarrativeBridge text="이들이 만들어 놓은 신앙고백문서" />

      {/* ══════════════════════════════════════════════════════════════
          9. 신앙고백문서 (연도 타임라인)
      ══════════════════════════════════════════════════════════════ */}
      <ConfessionTimelineSection />

    </div>
  );
}
