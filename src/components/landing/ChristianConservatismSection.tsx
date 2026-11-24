"use client";

import { Reveal, GradientText, Section, SectionHeader, SpotlightCard } from "./ui";

const CONSERVATIVE_REASONS = [
  {
    num: "01",
    title: "신앙의 자유와 반공주의",
    englishTitle: "Anti-Communism & Religious Freedom",
    desc: "해방 정국과 6·25 전쟁을 거치며 북한 무신론적 공산주의 정권에 의해 수많은 교회가 폐쇄되고 성도들이 순교당한 아픈 역사적 실존을 겪었습니다. 자유민주주의 국가 체제 아래에서만 온전한 예배와 선교의 자유, 신앙 양심의 자유가 건강하게 꽃피울 수 있기에 교회를 말살하려는 사회주의적 이념에 단호히 맞서 신앙의 자유를 수호하고자 합니다.",
  },
  {
    num: "02",
    title: "기독교적 건국 역사와 국가 안보",
    englishTitle: "Nation Building & Alliance",
    desc: "대한민국의 건국 과정은 초기 기독교 지도자들의 헌신과 ‘기독교 입국론’에 기초한 기도로 시작된 유서 깊은 역사를 공유합니다. 세계 선교를 주도하는 기독교 우방국인 미국과의 한미동맹을 굳건히 하여 북한 등 외부 적대 세력의 위협으로부터 나라와 교회의 생존을 단단히 보호하는 국가 안보 정체성을 중요시합니다.",
  },
  {
    num: "03",
    title: "성경적 창조 질서와 양심 수호",
    englishTitle: "Creation Order & Biblical Morality",
    desc: "성경이 말씀하는 남녀의 창조 질서와 일부일처제 기반의 신성한 가정관을 지켜내고자 노력합니다. 교회가 성경에 근거한 정당한 양심적 목소리를 낼 권리와 표현의 자유를 침해하거나 박탈할 우려가 있는 포괄적 차별금지법 및 평등법 등의 법제화를 경계하고, 도덕적 기초를 튼튼히 보수하려는 입장을 확고히 합니다.",
  },
  {
    num: "04",
    title: "기독교 사학의 자율성 보호",
    englishTitle: "Autonomy of Christian Schools",
    desc: "사립학교법 개정 등 국가의 과도한 통제나 획일화된 교육 규제로부터 기독교 학교(미션스쿨)들의 자율권을 지킵니다. 학교가 설립 목적과 성경적 가치관에 부합하는 인재를 양성하고, 교원을 선발하며 성경을 자유롭게 교육할 수 있는 종교 교육의 본질적 권리가 무너지지 않도록 정부의 무차별적 개입을 경계합니다.",
  },
  {
    num: "05",
    title: "자유시장경제와 선한 청지기 사명",
    englishTitle: "Free Market & Stewardship",
    desc: "성경은 개인의 사유재산권과 자율적 책임을 지지하며, 강제적인 공권력 중심의 재분배 방식보다는 하나님의 주권을 인정하는 성도 개인들의 자발적인 기부와 헌신적인 사랑을 통해 소외된 이웃을 돕는 ‘선한 청지기 정신’을 격려합니다. 이를 보장하는 자유주의 시장 경제 원리와 사유재산 존중을 지지합니다.",
  },
];

export default function ChristianConservatismSection() {
  return (
    <Section tone="alt">
      <SectionHeader
        eyebrow="Faith, Nation, and Values"
        title={
          <>
            대한민국 기독교와 <GradientText>보수·우파적 가치 수호</GradientText>
          </>
        }
        desc="한국 교회가 걸어온 역사적 발자취와 성경적 세계관을 통해, 자유민주주의와 기독교 신앙 양심이 어떻게 결속되어 있는지 그 핵심 가치와 성경적 본질을 담담하게 전합니다."
      />

      <div className="mx-auto max-w-4xl space-y-5">
        {CONSERVATIVE_REASONS.map((r, i) => (
          <Reveal key={r.num} delay={0.04 * (i % 2)}>
            <SpotlightCard className="p-7 md:p-9">
              <div className="flex flex-col gap-5 md:flex-row md:gap-8">
                <span className="bg-gradient-to-b from-amber-200 to-amber-600/40 bg-clip-text font-mono text-5xl font-black text-transparent md:text-6xl">
                  {r.num}
                </span>
                <div className="flex-1">
                  <h3 className="break-keep text-xl font-bold tracking-tight text-white md:text-2xl">{r.title}</h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-amber-300/80">
                    {r.englishTitle}
                  </p>
                  <p className="mt-4 break-keep text-sm leading-relaxed text-slate-400 md:text-base">{r.desc}</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mx-auto mt-16 max-w-3xl">
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/25 bg-gradient-to-br from-amber-400/10 via-white/[0.03] to-transparent p-8 text-center backdrop-blur md:p-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-300">Biblical Citizenship</span>
          <p className="mt-4 break-keep font-serif text-lg italic leading-relaxed text-white md:text-2xl">
            “너희는 세상의 소금이니 소금이 만일 그 맛을 잃으면 무엇으로 짜게 하리요... 너희는 세상의 빛이라 산 위에 있는 동네가 숨겨지지 못할 것이요” (마태복음 5:13-14)
          </p>
          <p className="mt-5 break-keep text-sm leading-relaxed text-slate-400">
            성도는 하늘의 시민권을 가짐과 동시에, 지상에 허락하신 조국을 향한 신앙양심의 보수와 공의 실현을 위한 거룩한 책임 의식을 다합니다.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
