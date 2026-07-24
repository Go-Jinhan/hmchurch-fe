"use client";

import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import HeroCursorGlow from "@/components/hero/HeroCursorGlow";

export default function LandingHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  // 문을 document.body로 포털 렌더하기 위한 마운트 플래그 (SSR 안전)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // 포털 렌더를 위한 1회성 클라이언트 마운트 플래그
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // 윈도우 스크롤 픽셀 위치를 직접 추적 (바운딩 박스 계산 오류 예방)
  const { scrollY } = useScroll();

  // 텍스트 위치: 스크롤 시작 후 450px에 걸쳐 서서히 중앙으로 이동
  const yText = useTransform(scrollY, [0, 450], ["40px", "0px"]);

  // 텍스트 투명도: 스크롤 0~450px 동안 서서히 페이드인되어 계속 노출됨
  const opacityText = useTransform(scrollY, [0, 450], [0, 1]);

  // 밝은 흰색 오버레이 투명도: 스크롤 0~450px 동안 서서히 반투명한 흰색(0.85)이 되어 배경을 덮고 유지됨
  const overlayOpacity = useTransform(scrollY, [0, 450], [0.05, 0.85]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[180vh] bg-white"
    >
      {/* 콘텐츠를 고정하기 위한 Sticky 뷰포트 컨테이너 */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* 배경 이미지 컨테이너 (블러 처리된 꽉 찬 배경 + 축소되어 전체가 보이는 중앙 이미지) */}
        <div
          className="absolute inset-0 w-full h-full bg-[url('/images/hmchurch-img.jpg')] bg-cover bg-center filter blur-xl scale-110 opacity-40 dark:opacity-40"
        />
        <div
          className="absolute inset-0 w-full h-full bg-[url('/images/hmchurch-img.jpg')] bg-contain bg-no-repeat bg-center opacity-90 dark:opacity-90"
        />

        {/* 커서를 따라다니는 은은한 흰 빛 */}
        <HeroCursorGlow className="absolute inset-0 z-[5] overflow-hidden pointer-events-none" />

        {/* 아이보리/어두운 갈색 동적 오버레이 -> 다크모드에서도 흰색(bg-white)으로 통일 */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-white dark:bg-white"
        />

        {/* ========================================================
            분당한마음개혁교회 문 (이미지 슬라이딩 효과)
            document.body로 포털 렌더하여 sticky 컨테이너의 stacking
            context를 탈출 → 로딩 시 모든 fixed 요소(헤더/FAQ 버튼) 위에 표시
           ======================================================== */}
        {false && mounted &&
          createPortal(
            <>
              {/* 왼쪽 문 */}
              <motion.div
                initial={{ x: "0%" }}
                animate={isLoaded ? { x: "-100%" } : { x: "0%" }}
                transition={{ duration: 2.0, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
                className="fixed left-[-2.5vw] top-0 w-[53%] h-screen bg-[url('/images/left-door-cropped.png')] bg-[size:100%_100%] md:bg-cover bg-left bg-no-repeat z-[60] pointer-events-none drop-shadow-[10px_0_15px_rgba(0,0,0,0.2)]"
              />

              {/* 오른쪽 문 */}
              <motion.div
                initial={{ x: "0%" }}
                animate={isLoaded ? { x: "100%" } : { x: "0%" }}
                transition={{ duration: 2.0, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
                className="fixed right-[-2.5vw] top-0 w-[53%] h-screen bg-[url('/images/right-door-cropped.png')] bg-[size:100%_100%] md:bg-cover bg-right bg-no-repeat z-[60] pointer-events-none drop-shadow-[-10px_0_15px_rgba(0,0,0,0.2)]"
              />
            </>,
            document.body
          )}

        {/* 히어로 콘텐츠 */}
        <motion.div
          style={{ y: yText, opacity: opacityText }}
          className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center gap-6"
        >
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-[#9E6F48] dark:text-[#9E6F48] font-bold tracking-widest text-sm md:text-base uppercase"
          >
            성경을 배우고, 성경대로 예배하는 교회
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 1.0 }}
            className="text-2xl md:text-4xl md:text-6xl lg:text-7xl font-extrabold text-[#2C1D13] dark:text-[#2C1D13] tracking-tight leading-tight"
          >
            분당<br />
            <span className="text-[#9E6F48] dark:text-[#9E6F48]">
              한마음개혁교회
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-[#583F2F] dark:text-[#583F2F] text-base md:text-xl font-medium max-w-2xl leading-relaxed mt-2"
          >
            우리 교회는 신구약 성경 66권을 신앙과 생활의 최종 권위로 믿으며,<br />
            웨스트민스터 신앙고백서와 대소요리문답을 따르는 <strong className="font-bold">개혁주의 장로교회</strong>입니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="mt-8 flex flex-row gap-2 sm:gap-4 justify-center items-center w-full"
          >
            <a
              href="/about"
              data-glass="glow"
              className="relative px-3.5 py-2.5 sm:px-8 sm:py-3.5 bg-[#9E6F48]/80 dark:bg-[#9E6F48]/80 hover:bg-[#7A5333] dark:hover:bg-[#7A5333] text-white rounded-full font-bold border-2 border-white/70 dark:border-white/40 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_25px_rgba(158,111,72,0.35)] hover:shadow-[0_12px_35px_rgba(158,111,72,0.55)] transition-all duration-300 transform hover:-translate-y-0.5 text-xs sm:text-sm whitespace-nowrap overflow-hidden"
            >
              교회 소개
            </a>
            <a
              href="/services"
              data-glass="glow"
              className="relative px-3.5 py-2.5 sm:px-8 sm:py-3.5 bg-[#EADFC9]/85 dark:bg-[#EADFC9]/85 hover:bg-[#EADFC9] dark:hover:bg-[#EADFC9] text-[#2C1D13] dark:text-[#2C1D13] rounded-full font-extrabold border-2 border-white/90 dark:border-white/50 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_25px_rgba(234,223,201,0.6)] hover:shadow-[0_12px_35px_rgba(234,223,201,0.8)] transition-all duration-300 transform hover:-translate-y-0.5 text-xs sm:text-sm whitespace-nowrap overflow-hidden"
            >
              예배 안내
            </a>
            <a
              href="/contact"
              data-glass="glow"
              className="relative px-3.5 py-2.5 sm:px-8 sm:py-3.5 bg-[#2C1D13]/85 dark:bg-[#2C1D13]/85 hover:bg-[#2C1D13] dark:hover:bg-[#2C1D13] text-white rounded-full font-bold border-2 border-white/70 dark:border-white/40 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_25px_rgba(44,29,19,0.4)] hover:shadow-[0_12px_35px_rgba(44,29,19,0.6)] transition-all duration-300 transform hover:-translate-y-0.5 text-xs sm:text-sm whitespace-nowrap overflow-hidden"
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
