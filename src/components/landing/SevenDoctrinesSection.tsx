"use client";

import { motion } from "framer-motion";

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

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function SevenDoctrinesSection() {
  return (
    // 다크 모드에서도 라이트 모드와 동일한 테마(bg-brand-beige)를 항시 유지합니다.
    <section className="py-24 px-6 bg-brand-beige border-t border-brand-gold/15">
      <div className="max-w-6xl mx-auto">
        
        {/* 섹션 헤더 (언제나 라이트 모드 스타일로 유지) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          custom={0}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
            Systematic Theology
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-brand-navy leading-tight">
            개혁주의 7대 교리란 무엇인가요?
          </h2>
          <p className="mt-4 text-sm md:text-base text-brand-navy-light max-w-2xl mx-auto leading-relaxed">
            성경의 풍성한 가르침을 체계화한 7대 교리는 우리 신앙의 단단한 기초입니다.<br className="hidden md:block" />
            선조들이 목숨 걸고 지키고 계승한 진리의 정수를 한눈에 확인해 보세요.
          </p>
        </motion.div>

        {/* 카드 그리드 레이아웃 (배경 백색으로 항시 고정) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SEVEN_DOCTRINES.map((doc, i) => (
            <motion.div
              key={doc.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={i * 0.08}
              viewport={{ once: true, margin: "-40px" }}
              className="bg-white border border-brand-gold/40 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md hover:border-brand-gold/45 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-5">
                {/* 카드 상단 헤더 */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{doc.icon}</span>
                    <div>
                      <span className="text-brand-gold text-[10px] font-bold tracking-widest uppercase font-mono block leading-none">
                        No. {doc.num}
                      </span>
                      <h3 className="text-lg md:text-xl font-bold text-brand-navy mt-1">
                        {doc.title}
                      </h3>
                    </div>
                  </div>
                  <div className="px-2.5 py-0.5 bg-brand-gold/10 border border-brand-gold/40 rounded-full">
                    <span className="text-[10px] font-bold text-brand-gold tracking-wide">
                      {doc.tagline}
                    </span>
                  </div>
                </div>

                {/* 영문명 */}
                <p className="text-xs text-gray-400 font-mono tracking-widest uppercase leading-none">
                  {doc.eng}
                </p>

                {/* 요약 */}
                <p className="text-sm md:text-base font-serif font-semibold italic text-brand-navy leading-relaxed border-l-2 border-brand-gold/55 pl-3">
                  &ldquo;{doc.summary}&rdquo;
                </p>

                {/* 세부 내용 */}
                <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                  {doc.description}
                </p>
              </div>

              {/* 하단 기여 선조들 */}
              <div className="mt-6 pt-5 border-t border-brand-gold/10 flex items-center gap-2">
                <span className="text-xs shrink-0">👴</span>
                <p className="text-[11px] md:text-xs text-brand-navy-light font-medium leading-tight">
                  <strong className="text-brand-gold font-bold">계보: </strong>
                  {doc.forefathers}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
