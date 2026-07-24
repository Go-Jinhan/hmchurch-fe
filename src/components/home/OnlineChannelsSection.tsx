"use client";

import { motion } from "framer-motion";
import ChannelIcon from "@/components/ChannelIcon";
import type { ChannelIconName } from "@/components/ChannelIcon";
import { CAFE_GUIDE_LINKS, CHURCH_LINKS } from "@/data/churchLinks";
import useIsMobile from "@/hooks/useIsMobile";
import SectionFade from "@/components/common/SectionFade";

type OnlineChannel = {
  name: string;
  mobileName?: string;
  detail: string;
  mobileDetail: string;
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
    mobileDetail: "주일, 수요 예배 및 신앙 강좌 설교",
    value: CHURCH_LINKS.youtube.value,
    href: CHURCH_LINKS.youtube.href,
    icon: "youtube",
    accent: "hover:border-brand-burgundy/30",
    textHover: "group-hover:text-brand-burgundy",
  },
  {
    name: "네이버 카페",
    detail: "교회 소식, 주보 및 공지사항을 확인할 수 있는 커뮤니티입니다.",
    mobileDetail: "교회 주보, 소식 및 공지사항 확인",
    value: CHURCH_LINKS.naverCafe.value,
    href: CHURCH_LINKS.naverCafe.href,
    icon: "naverCafe",
    accent: "hover:border-brand-green/30",
    textHover: "group-hover:text-brand-green",
  },
  {
    name: "네이버 밴드",
    detail: "웨스트민스터 신학회 네이버 밴드입니다.",
    mobileDetail: "웨스트민스터 신학회",
    value: CHURCH_LINKS.naverBand.value,
    href: CHURCH_LINKS.naverBand.href,
    icon: "naverBand",
    accent: "hover:border-brand-green/30",
    textHover: "group-hover:text-brand-green",
  },
  {
    name: "페이스북",
    detail: "분당한마음개혁교회의 외부 소식과 안내를 페이스북에서도 만날 수 있습니다.",
    mobileDetail: "교회 소식 및 예배 현장 사진 확인",
    value: CHURCH_LINKS.facebook.value,
    href: CHURCH_LINKS.facebook.href,
    icon: "facebook",
    accent: "hover:border-brand-navy/30",
    textHover: "group-hover:text-[#1877F2] dark:group-hover:text-[#1877F2]",
  },
  {
    name: "인스타그램",
    detail: "교회 소식과 현장 사진을 인스타그램에서 확인할 수 있습니다.",
    mobileDetail: "교회 소식 및 예배 현장 사진 확인",
    value: CHURCH_LINKS.instagram.value,
    href: CHURCH_LINKS.instagram.href,
    icon: "instagram",
    accent: "hover:border-brand-burgundy/30",
    textHover: "group-hover:text-brand-burgundy",
  },
  {
    name: "편하게 질문해주세요",
    mobileName: "질문해주세요",
    detail: "신앙고백이나 예배에 대해 궁금하신 점을 언제든 편하게 질문해주세요.",
    mobileDetail: "신앙고백, 예배 관련 질문 접수",
    value: "질문 게시판 바로가기",
    href: "https://cafe.naver.com/f-e/cafes/20136214/menus/145?viewType=L",
    icon: "message",
    accent: "hover:border-brand-gold/40",
    textHover: "group-hover:text-[#D4A017] dark:group-hover:text-[#FFD54F]",
  },
];

export default function OnlineChannelsSection() {
  const isMobile = useIsMobile();

  return (
    <section className="relative pt-24 pb-52 md:pb-64 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
      <SectionFade light="255 255 255" dark="42 27 18" position="top" />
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

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 w-full">
          {ONLINE_CHANNELS.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: isMobile ? 12 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: isMobile ? 0.34 : 0.6,
                delay: isMobile ? index * 0.025 : index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full transform-gpu will-change-transform"
            >
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-glass className={`group relative flex h-full flex-row items-center gap-3 rounded-2xl p-4 text-left bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_4px_20px_rgba(88,63,47,0.12)] transition-all duration-300 hover:shadow-md hover:border-brand-gold/60 sm:flex-col sm:items-start md:gap-4 md:p-8 ${item.accent}`}
              >
                <div data-glass className="relative flex h-10 w-10 md:h-12 md:w-12 flex-shrink-0 items-center justify-center rounded-lg md:rounded-xl border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 bg-gradient-to-br from-white/70 via-white/35 to-white/15 dark:from-white/12 dark:via-white/6 dark:to-white/[0.03] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                  <ChannelIcon
                    name={item.icon}
                    className="h-6 w-6 md:h-8 md:w-8"
                  />
                </div>
                <div className="flex flex-col flex-grow min-w-0">
                  <h3 className={`hidden sm:block text-sm md:text-lg font-bold text-brand-navy dark:text-brand-grey transition-colors ${item.textHover}`}>
                    {item.name}
                  </h3>
                  <h3 className={`block sm:hidden text-sm font-bold text-brand-navy dark:text-brand-grey transition-colors ${item.textHover}`}>
                    {item.mobileName || item.name}
                  </h3>
                  <p className="block sm:hidden text-brand-navy-light dark:text-brand-grey/90 text-[11px] leading-snug mt-0.5 break-keep line-clamp-2">
                    {item.mobileDetail}
                  </p>
                  <p className="hidden sm:block text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed flex-grow break-keep mt-1">
                    {item.detail}
                  </p>
                  <span className="hidden sm:block text-xs text-brand-gold font-mono tracking-wider mt-4">
                    {item.value}
                  </span>
                </div>
              </a>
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
          className="mt-8 w-full transform-gpu will-change-transform"
        >
          <a
            href={CAFE_GUIDE_LINKS.onlineRegistration.href}
            target="_blank"
            rel="noopener noreferrer"
            data-glass className="relative flex w-full flex-col gap-3 rounded-2xl p-8 text-left bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_4px_20px_rgba(88,63,47,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/60 hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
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
