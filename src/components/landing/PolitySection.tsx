"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { GlowLine, GradientText, Reveal, Section, SectionHeader, SpotlightCard } from "./ui";

// ─── 1. 3대 교회 정치 체제 비교 데이터 (도식화 배제, 텍스트 가독성 중심) ───────────────────
const POLITY_COMPARISON = [
  {
    title: "교황 및 감독정치 (Episcopal)",
    badge: "1인 성직 집권",
    icon: "👑",
    power: "교황, 주교 등 극소수 고위 사제에게 절대적 주권 집중",
    structure: "피라미드식 관료주의 위계 질서 (중앙 집권적 상명하복)",
    critique: "성도들의 신앙적 주권과 자유가 배제되며, 상부 계급의 권력 남용과 사제주의 타락을 막기 어렵습니다.",
    pros: "일사불란한 정책 집행과 대규모 교단 통제에 유리",
  },
  {
    title: "성경적 장로정치 (Presbyterian)",
    badge: "대의제 & 공화적 연대",
    icon: "⛪",
    isRecommended: true,
    power: "교회의 머리이신 그리스도의 법(성경) 아래, 선출된 복수의 장로회에 치리권 분립",
    structure: "성도들이 투표로 선출한 당회(목사·장로)와 상위 연합회(노회·총회)의 평등 연대",
    critique: "그리스도의 독점적 왕권 수호와 성도들의 양심 자유를 성경적으로 가장 모범적으로 조화시킵니다.",
    pros: "권력 독점과 당파적 혼란을 동시에 방지하며 성경적 보편 교회 질서 확립",
  },
  {
    title: "독립 및 회중정치 (Congregational)",
    badge: "개교회 완전 독립 자치",
    icon: "👥",
    power: "상위 치리회 없이 개교회 전 회중의 다수결 직접 투표로 결정",
    structure: "개교회별 완전 고립·자율적 의회 체제 (치리회간 구속력 결여)",
    critique: "항존직의 성경적 권위가 무력화되기 쉽고, 교회 갈등 발생 시 중재할 상위 치리회가 없어 분열과 무질서에 취약합니다.",
    pros: "개교회 특성에 맞춘 신속한 대처와 전 성도의 주도적 참여 유도",
  },
];

// ─── 2. 3단계 치리회 사법 계통 (1심 당회 -> 2심 노회 -> 3심 총회 명확한 수평 전개) ───────────────────
const COURTS = [
  {
    step: "1심",
    level: "당회 (Session)",
    scope: "개별 지교회 치리",
    composition: "개교회 담임 목사 (당회장) + 시무 장로들",
    duty: "지교회 신앙 질서 수호, 성찬 집행 및 성도 심방, 세례·입교 고시, 권징 재판의 출발점",
  },
  {
    step: "2심",
    level: "노회 (Presbytery)",
    scope: "지역 교회 연합 및 사법 중재",
    composition: "지역 내 모든 시무 목사 + 각 지교회 파송 총대 장로들",
    duty: "목사의 안수 및 사면, 장로 장립 허락, 지교회 설립 및 폐지 감독, 당회 분쟁 조정 및 2심 재판",
  },
  {
    step: "3심",
    level: "총회 (General Assembly)",
    scope: "교단 최고 사법·행정회",
    composition: "각 노회에서 파송한 동수 대표 (목사 총대 + 장로 총대)",
    duty: "교단 헌법 및 신조의 해석·개정, 교단 내 신학적 정통성 보존, 최종 상소심 재판 및 판결",
  },
];

// ─── 3. 장로교 대의정치의 5대 신학적 기둥 ───────────────────────────────────────────
const PILLARS = [
  {
    num: "I",
    title: "그리스도의 독점적 왕권",
    desc: "교회의 머리이자 유일한 주권자는 오직 예수 그리스도 한 분뿐이십니다. 국가 정권이나 교황, 특정 목회자도 주님의 왕권을 대신 찬탈할 수 없습니다.",
  },
  {
    num: "II",
    title: "직분(교직)의 동등성",
    desc: "직무상 상하 관계가 존재하지 않는 사역적 동등함입니다. 가르치는 장로(목사)와 다스리는 장로는 계급이 아닌 역할로 구분된 동등한 동역자입니다.",
  },
  {
    num: "III",
    title: "대표성에 근거한 대의제",
    desc: "여론이나 집단의 힘에 치우치지 않고, 성도들이 영적 행실을 검증하여 세운 영적 대리 기구(장로회)를 통해 하나님의 뜻과 헌법에 따라 다스립니다.",
  },
  {
    num: "IV",
    title: "치리회의 연대와 삼심제",
    desc: "당회, 노회, 총회로 치리 범위를 조화롭게 확장해 교리의 탈선을 방지하며, 재판 시 억울한 성도가 없도록 공정한 상소권을 철저히 보장합니다.",
  },
  {
    num: "V",
    title: "양심의 신성한 자유",
    desc: "양심의 주재자는 오직 하나님뿐이십니다. 하나님의 말씀인 성경에 어긋나는 인간이 고안해낸 칙령이나 국가의 법은 성도의 신앙 양심을 구속할 수 없습니다.",
  },
];

