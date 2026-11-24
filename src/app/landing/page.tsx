"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LandingHero from "@/components/landing/LandingHero";
import LightLineageSection from "@/components/landing/LightLineageSection";
import DoctrineSection from "@/components/landing/DoctrineSection";
import SevenDoctrinesSection from "@/components/landing/SevenDoctrinesSection";
import ConfessionTimelineSection from "@/components/landing/ConfessionTimelineSection";
import DecalogueSection from "@/components/landing/DecalogueSection";
import PolitySection from "@/components/landing/PolitySection";
import ChristianConservatismSection from "@/components/landing/ChristianConservatismSection";
import TheologicalLineageSection from "@/components/lineage/TheologicalLineageSection";
import ChurchMarksSection from "@/components/home/ChurchMarksSection";
import { NarrativeBridge, ScrollProgressBar, Section, SectionHeader, SpotlightCard, Reveal, EASE } from "@/components/landing/ui";
import { CAFE_FAQ_ITEMS, CafeFaqItem } from "@/data/cafeFaqItems";

const FAQ_PREVIEW_COUNT = 6;

// 공용 컴포넌트(믿음의 선조들, 교회 3대 표지)는 dark 토큰 + 투명 배경으로 감싸 랜딩 톤에 맞춘다.
const SHARED_WRAPPER =
  "dark bg-[#0F172A] [&>section]:bg-transparent! [&_section]:bg-transparent!";

