"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

const DEFAULT_SUBTITLE_CLASS =
  "text-[#583F2F] dark:text-[#583F2F] font-medium text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed";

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
    <div className="relative z-20">
      {/*
        상/하단 페이드 존: 배너 바깥으로 겹쳐 나가 "투명 → 배너색"으로 번지게 한다.
        overflow-hidden 인 <section> 밖에 두어야 잘리지 않는다.
      */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-full h-20 md:h-24 pointer-events-none bg-[linear-gradient(to_top,rgba(214,175,138,1)_0%,rgba(214,175,138,0)_100%)] dark:bg-[linear-gradient(to_top,rgba(219,202,185,1)_0%,rgba(219,202,185,0)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-full h-44 md:h-56 pointer-events-none bg-[linear-gradient(to_bottom,rgba(214,175,138,1)_0%,rgba(214,175,138,0.94)_10%,rgba(214,175,138,0.82)_20%,rgba(214,175,138,0.64)_32%,rgba(214,175,138,0.45)_45%,rgba(214,175,138,0.28)_58%,rgba(214,175,138,0.15)_71%,rgba(214,175,138,0.06)_84%,rgba(214,175,138,0)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(219,202,185,1)_0%,rgba(219,202,185,0.94)_10%,rgba(219,202,185,0.82)_20%,rgba(219,202,185,0.64)_32%,rgba(219,202,185,0.45)_45%,rgba(219,202,185,0.28)_58%,rgba(219,202,185,0.15)_71%,rgba(219,202,185,0.06)_84%,rgba(219,202,185,0)_100%)]"
      />

      <section className="py-20 px-6 md:px-12 bg-brand-grey dark:bg-[#DBCAB9] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 dark:opacity-20 bg-[radial-gradient(var(--brand-navy-light)_2px,transparent_2px)] dark:bg-[radial-gradient(#7A5333_2px,transparent_2px)] [background-size:28px_28px]" />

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
            className="text-3xl min-[390px]:text-4xl md:text-5xl font-bold tracking-tight text-brand-navy dark:text-[#2C1D13]"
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
    </div>
  );
}
