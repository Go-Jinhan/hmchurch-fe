"use client";

import { motion } from "framer-motion";

export default function WeeklyScriptureSection() {
  return (
    <section id="weekly-scripture" className="py-24 px-6 md:px-12 bg-brand-grey/20 dark:bg-[#38261B] text-center relative overflow-hidden scroll-mt-28">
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
            {/* Book/Scripture Icon */}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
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
  );
}
