"use client";

// 교훈(Doctrine) 파트: 선언문 → 말씀 구절(인터랙티브 리더) → 디다스칼리아 어원 → 4대 표준 기둥(탭)

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE, GradientText, Reveal, Section, SectionHeader, SpotlightCard } from "./ui";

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

// ─── 성경 해석 및 교육의 공교회적 4대 표준 기둥 ─────────────────────────────────
const FOUR_PILLARS = [
  {
    title: "사도신경",
    eng: "Credo",
    desc: "믿음(기독교 교리)의 공적 표준",
    detail:
      "성부, 성자, 성령, 교회로 이어지는 삼위일체 정통 신앙의 골격입니다. 2~3세기 속사도 교부 시절, 성경을 어긋나게 풀던 수많은 이단을 배격하고 성도들을 지키기 위해 성경의 핵심만을 수집·요약하여 정립된 유서 깊은 고백문입니다.",
    icon: "🛡️",
  },
  {
    title: "십계명",
    eng: "Decalogue",
    desc: "행실(기독교 윤리)의 실천 표준",
    detail:
      "하나님 사랑과 이웃 사랑이라는 율법의 도리입니다. 구원받은 성도들이 삶의 모든 현장에서 어떻게 거룩하게 반응하고 순종해야 하는지 명료하게 비춰주는 하나님 나라의 거울이자 생활 규범입니다.",
    icon: "⚖️",
  },
  {
    title: "주기도문",
    eng: "Lord's Prayer",
    desc: "경건(기도와 은혜)의 영적 표준",
    detail:
      "예수님께서 제자들에게 친히 가르쳐 주신 기도의 완전한 가이드입니다. 사사로운 욕망을 버리고 오직 하나님의 나라와 그 뜻과 영광을 구하며, 하나님과 올바른 영적 관계 속에서 호흡하는 경건의 기준선입니다.",
    icon: "🙏",
  },
  {
    title: "성례와 교회",
    eng: "Sacraments",
    desc: "질서(예배와 정치)의 제도적 표준",
    detail:
      "주일성수와 세례, 성찬 그리고 교회의 공적인 질서와 직분에 관한 도리입니다. 성도들이 사사로이 고립되지 않고, 예수님이 친히 제정하신 공적 예배와 공동체 안에서 삼위 하나님의 은혜를 누리게 하는 거룩한 통로입니다.",
    icon: "🏛️",
  },
];

