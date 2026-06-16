"use client";

import { motion } from "framer-motion";
import { CAFE_GUIDE_LINKS } from "@/data/churchLinks";
import useIsMobile from "@/hooks/useIsMobile";

const NEWCOMER_MESSAGES = [
  { title: "편안하게 예배하십시오", desc: "별도의 사전 등록이나 어색한 강요 없이, 누구나 오셔서 예배의 은혜에 동참하실 수 있습니다." },
  { title: "천천히 알아가셔도 됩니다", desc: "예배를 드려보시면서 성경과 교리에 따라 교회가 건강한지 충분히 지켜보시고 신중히 판단해 주세요." },
  { title: "궁금한 것은 언제든 물어보세요", desc: "교리와 예배 순서, 혹은 신앙생활에 대해 궁금하신 점은 목회자 및 직분자(새가족 반)에게 편하게 질문하실 수 있습니다." },
  { title: "함께 배우며 자라갑니다", desc: "역사적 신앙고백을 근간으로 하여 모든 성도가 말씀 중심의 삶으로 함께 자라가는 교육 공동체입니다." },
  { title: "처음부터 모든 것을 알 필요는 없습니다", desc: "말씀을 배우고 예배하는 일상 속에서 주님의 가르침을 하나씩 자연스레 알아가시면 됩니다." },
  { title: "바른 말씀 중심의 교회를 찾는다면", desc: "오직 성경과 바른 교회를 찾아 방황하시던 발걸음이 정착될 수 있도록 기도로 동역하겠습니다." },
];

export default function NewcomerSection() {
  const isMobile = useIsMobile();

  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12] border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Welcome Message</span>
          <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey mt-2">처음 오신 분들을 환영합니다</h2>
          <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {NEWCOMER_MESSAGES.map((msg, index) => (
            <motion.div
              key={msg.title}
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
              <div className="flex h-full flex-col gap-4 rounded-3xl border border-brand-gold/10 bg-brand-grey/40 p-8 shadow-sm transition-all duration-300 hover:border-brand-gold/30 hover:shadow-md dark:bg-[#4A3527]">
                <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey text-left flex items-start gap-2">
                  <span className="w-1.5 h-4 bg-brand-gold rounded mt-1.5 shrink-0" />
                  {msg.title}
                </h3>
                <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed text-left font-normal flex-grow">
                  {msg.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: isMobile ? 12 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: isMobile ? 0.34 : 0.6,
            delay: isMobile ? 0.04 : 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-12 w-full transform-gpu will-change-transform"
        >
          <a
            href={CAFE_GUIDE_LINKS.onlineRegistration.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full flex-col gap-3 rounded-2xl border border-brand-gold/25 bg-brand-beige/60 p-8 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/40 hover:bg-brand-beige/80 hover:shadow-md dark:bg-[#4A3527] dark:hover:bg-[#4A3527] sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
                Online Registration
              </span>
              <h3 className="text-xl font-bold text-brand-navy dark:text-brand-grey">
                주변에 개혁교회가 없는 분들을 위한 {CAFE_GUIDE_LINKS.onlineRegistration.label}
              </h3>
              <p className="text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90">
                원거리나 해외에서 함께 예배와 교제를 이어가고 싶은 분들은 네이버 카페의 등록 안내글을 확인해 주세요.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#03C75A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00A84E]">
              안내글 보기
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
