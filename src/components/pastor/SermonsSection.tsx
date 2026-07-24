"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import SectionFade from "@/components/common/SectionFade";

const PLAYLISTS = [
  { title: "주일 오전설교 말씀", id: "PLF06YeqU21uiNlujh7f3ItA37w2v93rS7", vid: "wrLz5_eSr14", cat: "주일예배", desc: "매주 선포되는 주일 오전 예배 설교 모음입니다. 오직 성경을 중심으로 참된 복음을 전합니다." },
  { title: "주일 오후설교 풀영상", id: "PLF06YeqU21uiGNRdk2mOPgdml8PsdZpWz", vid: "7_1-09KwBTY", cat: "주일예배", desc: "오후 예배 시간에 함께 나누는 깊이 있는 말씀 강해와 은혜의 시간입니다." },
  { title: "주일 오전예배 풀영상", id: "PLF06YeqU21ujKLsYYL93AzEb9WTXXWGI5", vid: "KGILo52KUSE", cat: "주일예배", desc: "예배의 모든 순서가 포함된 주일 오전 예배 실황 풀영상입니다." },
  { title: "웨스트민스터 신앙고백서", id: "PLF06YeqU21ugkBktPybqP8gGjIncwpyYS", vid: "fJaFHQ0agqw", cat: "교리강해", desc: "개혁주의 신앙의 표준 문서인 웨스트민스터 신앙고백서 교리 강해입니다." },
  { title: "하이델베르크 교리문답", id: "PLF06YeqU21uikZabs_4q8gSJHeYc7VC0I", vid: "-yc8oIoRRk8", cat: "교리강해", desc: "우리의 유일한 위로가 되시는 예수 그리스도를 배우는 하이델베르크 요리문답 강해입니다." },
  { title: "제네바 교리문답", id: "PLF06YeqU21uhGWi5y9ZC2nba5nCSUUB32", vid: "oQ3KyobKAbs", cat: "교리강해", desc: "칼빈이 작성한 제네바 교리문답을 통해 참된 신앙의 원리를 배우는 시간입니다." },
  { title: "도르트신조", id: "PLF06YeqU21ujFubTgLXmy-AUEWm1E1cTb", vid: "VGMn7_h4Uks", cat: "교리강해", desc: "구원의 은혜와 칼빈주의 5대 교리를 확립하는 도르트 신조 심층 강해입니다." },
  { title: "소요리문답", id: "PLF06YeqU21uiVmemT6_IWv2eNuhXTzdEr", vid: "sEnEP4GqJhU", cat: "교리강해", desc: "신앙의 뼈대를 튼튼히 세우는 웨스트민스터 소요리문답 해설입니다." },
  { title: "기독교 7대교리", id: "PLF06YeqU21ujGV5om8VTG_9ult4yyGJav", vid: "Bt5ozdJeagE", cat: "교리강해", desc: "기독교인이 반드시 알아야 할 7가지 핵심 교리를 알기 쉽게 정리한 강좌입니다." },
  { title: "기독교강요 상권", id: "PLF06YeqU21ujKoX2e_Wpfre_QnLlDwCfo", vid: "mhLicePCL18", cat: "특별강좌", desc: "칼빈의 기독교 강요 제1권, 창조주 하나님에 대한 지식을 다룹니다." },
  { title: "기독교 강요 (중)권", id: "PLF06YeqU21ujdThG2aq3RzCTxinek5Fti", vid: "RgXIhVH81KA", cat: "특별강좌", desc: "기독교 강요 제2권과 3권, 구속주 그리스도와 성령의 은혜를 깊이 묵상합니다." },
  { title: "기독교 강요 (하)권", id: "PLF06YeqU21ug8sAeLlAZqCDoO4I7qGM0G", vid: "xGyPXvyt8xE", cat: "특별강좌", desc: "기독교 강요 제4권, 교회와 성례에 대한 참된 이해를 돕는 강좌입니다." },
  { title: "기독교강요 하권", id: "PLF06YeqU21ugln-cDpGh0yvpvioruj98E", vid: "iszfRLUqUG8", cat: "특별강좌", desc: "교회의 본질과 성례, 국가 통치에 대한 기독교 강요의 가르침을 나눕니다." },
  { title: "구약성경 강해", id: "PLF06YeqU21ugaxWUVkeaHBhsl62jh9xUt", vid: "uQ2CO24vWGM", cat: "성경강해", desc: "구약 성경의 역사와 예언을 구속사적 관점에서 조명하는 연속 강해입니다." },
  { title: "수요성경 구약강해", id: "PLF06YeqU21ugAAfZlXvGUQMwF693gx7M9", vid: "K21Dzw8Ayfo", cat: "성경강해", desc: "수요 예배 시간에 진행되는 구약 성경 각 권의 심도 있는 강해 말씀입니다." },
  { title: "신약성경 읽기", id: "PLF06YeqU21uhlHLVNKnlDciFgsnWx_mAR", vid: "ewhMN85MQT4", cat: "성경강해", desc: "신약 성경을 차례대로 읽으며 예수 그리스도의 생애와 서신서의 교훈을 나눕니다." },
  { title: "개혁신앙특강", id: "PLF06YeqU21uh9zRbD23AGX4T6OF2wiEif", vid: "FAQwfSXfkD8", cat: "특별세미나", desc: "바른 신학과 신앙을 정립하기 위해 마련된 개혁파 신학 특별 세미나입니다." },
  { title: "개혁신앙 Q&A", id: "PLF06YeqU21ugsHst5_x6tNr9LwFqOy1R1", vid: "ZrAdvJhG-28", cat: "특별세미나", desc: "신앙 생활 중 마주하는 다양한 질문들에 대해 성경적이고 개혁파적인 해답을 제시합니다." },
  { title: "웨스트민스터 신학회", id: "PLF06YeqU21ugkBNM5HTz2ntDwpOOUTM7v", vid: "ItDzPPCeHG4", cat: "학술세미나", desc: "웨스트민스터 신학회에서 발표된 깊이 있는 학술 논문과 신학 세미나 영상입니다." },
  { title: "새신자 성경공부", id: "PLF06YeqU21uirvvsv9k0eG-yJJEOC8fGf", vid: "UGXeA6NyUVA", cat: "기초양육", desc: "교회에 처음 오신 분들을 위해 기독교 신앙의 기초와 교리를 안내하는 과정입니다." },
];

