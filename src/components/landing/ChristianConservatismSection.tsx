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
    <section className="py-24 px-6 bg-brand-grey/15 dark:bg-[#1a1208]/90 border-t border-brand-gold/20 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* ─── 섹션 헤더 ────────────────────────────────────────────────── */}
        <div className="text-center mb-16">
          <span data-glass className="relative text-brand-gold text-[10px] font-bold tracking-[0.2em] uppercase bg-brand-gold/12 px-4 py-1.5 rounded-full border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8">
            Faith, Nation, and Values
          </span>
          <h2 className="mt-5 text-2xl md:text-3xl font-black text-brand-navy dark:text-brand-grey leading-tight tracking-tight">
            대한민국 기독교와 <span className="text-brand-gold">보수·우파적 가치 수호</span>
          </h2>
          <div className="w-10 h-0.5 bg-brand-gold/40 mx-auto mt-5 rounded-full" />
          <p className="mt-5 text-xs md:text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto leading-relaxed font-light">
            한국 교회가 걸어온 역사적 발자취와 성경적 세계관을 통해, <strong className="font-semibold text-brand-navy dark:text-brand-gold">자유민주주의와 기독교 신앙 양심</strong>이 어떻게 결속되어 있는지 그 핵심 가치와 성경적 본질을 담담하게 전합니다.
          </p>
        </div>

        {/* ─── 명료한 텍스트 카드 가로 전개 리스트 ───────────────────────────────── */}
        <div className="space-y-6">
          {CONSERVATIVE_REASONS.map((reason, i) => (
            <motion.div
              key={reason.num}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={i * 0.1}
              viewport={{ once: true, margin: "-60px" }}
              data-glass className="relative bg-[#F1E4D3] dark:bg-[#20150d]/70 border border-brand-gold/35 ring-1 ring-inset ring-brand-gold/20 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-brand-gold/40 transition-all duration-300 flex flex-col md:flex-row gap-5 items-start"
            >
              {/* 왼쪽: 심플 번호 각인 */}
              <div data-glass className="relative shrink-0 w-10 h-10 rounded-xl bg-brand-gold/12 text-brand-gold flex items-center justify-center font-mono font-black text-xs border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8">
                {reason.num}
              </div>

              {/* 오른쪽: 상세 텍스트 본문 */}
              <div className="flex-1 text-left">
                <div className="flex flex-wrap items-baseline gap-2 mb-3">
                  <h3 className="text-base md:text-lg font-extrabold text-brand-navy dark:text-brand-grey">
                    {reason.title}
                  </h3>
                  <span className="text-[10px] text-brand-gold font-semibold font-mono tracking-wider">
                    ({reason.englishTitle})
                  </span>
                </div>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-light text-justify">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ─── 하단 성경적 선언문 및 묵상 ─────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          custom={0.5}
          viewport={{ once: true }}
          data-glass className="relative mt-12 p-6 bg-brand-navy/88 text-brand-beige border border-white/20 ring-1 ring-inset ring-white/12 backdrop-blur-xl backdrop-saturate-150 rounded-2xl text-center max-w-2xl mx-auto shadow-sm"
        >
          <span className="text-[10px] text-brand-gold font-bold tracking-[0.2em] uppercase block mb-1">
            BIBLICAL CITIZENSHIP
          </span>
          <p className="text-xs font-semibold leading-relaxed">
            “너희는 세상의 소금이니 소금이 만일 그 맛을 잃으면 무엇으로 짜게 하리요... 너희는 세상의 빛이라 산 위에 있는 동네가 숨겨지지 못할 것이요” (마태복음 5:13-14)
          </p>
          <p className="text-[10px] text-gray-400 mt-2 font-light">
            성도는 하늘의 시민권을 가짐과 동시에, 지상에 허락하신 조국을 향한 신앙양심의 보수와 공의 실현을 위한 거룩한 책임 의식을 다합니다.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
