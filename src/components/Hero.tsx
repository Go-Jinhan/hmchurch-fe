"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Track scroll position in container from 0 to 1
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Text position: starts slightly lower and moves to center as user scrolls down
  const yText = useTransform(scrollYProgress, [0, 0.03], ["40px", "0px"]);
  
  // Text opacity: completely invisible at start, fades in on scroll to 0.03
  const opacityText = useTransform(scrollYProgress, [0, 0.03], [0, 1]);

  // Bright white overlay opacity: starts clear (0.05) and gets slightly transparent white (0.85)
  // as the user scrolls, creating a translucent white paper effect for the text at 0.03
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.03], [0.05, 0.85]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[300vh] bg-zinc-50"
    >
      {/* Sticky viewport container to pin content */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Background Image Container (Completely static as requested) */}
        <div
          className="absolute inset-0 w-full h-full bg-[url('/images/church-img-edited.png')] bg-cover bg-center"
        />

        {/* Bright White Overlay */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-white"
        />

        {/* ========================================================
            ACTUAL BUNDANG REFORMED CHURCH DOORS (IMAGE SLIDING)
           ======================================================== */}
        {/* Left Door */}
        <motion.div
          initial={{ x: "0%" }}
          animate={isLoaded ? { x: "-100%" } : { x: "0%" }}
          transition={{ duration: 2.0, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
          className="absolute left-0 top-0 w-1/2 h-full bg-[url('/images/door_left_cropped.jpg')] bg-cover bg-right z-40 shadow-[15px_0_30px_rgba(0,0,0,0.3)]"
        />

        {/* Right Door */}
        <motion.div
          initial={{ x: "0%" }}
          animate={isLoaded ? { x: "100%" } : { x: "0%" }}
          transition={{ duration: 2.0, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
          className="absolute right-0 top-0 w-1/2 h-full bg-[url('/images/door_right_cropped.jpg')] bg-cover bg-left z-40 shadow-[-15px_0_30px_rgba(0,0,0,0.3)]"
        />
        {/* ======================================================== */}

        {/* Hero Content */}
        <motion.div
          style={{ y: yText, opacity: opacityText }}
          className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center gap-6"
        >
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.6 }}
            className="text-brand-gold font-bold tracking-widest text-sm md:text-base uppercase"
          >
            성경을 배우고, 성경대로 예배하는 교회
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 1.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-zinc-900 tracking-tight leading-tight"
          >
            분당<br />
            <span className="text-brand-gold">
              한마음개혁교회
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 2.0 }}
            className="text-zinc-700 text-base md:text-xl font-normal max-w-2xl leading-relaxed mt-2"
          >
            우리 교회는 신구약 성경 66권을 신앙과 생활의 최종 권위로 믿으며,<br />
            웨스트민스터 신앙고백서와 대소요리문답을 따르는 개혁주의 교회입니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 2.2 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="/services"
              className="px-8 py-3.5 bg-brand-gold hover:bg-brand-gold-dark text-white rounded-full font-semibold shadow-lg hover:shadow-brand-gold/20 transition-all duration-300 transform hover:-translate-y-0.5 text-sm"
            >
              예배 시간 및 안내
            </a>
            <a
              href="https://cafe.naver.com/hmchurch"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 border border-zinc-300 hover:border-zinc-800 text-zinc-800 bg-white/80 hover:bg-white rounded-full font-semibold transition-all duration-300 text-sm shadow-sm"
            >
              네이버 카페 방문
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => {
            window.scrollTo({
              top: window.innerHeight * 3.0,
              behavior: "smooth",
            });
          }}
        >
          <span className="text-xs text-zinc-400 tracking-widest font-semibold">SCROLL</span>
          <svg
            className="w-5 h-5 text-zinc-400"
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
