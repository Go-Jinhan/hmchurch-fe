"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ContentTodoTooltip from "@/components/common/ContentTodoTooltip";

export default function VisionDetailSection() {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20]">
      <ContentTodoTooltip 
        content="교회사명/비전 정리한 것 구현하기" 
      />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <span className="text-brand-gold text-sm font-semibold tracking-wider">Vision & Identity</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-brand-grey leading-tight">
            역사적 개혁주의 전통을<br />묵묵히 계승하는 교회
          </h2>
          <div className="h-1 w-12 bg-brand-gold"></div>
          <p className="text-brand-navy-light dark:text-brand-grey text-sm md:text-base leading-relaxed">
            <strong className="font-bold">분당한마음개혁교회는 삼위일체 하나님을 온전히 예배하며, 성경의 권위에 절대 복종하는 정통 장로교회입니다.</strong>{" "}
            사람의 생각과 유행이 아닌, 오직 하나님의 말씀인 성경 66권이 가르치는 바를 성경적 질서와 원리 그대로 순종하기 위해 몸부림치는 공동체입니다.
          </p>
          <p className="text-brand-navy-light dark:text-brand-grey text-sm md:text-base leading-relaxed">
            성도 한 명 한 명이 교리적으로 확고히 세워져 흔들리지 않는 신앙의 기준을 가지도록 체계적인 교리 교육을 가르치고 있습니다.
            신앙의 선조들이 걸었던 정통 신앙의 유산을 배우고자 하시는 모든 분들을 따뜻하게 맞이합니다.
          </p>
          <p className="text-brand-navy-light dark:text-brand-grey text-sm md:text-base leading-relaxed font-bold">
            저희 분당한마음개혁교회는 대한예수교장로회(대신)총회 소속이며 장로교 개혁주의와 우파정치를 추구하고 WCC, WEA, NCCK를 반대합니다.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[300px] md:h-[480px] lg:h-[420px] xl:h-[400px] w-full rounded-3xl overflow-hidden bg-brand-grey dark:bg-[#4A3527] shadow-lg border border-brand-gold/10 flex flex-col justify-end px-6 py-8 xl:p-8 text-white group"
        >
          {/* Background Image: 5-solas.png */}
          <Image
            src="/images/5-solas.png"
            alt="교회 벽면 5대 솔라"
            fill
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-cover object-[20%_5%] scale-[0.8] origin-top-right md:scale-100 md:origin-center md:object-[center_20%] lg:object-[center_5%] filter sepia-[5%] contrast-[105%] brightness-[92%] dark:brightness-[80%] transition-transform duration-700 md:group-hover:scale-103"
          />
          
          {/* Mobile Background Blend Overlays (to smoothly blend scale-[0.8] image with parent background) */}
          <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-brand-grey to-transparent dark:from-[#4A3527] dark:to-transparent md:hidden pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-grey to-transparent dark:from-[#4A3527] dark:to-transparent md:hidden pointer-events-none" />

          {/* Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/40 to-transparent dark:from-brand-navy/95 dark:via-brand-navy/45 dark:to-transparent" />
          
          <div className="relative z-10">
            <span className="text-[#EAD0B9] text-xs font-semibold tracking-wider mb-2 block">Core Slogan</span>
            <h3 className="desktop-wide-title text-xl lg:text-lg font-bold mb-2 text-white">
              성경을 배우고, 성경대로 예배한다
            </h3>
            <style>{`
              @media (min-width: 1100px) {
                .desktop-wide-title {
                  font-size: 1.5625rem !important;
                  line-height: 1.8rem !important;
                }
              }
            `}</style>
            <p className="text-white/80 text-xs md:text-sm font-normal leading-relaxed">
              오직 성경, 오직 은혜, 오직 믿음, 오직 그리스도, 오직 하나님께 영광을 드리는
              <br className="hidden xl:inline" />{" "}
              역사적 개혁교회의 핵심 강령을 목회와 삶 속에서 실천합니다.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
