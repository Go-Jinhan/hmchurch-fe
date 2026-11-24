"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE, Reveal, Section, SectionHeader, SpotlightCard } from "./ui";


// ─── 7대 교리 데이터 ────────────────────────────────────────────────────────
const SEVEN_DOCTRINES = [
  {
    id: "bibliology",
    num: "01",
    title: "성경론",
    eng: "Bibliology",
    tagline: "오직 성경 (Sola Scriptura)",
    summary: "성경 66권은 하나님의 감동으로 기록된 유일무오한 진리이자 신앙과 삶의 최종적인 규범입니다.",
    description: "사사로운 직통 계시나 꿈, 환상을 배격하고, 오직 완성된 성경 말씀을 통해서만 역사하시는 성령 하나님의 조명을 강조합니다. 모든 교리와 생활의 표준은 기록된 성경입니다.",
    forefathers: "칼빈, 워필드, 박윤선",
    icon: "📜",
  },
  {
    id: "theology",
    num: "02",
    title: "신론",
    eng: "Theology Proper",
    tagline: "하나님의 절대 주권",
    summary: "하나님은 삼위일체이시며, 우주 만물의 창조와 역사를 주권적으로 다스리시고 작정하시는 분입니다.",
    description: "인간의 행위나 선택보다 하나님의 영원한 작정과 예정을 우선시하며, 모든 피조물 위에 군림하시는 하나님의 주권과 그분의 무한한 영광을 모든 신앙생활의 제1 원리로 삼습니다.",
    forefathers: "어거스틴, 폴라누스, 튜레틴",
    icon: "👑",
  },
  {
    id: "anthropology",
    num: "03",
    title: "인간론",
    eng: "Anthropology",
    tagline: "전적 부패와 은혜언약",
    summary: "인간은 아담의 범죄로 인해 스스로를 구원할 수 없을 만큼 전적으로 부패하고 무능력해졌습니다.",
    description: "타락한 인간에게는 소망이 없으며, 오직 하나님께서 값없이 베풀어 주시는 은혜언약의 약속 안에서만 새 생명을 얻고 성도다운 거룩한 의무를 다할 수 있습니다.",
    forefathers: "어거스틴, 칼빈, 카이퍼",
    icon: "🌱",
  },
  {
    id: "christology",
    num: "04",
    title: "기독론",
    eng: "Christology",
    tagline: "오직 그리스도 (Solus Christus)",
    summary: "예수 그리스도는 참 하나님이시자 참 인간이시며, 인류의 죄를 대속하신 유일한 구원자이자 중보자이십니다.",
    description: "성경 전체가 그리스도를 예표하는 복합 모형(Typology)임을 신뢰하고, 예수 그리스도의 양성 연합을 통해 성취된 십자가 대속 사역의 완전성을 높입니다.",
    forefathers: "칼빈, 핫지, 박형룡",
    icon: "✝️",
  },
  {
    id: "soteriology",
    num: "05",
    title: "구원론",
    eng: "Soteriology",
    tagline: "오직 은혜 (Sola Gratia)",
    summary: "구원은 인간의 행위나 공로가 아니라 오직 하나님의 전적인 주권적 은혜와 믿음으로 주어집니다.",
    description: "칭의에 감사하며 날마다 거룩해지는 삶(성화)의 치열한 영적 전쟁을 치릅니다. 비록 신자에게 죄성이 남아있을지라도 성령의 견인으로 마침내 승리합니다.",
    forefathers: "어거스틴, 칼빈, 조석만",
    icon: "🛡️",
  },
  {
    id: "ecclesiology",
    num: "06",
    title: "교회론",
    eng: "Ecclesiology",
    tagline: "말씀과 신앙고백 중심",
    summary: "교회는 그리스도를 머리로 하는 성도의 유기적 공동체이자, 은혜의 방편이 시행되는 곳입니다.",
    description: "장로회 정치 질서와 성경적인 경건을 추구합니다. 역사적 신조(웨스트민스터 신앙고백, 요리문답 등)를 철저히 고백하고 수호하는 신조교회의 전통을 따릅니다.",
    forefathers: "낙스, 베자, 조석만",
    icon: "⛪",
  },
  {
    id: "eschatology",
    num: "07",
    title: "종말론",
    eng: "Eschatology",
    tagline: "최후 심판과 성도의 위로",
    summary: "역사는 하나님의 작정대로 흘러가며 장차 그리스도의 영광스러운 재림과 최후 심판으로 완성됩니다.",
    description: "잘못된 시한부 종말론이나 극단적 세대주의를 배격합니다. 최후 심판은 그리스도 안에 있는 성도에게는 눈물과 고통이 없는 영원한 영광과 최고의 위로를 주는 날입니다.",
    forefathers: "워필드, 바빙크, 벌콥",
    icon: "🌟",
  },
];

