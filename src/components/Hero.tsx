"use client";

import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import HeroCursorGlow from "@/components/hero/HeroCursorGlow";

const OzicRing3D = dynamic(() => import("@/components/ozic/OzicRing3D"), {
  ssr: false,
});

const DOOR_ANIM_KEY = "hmchurch_door_anim_state";
const MAX_SEEN_COUNT = 2; // 최대 2회까지 노출
const DOOR_ANIM_COOLDOWN_MS = 1 * 60 * 1000; // 1분 쿨타임

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showDoorAnimation, setShowDoorAnimation] = useState(false);

  useEffect(() => {
    // document.body 포털은 클라이언트 마운트 뒤에만 렌더링한다.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);

    try {
      const rawState = localStorage.getItem(DOOR_ANIM_KEY);
      const now = Date.now();
      let state: { count: number; lastSeen: number } = { count: 0, lastSeen: 0 };

      if (rawState) {
        try {
          state = JSON.parse(rawState);
        } catch {
          const oldTimestamp = parseInt(rawState, 10);
          if (!isNaN(oldTimestamp)) {
            state = { count: 1, lastSeen: oldTimestamp };
          }
        }
      }

      // 쿨타임(1분)이 지났다면 노출 카운트 리셋
      if (now - state.lastSeen >= DOOR_ANIM_COOLDOWN_MS) {
        state.count = 0;
      }

      // 2회 노출되었고 아직 1분이 지나지 않았다면 애니메이션 생략 (쿨다운 중)
      if (state.count >= MAX_SEEN_COUNT) {
        setIsLoaded(true);
        setShowDoorAnimation(false);
        return;
      }

      // 애니메이션 노출 (카운트 1 증가 및 마지막 노출 시각 저장)
      const nextCount = state.count + 1;
      localStorage.setItem(
        DOOR_ANIM_KEY,
        JSON.stringify({ count: nextCount, lastSeen: now })
      );

      setShowDoorAnimation(true);
      const openTimer = setTimeout(() => {
        setIsLoaded(true);
      }, 600);

      // 문 열림 애니메이션 종료 후 DOM에서 포털 제거 (성능 최적화)
      const cleanupTimer = setTimeout(() => {
        setShowDoorAnimation(false);
      }, 3000);

      return () => {
        clearTimeout(openTimer);
        clearTimeout(cleanupTimer);
      };
    } catch {
      // localStorage 접근 불가 환경(시크릿 모드 예외 등) 대비 폴백
      setIsLoaded(true);
      setShowDoorAnimation(false);
    }
  }, []);

  // 스틱키 고정 구간(런웨이)의 진행도를 0~1 로 추적한다.
  // 픽셀이 아닌 진행도 기준이라 화면 높이와 무관하게 항상 동일한 타이밍으로 동작한다.
  // (컨테이너 높이 - 뷰포트 높이 = 런웨이. offset 을 start/end 로 잡으면 이 구간이 0~1 로 매핑된다)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 텍스트 위치: 고정된 채 진행도 0~0.3 동안 40px 아래에서 중앙으로 안착, 0.3~1.0 동안 넉넉하게 고정 유지
  const yText = useTransform(scrollYProgress, [0, 0.3, 1], ["40px", "0px", "0px"]);

  // 텍스트 투명도: 진행도 0(교회 이미지만) → 0.3 에서 완전히 페이드인 →
  // 0.3~1.0 구간은 1 로 "넉넉하게 고정 유지"되어 63564.png 화면을 넉넉히 감상 후 릴리즈된다.
  const opacityText = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);

  // 반투명 흰색 오버레이 투명도: 0~0.3 동안 0.05→0.85 로 덮은 뒤 그대로 유지
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.3, 1], [0.05, 0.85, 0.85]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[240vh] bg-white"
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

        {/* 스크롤 시 서서히 은은하게 깔리는 동적 반투명 오버레이 */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-white dark:bg-white z-[6]"
        />

        {/* ========================================================
            분당한마음개혁교회 문 (이미지 슬라이딩 효과)
            document.body로 포털 렌더하여 sticky 컨테이너의 stacking
            context를 탈출 → 로딩 시 모든 fixed 요소(헤더/FAQ 버튼) 위에 표시
           ======================================================== */}
        {mounted &&
          showDoorAnimation &&
          createPortal(
            <>
              {/* 왼쪽 문 */}
              <motion.div
                initial={{ x: "0%" }}
                animate={isLoaded ? { x: "-100%" } : { x: "0%" }}
                transition={{ duration: 2.0, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
                className="fixed left-[-2.5vw] top-0 h-screen w-[53%] bg-[url('/images/left-door-cropped.png')] bg-[size:100%_100%] bg-left bg-no-repeat md:bg-cover z-[60] pointer-events-none drop-shadow-[10px_0_15px_rgba(0,0,0,0.2)]"
              />

              {/* 오른쪽 문 */}
              <motion.div
                initial={{ x: "0%" }}
                animate={isLoaded ? { x: "100%" } : { x: "0%" }}
                transition={{ duration: 2.0, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
                className="fixed right-[-2.5vw] top-0 h-screen w-[53%] bg-[url('/images/right-door-cropped.png')] bg-[size:100%_100%] bg-right bg-no-repeat md:bg-cover z-[60] pointer-events-none drop-shadow-[-10px_0_15px_rgba(0,0,0,0.2)]"
              />
            </>,
            document.body
          )}

        {/* 히어로 콘텐츠 (스크롤을 내릴 때 비로소 서서히 페이드인되어 올라옴) */}
        <motion.div
          style={{ y: yText, opacity: opacityText }}
          className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center gap-5 sm:gap-6"
        >
          {/* 메인 텍스트 위쪽 3D 뫼비우스 링 (평소 천천히 회전, 호버 시 빠르게 가속 회전) */}
          <Link
            href="/landing"
            className="relative group cursor-pointer inline-flex items-center justify-center focus:outline-none -mb-1 sm:-mb-2"
            title="OZic AI & 바른 신앙의 유산 알아보기"
          >
            {/* 링 주변의 부드러운 앰비언트 골드 광채 */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-gold/30 via-amber-200/20 to-transparent blur-2xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
            <OzicRing3D
              size={120}
              interactive={true}
              autoRotateSpeed={0.5}
              fastRotateSpeed={4.5}
              className="drop-shadow-[0_10px_25px_rgba(88,63,47,0.22)] dark:drop-shadow-[0_12px_30px_rgba(200,165,90,0.3)] transition-transform duration-300 group-hover:scale-110"
            />
          </Link>

          <span className="text-[#9E6F48] dark:text-[#9E6F48] font-bold tracking-widest text-sm md:text-base uppercase">
            성경을 배우고, 성경대로 예배하는 교회
          </span>
          
          <h1 className="text-3xl min-[390px]:text-4xl md:text-6xl lg:text-7xl font-extrabold text-[#2C1D13] dark:text-[#2C1D13] tracking-tight leading-tight">
            분당<br />
            <span className="text-[#9E6F48] dark:text-[#9E6F48]">
              한마음개혁교회
            </span>
          </h1>

          <p className="text-[#583F2F] dark:text-[#583F2F] text-base md:text-xl font-medium max-w-2xl leading-relaxed mt-2">
            우리 교회는 신구약 성경 66권을 신앙과 생활의 최종 권위로 믿으며,<br />
            웨스트민스터 신앙고백서와 대소요리문답을 따르는 <strong className="font-bold">개혁주의 장로교회</strong>입니다.
          </p>

          <div className="mt-8 flex flex-row gap-2 sm:gap-4 justify-center items-center w-full">
            <a
              href="/about"
              data-glass="glow"
              className="relative px-3.5 py-2.5 sm:px-8 sm:py-3.5 bg-[#9E6F48] hover:bg-[#7A5333] text-white rounded-full font-bold border border-white/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 text-xs sm:text-sm whitespace-nowrap overflow-hidden"
            >
              교회 소개
            </a>
            <a
              href="/services"
              data-glass="glow"
              className="relative px-3.5 py-2.5 sm:px-8 sm:py-3.5 bg-[#EADFC9] hover:bg-[#DBCAB9] text-[#2C1D13] rounded-full font-extrabold border border-white/30 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 text-xs sm:text-sm whitespace-nowrap overflow-hidden"
            >
              예배 안내
            </a>
            <a
              href="/contact"
              data-glass="glow"
              className="relative px-3.5 py-2.5 sm:px-8 sm:py-3.5 bg-[#2C1D13] hover:bg-[#453123] text-white rounded-full font-bold border border-white/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 text-xs sm:text-sm whitespace-nowrap overflow-hidden"
            >
              찾아오시는 길
            </a>
          </div>
        </motion.div>

        {/* 하단 스크롤 표시기 */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => {
            window.scrollTo({
              top: 450,
              behavior: "smooth",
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
