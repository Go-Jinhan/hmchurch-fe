"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const MAIN_SERVICES = [
  { name: "주일 오전 예배", time: "오전 11:00", place: "본당", target: "전교인 및 방문자" },
  { name: "교리 문답 공부", time: "오후 01:50", place: "본당", target: "전교인 및 방문자" },
  { name: "주일 오후 예배", time: "오후 02:30", place: "본당", target: "전교인 및 방문자" },
  { name: "수요 예배", time: "오후 08:00", place: "본당", target: "전교인 및 방문자" },
];

const WORSHIP_FEATURES = [
  {
    title: "성경봉독",
    desc: "예배 가운데 하나님의 말씀인 신구약 성경을 함께 읽습니다.",
  },
  {
    title: "강해설교",
    desc: "성경 본문의 의미를 따라 순서대로 배우고 이해합니다.",
  },
  {
    title: "시편찬송",
    desc: "2000년 동안 정통 기독교와 장로교회가 불러온 시편을 함께 찬송하며 하나님께 예배합니다.",
  },
  {
    title: "공적 기도",
    desc: "교회를 대표하여 드리는 기도에 함께 아멘으로 화답합니다.",
  },
  {
    title: "성례",
    desc: "세례와 성찬을 하나님께서 정하신 은혜의 방법으로 소중히 여깁니다.",
  },
  {
    title: "공예배의 질서",
    desc: "모든 예배는 성경의 원리와 장로교회의 질서 안에서 드려집니다.",
  },
];

const NEWCOMER_MESSAGES = [
  { title: "편안하게 예배하십시오", desc: "별도의 사전 등록이나 어색한 강요 없이, 누구나 오셔서 예배의 은혜에 동참하실 수 있습니다." },
  { title: "천천히 알아가셔도 됩니다", desc: "예배를 드려보시면서 성경과 교리에 따라 교회가 건강한지 충분히 지켜보시고 신중히 판단해 주세요." },
  { title: "궁금한 것은 언제든 물어보세요", desc: "교리와 예배 순서, 혹은 신앙생활에 대해 궁금하신 점은 목회자 및 직분자(새가족)에게 편하게 질문하실 수 있습니다." },
  { title: "함께 배우며 자라갑니다", desc: "역사적 신앙고백을 근간으로 하여 모든 성도가 말씀 중심의 삶으로 함께 자라가는 교육 공동체입니다." },
  { title: "처음부터 모든 것을 알 필요는 없습니다", desc: "말씀을 배우고 예배하는 일상 속에서 주님의 가르침을 하나씩 자연스레 알아가시면 됩니다." },
  { title: "바른 말씀 중심의 교회를 찾는다면", desc: "오직 성경과 바른 교회를 찾아 방황하시던 발걸음이 정착될 수 있도록 기도로 동역하겠습니다." },
];

const CURRICULUM_ITEMS = [
  { num: "01", name: "웨스트민스터 소요리문답", desc: "성경의 핵심 교리를 쉽고 체계적으로 학습" },
  { num: "02", name: "웨스트민스터 신앙고백서", desc: "장로교 정통 신앙의 표준 교리 공부" },
  { num: "03", name: "성경개관", desc: "구약과 신약 성경 전체의 거대한 창조주와 구속주 하나님의 계시 흐름 이해" },
  { num: "04", name: "교회사", desc: "초대교회부터 종교개혁과 현대교회까지의 역사 학습" },
  { num: "05", name: "조직신학", desc: "하나님, 인간, 구원, 교회 등 신학적 기틀 확립" },
  { num: "06", name: "장로교 정치", desc: "성경적 교회 정치 질서와 성경적 치리의 원리" },
];

export default function ServicesPage() {
  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28">
      {/* 1. Header Banner */}
      <section className="py-20 px-6 md:px-12 bg-brand-grey dark:bg-[#DBCAB9] border-b border-brand-gold/15 dark:border-[#7A5333]/20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 dark:opacity-20 bg-[radial-gradient(var(--brand-gold)_1px,transparent_1px)] dark:bg-[radial-gradient(#7A5333_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-brand-gold dark:text-[#7A5333] text-xs font-bold tracking-widest uppercase"
          >
            Service Guide
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-brand-navy dark:text-[#2C1D13]"
          >
            예배 및 훈련 안내
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-brand-navy-light dark:text-[#583F2F] font-normal text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed"
          >
            성경대로 예배하는 분당한마음개혁교회의 예배 일정과 체계적인 교리 교육 커리큘럼을 소개합니다.
          </motion.p>
        </div>
      </section>

      {/* 2. Schedule Tables */}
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

      {/* 3. Worship Features (예배의 다름) */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12] border-t border-brand-gold/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Distinctive Worship</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey mt-2">우리의 예배는 무엇이 다른가?</h2>
            <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WORSHIP_FEATURES.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-brand-grey/40 dark:bg-[#4A3527] p-8 rounded-3xl border border-brand-gold/10 shadow-sm flex flex-col gap-3 hover:border-brand-gold/30 hover:shadow-md transition-all duration-300 text-left"
              >
                <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey flex items-start gap-2 text-left">
                  <span className="w-1.5 h-4 bg-brand-gold rounded mt-1.5 shrink-0" />
                  {item.title}
                </h3>
                <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed font-normal text-left">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core Education Curriculum (교리 교육 안내) */}
      <section className="py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#38261B]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Christian Education</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey mt-2">체계적인 교리교육 과정</h2>
            <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
            <p className="text-xs text-brand-navy-light/80 dark:text-brand-grey/90 mt-2 max-w-lg mx-auto">
              교리는 사람의 생각이 아니라 성경이 가르치는 핵심을 정리한 신앙의 기준입니다.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CURRICULUM_ITEMS.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-[#4A3527] p-8 rounded-3xl border border-brand-gold/10 hover:border-brand-gold/30 shadow-sm hover:shadow-md transition-all duration-300 flex gap-6 items-start"
              >
                <div className="text-3xl font-bold text-brand-gold">{item.num}</div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey">{item.name}</h3>
                  <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed font-normal">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Welcome Messages for Newcomers (처음 오신 분들) */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12] border-t border-brand-gold/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Welcome Message</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey mt-2">처음 오신 분들을 환영합니다</h2>
            <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {NEWCOMER_MESSAGES.map((msg, index) => (
              <motion.div
                key={msg.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-brand-grey/40 dark:bg-[#4A3527] p-8 rounded-3xl border border-brand-gold/10 shadow-sm flex flex-col gap-4 hover:border-brand-gold/30 hover:shadow-md transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey text-left flex items-start gap-2">
                  <span className="w-1.5 h-4 bg-brand-gold rounded mt-1.5 shrink-0" />
                  {msg.title}
                </h3>
                <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed text-left font-normal flex-grow">
                  {msg.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