function FaqSection() {
  const [selected, setSelected] = useState<CafeFaqItem | null>(null);
  const [showAll, setShowAll] = useState(false);
  const items = showAll ? CAFE_FAQ_ITEMS : CAFE_FAQ_ITEMS.slice(0, FAQ_PREVIEW_COUNT);

  // 모달이 열리면 배경 스크롤 잠금 + ESC로 닫기
  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
    <Section>
      <SectionHeader
        eyebrow="Cafe Q&A"
        title="카페 자주하는 질문과 답변"
        desc="교우들이 신앙 생활과 개혁신학에 대해 카페에서 나누었던 실제 질문과 답변들입니다. 카드를 눌러 상세한 답변을 확인하세요."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={(i % 3) * 0.06}>
            <SpotlightCard
              as="button"
              onClick={() => setSelected(item)}
              className="flex h-full min-h-[200px] w-full flex-col justify-between p-6 text-left"
            >
              <span>
                <span className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-400/15 text-[11px] font-extrabold text-amber-300">
                    Q
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">글번호 {item.id}</span>
                </span>
                <span className="mt-4 block break-keep text-base font-bold leading-snug text-white transition-colors group-hover:text-amber-200 md:text-lg">
                  {item.question}
                </span>
              </span>
              <span className="mt-6 flex items-center gap-1 text-xs font-bold text-amber-300 transition-transform group-hover:translate-x-1">
                답변 읽기 <span aria-hidden>→</span>
              </span>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {CAFE_FAQ_ITEMS.length > FAQ_PREVIEW_COUNT && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="rounded-full border border-white/15 bg-white/[0.04] px-7 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-amber-400/40 hover:bg-white/[0.08]"
          >
            {showAll ? "접기" : `질문 ${CAFE_FAQ_ITEMS.length - FAQ_PREVIEW_COUNT}개 더 보기`}
          </button>
        </div>
      )}
    </Section>

    {/* 모달은 Section 스태킹 컨텍스트 밖에 두어 고정 헤더 위에 표시한다 */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.95, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 24, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-amber-400/20 bg-[#0F172A]/95 shadow-[0_0_80px_-20px_rgba(251,191,36,0.35)] backdrop-blur-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6 md:p-8">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">
                    Question &amp; Answer · 글번호 {selected.id}
                  </span>
                  <h3 className="mt-2 break-keep text-xl font-bold leading-snug text-white md:text-2xl">
                    {selected.question}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="닫기"
                  onClick={() => setSelected(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:border-amber-400/40 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <div className="flex-1 overflow-y-auto whitespace-pre-wrap p-6 text-sm leading-relaxed text-slate-300 md:p-8 md:text-base">
                {selected.answer}
              </div>
              <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] p-5 text-xs text-slate-500 md:text-sm">
                <span>출처: 분당한마음개혁교회 네이버 카페</span>
                <a
                  href={`https://cafe.naver.com/hmchurch/${selected.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-amber-300 hover:underline"
                >
                  원문 링크 보기 →
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function LandingPage() {
  return (
    <div className="bg-[#0B0F17] text-slate-200">
      <ScrollProgressBar />

      <LandingHero />

      <NarrativeBridge
        text="가장 성경적인 신앙이 무엇인지 아시나요?"
        subText="그 답은, 2천 년의 역사가 이미 증명해왔습니다."
      />

      {/* 빛과 계보: 예수 → 12사도 → 속사도 */}
      <LightLineageSection />

      {/* 교훈 · 말씀 · 디다스칼리아 · 4대 표준 기둥 */}
      <DoctrineSection />

      {/* 개혁주의 7대 교리 */}
      <SevenDoctrinesSection />

      <NarrativeBridge
        text="역사 속에서 이 가르침을 고수하고 계승해온 믿음의 선조들"
        subText="“우리는 성경의 정통 교회를 계승하는 역사적 교회이며, 앞선 선조들이 고백한 그 아름다운 고백의 터 위에 서 있습니다.”"
      />

      <div className={SHARED_WRAPPER}>
        <TheologicalLineageSection />
      </div>

      <NarrativeBridge
        text="진리를 보전하기 위해 선조들이 작성한 신앙고백서"
        subText="“사도신경은 모든 성도가 하나 됨을 묶는 끊을 수 없는 황금 사슬이며, 우리의 모든 신앙 체계가 가장 순수하고 질서 정연하게 요약된 성경적 보증의 이정표입니다.” — 존 칼빈 & 헤르만 바빙크"
      />

      <ConfessionTimelineSection />

      <NarrativeBridge
        text="구원받은 성도의 거룩한 사랑의 고백이자 생활 규범"
        subText="“율법은 신자에게 형벌의 공포로 다가오는 채찍이 아니라, 우리를 위해 생명을 주신 하나님을 기쁘시게 해드리기 위한 행복한 사랑의 고백서입니다.”"
      />

      <DecalogueSection />

      <NarrativeBridge
        text="교회 질서의 근간이자 그리스도의 통치 실현, 장로정치"
        subText="“교회의 교리(신앙고백)뿐만 아니라 성도들이 모여 행하는 예배와 교회를 지탱하는 법(정치) 또한 하나님 말씀 위에 똑바로 세워져야 함을 선포하며 장로정치의 성경적 기초를 다졌습니다.”"
      />

      <PolitySection />

      <NarrativeBridge
        text="참된 교회를 지탱하는 3대 기둥, 은혜의 구체적 표준"
        subText="“말씀의 순수한 전파(강해설교)와 성례의 순수한 거행(세례와 성찬), 그리고 신실한 권징(치리)은 이 땅 위에서 참된 교회가 그 신앙의 정결함을 지켜내는 거룩한 무기이자 은혜의 표지입니다.”"
      />

      <div className={SHARED_WRAPPER}>
        <ChurchMarksSection />
      </div>

      <NarrativeBridge
        text="조국을 향한 기독교인의 성경적 양심과 책임 의식"
        subText="“성도는 하늘의 시민권을 지닌 동시에 이 땅의 빛과 소금으로서, 하나님의 권위를 조롱하는 무신론적 가르침에 맞서 성경적 창조 질서와 신앙 양심을 굳건히 파수할 위엄 있는 사명을 감당합니다.”"
      />

      <ChristianConservatismSection />

      <FaqSection />
    </div>
  );
}
