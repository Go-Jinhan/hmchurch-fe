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
    <section className="py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20]">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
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
