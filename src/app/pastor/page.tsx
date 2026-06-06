"use client";

import { motion } from "framer-motion";

const BIO_ITEMS = {
  education: [
    "안양대학교 졸업",
    "안양대학교 신학대학원 졸업 (M.Div. eq.)",
    "대한신학대학원대학교 졸업 (Th.M. 조직신학)",
    "칼빈대학교 신학대학원 졸업 (Ph.D. 공동학위/조직신학)",
  ],
  career: [
    "분당한마음개혁교회 담임목사",
    "대신총회신학연구원 조직신학 책임교수",
    "대한신학대학원대학교 조직신학 교수",
    "대한예수교장로회(대신) 총회신학위원회 위원",
    "웨스트민스터 표준문서 교단공역본 번역위원장",
    "웨스트민스터 신학회 회장",
    "한국성경신학신학회 서기",
    "개혁파신학연구소 학술위원",
  ],
};

const BOOK_ITEMS = [
  {
    title: "웨스트민스터 소요리문답 해설",
    year: "1647년 초판 번역 및 총회 회의록 참고",
    publisher: "푸른나무",
    description: "역사적 웨스트민스터 소요리문답의 1647년 영문 초판을 정확하게 대조 번역하고 해설하여 개혁주의 신앙 교육에 깊이를 더해줍니다.",
    gradient: "from-zinc-700 to-zinc-900",
  },
  {
    title: "개혁주의에 기초한 구약성경해설",
    year: "성경 연구서",
    publisher: "푸른나무",
    description: "개혁주의 신학 체계와 말씀 원리에 기초하여 창세기부터 말라기까지 구약 성경 전체의 거대한 구속사적 흐름을 명쾌하게 해설합니다.",
    gradient: "from-stone-700 to-stone-900",
  },
  {
    title: "개혁주의에 기초한 신약성경해설",
    year: "성경 연구서",
    publisher: "푸른나무",
    description: "마태복음부터 요한계시록까지 신약 성경 27권의 핵심 메시지와 개혁 신학적 신앙 해석을 담아낸 체계적인 강해 지침서입니다.",
    gradient: "from-zinc-800 to-zinc-950",
  },
  {
    title: "웨스트민스터 다섯 가지 표준문서",
    year: "번역 및 해설서",
    publisher: "푸른나무",
    description: "신앙고백서, 대요리문답, 소요리문답, 정치형태, 예배모범 등 장로교회의 근간이 되는 5대 표준문서의 원리와 실제 고백을 수록했습니다.",
    gradient: "from-neutral-700 to-neutral-900",
  },
  {
    title: "웨스트민스터 신앙고백서 33가지 성경 핵심교리",
    year: "교리 공부 교재",
    publisher: "디다스코",
    description: "웨스트민스터 신앙고백서가 제시하는 33개 조항의 장로교 핵심 정체성과 조직신학 교리들을 대중적이고 명쾌한 성경 강해로 풀어냈습니다.",
    gradient: "from-stone-850 to-stone-950",
  },
  {
    title: "장로교회와 장로정치제도",
    year: "교회 제도서",
    publisher: "푸른나무",
    description: "성경이 증언하고 역사적 교회가 검증해 온 성경적인 교회 정치 질서인 '장로제도'의 유래와 원리, 현대 교회 적용법을 수록한 전문서적입니다.",
    gradient: "from-neutral-800 to-zinc-900",
  },
];

