"use client";

import { motion } from "framer-motion";

const CONFESSION_DOCUMENTS = [
  { name: "성경", desc: "하나님의 말씀, 신앙과 생활의 유일한 최종 권위" },
  { name: "사도신경", desc: "초대교회가 고백한 신앙의 요약" },
  { name: "니케아 신경 (325)", desc: "삼위일체와 그리스도의 신성을 고백하는 신조" },
  { name: "니케아-콘스탄티노플 신경 (381)", desc: "초대교회의 정통 신앙을 계승한 신조" },
  { name: "칼케돈 신조 (451)", desc: "그리스도의 참 하나님 되심과 참 사람 되심을 고백하는 신조" },
  { name: "하이델베르크 요리문답 (1563)", desc: "복음의 위로와 신앙생활을 가르치는 문답서" },
  { name: "도르트 신조 (1619)", desc: "하나님의 은혜와 구원의 교리를 정리한 신조" },
  { name: "웨스트민스터 신앙고백서 (1647)", desc: "성경의 가르침을 체계적으로 정리한 장로교회의 표준 신앙고백" },
  { name: "대요리문답 · 소요리문답", desc: "성경의 교리를 배우고 가르치기 위한 문답서" },
  { name: "예배모범 · 정치모범", desc: "성경적 예배와 교회 질서를 위한 지침" },
];

const THEOLOGICAL_LINEAGE = [
  { name: "어거스틴", eng: "Augustine of Hippo", period: "354-430" },
  { name: "칼빈", eng: "John Calvin", period: "1509-1564" },
  { name: "낙스", eng: "John Knox", period: "1514-1572" },
  { name: "튜레틴", eng: "Francis Turretin", period: "1623-1687" },
  { name: "핫지", eng: "A. A. Hodge", period: "1823-1886" },
  { name: "카이퍼", eng: "Abraham Kuyper", period: "1837-1920" },
  { name: "바빙크", eng: "Herman Bavinck", period: "1854-1921" },
  { name: "워필드", eng: "B. B. Warfield", period: "1831-1921" },
  { name: "메이첸", eng: "J. Gresham Machen", period: "1881-1937" },
  { name: "반 틸", eng: "Cornelius Van Til", period: "1895-1987" },
  { name: "박형룡 박사", eng: "Park Hyung Ryong", period: "1897-1978" },
  { name: "박윤선 박사", eng: "Park Yun Sun", period: "1905-1988" },
  { name: "조석만 박사", eng: "Cho Seok Man", period: "1934-2017" },
];

export default function AboutPage() {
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
            Introduction
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-brand-navy dark:text-[#2C1D13]"
          >
            교회 소개
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-brand-navy-light/80 dark:text-[#583F2F] font-light text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed"
          >
            성경을 배우고, 성경대로 예배하는 분당한마음개혁교회입니다.
          </motion.p>
        </div>
      </section>

      {/* 2. Core Vision Detail */}
      <section className="py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20]">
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
            <p className="text-brand-navy-light/80 dark:text-brand-grey/80 text-sm md:text-base leading-relaxed">
              분당한마음개혁교회는 삼위일체 하나님을 온전히 예배하며, 성경의 권위에 절대 복종하는 정통 장로교회입니다.
              사람의 생각과 유행이 아닌, 오직 하나님의 말씀인 성경 66권이 가르치는 바를 성경적 질서와 원리 그대로 순종하기 위해 몸부림치는 공동체입니다.
            </p>
            <p className="text-brand-navy-light/80 dark:text-brand-grey/80 text-sm md:text-base leading-relaxed">
              성도 한 명 한 명이 교리적으로 확고히 세워져 흔들리지 않는 신앙의 기준을 가지도록 체계적인 교리 교육을 가르치고 있습니다.
              신앙의 선조들이 걸었던 정통 신앙의 유산을 배우고자 하시는 모든 분들을 따뜻하게 맞이합니다.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[300px] md:h-[400px] w-full rounded-3xl overflow-hidden bg-brand-grey dark:bg-[#4A3527] shadow-lg border border-brand-gold/10 flex flex-col justify-end p-8 text-white"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy via-brand-navy-light to-brand-gold/10 dark:from-black dark:via-[#1a110b] dark:to-transparent" />
            <div className="relative z-10">
              <span className="text-brand-gold text-xs font-semibold tracking-wider mb-2 block">Core Slogan</span>
              <h3 className="text-xl md:text-2xl font-bold mb-2 text-white">성경을 배우고, 성경대로 예배한다</h3>
              <p className="text-white/80 text-xs md:text-sm font-light leading-relaxed">
                오직 성경, 오직 은혜, 오직 믿음, 오직 그리스도, 오직 하나님께 영광을 드리는 역사적 개혁교회의 핵심 강령을 목회와 삶 속에서 실천합니다.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Confession Documents Section */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Creeds & Confessions</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey mt-2">교회가 사용하는 신앙고백 문서</h2>
            <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONFESSION_DOCUMENTS.map((doc, index) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-brand-grey/40 dark:bg-[#4A3527] p-6 rounded-2xl border border-brand-gold/10 shadow-sm flex flex-col gap-2 hover:border-brand-gold/30 transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-brand-gold rounded" />
                  {doc.name}
                </h3>
                <p className="text-brand-navy-light/80 dark:text-brand-grey/70 text-xs leading-relaxed">
                  {doc.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Theological Lineage (믿음의 선조들) */}
      <section className="py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#38261B]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Theological Lineage</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey mt-2">믿음의 선조들</h2>
            <p className="text-xs text-brand-navy-light/80 dark:text-brand-grey/70 mt-2">분당한마음개혁교회가 따르는 올바른 신앙의 계보</p>
            <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {THEOLOGICAL_LINEAGE.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white dark:bg-[#4A3527] p-6 rounded-2xl border border-brand-gold/10 text-center flex flex-col justify-center gap-2 group hover:border-brand-gold/30 hover:shadow-md transition-all duration-300"
              >
                <span className="text-xs text-brand-gold font-mono block tracking-wider">{person.period}</span>
                <h4 className="text-base font-bold text-brand-navy dark:text-brand-grey group-hover:text-brand-gold transition-colors">
                  {person.name}
                </h4>
                <span className="text-[10px] text-brand-navy-light/60 dark:text-brand-grey/50 font-light block leading-tight">{person.eng}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
