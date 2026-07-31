"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Play, ArrowRight, ExternalLink } from "lucide-react";
import { CAFE_GUIDE_LINKS } from "@/data/churchLinks";
import useIsMobile from "@/hooks/useIsMobile";
import SectionFade from "@/components/common/SectionFade";

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 11.54a29 29 0 0 0 .46 5.12 2.78 2.78 0 0 0 1.95 1.96C5.12 19.08 12 19.08 12 19.08s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 11.54a29 29 0 0 0-.46-5.12z" />
    <polygon points="9.75 15.02 15.5 11.54 9.75 8.06 9.75 15.02" fill="white" stroke="none" />
  </svg>
);

const CAFE_RECOMMEND_LINKS = [
  {
    title: "새신자 성경공부",
    desc: "사도신경과 십계명, 성례와 장로정치제도의 핵심에 대해서 알 수 있습니다.",
    href: "https://cafe.naver.com/f-e/cafes/20136214/menus/216",
  },
  {
    title: "개혁주의에 대해",
    desc: "개혁신앙과 개혁교회에 대한 전반적인 지식을 얻을 수 있습니다.",
    href: "https://cafe.naver.com/f-e/cafes/20136214/menus/125",
  },
  {
    title: "신앙 기초 상식",
    desc: "신앙생활을 하며 가져야 하는 기초 지식과 분별력을 가질 수 있습니다.",
    href: "https://cafe.naver.com/f-e/cafes/20136214/menus/15?t=1781933758838",
  },
];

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
    <section className="relative pt-24 pb-52 md:pb-64 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
      <SectionFade light="255 255 255" dark="42 27 18" position="top" />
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

        <div className="grid w-full grid-cols-2 gap-3 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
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
              <div data-glass className="relative flex h-full flex-col gap-3 rounded-2xl border border-brand-gold/55 bg-[#F1E4D3] p-4 ring-1 ring-inset ring-brand-gold/35 shadow-[0_10px_30px_rgba(88,63,47,0.12)] transition-all duration-300 hover:border-brand-gold/55 hover:shadow-md sm:gap-4 sm:rounded-3xl sm:p-8 sm:backdrop-blur-xl sm:backdrop-saturate-150 dark:border-white/12 dark:bg-[#4A3527]/75 dark:ring-white/8">
                <h3 className="flex items-start gap-1.5 text-left text-sm font-bold leading-snug text-brand-navy sm:gap-2 sm:text-lg dark:text-brand-grey">
                  <span className="mt-1 h-3.5 w-1 shrink-0 rounded bg-brand-gold sm:mt-1.5 sm:h-4 sm:w-1.5" />
                  {msg.title}
                </h3>
                <p className="flex-grow text-left text-[11px] font-normal leading-relaxed text-brand-navy-light sm:text-sm dark:text-brand-grey/90">
                  {msg.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 새신자 추천 자료 섹션 (필독 도서 & 필시청 영상) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-24 mb-12 w-full"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Recommended Resources</span>
          <h3 className="text-2xl font-bold text-brand-navy dark:text-brand-grey mt-2">새신자 추천 자료</h3>
          <div className="h-0.5 w-6 bg-brand-gold mx-auto mt-3"></div>
          <p className="text-brand-navy-light/80 dark:text-brand-grey/80 text-sm mt-3 font-light">
            참된 신앙의 뼈대를 굳건히 세우고, 개혁주의 신앙과 교회를 바르게 알아가는 데 도움이 되는 추천 도서와 영상, 유익한 자료들을 소개합니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full mb-12">
          {/* 1. 필독 도서 카드 */}
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 12 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            data-glass className="relative flex flex-col sm:flex-row gap-6 rounded-3xl p-6 bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] transition-all duration-300 hover:border-brand-gold/55 hover:shadow-md transform-gpu will-change-transform"
          >
            {/* 도서 표지 이미지 */}
            <div className="relative w-full sm:w-36 h-48 sm:h-full shrink-0 flex items-center justify-center bg-brand-beige/20 dark:bg-black/10 rounded-2xl p-2">
              <div className="relative w-28 h-40 shadow-lg transition-transform duration-300 hover:scale-105">
                <Image
                  src="/images/books/book_8.jpg"
                  alt="질문하는 십대, 대답하는 개혁신학"
                  fill
                  sizes="(max-width: 640px) 112px, 112px"
                  className="object-cover rounded shadow-[2px_4px_12px_rgba(0,0,0,0.15)]"
                />
              </div>
            </div>
            {/* 도서 설명 및 버튼 */}
            <div className="flex flex-col justify-between flex-grow text-left">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-gold/10 text-brand-gold dark:bg-brand-gold/20 mb-3">
                  <BookOpen className="w-3.5 h-3.5" />
                  새신자 필독 도서
                </span>
                <h4 className="text-lg font-bold text-brand-navy dark:text-brand-grey mb-2">
                  질문하는 십대, 대답하는 개혁신학
                </h4>
                <p className="text-xs text-brand-gold/80 dark:text-brand-gold/90 font-medium mb-2">
                  목사님 저서 | 출판사 디다스코
                </p>
                <p className="text-sm text-brand-navy-light dark:text-brand-grey/90 leading-relaxed font-normal mb-4">
                  기독교 7대 교리를 바탕으로 청소년과 초신자들이 품고 있는 신앙 질문들에 명쾌한 해답을 제시하는 기초 학습서입니다. 신앙의 기초를 다지기에 아주 훌륭한 길잡이가 되어 줍니다.
                </p>
              </div>
              <div>
                <Link
                  href="/pastor/books/questions-from-teens-reformed-theology"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-gold/55 bg-transparent px-4 py-2 text-xs font-semibold text-brand-navy dark:text-brand-grey hover:bg-brand-gold/10 transition-colors"
                >
                  도서 상세 정보
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* 2. 필시청 영상 카드 */}
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 12 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            data-glass className="relative flex flex-col sm:flex-row gap-6 rounded-3xl p-6 bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] transition-all duration-300 hover:border-brand-gold/55 hover:shadow-md transform-gpu will-change-transform"
          >
            {/* 유튜브 썸네일 */}
            <div className="relative w-full sm:w-52 h-44 sm:h-full shrink-0 rounded-2xl overflow-hidden group">
              <Image
                src="https://img.youtube.com/vi/UGXeA6NyUVA/hqdefault.jpg"
                alt="새신자 성경공부"
                fill
                sizes="(max-width: 640px) 100vw, 208px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition-colors group-hover:bg-black/20">
                <Play className="w-10 h-10 text-white opacity-85 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            {/* 영상 설명 및 버튼 */}
            <div className="flex flex-col justify-between flex-grow text-left">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FF0000]/10 text-[#FF0000] dark:bg-[#FF0000]/20 mb-3">
                  <YoutubeIcon className="w-3.5 h-3.5" />
                  필시청 추천 영상
                </span>
                <h4 className="text-lg font-bold text-brand-navy dark:text-brand-grey mb-2">
                  새신자 성경공부 강좌 시리즈
                </h4>
                <p className="text-xs text-brand-gold/80 dark:text-brand-gold/90 font-medium mb-2">
                  유튜브 재생목록 (총 12강)
                </p>
                <p className="text-sm text-brand-navy-light dark:text-brand-grey/90 leading-relaxed font-normal mb-4">
                  교회에 처음 오신 분들을 위해 기독교 신앙의 핵심인 복음과 바른 교리를 안내해 드립니다. 예배 참석과 더불어 시청하시면 교회의 정체성을 이해하는 데 큰 도움이 됩니다.
                </p>
              </div>
              <div>
                <a
                  href="https://www.youtube.com/playlist?list=PLF06YeqU21uirvvsv9k0eG-yJJEOC8fGf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FF0000] hover:bg-[#CC0000] px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  유튜브 재생목록 시청
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 네이버 카페 추천 게시판 */}
        <motion.div
          initial={{ opacity: 0, y: isMobile ? 12 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full mt-10 mb-6 text-left"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1 h-4 bg-brand-gold rounded shrink-0" />
            <h4 className="text-lg font-bold text-brand-navy dark:text-brand-grey">
              추가 추천 자료
            </h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {CAFE_RECOMMEND_LINKS.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-glass className="group relative flex flex-col justify-between p-6 rounded-2xl bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] transition-all duration-300 hover:border-brand-gold/55 hover:shadow-md"
              >
                <div>
                  <h5 className="text-base font-bold text-brand-navy dark:text-brand-grey group-hover:text-brand-gold transition-colors flex items-center justify-between mb-2">
                    {item.title}
                    <ExternalLink className="w-4 h-4 text-brand-navy-light/60 dark:text-brand-grey/60 group-hover:text-brand-gold transition-colors shrink-0" />
                  </h5>
                  <p className="text-sm text-brand-navy-light dark:text-brand-grey/85 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-brand-gold/5 flex justify-end">
                  <span className="text-xs font-semibold text-[#03C75A] group-hover:text-[#00A84E] dark:text-[#28E07A] flex items-center gap-1">
                    게시판 바로가기
                    <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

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
            data-glass className="relative flex w-full flex-col gap-3 rounded-2xl p-8 text-left bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/40 hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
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
