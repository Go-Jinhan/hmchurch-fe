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
  );
}
