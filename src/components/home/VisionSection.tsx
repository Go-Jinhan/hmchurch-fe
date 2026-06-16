"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ContentTodoTooltip from "@/components/common/ContentTodoTooltip";

const VISION_ITEMS = [
  {
    title: "오직 성경 (Sola Scriptura)",
    description: "신구약 성경 66권을 신앙과 생활의 최종 권위로 믿고 따르며 성경 중심의 신앙을 세워갑니다.",
    color: "brand-burgundy",
    hoverColor: "group-hover:text-brand-burgundy",
    icon: (
      <svg className="w-8 h-8 text-brand-burgundy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "웨스트민스터 신앙고백",
    description: "1647년 웨스트민스터 신앙고백서와 대·소요리문답을 신앙고백과 교리의 표준으로 사용합니다.",
    color: "brand-gold",
    hoverColor: "group-hover:text-brand-gold",
    icon: (
      <svg className="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "강해설교와 공예배",
    description: "성경 본문의 뜻을 문맥대로 풀어내는 강해설교와 하나님이 명하신 정돈된 공예배를 추구합니다.",
    color: "brand-green",
    hoverColor: "group-hover:text-brand-green",
    icon: (
      <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
  },
  {
    title: "세례와 성찬의 중요성",
    description: "그리스도께서 친히 제정하신 은혜의 방편인 성례(세례와 성찬)의 신학적 의미와 집행을 귀하게 여깁니다.",
    color: "brand-navy",
    hoverColor: "group-hover:text-brand-gold",
    icon: (
      <svg className="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
      </svg>
    ),
  },
];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateIsMobile = () => setIsMobile(mediaQuery.matches);

    updateIsMobile();
    mediaQuery.addEventListener("change", updateIsMobile);
    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  return isMobile;
}

export default function VisionSection() {
  const isMobile = useIsMobile();

  return (
    <section id="vision-section" className="relative py-24 px-6 md:px-12 bg-brand-grey/30 dark:bg-[#3F2C20]">
      <ContentTodoTooltip 
        content={
          "- 믿음의 선조들의 계보를 따르는 것의 중요성\n" +
          "- 십계명, 교리의 중요성\n" +
          "- 7대교리\n" +
          "- 개혁주의\n" +
          "- 장로정치\n" +
          "- 자주묻는 질문들 (갤러리 형태로 호버 시 카드가 뒤집혀 보여주기)\n" +
          "- 신앙고백\n" +
          "- 정치적 보수/우파를 추구해야 하는 이유"
        } 
      />
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-navy dark:text-brand-grey mb-4">
            성경을 배우고 성경대로 예배하는 교회
          </h2>
          <div className="h-1 w-12 bg-brand-gold mx-auto mb-6"></div>
          <p className="text-brand-navy-light dark:text-brand-grey text-sm md:text-base leading-relaxed">
            분당한마음개혁교회는 전통적인 종교개혁 정신과 역사적 개혁주의 정체성을 계승하며,<br />
            바른 교리와 성경적인 예배 질서 확립을 위해 힘씁니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {VISION_ITEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: isMobile ? 14 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: isMobile ? 0.38 : 0.8,
                delay: isMobile ? index * 0.035 : index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full transform-gpu will-change-transform"
            >
              <div className="group flex h-full flex-col items-center gap-4 rounded-2xl border border-brand-gold/10 bg-white p-8 text-center shadow-sm transition-all duration-350 hover:border-brand-gold/30 hover:shadow-lg dark:bg-[#4A3527]">
                <div className={`p-4 rounded-full shadow-inner transition-all duration-300 group-hover:scale-110
                  ${item.color === 'brand-burgundy' ? 'bg-brand-burgundy/10 dark:bg-brand-burgundy/20' : ''}
                  ${item.color === 'brand-gold' ? 'bg-brand-gold/10 dark:bg-brand-gold/20' : ''}
                  ${item.color === 'brand-green' ? 'bg-brand-green/10 dark:bg-brand-green/20' : ''}
                  ${item.color === 'brand-navy' ? 'bg-brand-navy/10 dark:bg-brand-navy/20' : ''}
                `}>
                  {item.icon}
                </div>
                <h3 className={`text-xl font-semibold text-brand-navy dark:text-brand-grey transition-colors ${item.hoverColor}`}>
                  {item.title}
                </h3>
                <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
