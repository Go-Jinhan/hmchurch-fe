"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Particles } from "./Particles";
import { EASE } from "./ui";

const LightRays = dynamic(() => import("./LightRays").then((m) => m.LightRays), {
  ssr: false,
});

const HEADLINE = ["장로교", "개혁주의란", "무엇인가?"];

export default function LandingHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // 스크롤 패럴랙스: 배경은 천천히, 콘텐츠는 빠르게 사라진다.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // 마우스를 따라오는 앰버 스포트라이트
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const spot = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(251,191,36,0.16), transparent 65%)`;

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#0B0F17]"
    >
      {/* 교회 이미지 배경 (어둡게 처리) */}
      <motion.div
        aria-hidden
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 bg-[url('/images/hmchurch-img.jpg')] bg-cover bg-center opacity-[0.28] saturate-50 will-change-transform"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,15,23,0.2)_0%,#0B0F17_75%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0B0F17] to-transparent"
      />

      {/* 빛의 파동 */}
      <div aria-hidden className="absolute inset-0 opacity-70">
        <LightRays count={6} color="rgba(251,191,36,0.35)" blur={26} speed={11} length="85vh" />
      </div>
      <Particles
        className="absolute inset-0"
        quantity={60}
        staticity={45}
        ease={40}
        size={0.5}
        color="#FCD34D"
      />
      <motion.div aria-hidden style={{ background: spot }} className="absolute inset-0" />

      {/* 중앙 후광 */}
      <motion.div
        aria-hidden
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [0.9, 1.08, 0.9], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.22)_0%,rgba(251,191,36,0.05)_45%,transparent_70%)]"
      />

      {/* 콘텐츠 */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex max-w-5xl flex-col items-center px-6 pb-40 pt-32 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/[0.06] px-4 py-1.5 text-[11px] font-semibold tracking-[0.25em] text-amber-300 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
          분당한마음개혁교회
        </motion.span>

        <h1 className="mt-8 text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-white min-[390px]:text-5xl md:text-7xl lg:text-[5.5rem]">
          {HEADLINE.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.4 + i * 0.15, ease: EASE }}
                className={`block ${
                  i === 2
                    ? "bg-gradient-to-r from-amber-200 via-white to-amber-400 bg-clip-text text-transparent"
                    : ""
                }`}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: EASE }}
          className="mt-8 max-w-2xl break-keep font-serif text-base leading-relaxed text-slate-300 md:text-xl"
        >
          그 답은 2천 년의 역사가 이미 증명해 왔습니다.
          <br className="hidden md:block" />
          예수 그리스도로부터 이어진 <strong className="font-semibold text-amber-200">빛의 계보</strong>를
          따라, 스크롤을 내려 걸어 보세요.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease: EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() =>
              document.getElementById("lineage-section")?.scrollIntoView({ behavior: "smooth" })
            }
            className="rounded-full bg-gradient-to-b from-amber-300 to-amber-500 px-7 py-3 text-sm font-bold text-[#0B0F17] shadow-[0_0_30px_-4px_rgba(251,191,36,0.6)] transition hover:-translate-y-0.5 hover:shadow-[0_0_40px_-2px_rgba(251,191,36,0.8)]"
          >
            이야기 시작하기
          </button>
          <a
            href="/about"
            className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:border-amber-400/40 hover:bg-white/[0.08]"
          >
            교회 소개
          </a>
          <a
            href="/services"
            className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:border-amber-400/40 hover:bg-white/[0.08]"
          >
            예배 안내
          </a>
          <a
            href="/contact"
            className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:border-amber-400/40 hover:bg-white/[0.08]"
          >
            찾아오시는 길
          </a>
        </motion.div>
      </motion.div>

      {/* 스크롤 유도 인디케이터 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[10px] font-semibold tracking-[0.35em] text-amber-300/80">SCROLL</span>
        <div className="relative h-12 w-px overflow-hidden bg-white/15">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent via-amber-300 to-transparent"
          />
        </div>
      </motion.div>
    </div>
  );
}
