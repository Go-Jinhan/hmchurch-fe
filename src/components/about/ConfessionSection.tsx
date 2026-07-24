"use client";

import { motion } from "framer-motion";
import useIsMobile from "@/hooks/useIsMobile";
import SectionFade from "@/components/common/SectionFade";

const CONFESSION_DOCUMENTS = [
  { name: "성경", desc: "하나님의 말씀, 신앙과 생활의 유일한 최종 권위" },
  { name: "사도신경", desc: "초대교회가 고백한 신앙의 요약" },
  { name: "니케아 신경 (325)", desc: "삼위일체와 그리스도의 신성을 고백하는 신조" },
  { name: "니케아-콘스탄티노플 신경 (381)", desc: "초대교회의 정통 신앙을 계승한 신조" },
  { name: "칼케돈 신조 (451)", desc: "그리스도의 참 하나님 되심과 참 사람 되심을 고백하는 신조" },
  { name: "하이델베르크 요리문답 (1563)", desc: "복음의 위로와 신앙생활을 가르치는 문답서" },
  { name: "도르트 신조 (1619)", desc: "하나님의 은혜와 구원의 교리를 정리한 신조" },
  { name: "웨스트민스터 신앙고백서 (1647)", desc: "성경의 가르침을 체계적으로 정리한 장로교회의 표준 신앙고백" },
  { name: "대요리문답 · 소요리문답", desc: "성경의 교리를 배우고 가르치기 위한 문답서" },
  { name: "예배모범 · 정치모범", desc: "성경적 예배와 교회 질서를 위한 지침" },
];

export default function ConfessionSection() {
  const isMobile = useIsMobile();

  return (
    <section className="relative py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
      <SectionFade light="255 255 255" dark="42 27 18" position="top" />
      <SectionFade light="255 255 255" dark="42 27 18" position="bottom" />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Creeds & Confessions</span>
          <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey mt-2">
            교회가 사용하는<br className="sm:hidden" /> 신앙고백 문서
          </h2>
          <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {CONFESSION_DOCUMENTS.map((doc, index) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: isMobile ? 0.32 : 0.5,
                delay: isMobile ? index * 0.018 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full transform-gpu will-change-transform"
            >
              <div
                data-glass="sm"
                className="relative flex h-full flex-col gap-1.5 rounded-2xl border border-brand-gold/55 bg-[#F1E4D3] p-4 shadow-[0_2px_10px_rgba(88,63,47,0.08)] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 hover:border-brand-gold/40 dark:border-white/12 dark:bg-[#4A3527]/70 dark:ring-white/8 md:gap-2 md:p-6"
              >
                <h3 className="text-sm md:text-lg font-bold text-brand-navy dark:text-brand-grey flex items-start gap-1.5 md:gap-2">
                  <span className="w-1.5 h-3.5 md:h-4 bg-brand-gold rounded mt-1 md:mt-1.5 shrink-0" />
                  {doc.name}
                </h3>
                <p className="text-brand-navy-light dark:text-brand-grey/90 text-xs md:text-sm leading-relaxed">
                  {doc.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
