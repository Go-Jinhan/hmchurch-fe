"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const MAIN_SERVICES = [
  { name: "주일 오전 예배", time: "오전 11:00", place: "본당", target: "전교인 및 방문자" },
  { name: "교리 문답 공부", time: "오후 01:50", place: "본당", target: "전교인 및 방문자" },
  { name: "주일 오후 예배", time: "오후 02:30", place: "본당", target: "전교인 및 방문자" },
  { name: "수요 예배", time: "오후 08:00", place: "본당", target: "전교인 및 방문자" },
];

export default function ScheduleSection() {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20]">
      {/* 전체 섹터 박스의 우측 상단 동그라미 플러스 아이콘 버튼 (호버 가이드) */}
      <div className="absolute top-4 right-4 md:top-8 md:right-8 z-20 group shrink-0">
        <button
          type="button"
          className="w-10 h-10 rounded-full bg-brand-gold/90 text-white flex items-center justify-center shadow-lg hover:bg-brand-gold hover:scale-105 transition-all duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
        
        {/* 호버 시 나타나는 팝오버 박스 */}
        <div className="absolute top-full mt-3 right-0 w-64 bg-white dark:bg-[#3F2C20] border border-brand-gold/30 shadow-2xl rounded-2xl p-4 text-left z-50 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0">
          <p className="text-sm font-medium text-brand-navy dark:text-brand-grey whitespace-pre-wrap leading-relaxed">
            초신자 필독서, 필수 영상 추가하기
          </p>
          {/* 말꼬리 데코레이션 */}
          <div className="absolute bottom-full right-4 translate-y-1 w-3 h-3 bg-white dark:bg-[#3F2C20] border-l border-t border-brand-gold/30 rotate-45" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-10"
        >
          {/* 예배 철학 및 안내 카드 */}
          <div className="p-8 md:p-10 rounded-2xl border border-brand-gold/20 bg-white dark:bg-[#4A3527] shadow-sm flex flex-col gap-4 relative overflow-hidden">
            {/* 배경 은은한 데코레이션 */}
            <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 w-60 h-60 bg-brand-gold/5 dark:bg-[#EAD0B9]/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex flex-col gap-4 z-10">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-widest text-brand-gold uppercase dark:text-[#EAD0B9]">Worship & Welcome</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-brand-navy dark:text-brand-grey leading-snug">
                "하나님께서 말씀하신 방식에 따라 나아가는 예배"
              </h3>
              <div className="flex flex-col gap-3 text-base text-brand-navy-light/90 dark:text-brand-grey/90 leading-relaxed font-normal">
                <p>
                  분당한마음개혁교회는 하나님의 말씀에 따라 예배하기를 힘씁니다.<br />
                  예배는 사람의 감정이나 분위기를 중심으로 드려지는 시간이 아니라, 하나님께서 말씀하신 방식에 따라 하나님께 나아가는 시간입니다.
                </p>
                <p className="text-brand-navy-light/80 dark:text-brand-grey/80 text-sm md:text-base border-t border-brand-gold/10 pt-3 mt-1">
                  처음 오시는 분도 함께 예배에 참석하실 수 있으며, 예배 전후 안내가 필요하신 경우 편하게 문의하실 수 있습니다.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-1.5 h-6 bg-brand-gold rounded-full" />
            <h2 className="text-2xl font-bold text-brand-navy dark:text-brand-grey">예배 시간표</h2>
          </div>

          <div className="w-full overflow-x-auto rounded-2xl border border-brand-gold/15 bg-white dark:bg-[#4A3527] shadow-sm">
            <table className="w-full text-left border-collapse min-w-[500px] text-sm">
              <thead>
                <tr className="bg-brand-grey dark:bg-[#38261B] text-brand-navy dark:text-brand-grey font-bold border-b border-brand-gold/15">
                  <th className="p-5 w-[30%]">예배 및 모임</th>
                  <th className="p-5 w-[25%]">시간</th>
                  <th className="p-5 w-[20%]">장소</th>
                  <th className="p-5 w-[25%]">대상</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gold/10 text-brand-navy-light dark:text-brand-grey">
                {MAIN_SERVICES.map((service) => (
                  <tr key={service.name} className="hover:bg-brand-grey/50 dark:hover:bg-brand-navy/30 transition-colors">
                    <td className="p-5 font-semibold text-brand-navy dark:text-brand-grey">{service.name}</td>
                    <td className="p-5 text-brand-gold font-semibold">{service.time}</td>
                    <td className="p-5">{service.place}</td>
                    <td className="p-5 font-normal">{service.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-2">
            <div className="flex flex-col gap-1 text-sm italic text-brand-navy-light/80 dark:text-brand-grey/80">
              <p>※ 모든 예배는 성경적인 예배의 원리에 따라 드립니다.</p>
              <p>※ 처음 방문하시는 분은 건물 위치와 예배 시간을 미리 확인하여 주시기 바랍니다.</p>
              <p>※ 예배 시작 10~20분 전쯤 도착하시어 기도와 찬양으로 준비하시기 바랍니다.</p>
            </div>
            <Link
              href="/contact"
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-2 bg-brand-gold hover:bg-brand-gold/90 dark:bg-[#EAD0B9] dark:hover:bg-[#DBCAB9] text-white dark:text-[#2C1D13] font-bold rounded-xl text-xs tracking-wider shadow-sm hover:shadow transition-all duration-300 shrink-0 self-start sm:self-auto"
            >
              교회 위치 확인하기
              <span className="text-sm font-bold">→</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