export default function SevenDoctrinesSection() {
  const [idx, setIdx] = useState(0);
  const doc = SEVEN_DOCTRINES[idx];

  return (
    <Section tone="alt">
      <SectionHeader
        eyebrow="Systematic Theology"
        title="개혁주의 7대 교리란 무엇인가요?"
        desc="성경의 풍성한 가르침을 체계화한 7대 교리는 우리 신앙의 단단한 기초입니다. 선조들이 목숨 걸고 지키고 계승한 진리의 정수를 하나씩 눌러 확인해 보세요."
      />

      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        {/* 목록: 모바일은 가로 스크롤 칩, 데스크탑은 sticky 세로 리스트 */}
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0">
            {SEVEN_DOCTRINES.map((d, i) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setIdx(i)}
                onMouseEnter={() => setIdx(i)}
                className={`relative flex shrink-0 items-center gap-4 rounded-2xl border px-5 py-3.5 text-left transition-colors lg:shrink ${
                  i === idx
                    ? "border-amber-400/40 text-white"
                    : "border-white/5 text-slate-400 hover:text-white"
                }`}
              >
                {i === idx && (
                  <motion.span
                    layoutId="doctrine-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-400/15 to-transparent"
                  />
                )}
                <span className="relative font-mono text-xs text-amber-300/80">{d.num}</span>
                <span className="relative whitespace-nowrap text-base font-bold lg:text-lg">{d.title}</span>
                <span className="relative hidden text-[10px] uppercase tracking-widest text-slate-500 lg:ml-auto lg:block">
                  {d.eng}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* 상세 패널 */}
        <SpotlightCard className="min-h-[460px] p-8 md:p-12" active>
          <span
            aria-hidden
            className="pointer-events-none absolute -right-4 -top-10 select-none font-mono text-[11rem] font-black leading-none text-white/[0.03] md:text-[16rem]"
          >
            {doc.num}
          </span>
          <AnimatePresence mode="wait">
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="relative"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 text-3xl">
                  {doc.icon}
                </span>
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-bold tracking-wide text-amber-200">
                  {doc.tagline}
                </span>
              </div>
              <p className="mt-8 font-mono text-xs uppercase tracking-[0.25em] text-slate-500">{doc.eng}</p>
              <h3 className="mt-2 text-4xl font-bold tracking-tight text-white md:text-6xl">{doc.title}</h3>
              <p className="mt-8 break-keep border-l-2 border-amber-400/60 pl-5 font-serif text-lg font-medium italic leading-relaxed text-amber-50 md:text-2xl">
                &ldquo;{doc.summary}&rdquo;
              </p>
              <p className="mt-6 break-keep text-sm leading-relaxed text-slate-400 md:text-base">
                {doc.description}
              </p>
              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6 text-sm">
                <span className="text-lg">👴</span>
                <p className="text-slate-400">
                  <strong className="mr-2 font-bold text-amber-300">계보</strong>
                  {doc.forefathers}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>
      </div>
    </Section>
  );
}
