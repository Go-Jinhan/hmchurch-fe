"use client";

import { motion } from "framer-motion";
import {
  BookOpenCheck,
  Church,
  Cross,
  HandHeart,
  Landmark,
  ScrollText,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import useIsMobile from "@/hooks/useIsMobile";

type ChurchConfessionItem = {
  title: string;
  description: string;
  icon: LucideIcon;
  meta: string;
};

const CHURCH_CONFESSION_ITEMS: ChurchConfessionItem[] = [
  {
    title: "성경의 권위",
    description:
      "우리는 성경이 하나님의 감동으로 기록된 말씀이며, 신앙과 생활의 최종 기준임을 믿습니다.",
    icon: BookOpenCheck,
    meta: "최종 권위",
  },
  {
    title: "삼위일체 하나님",
    description:
      "우리는 한 분 하나님께서 성부, 성자, 성령 삼위로 계심을 믿습니다.",
    icon: ShieldCheck,
    meta: "성부·성자·성령",
  },
  {
    title: "그리스도의 구속",
    description:
      "우리는 예수 그리스도께서 자기 백성을 구원하시기 위해 참 하나님이자 참 사람으로 오셨고, 십자가와 부활로 구속을 이루셨음을 믿습니다.",
    icon: Cross,
    meta: "성육신·십자가·부활",
  },
  {
    title: "은혜로 말미암는 구원",
    description:
      "우리는 사람이 자기 공로나 의로 구원받는 것이 아니라, 오직 하나님의 은혜로 말미암아 믿음으로 의롭다 하심을 받는다고 믿습니다.",
    icon: HandHeart,
    meta: "은혜·믿음·칭의",
  },
  {
    title: "교회의 질서",
    description:
      "우리는 교회가 하나님의 말씀에 따라 세워져야 하며, 예배와 성례와 권징과 직분이 성경의 질서 안에서 이루어져야 한다고 믿습니다.",
    icon: Church,
    meta: "예배·성례·권징·직분",
  },
  {
    title: "공예배",
    description:
      "우리는 예배가 사람의 기호나 감정이 아니라 하나님의 말씀에 따라 드려져야 한다고 믿습니다.",
    icon: Landmark,
    meta: "말씀에 따른 예배",
  },
  {
    title: "웨스트민스터 신앙고백서와 대소요리문답",
    description:
      "우리는 웨스트민스터 신앙고백서와 대소요리문답이 성경의 교리를 충실하게 정리한 신앙고백 문서라고 믿습니다.",
    icon: ScrollText,
    meta: "표준 신앙고백",
  },
];

export default function ChurchConfessionSection() {
  const isMobile = useIsMobile();

  return (
    <section id="church-confession" className="scroll-mt-28 bg-white px-6 py-24 dark:bg-[#2A1B12] md:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
              Church Confession
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-brand-navy dark:text-brand-grey md:text-4xl">
              교회의 신앙고백
            </h2>
            <div className="mt-5 h-1 w-12 bg-brand-gold" />
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90 md:text-base">
            <p>
              분당한마음개혁교회는 성경을 신앙과 생활의 최종 권위로 고백하며,
              역사적 개혁교회가 이어온 정통 신앙 위에 서고자 합니다.
            </p>
            <p className="font-semibold text-brand-navy dark:text-brand-grey">
              아래 항목은 교회가 붙드는 핵심 고백을 교회소개 페이지에 맞게 간략히 정리한 것입니다.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {CHURCH_CONFESSION_ITEMS.map((item, index) => {
            const ItemIcon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: isMobile ? 0.32 : 0.5,
                  delay: isMobile ? index * 0.018 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex min-h-52 flex-col rounded-2xl border border-brand-gold/35 bg-white/70 p-6 shadow-sm dark:bg-[#4A3527]"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-gold/55 bg-brand-gold/10 text-brand-gold dark:bg-brand-gold/15">
                    <ItemIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
                      {item.meta}
                    </span>
                    <h3 className="mt-1 text-lg font-bold leading-snug text-brand-navy dark:text-brand-grey">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