const SERMON_CATEGORIES = ["전체", "주일예배", "교리강해", "성경강해", "특별강좌", "특별세미나", "학술세미나", "기초양육"];

export default function SermonsSection() {
  const [sermonCategory, setSermonCategory] = useState("전체");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const handleCategoryChange = (category: string) => {
    setSermonCategory(category);
    setExpandedIds({});
  };

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredPlaylists = PLAYLISTS.filter(
    (p) => sermonCategory === "전체" || p.cat === sermonCategory
  );

  return (
    <section id="sermons" className="relative py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#20140D] scroll-mt-28">
      <SectionFade light="234 223 201" dark="32 20 13" position="top" />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Sermons</span>
          <h2 className="text-3xl font-bold text-brand-navy dark:text-white mt-2">목사님 설교 시리즈</h2>
          <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
          <p className="text-brand-navy-light/80 dark:text-brand-grey/80 text-sm md:text-base mt-4 font-light">
            바른 개혁 신학과 성경 중심의 핵심 메시지를 만나보세요.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-10"
        >
          {SERMON_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              data-glass="sm"
              className={`relative overflow-hidden cursor-pointer px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                sermonCategory === category
                  ? "bg-brand-gold text-white dark:text-[#38261B] shadow-sm border border-brand-gold/60"
                  : "bg-white/45 backdrop-blur-md border border-white/50 ring-1 ring-inset ring-white/30 text-brand-navy-light hover:bg-white/70 dark:bg-white/10 dark:border-white/12 dark:ring-white/8 dark:text-brand-grey dark:hover:bg-white/[0.16]"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Playlists Grid Outer Wrapper (Handles border-radius masking & Inset shadow) */}
        <div data-glass className="relative w-full rounded-3xl bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] overflow-hidden">
          {/* Inner Scrollable Container (모바일은 2줄 높이인 h-[460px], 데스크톱은 2줄 높이인 lg:h-[780px]로 고정) */}
          <div className="w-full h-[460px] sm:h-[500px] lg:h-[780px] overflow-y-auto px-4 md:px-8 custom-scrollbar">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-8 sm:gap-y-12 w-full pt-6 pb-8 sm:pt-10 sm:pb-12">
              {filteredPlaylists.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                  className="group h-full"
                >
                  <a
                    href={`https://www.youtube.com/playlist?list=${item.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-glass className="relative flex flex-col gap-2.5 sm:gap-4 bg-white dark:bg-[#1E130B] backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-brand-gold/40 ring-1 ring-inset ring-brand-gold/35 dark:ring-brand-gold/25 shadow-[0_4px_16px_rgba(88,63,47,0.1)] dark:shadow-[0_8px_25px_rgba(0,0,0,0.5)] p-2.5 sm:p-4 rounded-2xl sm:rounded-3xl hover:border-brand-gold/80 dark:hover:border-brand-gold/80 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full justify-between"
                  >
                    <div className="flex flex-col gap-2.5 sm:gap-4 min-w-0">
                      {/* Thumbnail Image */}
                      <div className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-brand-grey dark:bg-[#20140D] flex-shrink-0 border border-brand-gold/5 shadow-sm">
                        <Image
                          src={`https://img.youtube.com/vi/${item.vid}/hqdefault.jpg`}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-102"
                        />
                        <div className="absolute inset-0 bg-brand-navy/30 dark:bg-brand-navy/55 flex items-center justify-center group-hover:bg-brand-navy/20 dark:group-hover:bg-brand-navy/35 transition-colors z-10">
                          <PlayCircle className="w-8 h-8 sm:w-12 sm:h-12 text-brand-gold/90 group-hover:text-brand-gold group-hover:scale-110 transition-transform duration-300 drop-shadow-md" />
                        </div>
                      </div>
                      {/* Details */}
                      <div className="flex flex-col px-0.5 min-w-0">
                        {/* 데스크톱: 뱃지와 타이틀 한 줄 / 모바일: 타이틀 전체 표시 */}
                        <div className="flex items-start sm:items-center gap-1.5 min-w-0 w-full flex-col sm:flex-row">
                          <span className="hidden sm:inline-flex shrink-0 px-1.5 py-0.5 bg-brand-gold/15 dark:bg-[#EAD0B9]/15 border border-brand-gold/35 dark:border-[#EAD0B9]/30 text-brand-gold dark:text-[#EAD0B9] text-[9.5px] font-bold rounded tracking-wider">
                            {item.cat}
                          </span>
                          <h4 className="text-[12px] sm:text-[14px] md:text-[15px] font-bold text-brand-navy dark:text-brand-grey group-hover:text-brand-gold transition-colors leading-snug sm:leading-none sm:truncate break-keep min-w-0 flex-1">
                            {item.title}
                          </h4>
                        </div>
                        {/* 상세설명 접이식 토글 */}
                        <div className="mt-1.5 min-w-0 text-left">
                          <p
                            className={`text-[10px] sm:text-[12.5px] text-brand-navy-light/80 dark:text-brand-grey/70 leading-relaxed font-light ${
                              expandedIds[item.id] ? "block whitespace-pre-wrap" : "line-clamp-2"
                            }`}
                          >
                            {item.desc}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => toggleExpand(item.id, e)}
                            className="mt-1 inline-block text-[9px] sm:text-[11px] font-bold text-brand-gold hover:underline cursor-pointer focus:outline-none"
                          >
                            {expandedIds[item.id] ? "접기" : "자세히 보기"}
                          </button>
                        </div>
                      </div>
                    </div>
                    {/* 하단 재생목록 링크 영역 */}
                    <div className="flex items-center justify-between mt-2.5 sm:mt-4">
                      <span className="text-[10px] sm:text-xs text-brand-navy-light/60 dark:text-brand-grey/50 font-mono flex items-center gap-1 group-hover:text-brand-navy dark:group-hover:text-white transition-colors">
                        재생목록 보기 <span className="text-brand-gold">→</span>
                      </span>
                      {/* 모바일에서 제목 대신 하단으로 이동한 뱃지 */}
                      <span className="sm:hidden shrink-0 px-1.5 py-0.5 bg-brand-gold/15 dark:bg-[#EAD0B9]/15 border border-brand-gold/35 dark:border-[#EAD0B9]/30 text-brand-gold dark:text-[#EAD0B9] text-[8.5px] font-bold rounded tracking-wider">
                        {item.cat}
                      </span>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