export default function PastorPage() {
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
            Pastor Profile
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-brand-navy dark:text-[#2C1D13]"
          >
            목사님 소개
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-brand-navy-light/80 dark:text-[#583F2F] font-light text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed"
          >
            바른 개혁 신학과 주님의 사랑으로 교회를 돌보시는 담임목사님을 소개합니다.
          </motion.p>
        </div>
      </section>

      {/* 2. Message and Photo */}
      <section className="py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          
          {/* Photo Placeholder card with profile info */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1 bg-white dark:bg-[#4A3527] rounded-3xl overflow-hidden border border-brand-gold/10 shadow-md sticky top-32"
          >
            <div className="h-[380px] bg-gradient-to-b from-brand-gold/10 to-brand-navy/60 dark:from-brand-gold/5 dark:to-black flex items-center justify-center relative border-b border-brand-gold/10">
              <div className="flex flex-col items-center text-center gap-2">
                <span className="text-4xl font-bold text-brand-navy dark:text-brand-grey">신 원 균</span>
                <span className="text-xs text-brand-gold tracking-widest font-semibold uppercase">Senior Pastor (Ph.D.)</span>
              </div>
            </div>
            
            <div className="p-8">
              <h3 className="text-xl font-bold text-brand-navy dark:text-brand-grey mb-6">신원균 담임목사</h3>
              
              <div className="flex flex-col gap-6 text-xs text-brand-navy-light/80 dark:text-brand-grey/80 leading-relaxed">
                <div>
                  <h4 className="text-brand-gold font-bold mb-2 tracking-wider">학력</h4>
                  <ul className="list-disc list-inside space-y-1 pl-1 font-light">
                    {BIO_ITEMS.education.map((edu) => <li key={edu}>{edu}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-brand-gold font-bold mb-2 tracking-wider">주요 경력</h4>
                  <ul className="list-disc list-inside space-y-1 pl-1 font-light">
                    {BIO_ITEMS.career.map((car) => <li key={car}>{car}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Greet message details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <span className="text-brand-gold text-sm font-semibold tracking-wider">Greeting</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey leading-tight">
              &ldquo;성경 중심의 정통 신앙 위에<br />바른 예배 공동체를 일구어 갑니다.&rdquo;
            </h2>
            <div className="h-1 w-12 bg-brand-gold"></div>
            
            <div className="text-brand-navy-light/80 dark:text-brand-grey/80 text-sm md:text-base leading-relaxed space-y-6 font-light">
              <p>
                사랑하는 교우 여러분, 그리고 분당한마음개혁교회 홈페이지를 방문해 주신 모든 예배자분들을 진심으로 환영합니다.
              </p>
              <p>
                우리 시대는 무수히 흘러가는 사조와 유행 속에서 절대적인 신앙의 기준을 찾기 힘든 시대를 지나고 있습니다. 이럴 때일수록 우리는 오직 하나님의 무오한 계시의 말씀인 &lsquo;성경&rsquo;으로 돌아가 신앙의 근간을 튼튼히 해야 합니다.
              </p>
              <p>
                분당한마음개혁교회는 정통 종교개혁자들의 정체성과 웨스트민스터 신앙고백 문서의 귀중한 가르침들을 온전히 보존하며, 바른 복음의 도리를 선포하고 가르치기 위해 정성을 다하고 있습니다.
              </p>
              <p>
                체계적인 교리교육을 바탕으로 이성주의와 신비주의에 흔들리지 않는 굳건한 성경적 삶을 세우며, 하나님의 뜻에 따르는 바르고 영광스러운 공예배를 함께 드리는 즐거움이 이곳에 있습니다.
              </p>
              <p>
                하나님의 은혜의 숲 안에서 함께 믿음을 배우고, 성숙해 나가는 아름다운 여정에 여러분을 동역자로 기쁘게 맞이하고자 합니다. 주님의 평화가 삶에 항상 깃드시길 기원합니다.
              </p>
            </div>
            
            <div className="mt-8 text-right">
              <p className="text-brand-navy-light/60 dark:text-brand-grey/60 text-xs">분당한마음개혁교회 담임목사</p>
              <p className="text-xl font-bold text-brand-navy dark:text-brand-grey mt-1">신원균 목사 드림</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. Publications Section */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Books</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-white mt-2">목사님 주요 저서</h2>
            <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BOOK_ITEMS.map((book, index) => (
              <motion.div
                key={book.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
                className="bg-brand-grey/30 dark:bg-[#4A3527] rounded-3xl border border-brand-gold/10 p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row gap-6 items-center group hover:border-brand-gold/30"
              >
                {/* Book Cover Cover with CSS Gradient */}
                <div className={`w-32 h-44 rounded-lg shadow-md bg-gradient-to-br ${book.gradient} flex-shrink-0 flex flex-col justify-between p-3 text-white border-l-4 border-white/20 select-none group-hover:scale-105 transition-transform duration-300`}>
                  <div className="flex flex-col gap-1">
                    <span className="text-[8px] tracking-widest uppercase text-white/50">REFORMED</span>
                    <h4 className="text-xs font-bold leading-tight line-clamp-3">{book.title}</h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] text-white/60 font-light">{book.publisher}</span>
                  </div>
                </div>

                {/* Book Details */}
                <div className="flex flex-col justify-between h-full w-full">
                  <div>
                    <span className="text-[10px] text-brand-gold font-semibold tracking-wider">{book.publisher}</span>
                    <h3 className="text-base font-bold text-brand-navy dark:text-brand-grey mt-1 mb-2 group-hover:text-brand-gold transition-colors line-clamp-2">
                      {book.title}
                    </h3>
                    <p className="text-brand-navy-light/80 dark:text-brand-grey/70 text-xs leading-relaxed line-clamp-4 font-light">
                      {book.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
