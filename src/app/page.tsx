"use client";

import Hero from "@/components/Hero";
import ChannelIcon from "@/components/ChannelIcon";
import type { ChannelIconName } from "@/components/ChannelIcon";
import Link from "next/link";
import { motion } from "framer-motion";
import { CAFE_GUIDE_LINKS, CHURCH_LINKS } from "@/data/churchLinks";
import FellowshipGallery from "@/components/FellowshipGallery";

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
];

const CARD_LINKS = [
  {
    title: "교회 소개",
    description: "성경대로 예배하는 분당한마음개혁교회의 고백과 방향을 소개합니다.",
    href: "/about",
    bg: "bg-brand-beige/45 hover:bg-brand-beige/70 dark:bg-[#4A3527] dark:hover:bg-[#4A3527]",
    accent: "hover:border-brand-burgundy/30 dark:hover:border-brand-burgundy/40",
    textHover: "group-hover:text-brand-burgundy",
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

type OnlineChannel = {
  name: string;
  detail: string;
  value: string;
  href: string;
  icon: ChannelIconName;
  accent: string;
  textHover: string;
};

const ONLINE_CHANNELS: OnlineChannel[] = [
  {
    name: "유튜브",
    detail: "주일예배와 신앙 강좌 설교를 언제든 시청할 수 있습니다.",
    value: CHURCH_LINKS.youtube.value,
    href: CHURCH_LINKS.youtube.href,
    icon: "youtube",
    accent: "hover:border-brand-burgundy/30",
    textHover: "group-hover:text-brand-burgundy",
  },
  {
    name: "네이버 카페",
    detail: "교회 소식, 주보 및 공지사항을 확인할 수 있는 커뮤니티입니다.",
    value: CHURCH_LINKS.naverCafe.value,
    href: CHURCH_LINKS.naverCafe.href,
    icon: "naverCafe",
    accent: "hover:border-brand-green/30",
    textHover: "group-hover:text-brand-green",
  },
  {
    name: "네이버 밴드",
    detail: "웨스트민스터 신학회 네이버 밴드입니다.",
    value: CHURCH_LINKS.naverBand.value,
    href: CHURCH_LINKS.naverBand.href,
    icon: "naverBand",
    accent: "hover:border-brand-green/30",
    textHover: "group-hover:text-brand-green",
  },
  {
    name: "페이스북",
    detail: "분당한마음개혁교회의 외부 소식과 안내를 페이스북에서도 만날 수 있습니다.",
    value: CHURCH_LINKS.facebook.value,
    href: CHURCH_LINKS.facebook.href,
    icon: "facebook",
    accent: "hover:border-brand-navy/30",
    textHover: "group-hover:text-[#1877F2] dark:group-hover:text-[#1877F2]",
  },
  {
    name: "인스타그램",
    detail: "교회 소식과 현장 사진을 인스타그램에서 확인할 수 있습니다.",
    value: CHURCH_LINKS.instagram.value,
    href: CHURCH_LINKS.instagram.href,
    icon: "instagram",
    accent: "hover:border-brand-burgundy/30",
    textHover: "group-hover:text-brand-burgundy",
  },
  {
    name: "편하게 질문해주세요",
    detail: "신앙고백이나 예배에 대해 궁금하신 점을 언제든 편하게 질문해주세요.",
    value: "질문 게시판 바로가기",
    href: "https://cafe.naver.com/f-e/cafes/20136214/menus/145?viewType=L",
    icon: "message",
    accent: "hover:border-brand-gold/40",
    textHover: "group-hover:text-[#D4A017] dark:group-hover:text-[#FFD54F]",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Area (with Scroll Animation) */}
      <Hero />

      {/* 2. Vision Section */}
      <section id="vision-section" className="py-24 px-6 md:px-12 bg-brand-grey/30 dark:bg-[#3F2C20]">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {VISION_ITEMS.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="bg-white dark:bg-[#4A3527] p-8 rounded-2xl border border-brand-gold/10 hover:border-brand-gold/30 shadow-sm hover:shadow-lg transition-all duration-350 flex flex-col items-center text-center gap-4 group"
              >
                <div className={`p-4 rounded-full shadow-inner transition-all duration-300 group-hover:scale-110 
                  ${item.color === 'brand-burgundy' ? 'bg-brand-burgundy/10 dark:bg-brand-burgundy/20' : ''}
                  ${item.color === 'brand-gold' ? 'bg-brand-gold/10 dark:bg-brand-gold/20' : ''}
                  ${item.color === 'brand-green' ? 'bg-brand-green/10 dark:bg-brand-green/20' : ''}
                `}>
                  {item.icon}
                </div>
                <h3 className={`text-xl font-semibold text-brand-navy dark:text-brand-grey transition-colors ${item.hoverColor}`}>
                  {item.title}
                </h3>
                <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Quick Links Grid Section */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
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
            {CARD_LINKS.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={card.href}
                  className={`block h-full p-8 rounded-2xl border border-brand-gold/25 dark:border-brand-gold/10 ${card.bg} ${card.accent} shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 group`}
                >
                  <h3 className={`text-lg font-semibold text-brand-navy dark:text-brand-grey mb-2 transition-colors ${card.textHover}`}>
                    {card.title}
                  </h3>
                  <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed mb-6">
                    {card.description}
                  </p>
                  <span className="text-xs text-brand-gold font-medium inline-flex items-center gap-1.5 group-hover:gap-3 transition-all duration-300">
                    자세히 보기
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Weekly Scripture Section */}
      <section className="py-24 px-6 md:px-12 bg-brand-grey/20 dark:bg-[#38261B] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#966b43_1px,transparent_1px)] [background-size:16px_16px] dark:opacity-[0.02]" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-6"
          >
            <span className="p-2.5 bg-white dark:bg-brand-navy-light rounded-full text-brand-gold shadow-sm">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 14.725c0-5.141 3.892-10.519 10-11.725l.944 2c-4.38 1.433-5.944 4.505-5.944 6.891h4.944v8.109h-9.944zm-13 0c0-5.141 3.892-10.519 10-11.725l.944 2c-4.38 1.433-5.944 4.505-5.944 6.891h4.944v8.109h-9.944z" />
              </svg>
            </span>
            <p className="text-xl md:text-2xl lg:text-3xl lg:whitespace-nowrap font-normal italic text-brand-navy dark:text-brand-grey leading-relaxed max-w-3xl lg:max-w-none">
              &ldquo;하나님은 영이시니 예배하는 자가 영과 진리로 예배할지니라.&rdquo;
            </p>
            <span className="text-brand-navy-light/80 dark:text-brand-grey/85 text-sm tracking-wider font-medium">
              — 요한복음 4장 24절
            </span>
          </motion.div>
        </div>
      </section>

      {/* 5. Online Channel Section */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12] border-t border-black/[0.02] dark:border-white/[0.04]">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-2xl mb-16"
          >
            <span className="text-xs text-brand-gold font-semibold uppercase tracking-widest">Online Community</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-navy dark:text-brand-grey mt-2">
              온라인 안내
            </h2>
            <div className="h-1 w-12 bg-brand-gold mx-auto mt-4"></div>
            <p className="text-brand-navy-light dark:text-brand-grey text-sm mt-4">
              해외와 지방에 계셔도 언제든 온라인 채널을 통해 설교 영상 및 교제, 문의를 이어가실 수 있습니다.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {ONLINE_CHANNELS.map((item, index) => (
              <motion.a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`bg-brand-beige/45 dark:bg-[#4A3527] p-8 rounded-2xl border border-brand-gold/25 dark:border-brand-gold/10 ${item.accent} shadow-sm hover:bg-brand-beige/70 dark:hover:bg-[#4A3527] hover:shadow-md transition-all duration-300 flex flex-col gap-4 text-left group`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-gold/15 bg-brand-grey/30 dark:border-white/5 dark:bg-white/5 transition-transform duration-300 group-hover:scale-110">
                  <ChannelIcon
                    name={item.icon}
                    className="h-8 w-8"
                  />
                </div>
                <h3 className={`text-lg font-bold text-brand-navy dark:text-brand-grey transition-colors ${item.textHover}`}>
                  {item.name}
                </h3>
                <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed flex-grow">
                  {item.detail}
                </p>
                <span className="text-xs text-brand-gold font-mono tracking-wider mt-4 block">
                  {item.value}
                </span>
              </motion.a>
            ))}
          </div>

          <motion.a
            href={CAFE_GUIDE_LINKS.onlineRegistration.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex w-full flex-col gap-3 rounded-2xl border border-brand-gold/25 bg-brand-beige/60 p-8 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/40 hover:bg-brand-beige/80 hover:shadow-md dark:bg-[#4A3527] dark:hover:bg-[#4A3527] sm:flex-row sm:items-center sm:justify-between"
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
          </motion.a>
        </div>
      </section>

      {/* 6. Fellowship Gallery Section */}
      <FellowshipGallery />
    </div>
  );
}