export default function DoctrineSection() {
  const [verseIdx, setVerseIdx] = useState(0);
  const [pillarIdx, setPillarIdx] = useState(0);
  const verse = DOCTRINE_VERSES[verseIdx];
  const pillar = FOUR_PILLARS[pillarIdx];

  return (
    <>
      {/* 선언 */}
      <Section>
        <SectionHeader
          eyebrow="The Doctrine"
          title={
            <>
              내 멋대로 해석하는 신앙에서
              <br />
              <GradientText>공교회적 바른 교훈</GradientText>으로
            </>
          }
          desc={
            <>
              성경은 사사로이 어거지로 풀다가 스스로 영적인 위기와 멸망에 이르는 책이 아닙니다.
              초기 기독교 시절부터 거짓된 가르침에 맞서 성도들의 영혼과 교회를 지키기 위해,
              예수님과 사도들의 교훈을 충실히 보존해온 공교회적 표준이 바로 교리이며 가르침입니다.
            </>
          }
        />
      </Section>

      {/* 말씀 구절 */}
      <Section tone="alt">
        <SectionHeader
          eyebrow="Scripture"
          title="가르침에 대한 성경의 준엄한 권고"
          desc="개혁한글성경"
        />
        <div className="grid items-stretch gap-6 lg:grid-cols-[320px_1fr]">
          <Reveal className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {DOCTRINE_VERSES.map((v, i) => (
              <button
                key={v.ref}
                type="button"
                onClick={() => setVerseIdx(i)}
                className={`relative shrink-0 rounded-2xl border px-5 py-4 text-left text-sm font-semibold transition-colors lg:shrink ${
                  i === verseIdx
                    ? "border-amber-400/40 text-amber-200"
                    : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {i === verseIdx && (
                  <motion.span
                    layoutId="verse-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-2xl bg-amber-400/10"
                  />
                )}
                <span className="relative">{v.ref}</span>
              </button>
            ))}
          </Reveal>

          <SpotlightCard className="min-h-[300px] p-8 md:p-14">
            <span
              aria-hidden
              className="absolute -top-6 left-6 select-none font-serif text-[9rem] leading-none text-amber-400/15"
            >
              &ldquo;
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={verseIdx}
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: EASE }}
                className="relative flex h-full flex-col justify-center"
              >
                <p className="break-keep font-serif text-xl font-medium italic leading-relaxed text-white md:text-3xl md:leading-relaxed">
                  {verse.text}
                </p>
                <footer className="mt-8 flex items-center gap-3 text-sm font-bold tracking-wide text-amber-300">
                  <span className="h-px w-8 bg-amber-400/60" />
                  {verse.ref}
                </footer>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </div>
      </Section>

      {/* 디다스칼리아 */}
      <Section>
        <SectionHeader eyebrow="Didaskalia · 디다스칼리아" title="교훈이란 무엇인가?" />

        <Reveal>
          <SpotlightCard className="mb-10 p-8 md:p-14">
            <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
              <div className="text-center md:text-left">
                <p className="bg-gradient-to-br from-amber-200 via-amber-400 to-amber-700 bg-clip-text font-serif text-5xl font-bold text-transparent md:text-7xl">
                  διδασκαλία
                </p>
                <p className="mt-3 text-sm font-medium tracking-[0.25em] text-slate-400">
                  디다스칼리아 (Didaskalia)
                </p>
              </div>
              <div className="space-y-5 break-keep text-base leading-relaxed text-slate-300 md:text-lg">
                <p>
                  <strong className="text-white">&ldquo;바른 교훈, 공적 가르침&rdquo;</strong>을 뜻하는 헬라어
                  원어로, 신약성경에서 주로{" "}
                  <strong className="text-white">
                    개인의 사사로운 생각과 구별되는 객관적이고 체계적인 교리적 가르침
                  </strong>
                  을 지칭할 때 사용됩니다.
                </p>
                <p>
                  이 단어는 단순한 정보 전달이 아닙니다. 성경에 근거하여 신앙 공동체 안에서 권위 있게{" "}
                  <strong className="text-white">전승(傳承)되어야 할 진리</strong>를 의미합니다. 사도 바울이
                  디모데와 디도에게 반복하여 당부한 것이 바로 이 교훈을 붙들고 전하는 일이었습니다.
                </p>
                <p>
                  루터와 칼빈을 비롯한 종교개혁자들은 성도들이 제각기 성경을 잘못 해석하여 교회가
                  무질서해지는 방종을 막고, 참된 신앙의 객관적인 기준을 교육하기 위해 다음과 같은{" "}
                  <strong className="text-amber-200">네 가지 교리적 표준 기둥</strong>을 수립하고 준수했습니다.
                </p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* 4대 기둥 탭 */}
        <Reveal>
          <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {FOUR_PILLARS.map((p, i) => (
                <SpotlightCard
                  key={p.title}
                  as="button"
                  active={i === pillarIdx}
                  onClick={() => setPillarIdx(i)}
                  className="rounded-2xl p-5 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-xl">
                      {p.icon}
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] tracking-widest text-amber-300/80">
                        0{i + 1} · {p.eng.toUpperCase()}
                      </span>
                      <span className="mt-0.5 block text-base font-bold text-white md:text-lg">{p.title}</span>
                    </span>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <SpotlightCard className="min-h-[280px] p-8 md:p-12" active>
              <AnimatePresence mode="wait">
                <motion.div
                  key={pillarIdx}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <span className="text-5xl">{pillar.icon}</span>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">{pillar.desc}</p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">{pillar.title}</h3>
                  <p className="mt-6 break-keep text-base leading-relaxed text-slate-300 md:text-lg">
                    {pillar.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
