"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionFade from "@/components/common/SectionFade";

type CardLink = {
  title: string;
  description: string;
  href?: string;
  // true이면 링크 대신 FAQ 드로어를 여는 버튼으로 렌더한다
  faq?: boolean;
  bg: string;
  accent: string;
  textHover: string;
};

const CARD_LINKS: CardLink[] = [
  {
    title: "자주 묻는 질문",
    description: "처음 오신 분들이 궁금해하시는 점들을 모아 친절하게 안내해 드립니다.",
    faq: true,
    bg: "bg-brand-beige/45 hover:bg-brand-beige/70 dark:bg-[#4A3527] dark:hover:bg-[#4A3527]",
    accent: "hover:border-brand-gold/40 dark:hover:border-brand-gold/40",
    textHover: "group-hover:text-brand-gold",
  },
  {
    title: "목사님 소개",
    description: "조직신학 교수이자 담임목회자이신 신원균 목사님을 소개합니다.",
    href: "/pastor",
    bg: "bg-brand-beige/45 hover:bg-brand-beige/70 dark:bg-[#4A3527] dark:hover:bg-[#4A3527]",
    accent: "hover:border-brand-gold/40 dark:hover:border-brand-gold/40",
    textHover: "group-hover:text-brand-gold",
  },
  {
    title: "예배 안내",
    description: "성경의 예배 원리를 소중히 지키는 주일 공예배 일정을 확인하세요.",
    href: "/services",
    bg: "bg-brand-beige/45 hover:bg-brand-beige/70 dark:bg-[#4A3527] dark:hover:bg-[#4A3527]",
    accent: "hover:border-brand-green/30 dark:hover:border-brand-green/40",
    textHover: "group-hover:text-brand-green",
  },
  {
    title: "찾아오시는 길",
    description: "교회 위치 정보와 함께 상세 길찾기를 제공합니다.",
    href: "/contact",
    bg: "bg-brand-beige/45 hover:bg-brand-beige/70 dark:bg-[#4A3527] dark:hover:bg-[#4A3527]",
    accent: "hover:border-brand-gold/40 dark:hover:border-brand-gold/40",
    textHover: "group-hover:text-brand-gold",
  },
];

export default function QuickLinksSection() {
  return (
    <section id="quick-links" className="relative py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12] scroll-mt-28">
      <SectionFade light="255 255 255" dark="42 27 18" position="top" />
      <SectionFade light="255 255 255" dark="42 27 18" position="bottom" />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs text-brand-gold font-semibold uppercase tracking-widest">Navigation</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-navy dark:text-brand-grey mt-2">
            교회 안내 및 주요 링크
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CARD_LINKS.map((card, index) => {
            const cardClassName = `relative block h-full p-8 rounded-2xl border border-brand-gold/55 dark:border-brand-gold/10 backdrop-blur-md ${card.bg} ${card.accent} shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 group`;
            const cardContent = (
              <>
                <h3 className={`text-lg font-semibold text-brand-navy dark:text-brand-grey mb-2 transition-colors ${card.textHover}`}>
                  {card.title}
                </h3>
                <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed mb-6">
                  {card.description}
                </p>
                <span className="text-xs text-brand-gold font-medium inline-flex items-center gap-1.5 group-hover:gap-3 transition-all duration-300">
                  {card.faq ? "질문 보기" : "자세히 보기"}
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </>
            );

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {card.faq ? (
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent("open-faq"))}
                    data-glass className={`w-full text-left cursor-pointer ${cardClassName}`}
                  >
                    {cardContent}
                  </button>
                ) : (
                  <Link href={card.href!} data-glass className={cardClassName}>
                    {cardContent}
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
