"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  CHURCH_ADDRESS,
  CHURCH_LOT_ADDRESS,
  PASTOR_PHONE,
} from "@/data/churchLinks";
import ContentTodoTooltip from "@/components/common/ContentTodoTooltip";
import useIsMobile from "@/hooks/useIsMobile";

function MapPlatformIcon({ platform }: { platform: "kakao" | "naver" | "google" }) {
  if (platform === "kakao") {
    return (
      <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 24 24">
        <path
          d="M12 3.25a7 7 0 0 0-7 7c0 5.25 7 11.75 7 11.75s7-6.5 7-11.75a7 7 0 0 0-7-7Z"
          fill="#006CFF"
        />
        <circle cx="12" cy="10.25" r="2.35" fill="#FFD43B" />
      </svg>
    );
  }

  if (platform === "naver") {
    return (
      <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 24 24">
        <path
          d="M12 1.5a8 8 0 0 0-8 8c0 5.9 8 13 8 13s8-7.1 8-13a8 8 0 0 0-8-8Z"
          fill="#03C75A"
        />
        <circle cx="12" cy="9.5" r="6.1" fill="#2DB7F5" />
        <path
          d="M8.65 6.45h2.05l2.65 4.05V6.45h2v6.1H13.3l-2.65-4.02v4.02h-2v-6.1Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 24 24">
      <path
        d="M12 2.5a7.25 7.25 0 0 0-7.25 7.25C4.75 15.2 12 21.5 12 21.5s7.25-6.3 7.25-11.75A7.25 7.25 0 0 0 12 2.5Z"
        fill="#EA4335"
      />
      <path d="M12 2.5a7.25 7.25 0 0 1 6.32 3.7L12 10.2V2.5Z" fill="#4285F4" />
      <path d="m12 10.2 6.32-4a7.2 7.2 0 0 1 .93 3.55c0 1.2-.35 2.5-.9 3.75L12 10.2Z" fill="#34A853" />
      <path d="m12 10.2 6.35 3.3C16.3 17.95 12 21.5 12 21.5V10.2Z" fill="#FBBC04" />
      <circle cx="12" cy="9.75" r="2.65" fill="#FFFFFF" />
      <circle cx="12" cy="9.75" r="1.35" fill="#4285F4" />
    </svg>
  );
}

const ENTRANCE_STEPS = [
  {
    src: "/images/contact/entrance_1.jpg",
    title: "1. 교회 건물 및 정문 안내",
    desc: "위 상가 건물 5층이 교회입니다. 공인중개사 왼쪽 문으로 들어오시면 됩니다.",
  },
  {
    src: "/images/contact/entrance_2.jpg",
    title: "2. 옆길, 옆문으로 돌아가는 길 안내",
    desc: "교회 건물을 끼고 돌아가면 건물 안으로 들어갈 수 있는 옆문이 있습니다.",
  },
  {
    src: "/images/contact/entrance_3.jpg",
    title: "3. 옆문 안내",
    desc: "공인중개사 왼쪽에 교회 안으로 들어갈 수 있는 입구가 하나 더 있습니다.",
  },
];

export default function LocationSection() {
  const [isAddressCopied, setIsAddressCopied] = useState(false);
  const [isNameCopied, setIsNameCopied] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isEntranceZoomOpen, setIsEntranceZoomOpen] = useState(false);

  const nextStep = () => {
    setActiveStep((prev) => (prev + 1) % ENTRANCE_STEPS.length);
  };

  const prevStep = () => {
    setActiveStep((prev) => (prev - 1 + ENTRANCE_STEPS.length) % ENTRANCE_STEPS.length);
  };
  const isMobile = useIsMobile();
  const searchKeyword = CHURCH_ADDRESS;
  const googleMapSearchKeyword = "경기도 성남시 분당구 야탑로 243";
  const addressUnit = "501호";
  const addressPrefix = CHURCH_ADDRESS.replace(addressUnit, "").trimEnd();

  // KakaoMap, NaverMap, GoogleMap search URL using the church address
  const kakaoMapUrl = `https://map.kakao.com/?q=${encodeURIComponent(searchKeyword)}`;
  const naverMapUrl = `https://map.naver.com/v5/search/${encodeURIComponent(searchKeyword)}`;
  const googleMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(googleMapSearchKeyword)}`;

  const copyAddress = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(CHURCH_ADDRESS);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = CHURCH_ADDRESS;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setIsAddressCopied(true);
    window.setTimeout(() => setIsAddressCopied(false), 1800);
  };

  const copyPastorName = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText("신원균 목사님");
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = "신원균 목사님";
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setIsNameCopied(true);
    window.setTimeout(() => setIsNameCopied(false), 1800);
  };

  return (
    <section className="relative pt-60 pb-36 md:pt-72 md:pb-44 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20]">
      <ContentTodoTooltip
        content={
          "* 교회 위치 이미지 안내\n" +
          "* 주차 가능 여부와 주차 안내 문구\n" +
          "* 공용 주차장 안내\n" +
          "* 지하철 이용 안내"
        } 
      />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Left Column: Coordinates & Map Direct Access */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-4">
            <span className="text-brand-gold text-sm font-semibold tracking-wider">Address & Contact</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey leading-tight">
              교회 연락 및 주소
            </h2>
            <div className="h-1 w-12 bg-brand-gold"></div>
          </div>

          <div className="flex flex-col gap-6 text-brand-navy-light/80 dark:text-brand-grey/80 text-sm leading-relaxed">
            <div className="flex items-start gap-4">
              <div data-glass className="relative p-3 bg-gradient-to-br from-white/80 via-white/45 to-white/20 dark:from-white/18 dark:via-white/8 dark:to-white/[0.03] backdrop-blur-md border border-white/60 dark:border-white/15 ring-1 ring-inset ring-white/45 dark:ring-white/10 text-brand-gold rounded-xl shadow-[0_4px_12px_rgba(88,63,47,0.16)] transition-all duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-brand-navy dark:text-brand-grey text-base">교회 위치</h4>
                <div className="mt-1 md:hidden">
                  <p className="font-light">
                    {addressPrefix}{" "}
                    <span className="whitespace-nowrap">
                      {addressUnit}
                      <button
                        type="button"
                        onClick={copyAddress}
                        className="ml-2 cursor-pointer align-baseline text-xs font-semibold text-brand-gold transition-colors hover:text-brand-gold-dark dark:hover:text-white"
                        aria-label="교회 주소 복사"
                      >
                        {isAddressCopied ? "복사됨" : "주소 복사"}
                      </button>
                    </span>
                  </p>
                </div>
                <div className="mt-1 hidden flex-wrap items-center gap-x-2 gap-y-1 md:flex">
                  <p className="font-light">{CHURCH_ADDRESS}</p>
                  <button
                    type="button"
                    onClick={copyAddress}
                    className="cursor-pointer text-xs font-semibold text-brand-gold hover:text-brand-gold-dark dark:hover:text-white transition-colors"
                    aria-label="교회 주소 복사"
                  >
                    {isAddressCopied ? "복사됨" : "주소 복사"}
                  </button>
                </div>
                <p className="mt-1 text-xs text-brand-navy-light/85 dark:text-brand-grey/85">
                  ({CHURCH_LOT_ADDRESS})
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div data-glass className="relative p-3 bg-gradient-to-br from-white/80 via-white/45 to-white/20 dark:from-white/18 dark:via-white/8 dark:to-white/[0.03] backdrop-blur-md border border-white/60 dark:border-white/15 ring-1 ring-inset ring-white/45 dark:ring-white/10 text-brand-gold rounded-xl shadow-[0_4px_12px_rgba(88,63,47,0.16)] transition-all duration-300">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-brand-navy dark:text-brand-grey text-base">
                  연락처
                </h4>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <p className="font-normal">
                    연락처:{" "}
                    <a
                      href={PASTOR_PHONE.href}
                      className="hover:text-brand-gold transition-colors font-medium"
                    >
                      {PASTOR_PHONE.label}
                    </a>
                  </p>
                  <button
                    type="button"
                    onClick={copyPastorName}
                    className="cursor-pointer text-xs font-semibold text-brand-gold hover:text-brand-gold-dark dark:hover:text-white transition-colors"
                    aria-label="목사님 성함 복사"
                  >
                    (신원균 목사님)
                  </button>
                  {isNameCopied && (
                    <span className="text-xs font-semibold text-brand-gold">
                      이름 복사됨
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Map Redirection Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a
              href={kakaoMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-glass
              style={{ "--glass-glow-rgb": "255, 215, 0" } as React.CSSProperties}
              className="relative overflow-hidden flex items-center justify-center gap-2.5 px-6 py-3 bg-[#FFD43B] hover:bg-[#FCC419] text-[#2C1D13] font-bold rounded-2xl border border-amber-400/60 shadow-[0_6px_16px_rgba(120,91,0,0.25)] transition-all duration-300 text-sm"
            >
              <MapPlatformIcon platform="kakao" />
              카카오맵 길찾기
            </a>
            <a
              href={naverMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-glass
              style={{ "--glass-glow-rgb": "0, 230, 118" } as React.CSSProperties}
              className="relative overflow-hidden flex items-center justify-center gap-2.5 px-6 py-3 bg-[#00B956] hover:bg-[#009E49] text-white font-bold rounded-2xl border border-emerald-400/50 shadow-[0_6px_16px_rgba(0,98,45,0.28)] transition-all duration-300 text-sm"
            >
              <MapPlatformIcon platform="naver" />
              네이버 지도 길찾기
            </a>
            <a
              href={googleMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-glass
              style={{ "--glass-glow-rgb": "66, 133, 244" } as React.CSSProperties}
              className="relative overflow-hidden flex items-center justify-center gap-2.5 px-6 py-3 bg-[#3B78E7] hover:bg-[#2B66D5] text-white font-bold rounded-2xl border border-blue-400/50 shadow-[0_6px_16px_rgba(26,79,170,0.3)] transition-all duration-300 text-sm"
            >
              <MapPlatformIcon platform="google" />
              구글 지도 길찾기
            </a>
          </div>
        </motion.div>

        {/* Right Column: Entrance Carousel Guide */}
        <motion.div
          initial={{ opacity: 0, x: isMobile ? 0 : 30, y: isMobile ? 12 : 0 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: isMobile ? 0.34 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full self-stretch transform-gpu will-change-transform animate-fade-in"
        >
          <div data-glass className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl backdrop-saturate-150 ring-1 ring-inset ring-white/40 shadow-[0_14px_40px_rgba(88,63,47,0.16)] transition-all duration-300 hover:bg-white/85 hover:border-brand-gold/40 dark:border-white/18 dark:bg-[#4A3527]/70 dark:ring-white/12 dark:hover:bg-[#4A3527]/85 p-6 md:p-8">
            {/* 유리 표면 광택 */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-white/45 to-transparent dark:from-white/12"
            />

            <div className="relative flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-gold">
                  Entrance Guide
                </span>
                <span className="text-xs font-semibold text-brand-navy-light/70 dark:text-brand-grey/70">
                  {activeStep + 1} / {ENTRANCE_STEPS.length}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-brand-navy dark:text-brand-grey">
                교회 입구 위치
              </h3>
            </div>

            {/* Slider Image Container */}
            <div className={`relative w-full overflow-hidden rounded-2xl bg-brand-grey dark:bg-[#3F2C20] my-4 shadow-inner transition-all duration-500 ${
              activeStep === 0 ? "aspect-[4/5]" : "aspect-[4/3]"
            }`}>
              <div className="absolute inset-0 flex items-center justify-between z-10 px-3 pointer-events-none">
                <button
                  onClick={prevStep}
                  className="p-2.5 rounded-full bg-black/35 hover:bg-black/50 backdrop-blur-md border border-white/30 ring-1 ring-inset ring-white/15 text-white transition-all duration-300 cursor-pointer pointer-events-auto shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
                  aria-label="이전 단계"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={nextStep}
                  className="p-2.5 rounded-full bg-black/35 hover:bg-black/50 backdrop-blur-md border border-white/30 ring-1 ring-inset ring-white/15 text-white transition-all duration-300 cursor-pointer pointer-events-auto shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
                  aria-label="다음 단계"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Slider Image (drag/swipe, tap to enlarge) */}
              <motion.div
                key={activeStep}
                drag="x"
                dragElastic={0.2}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(event, info) => {
                  const threshold = 50;
                  if (info.offset.x < -threshold) {
                    nextStep();
                  } else if (info.offset.x > threshold) {
                    prevStep();
                  }
                }}
                onTap={() => setIsEntranceZoomOpen(true)}
                className="group/image h-full w-full cursor-zoom-in select-none"
                aria-label={`${ENTRANCE_STEPS[activeStep].title} 확대 보기`}
              >
                <div className="relative h-full w-full pointer-events-none">
                  <Image
                    src={ENTRANCE_STEPS[activeStep].src}
                    alt={ENTRANCE_STEPS[activeStep].title}
                    fill
                    priority={activeStep === 0}
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 transition-opacity duration-300 group-hover/image:opacity-100">
                    <span className="rounded-full bg-black/65 px-3 py-1.5 text-[10px] font-medium tracking-wide text-white shadow-md sm:text-xs">
                      클릭 시 확대
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Indicator Dots */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
                {ENTRANCE_STEPS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeStep ? "w-6 bg-brand-gold" : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                    aria-label={`지정 단계 ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Slider text */}
            <div className="relative flex flex-col gap-4">
              <div className="min-h-[70px]">
                <h4 className="font-bold text-brand-navy dark:text-brand-grey text-base">
                  {ENTRANCE_STEPS[activeStep].title}
                </h4>
                <p className="mt-1 text-sm text-brand-navy-light/85 dark:text-brand-grey/85 leading-relaxed font-normal">
                  {ENTRANCE_STEPS[activeStep].desc}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      <AnimatePresence>
        {isEntranceZoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsEntranceZoomOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs cursor-zoom-out"
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                prevStep();
              }}
              className="absolute left-2 md:left-4 z-10 p-3 bg-black/40 hover:bg-black/60 text-white border border-white/10 hover:border-white/20 rounded-full transition-all cursor-pointer shadow-lg hidden sm:block"
              aria-label="이전 사진"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                nextStep();
              }}
              className="absolute right-2 md:right-4 z-10 p-3 bg-black/40 hover:bg-black/60 text-white border border-white/10 hover:border-white/20 rounded-full transition-all cursor-pointer shadow-lg hidden sm:block"
              aria-label="다음 사진"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              data-glass="modal"
              className="relative flex max-h-[90vh] w-fit max-w-[95vw] items-center justify-center rounded-2xl border border-white/20 bg-black/40 p-2 shadow-2xl backdrop-blur-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="relative flex items-center justify-center"
                >
                  <Image
                    src={ENTRANCE_STEPS[activeStep].src}
                    alt={`${ENTRANCE_STEPS[activeStep].title} 확대`}
                    width={1600}
                    height={1200}
                    unoptimized
                    sizes="100vw"
                    onClick={() => setIsEntranceZoomOpen(false)}
                    className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl cursor-zoom-out"
                  />
                </motion.div>
              </AnimatePresence>
              <span className="absolute -top-12 left-0 text-xs md:text-sm font-mono text-white/65 whitespace-nowrap">
                {activeStep + 1} / {ENTRANCE_STEPS.length}
              </span>
              <button
                type="button"
                onClick={() => setIsEntranceZoomOpen(false)}
                className="absolute -top-12 right-0 text-white hover:text-brand-gold transition-colors p-2 cursor-pointer flex items-center gap-1 text-sm font-semibold"
              >
                <span>닫기</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
