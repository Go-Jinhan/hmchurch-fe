"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: "easeOut" as const },
  }),
};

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

export default function PolitySection() {
  return (
    <section className="py-24 px-6 bg-brand-beige/10 dark:bg-[#120b05] border-t border-brand-gold/55">
      <div className="max-w-5xl mx-auto">
        
        {/* ─── 섹션 헤더 ────────────────────────────────────────────────── */}
        <div className="text-center mb-20">
          <span data-glass className="relative text-brand-gold text-[11px] font-bold tracking-[0.2em] uppercase bg-brand-gold/10 px-4 py-1.5 rounded-full border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8">
            PRESBYTERIAN POLITY
          </span>
          <h2 className="mt-5 text-3xl min-[390px]:text-4xl font-extrabold text-brand-navy dark:text-brand-grey tracking-tight">
            장로교 정치 질서와 3대 정체 비교
          </h2>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
            성경이 계시한 장로교의 기본 치리 구조와 신학적 특징을 도식 없이 명확한 텍스트와 세밀한 비교표로 확인하실 수 있습니다.
          </p>
        </div>

        {/* ─── 1. 3대 교회 정치 체제 핵심 비교 (도식을 없애고 즉각적 텍스트 그리드로 구성) ─── */}
        <div className="mb-24">
          <h3 className="text-lg md:text-xl font-bold text-brand-navy dark:text-brand-grey mb-8 flex items-center gap-2 pb-3 border-b border-brand-gold/15">
            <span className="text-brand-gold font-mono">01.</span> 3대 교회 정치 체제 본질 비교
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {POLITY_COMPARISON.map((polity) => (
              <div 
                key={polity.title}
                className={`p-6 rounded-2xl border transition-all duration-200 ${
                  polity.isRecommended 
                    ? "bg-white dark:bg-[#1f150d] border-brand-gold shadow-md" 
                    : "bg-white/65 dark:bg-[#1a1208]/45 border-brand-gold/10"
                }`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">{polity.icon}</span>
                  <div>
                    <h4 className="font-extrabold text-brand-navy dark:text-brand-grey text-sm md:text-base leading-tight">
                      {polity.title}
                    </h4>
                    <span className={`text-[10px] font-bold mt-1 inline-block ${polity.isRecommended ? "text-brand-gold" : "text-gray-400"}`}>
                      {polity.badge}
                    </span>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs text-gray-600 dark:text-gray-400 pt-3 border-t border-brand-gold/10">
                  <div>
                    <span className="font-bold text-brand-navy dark:text-brand-gold block mb-1">🔑 통치 주권자</span>
                    <p className="font-light leading-relaxed">{polity.power}</p>
                  </div>
                  <div>
                    <span className="font-bold text-brand-navy dark:text-brand-gold block mb-1">🏛️ 조직 구조</span>
                    <p className="font-light leading-relaxed">{polity.structure}</p>
                  </div>
                  <div>
                    <span className="font-bold text-brand-navy dark:text-brand-gold block mb-1">🛡️ 교리적 평가</span>
                    <p className="font-light leading-relaxed text-gray-700 dark:text-gray-300">{polity.critique}</p>
                  </div>
                  <div className="p-2.5 bg-brand-gold/5 rounded-lg text-[11px]">
                    <span className="font-bold text-brand-gold block mb-0.5">👍 주된 장점</span>
                    <p className="font-light">{polity.pros}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── 2. 3단계 치리회 사법 계통 (1심 -> 2심 -> 3심의 명료한 전개) ─── */}
        <div className="mb-24">
          <h3 className="text-lg md:text-xl font-bold text-brand-navy dark:text-brand-grey mb-8 flex items-center gap-2 pb-3 border-b border-brand-gold/15">
            <span className="text-brand-gold font-mono">02.</span> 상향식 연대의 3심제 치리회 계통
          </h3>

          <div className="flex flex-col gap-5">
            {COURTS.map((court, i) => (
              <div 
                key={court.level}
                data-glass className="relative bg-[#F1E4D3] dark:bg-[#1a1208]/70 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 p-6 rounded-2xl flex flex-col md:flex-row gap-4 md:gap-8 items-start md:items-center"
              >
                {/* 1심/2심/3심 구분 뱃지 */}
                <div data-glass className="relative w-12 h-12 shrink-0 rounded-xl bg-brand-gold/12 text-brand-gold flex items-center justify-center font-mono font-black text-xs border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 shadow-inner">
                  {court.step}
                </div>

                {/* 치리회 명칭 */}
                <div className="md:w-1/4 shrink-0 text-left">
                  <span className="text-[10px] text-brand-gold font-bold uppercase tracking-wider block">{court.scope}</span>
                  <h4 className="text-base md:text-lg font-extrabold text-brand-navy dark:text-brand-grey mt-0.5">{court.level}</h4>
                </div>

                {/* 상세 설명 표 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 text-xs md:text-sm text-left">
                  <div className="pl-4 border-l-2 border-brand-gold/55">
                    <span className="font-semibold text-brand-navy dark:text-brand-gold block mb-1">👥 조직 대표 구성</span>
                    <p className="text-gray-500 dark:text-gray-400 font-light leading-relaxed">{court.composition}</p>
                  </div>
                  <div className="pl-4 border-l-2 border-brand-gold/55">
                    <span className="font-semibold text-brand-navy dark:text-brand-gold block mb-1">🎯 주요 사역 및 권한</span>
                    <p className="text-gray-500 dark:text-gray-400 font-light leading-relaxed">{court.duty}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── 3. 장로교 대의정치의 5대 신학 기둥 ─── */}
        <div>
          <h3 className="text-lg md:text-xl font-bold text-brand-navy dark:text-brand-grey mb-8 flex items-center gap-2 pb-3 border-b border-brand-gold/15">
            <span className="text-brand-gold font-mono">03.</span> 장로정치 대의제의 5대 신학적 기둥
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {PILLARS.map((pillar, i) => (
              <div 
                key={pillar.num}
                data-glass className="relative bg-[#F1E4D3] dark:bg-[#1a1208]/60 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 p-5 rounded-xl text-center flex flex-col justify-between"
              >
                <div>
                  <div data-glass className="relative w-8 h-8 rounded-full bg-brand-gold/10 text-brand-gold text-xs font-mono font-bold mx-auto mb-3.5 flex items-center justify-center border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8">
                    {pillar.num}
                  </div>
                  <h4 className="text-xs md:text-sm font-black text-brand-navy dark:text-brand-grey mb-2.5">
                    {pillar.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
