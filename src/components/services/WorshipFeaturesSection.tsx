"use client";

import { motion } from "framer-motion";

const WORSHIP_FEATURES = [
  {
    title: "성경봉독",
    desc: "예배 가운데 하나님의 말씀인 신구약 성경을 함께 읽습니다.",
  },
  {
    title: "강해설교",
    desc: "성경 본문의 의미를 따라 순서대로 배우고 이해합니다.",
  },
  {
    title: "시편찬송",
    desc: "2000년 동안 정통 기독교와 장로교회가 불러온 시편을 함께 찬송하며 하나님께 예배합니다.",
  },
  {
    title: "공적 기도",
    desc: "교회를 대표하여 드리는 기도에 함께 아멘으로 화답합니다.",
  },
  {
    title: "성례",
    desc: "세례와 성찬을 하나님께서 정하신 은혜의 방법으로 소중히 여깁니다.",
  },
  {
    title: "공예배의 질서",
    desc: "모든 예배는 성경의 원리와 장로교회의 질서 안에서 드려집니다.",
  },
];

export default function WorshipFeaturesSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12] border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Distinctive Worship</span>
          <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey mt-2">우리의 예배는 무엇이 다른가?</h2>
          <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WORSHIP_FEATURES.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-brand-grey/40 dark:bg-[#4A3527] p-8 rounded-3xl border border-brand-gold/10 shadow-sm flex flex-col gap-3 hover:border-brand-gold/30 hover:shadow-md transition-all duration-300 text-left"
            >
              <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey flex items-start gap-2 text-left">
                <span className="w-1.5 h-4 bg-brand-gold rounded mt-1.5 shrink-0" />
                {item.title}
              </h3>
              <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed font-normal text-left">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
