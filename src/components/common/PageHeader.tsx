"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

const DEFAULT_SUBTITLE_CLASS =
  "text-brand-navy-light dark:text-[#583F2F] font-normal text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed";

type PageHeaderProps = {
  /** 상단 영문 라벨 (uppercase) */
  label: string;
  /** 페이지 제목 */
  title: ReactNode;
  /** 부제 설명 */
  subtitle: ReactNode;
  /** 부제 className 변형 (기본: font-normal / contact·pastor 등은 font-light 변형 전달) */
  subtitleClassName?: string;
};

export default function PageHeader({
  label,
  title,
  subtitle,
  subtitleClassName = DEFAULT_SUBTITLE_CLASS,
}: PageHeaderProps) {
  return (
    <section className="py-20 px-6 md:px-12 bg-brand-grey dark:bg-[#DBCAB9] border-b border-brand-gold/15 dark:border-[#7A5333]/20 text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-15 dark:opacity-20 bg-[radial-gradient(var(--brand-gold)_1px,transparent_1px)] dark:bg-[radial-gradient(#7A5333_1px,transparent_1px)] [background-size:20px_20px]" />
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-4">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-brand-gold dark:text-[#7A5333] text-xs font-bold tracking-widest uppercase"
        >
          {label}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold tracking-tight text-brand-navy dark:text-[#2C1D13]"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className={subtitleClassName}
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
