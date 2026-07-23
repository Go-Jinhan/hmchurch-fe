"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ChurchScriptureSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const scriptureText = `“또 만물을 그 발 아래 복종하게 하시고 그를 만물 위에 교회의 머리로 주셨느니라\n교회는 그의 몸이니 만물 안에서 만물을 충만케 하시는 자의 충만이니라.”\n— 에베소서 1장 22-23절`;
    try {
      await navigator.clipboard.writeText(scriptureText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("복사에 실패했습니다.", err);
    }
  };

  return (
    <section id="church-scripture" className="pt-40 pb-40 md:pt-48 md:pb-48 px-6 md:px-12 bg-brand-grey/20 dark:bg-[#38261B] text-center relative overflow-hidden scroll-mt-28">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#966b43_1px,transparent_1px)] [background-size:16px_16px] dark:opacity-[0.02]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-6"
        >
          <button
            onClick={handleCopy}
            data-glass className="relative p-2.5 rounded-full bg-gradient-to-br from-white/80 via-white/45 to-white/20 dark:from-white/18 dark:via-white/8 dark:to-white/[0.03] backdrop-blur-md border border-white/60 dark:border-white/15 ring-1 ring-inset ring-white/45 dark:ring-white/10 text-brand-gold shadow-[0_4px_12px_rgba(88,63,47,0.16)] transition-all hover:scale-105 active:scale-95 cursor-pointer group focus:outline-none"
            title="말씀 복사하기"
            aria-label="말씀 복사하기"
          >
            {copied ? (
              <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            )}

            {/* 툴팁 말풍선 */}
            <span className={`absolute -top-11 left-1/2 -translate-x-1/2 px-2.5 py-1 text-xs font-medium text-white dark:text-[#2C1D13] bg-brand-navy dark:bg-brand-gold rounded shadow-md transition-all duration-200 whitespace-nowrap pointer-events-none ${
              copied
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-1 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0"
            }`}>
              {copied ? "복사 완료! ✨" : "말씀 복사하기"}
              <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-brand-navy dark:border-t-brand-gold" />
            </span>
          </button>
          <p className="text-lg md:text-xl lg:text-2xl font-normal italic text-brand-navy dark:text-brand-grey leading-relaxed max-w-5xl break-keep">
            &ldquo;또 만물을 그 발 아래 복종하게 하시고 그를 만물 위에 교회의 머리로 주셨느니라
            <br />
            교회는 그의 몸이니 만물 안에서 만물을 충만케 하시는 자의 충만이니라.&rdquo;
          </p>
          <span className="text-brand-navy-light/80 dark:text-brand-grey/85 text-sm tracking-wider font-medium">
            — 에베소서 1장 22-23절
          </span>
        </motion.div>
      </div>
    </section>
  );
}
