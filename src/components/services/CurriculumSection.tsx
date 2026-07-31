"use client";

import { motion } from "framer-motion";
import useIsMobile from "@/hooks/useIsMobile";
import SectionFade from "@/components/common/SectionFade";

const CURRICULUM_ITEMS = [
  { num: "01", name: "웨스트민스터 소요리문답", desc: "성경의 핵심 교리를 쉽고 체계적으로 학습" },
  { num: "02", name: "웨스트민스터 신앙고백서", desc: "장로교 정통 신앙의 표준 교리 공부" },
  { num: "03", name: "성경개관", desc: "구약과 신약 성경 전체의 거대한 창조주와 구속주 하나님의 계시 흐름 이해" },
  { num: "04", name: "교회사", desc: "초대교회부터 종교개혁과 현대교회까지의 역사 학습" },
  { num: "05", name: "조직신학", desc: "하나님, 인간, 구원, 교회 등 신학적 기틀 확립" },
  { num: "06", name: "장로교 정치", desc: "성경적 교회 정치 질서와 성경적 치리의 원리" },
];

export default function CurriculumSection() {
  const isMobile = useIsMobile();

  return (
    <section className="relative pt-24 pb-52 md:pb-64 px-6 md:px-12 bg-brand-beige dark:bg-[#38261B]">
      <SectionFade light="234 223 201" dark="56 38 27" position="top" />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Christian Education</span>
          <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey mt-2">체계적인 교리교육 과정</h2>
          <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
          <p className="text-xs text-brand-navy-light/80 dark:text-brand-grey/90 mt-2 max-w-lg mx-auto">
            교리는 사람의 생각이 아니라 성경이 가르치는 핵심을 정리한 신앙의 기준입니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {CURRICULUM_ITEMS.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: isMobile ? 12 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: isMobile ? 0.34 : 0.6,
                delay: isMobile ? index * 0.025 : index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full transform-gpu will-change-transform"
            >
              <div data-glass className="relative flex h-full items-start gap-3 rounded-2xl border border-brand-gold/55 bg-[#F1E4D3] p-4 ring-1 ring-inset ring-brand-gold/35 shadow-[0_10px_30px_rgba(88,63,47,0.12)] transition-all duration-300 hover:border-brand-gold/55 hover:shadow-md sm:gap-6 sm:rounded-3xl sm:p-8 sm:backdrop-blur-xl sm:backdrop-saturate-150 dark:border-white/12 dark:bg-[#4A3527]/75 dark:ring-white/8">
                <div className="text-2xl font-bold text-brand-gold sm:text-3xl">{item.num}</div>
                <div className="flex flex-col gap-1 sm:gap-2">
                  <h3 className="text-sm font-bold leading-snug text-brand-navy sm:text-lg dark:text-brand-grey">{item.name}</h3>
                  <p className="text-[11px] font-normal leading-relaxed text-brand-navy-light sm:text-sm dark:text-brand-grey/90">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
