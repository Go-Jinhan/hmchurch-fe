"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  AlertTriangle,
  Sparkles,
  Cpu,
  ArrowUpRight
} from "lucide-react";
import AiNoticeModal from "../ozic/AiNoticeModal";

const NOTEBOOKS = [
  {
    title: "성경강해(구약)",
    desc: "구약 성경 39권 전체에 대한 신원균 목사님의 강해 설교 자막과 네이버 카페 글을 바탕으로 AI가 구약 성경 구절과 의미에 대해 명쾌하게 답변해 줍니다.",
    url: "https://notebooklm.google.com/notebook/53db2bb1-7bf7-4c9c-b17b-9c14f95f5f05",
    icon: <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-brand-gold group-hover:text-white dark:text-[#EAD0B9] dark:group-hover:text-[#1F140F] transition-colors duration-300" />,
    badge: "구약 전편 학습",
  },
  {
    title: "성경강해(신약)",
    desc: "신약 성경 27권 전체에 대한 신원균 목사님의 강해 설교 자막과 네이버 카페 글을 바탕으로 AI가 신약 성경 구절과 의미에 대해 명쾌하게 답변해 줍니다.",
    url: "https://notebooklm.google.com/notebook/1906c021-2f0e-4eee-bdee-d424e36d19ea",
    icon: <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-brand-gold group-hover:text-white dark:text-[#EAD0B9] dark:group-hover:text-[#1F140F] transition-colors duration-300" />,
    badge: "신약 전편 학습",
  },
  {
    title: "기독교 강요",
    desc: "존 칼빈의 기독교 강요 강의 자막과 카페 요약 자료를 바탕으로 AI가 기독교 강요의 원리 및 개혁주의 핵심 가치에 대해 명쾌하게 답변해 줍니다.",
    url: "https://notebooklm.google.com/notebook/1d4880d3-20dc-49c8-9da7-5eff5b35c59a",
    icon: <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-brand-gold group-hover:text-white dark:text-[#EAD0B9] dark:group-hover:text-[#1F140F] transition-colors duration-300" />,
    badge: "존 칼빈 명저",
  },
  {
    title: "교리문답 및 신조",
    desc: "웨스트민스터 신앙고백서와 하이델베르크 등 정통 교리문답 강해를 바탕으로 AI가 장로교 표준 신조와 교리에 대해 명쾌하게 답변해 줍니다.",
    url: "https://notebooklm.google.com/notebook/d04e63ef-8a23-49de-a655-a112c207b284",
    icon: <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-brand-gold group-hover:text-white dark:text-[#EAD0B9] dark:group-hover:text-[#1F140F] transition-colors duration-300" />,
    badge: "정통 교리 문답",
  },
  {
    title: "개혁주의(기타)",
    desc: "초대·중세 교회사 및 청교도 선배들의 신앙 역사, 시편 찬송, 그리고 실제 목회적 신앙 상담 자료를 바탕으로 AI가 다양한 신앙생활 고민에 대해 명쾌하게 답변해 줍니다.",
    url: "https://notebooklm.google.com/notebook/6f585385-87d9-4112-a74b-46f85d33dc16",
    icon: <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-brand-gold group-hover:text-white dark:text-[#EAD0B9] dark:group-hover:text-[#1F140F] transition-colors duration-300" />,
    badge: "개혁 신학 자료",
  },
  {
    title: "조직신학",
    desc: "기독교 7대 교리(성경론, 신론, 인간론, 기독론, 구원론, 교회론, 종말론) 핵심 강의와 조직신학 칼럼을 바탕으로 AI가 기독교의 체계적인 교리 전반에 대해 명쾌하게 답변해 줍니다.",
    url: "https://notebooklm.google.com/notebook/ebf5a88f-fba5-4482-816b-a0ff56c9282d",
    icon: <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-brand-gold group-hover:text-white dark:text-[#EAD0B9] dark:group-hover:text-[#1F140F] transition-colors duration-300" />,
    badge: "조직신학 교리",
  },
];

export default function NotebookLMSection() {
  const [isNoticeOpen, setIsNoticeOpen] = useState(false);

  const handleCardClick = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section 
      id="notebook-lm" 
      className="pt-36 pb-52 md:pt-48 md:pb-64 lg:pb-72 px-6 md:px-12 bg-gradient-to-b from-[#EDF2F9] via-[#E5ECF4] to-[#DBE4EE] dark:bg-gradient-to-b dark:from-[#090D16] dark:via-[#0F1626] dark:to-[#05070B] scroll-mt-28 relative overflow-hidden"
    >
      {/* ─── 상단 경계 페이드 블렌딩 ─── */}
      <div className="absolute top-0 left-0 w-full h-24 pointer-events-none z-20 bg-gradient-to-b from-[#EADFC9] to-transparent dark:from-[#20140D] dark:to-transparent" />
      <div className="absolute top-0 left-0 w-full h-[1px] z-20 bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      {/* ─── 하단 경계 페이드 블렌딩 ─── */}
      <div className="absolute bottom-0 left-0 w-full h-48 pointer-events-none z-20 bg-gradient-to-t from-[#D6AF8A] to-transparent dark:from-[#3F2C20] dark:to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] z-20 bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      {/* 오라 네온 효과 */}
      <div className="hidden sm:block absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-400/20 blur-[130px] dark:bg-blue-600/10 pointer-events-none" />
      <div className="hidden sm:block absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-brand-gold/25 blur-[150px] dark:bg-brand-gold/8 pointer-events-none" />
      <div className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full bg-purple-500/12 blur-[120px] dark:bg-purple-500/18 dark:blur-[140px] pointer-events-none" />
      
      <div className="sm:hidden absolute top-10 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-blue-400/10 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* 상단 타이틀 영역 - BooksSection과 100% 동일 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span
            data-glass
            style={{ "--glass-glow-rgb": "59, 130, 246" } as React.CSSProperties}
            className="relative inline-flex items-center gap-1.5 rounded-full border border-blue-400/50 bg-blue-500/10 backdrop-blur-none sm:backdrop-blur-md px-4 py-1.5 text-xs font-black tracking-wider text-blue-600 dark:text-blue-300 dark:bg-blue-500/10 shadow-inner overflow-hidden"
          >
            <Cpu className="h-3.5 w-3.5 animate-spin [animation-duration:8s]" />
            Gemini Notebook
          </span>
          
          <h2 className="text-3xl sm:text-4.5xl font-black mt-5 leading-tight tracking-tight text-center">
            <span className="bg-gradient-to-r from-brand-gold via-[#CBA583] to-[#8C603F] dark:from-[#F0D5C1] dark:via-brand-gold dark:to-[#BFA07A] bg-clip-text text-transparent">
              Gemini Notebook으로 질문하기
            </span>
          </h2>
          
          <div className="h-1 w-16 bg-gradient-to-r from-brand-gold to-blue-500 mx-auto mt-5 rounded-full" />
          
          <div className="text-brand-navy-light/95 dark:text-brand-grey/95 text-sm md:text-base mt-5 font-semibold max-w-2xl mx-auto leading-relaxed">
            본 서재는 분당한마음개혁교회 신원균 목사님의 유튜브 설교 자료와 네이버 카페 글을 바탕으로 학습하여, AI가 각 주제별로 답변을 해줍니다.
          </div>
        </motion.div>

        {/* ⚠️ 구글 로그인 필수 주의 문구 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mb-16 max-w-3xl"
        >
          <div data-glass className="relative group overflow-hidden rounded-2xl p-5 text-left border-2 border-brand-gold/55 bg-white/92 sm:bg-white/70 dark:bg-[#111827]/95 dark:sm:bg-[#111827]/80 backdrop-blur-none sm:backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.04)] dark:shadow-[0_15px_35px_rgba(0,0,0,0.4)]">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-brand-gold to-amber-500" />
            <div className="flex items-start gap-4">
              <div className="shrink-0 rounded-xl bg-brand-gold/15 p-2.5 animate-pulse dark:bg-brand-gold/10">
                <AlertTriangle className="h-5.5 w-5.5 text-brand-gold-dark dark:text-brand-gold" />
              </div>
              <div className="text-xs sm:text-sm">
                <strong className="text-brand-navy dark:text-white font-extrabold text-sm block mb-1">
                  ⚠️ 필수 권장사항: 구글(Google) 계정 로그인
                </strong>
                <span className="text-brand-navy-light/90 dark:text-brand-grey/90 leading-relaxed font-normal">
                  본 서재 서비스는 <strong>Google Gemini Notebook</strong>을 직접 활용합니다. 서비스를 정상적으로 탐색하고 AI와 자유롭게 채팅을 나누시려면 <strong>반드시 구글 계정 로그인이 필요합니다.</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setIsNoticeOpen(true)}
              className="cursor-pointer rounded-lg border-2 border-brand-burgundy bg-white/90 px-5 py-2.5 text-sm font-extrabold text-brand-burgundy transition-transform hover:scale-105 dark:bg-[#3A281C]/90 dark:text-brand-burgundy-light"
            >
              ⚠️ AI 사용 시 주의사항
            </button>
          </div>
        </motion.div>

        {/* 2열 고해상도 글래스모피즘 카드 그리드 - '목사님 주요 저서(BooksSection)'와 100% 완전히 동일한 애니메이션 구조 */}
        <div className="grid grid-cols-2 gap-3 sm:gap-8 md:grid-cols-2 lg:gap-10 max-w-6xl mx-auto">
          {NOTEBOOKS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="h-full"
            >
              <div
                onClick={() => handleCardClick(item.url)}
                data-glass className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-brand-gold/55 bg-white/95 sm:bg-white/75 p-4 text-left shadow-[0_8px_30px_rgb(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-2.5 hover:bg-white hover:border-brand-gold hover:shadow-[0_20px_50px_rgba(158,111,72,0.22)] sm:rounded-3xl sm:p-9 backdrop-blur-none sm:backdrop-blur-md dark:border-indigo-400/50 dark:bg-slate-800/95 dark:sm:bg-slate-800/90 dark:hover:bg-slate-700/90 dark:hover:border-indigo-300/80 dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.55)] cursor-pointer h-full"
              >
                {/* 뒷배경 네온 글로우 효과 */}
                <div className="absolute -inset-px bg-gradient-to-r from-brand-gold/0 via-brand-gold/0 to-brand-gold/0 group-hover:from-brand-gold/10 group-hover:via-blue-500/10 group-hover:to-purple-500/10 rounded-3xl transition-opacity duration-300 pointer-events-none -z-10" />

                <div>
                  {/* 헤더: 아이콘 + 뱃지 + 제목 */}
                  <div className="mb-3 flex flex-col gap-2 sm:mb-5 sm:gap-4">
                    <div className="flex items-center justify-between">
                      {/* 세련된 아이콘 박스 */}
                      <div className="relative rounded-xl bg-brand-gold/10 p-2 shadow-inner transition-colors duration-300 group-hover:bg-brand-gold sm:rounded-2xl sm:p-3 sm:data-glass backdrop-blur-none sm:backdrop-blur-md dark:bg-slate-700/60 group-hover:scale-105 sm:group-hover:scale-110">
                        {item.icon}
                        {/* 3D 글로시 LED 렌즈 인디케이터 */}
                        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center">
                          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/25 opacity-75 animate-ping dark:bg-emerald-400/40"></span>
                          <span className="relative flex h-3.5 w-3.5 rounded-full bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-700 dark:from-emerald-300 dark:via-emerald-500 dark:to-teal-800 shadow-md ring-1 ring-white dark:ring-slate-800 overflow-hidden" />
                        </span>
                      </div>

                      {/* AI 학습 완료 소형 태그 뱃지 */}
                      <span className="relative inline-flex items-center gap-0.5 rounded-full border border-brand-gold/55 bg-brand-gold/5 px-1.5 py-0.5 text-[8px] font-bold text-brand-gold transition-colors group-hover:bg-brand-gold/25 sm:gap-1 sm:px-2.5 sm:text-[10px] sm:data-glass backdrop-blur-none sm:backdrop-blur-md">
                        <Sparkles className="h-2.5 w-2.5 text-brand-gold sm:h-3 sm:w-3 animate-bounce" />
                        {item.badge}
                      </span>
                    </div>

                    {/* 카드 제목 */}
                    <h3 className="text-base font-extrabold tracking-tight text-brand-navy-light transition-colors duration-300 group-hover:text-[#2C1D13] sm:text-2xl dark:text-brand-grey dark:group-hover:text-[#FCFAF7]">
                      {item.title}
                    </h3>
                  </div>

                  {/* 본문 설명 */}
                  <p className="text-[11px] font-medium leading-relaxed text-brand-navy-light/70 transition-colors duration-300 group-hover:text-[#583F2F] sm:text-[13.5px] dark:text-brand-grey/70 dark:group-hover:text-[#DBCAB9]">
                    {item.desc}
                  </p>
                </div>

                {/* 하단 인터랙티브 컨트롤 영역 */}
                <div className="mt-4 flex items-center justify-between border-t border-brand-gold/15 pt-3 sm:mt-8 sm:pt-5 dark:border-slate-700/60">
                  <span className="hidden items-center gap-1 text-[10px] font-extrabold text-brand-navy-light/70 transition-colors group-hover:text-[#2C1D13] sm:flex sm:gap-1.5 sm:text-sm dark:text-brand-grey/70 dark:group-hover:text-[#FCFAF7]">
                    AI 서재 입장하기
                    <span className="text-xs font-bold text-brand-gold transition-transform duration-300 group-hover:translate-x-1.5 sm:text-sm">→</span>
                  </span>
                  
                  {/* 다크모드 우측 하단 버튼 */}
                  <span className="relative inline-flex w-full items-center justify-center gap-1 overflow-hidden rounded-lg bg-gradient-to-r from-brand-gold to-brand-gold-dark px-2 py-2 text-xs font-black text-white shadow-md transition-transform duration-300 group-hover:scale-[1.02] sm:w-auto sm:gap-1 sm:rounded-xl sm:px-3 sm:py-1.5 sm:text-xs sm:group-hover:scale-105 sm:data-glass dark:text-[#2C1D13]">
                    <span className="text-white sm:hidden dark:text-[#2C1D13]">AI 서재 입장하기</span>
                    <span className="hidden text-white sm:inline dark:text-[#2C1D13]">Gemini 대화</span>
                    <ArrowUpRight className="h-3 w-3 font-bold text-white sm:h-3.5 sm:w-3.5 dark:text-[#2C1D13]" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <AiNoticeModal isOpen={isNoticeOpen} onClose={() => setIsNoticeOpen(false)} />
    </section>
  );
}




