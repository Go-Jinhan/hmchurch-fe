"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import HeroCursorGlow from "@/components/hero/HeroCursorGlow";

/**
 * 랜딩 전용 히어로.
 * 루트(`/`)의 Hero와 동일한 비주얼/스크롤 연출을 쓰되,
 * - 좌우 문 열림(createPortal) 애니메이션은 제외
 * - 스크롤 인디케이터 타겟을 랜딩의 계보 섹션(#lineage-section)으로 변경
 */
export default function LandingHero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // 윈도우 스크롤 픽셀 위치를 직접 추적 (바운딩 박스 계산 오류 예방)
  const { scrollY } = useScroll();

  // 텍스트 위치: 스크롤 시작 후 450px에 걸쳐 서서히 중앙으로 이동
  const yText = useTransform(scrollY, [0, 450], ["40px", "0px"]);

  // 텍스트 투명도: 스크롤 0~450px 동안 서서히 페이드인되어 계속 노출됨
  const opacityText = useTransform(scrollY, [0, 450], [0, 1]);

  // 검정 커튼: 스크롤 150~700px 동안 화면 아래에서부터 위로 차올라 완전히 검게 덮는다
  const curtainScale = useTransform(scrollY, [150, 700], [0, 1]);

  return (
    <div className="relative w-full h-[180vh] bg-white">
      {/* 콘텐츠를 고정하기 위한 Sticky 뷰포트 컨테이너 */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* 배경 이미지 컨테이너 (블러 처리된 꽉 찬 배경 + 축소되어 전체가 보이는 중앙 이미지) */}
        <div className="absolute inset-0 w-full h-full bg-[url('/images/hmchurch-img.jpg')] bg-cover bg-center filter blur-xl scale-110 opacity-40 dark:opacity-40" />
        <div className="absolute inset-0 w-full h-full bg-[url('/images/hmchurch-img.jpg')] bg-contain bg-no-repeat bg-center opacity-90 dark:opacity-90" />

        {/* 커서를 따라다니는 은은한 흰 빛 */}
        <HeroCursorGlow className="absolute inset-0 z-[5] overflow-hidden pointer-events-none" />

        {/* 검정 커튼: 아래에서 위로 스멀스멀 차올라 화면을 완전히 검게 덮는다 */}
        <motion.div
          style={{ scaleY: curtainScale }}
          className="absolute inset-0 z-20 origin-bottom bg-black"
        />

        {/* 히어로 콘텐츠 */}
        <motion.div
          style={{ y: yText, opacity: opacityText }}
          className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center gap-6"
        >
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-[#9E6F48] dark:text-[#9E6F48] font-bold tracking-widest text-sm md:text-base uppercase"
          >
            성경을 배우고, 성경대로 예배하는 교회
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-[#2C1D13] dark:text-[#2C1D13] tracking-tight leading-tight"
          >
            분당<br />
            <span className="text-[#9E6F48] dark:text-[#9E6F48]">
              한마음개혁교회
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-[#583F2F] dark:text-[#583F2F] text-base md:text-xl font-medium max-w-2xl leading-relaxed mt-2"
          >
            우리 교회는 신구약 성경 66권을 신앙과 생활의 최종 권위로 믿으며,<br />
            웨스트민스터 신앙고백서와 대소요리문답을 따르는 <strong className="font-bold">개혁주의 장로교회</strong>입니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mt-8 flex flex-row gap-2 sm:gap-4 justify-center items-center w-full"
          >
            <a
              href="/about"
              className="px-3.5 py-2.5 sm:px-8 sm:py-3.5 bg-[#9E6F48] dark:bg-[#9E6F48] hover:bg-[#7A5333] dark:hover:bg-[#7A5333] text-white rounded-full font-semibold shadow-lg hover:shadow-brand-gold/20 transition-all duration-300 transform hover:-translate-y-0.5 text-xs sm:text-sm whitespace-nowrap"
            >
              교회 소개
            </a>
            <a
              href="/services"
              className="px-3.5 py-2.5 sm:px-8 sm:py-3.5 border border-[#9E6F48]/30 dark:border-[#9E6F48]/30 hover:border-[#2C1D13] dark:hover:border-[#2C1D13] text-[#2C1D13] dark:text-[#2C1D13] bg-[#EADFC9]/80 hover:bg-[#EADFC9] dark:bg-[#EADFC9]/80 dark:hover:bg-[#EADFC9] rounded-full font-semibold shadow-lg hover:shadow-brand-gold/20 transition-all duration-300 transform hover:-translate-y-0.5 text-xs sm:text-sm whitespace-nowrap"
            >
              예배 안내
            </a>
            <a
              href="/contact"
              className="px-3.5 py-2.5 sm:px-8 sm:py-3.5 bg-[#2C1D13] hover:bg-[#453123] dark:bg-[#2C1D13] dark:hover:bg-[#453123] text-white dark:text-white rounded-full font-semibold shadow-lg hover:shadow-black/10 transition-all duration-300 transform hover:-translate-y-0.5 text-xs sm:text-sm border border-transparent dark:border-[#9E6F48]/25 whitespace-nowrap"
            >
              찾아오시는 길
            </a>
          </motion.div>
        </motion.div>

        {/* 하단 스크롤 표시기 */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => {
            document.getElementById("lineage-section")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
        >
          <span className="text-xs text-[#9E6F48] tracking-widest font-semibold">SCROLL</span>
          <svg
            className="w-5 h-5 text-[#9E6F48]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