function SubTitle({ num, children }: { num: string; children: React.ReactNode }) {
  return (
    <Reveal className="mb-8 flex items-center gap-4 border-b border-white/10 pb-4">
      <span className="font-mono text-sm text-amber-300">{num}</span>
      <h3 className="text-xl font-bold tracking-tight text-white md:text-2xl">{children}</h3>
    </Reveal>
  );
}

export default function PolitySection() {
  const courtsRef = useRef<HTMLDivElement>(null);

  return (
    <Section tone="alt">
      <SectionHeader
        eyebrow="Presbyterian Polity"
        title={
          <>
            장로교 정치 질서와 <GradientText>3대 정체</GradientText> 비교
          </>
        }
        desc="성경이 계시한 장로교의 기본 치리 구조와 신학적 특징을 명확한 비교로 확인하실 수 있습니다."
      />

      {/* 01. 3대 정체 비교 */}
      <div className="mb-28">
        <SubTitle num="01">3대 교회 정치 체제 본질 비교</SubTitle>
        <div className="grid gap-5 md:grid-cols-3">
          {POLITY_COMPARISON.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className={p.isRecommended ? "md:-translate-y-4" : ""}>
              <SpotlightCard
                active={!!p.isRecommended}
                className={`h-full p-7 ${p.isRecommended ? "bg-amber-400/[0.05] shadow-[0_0_60px_-20px_rgba(251,191,36,0.5)]" : ""}`}
              >
                {p.isRecommended && (
                  <span className="absolute right-5 top-5 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B0F17]">
                    성경적
                  </span>
                )}
                <span className="text-3xl">{p.icon}</span>
                <h4 className="mt-4 break-keep text-lg font-bold leading-tight text-white">{p.title}</h4>
                <span className={`mt-1 inline-block text-xs font-bold ${p.isRecommended ? "text-amber-300" : "text-slate-500"}`}>
                  {p.badge}
                </span>
                <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  {[
                    ["🔑 통치 주권자", p.power],
                    ["🏛️ 조직 구조", p.structure],
                    ["🛡️ 교리적 평가", p.critique],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="mb-1 text-xs font-bold text-amber-300/90">{k}</dt>
                      <dd className="break-keep leading-relaxed text-slate-400">{v}</dd>
                    </div>
                  ))}
                  <div className="rounded-xl bg-white/[0.04] p-3.5">
                    <dt className="mb-1 text-xs font-bold text-amber-300">👍 주된 장점</dt>
                    <dd className="break-keep text-xs leading-relaxed text-slate-300">{p.pros}</dd>
                  </div>
                </dl>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* 02. 3심제 치리회: 스크롤에 따라 이어지는 빛의 라인 */}
      <div className="mb-28">
        <SubTitle num="02">상향식 연대의 3심제 치리회 계통</SubTitle>
        <div ref={courtsRef} className="relative pl-12 md:pl-20">
          <GlowLine targetRef={courtsRef} className="bottom-4 left-4 top-4 md:left-8" />
          <div className="space-y-6">
            {COURTS.map((c, i) => (
              <Reveal key={c.level} delay={i * 0.05}>
                <div className="relative">
                  <span className="absolute -left-[50px] top-7 flex h-9 w-9 items-center justify-center rounded-full border border-amber-400/40 bg-[#0F172A] font-mono text-[11px] font-bold text-amber-300 md:-left-[72px] md:h-12 md:w-12 md:text-xs">
                    {c.step}
                  </span>
                  <SpotlightCard className="p-6 md:p-8">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">{c.scope}</span>
                    <h4 className="mt-1 text-xl font-bold text-white md:text-2xl">{c.level}</h4>
                    <div className="mt-5 grid gap-5 text-sm md:grid-cols-2">
                      <div className="border-l-2 border-amber-400/40 pl-4">
                        <p className="mb-1 font-semibold text-amber-200">👥 조직 대표 구성</p>
                        <p className="break-keep leading-relaxed text-slate-400">{c.composition}</p>
                      </div>
                      <div className="border-l-2 border-amber-400/40 pl-4">
                        <p className="mb-1 font-semibold text-amber-200">🎯 주요 사역 및 권한</p>
                        <p className="break-keep leading-relaxed text-slate-400">{c.duty}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* 03. 5대 신학 기둥 */}
      <div>
        <SubTitle num="03">장로정치 대의제의 5대 신학적 기둥</SubTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="h-full"
            >
              <SpotlightCard className="h-full rounded-2xl p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400/10 font-serif text-sm font-bold text-amber-200">
                  {p.num}
                </span>
                <h4 className="mt-4 break-keep text-sm font-bold text-white">{p.title}</h4>
                <p className="mt-2 break-keep text-xs leading-relaxed text-slate-400">{p.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
