"use client";

import { motion } from "framer-motion";
import useIsMobile from "@/hooks/useIsMobile";

export default function TransportSection() {
  const isMobile = useIsMobile();

  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Transport</span>
          <h2 className="text-3xl font-bold text-brand-navy dark:text-white mt-2">교통수단 및 예배 참석 안내</h2>
          <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Public Transport */}
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 12 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: isMobile ? 0.34 : 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full transform-gpu will-change-transform"
          >
            <div className="flex h-full flex-col gap-4 rounded-3xl border border-brand-gold/10 bg-brand-grey/30 p-8 shadow-sm transition-all duration-300 hover:border-brand-gold/30 hover:shadow-md dark:bg-[#4A3527]">
              <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey flex items-center gap-2">
                <span className="p-2 bg-white dark:bg-[#2A1B12] text-brand-gold rounded-xl shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </span>
                대중교통 이용 안내
              </h3>
              <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed font-normal">
                분당한마음개혁교회는 성남 분당구 지하철(수인분당선/신분당선) 및 버스 노선들을 통해 편리하게 접근하실 수 있습니다.<br />
                구체적인 정거장 위치와 하차 안내는 <strong>교회 네이버 카페</strong>를 통해 제공되는 안내문을 참고해 주시기 바랍니다.
              </p>
            </div>
          </motion.div>

          {/* Visit Guide */}
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 12 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: isMobile ? 0.34 : 0.6,
              delay: isMobile ? 0.025 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full transform-gpu will-change-transform"
          >
            <div className="flex h-full flex-col gap-4 rounded-3xl border border-brand-gold/10 bg-brand-grey/30 p-8 shadow-sm transition-all duration-300 hover:border-brand-gold/30 hover:shadow-md dark:bg-[#4A3527]">
              <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey flex items-center gap-2">
                <span className="p-2 bg-white dark:bg-[#2A1B12] text-brand-gold rounded-xl shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </span>
                첫 방문 및 예배 참석 안내
              </h3>
              <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed font-normal">
                온라인으로 함께하시는 해외 및 원거리 거주 성도님들을 위해 예배 유튜브 라이브 생중계 및 카페 소식을 실시간으로 제공합니다. 처음 방문 시 위 주소와 지도 경로를 확인 후 참석해 주시기 바랍니다.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
