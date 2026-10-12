'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ExternalLink, Scroll, Book, Library, X, ChevronRight, Check } from 'lucide-react';
import { allDoctrinesList } from '@/data/doctrines';

type CategoryType = 'creed' | 'confession' | 'catechism' | null;

export default function AncientBookHub() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(null);

  const catechisms = allDoctrinesList.filter((d) => d.category === 'catechism');
  const creeds = allDoctrinesList.filter((d) => d.category === 'creed');
  const confessions = allDoctrinesList.filter((d) => d.category === 'confession');

  return (
    <div className="relative w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 md:py-12">
      {/* 
        ========================================================================
        1. THE GRAND OPEN BOOK (웅장한 펼쳐진 고서 프레임)
        ========================================================================
      */}
      <div className="relative rounded-[2rem] sm:rounded-[3rem] p-3 sm:p-6 md:p-8 bg-gradient-to-b from-[#3E2718] via-[#2F1C10] to-[#1F120A] shadow-[0_25px_60px_-15px_rgba(31,18,10,0.6),0_0_0_1px_rgba(214,175,138,0.3)]">
        {/* 가죽 바인더 외곽 스티칭 & 금박 테두리 효과 */}
        <div className="absolute inset-2 sm:inset-4 rounded-[1.6rem] sm:rounded-[2.6rem] border border-[#D6AF8A]/30 pointer-events-none" />

        {/* 펼쳐진 양피지 내지 (Parchment Paper Body) */}
        <div className="relative rounded-[1.4rem] sm:rounded-[2.3rem] overflow-hidden bg-[#FBF6EC] dark:bg-[#281A12] shadow-inner border border-[#D6AF8A]/40 min-h-[620px] md:min-h-[720px] flex flex-col justify-between">
          
          {/* 중앙 접지선 / 제본 홈 그라데이션 (Book Spine & Crease) */}
          <div
            aria-hidden
            className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-16 pointer-events-none bg-gradient-to-r from-transparent via-[#2C1D13]/12 to-transparent dark:via-black/40 z-10"
          />

          {/* 중앙 상단 금빛 북마크 리본 (Silk Ribbon Bookmark) */}
          <div
            aria-hidden
            className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
          >
            <div className="w-5 sm:w-6 h-28 sm:h-36 bg-gradient-to-b from-[#8C2424] via-[#A83232] to-[#731D1D] shadow-md relative">
              {/* 리본 꼬리 잘림 (Ribbon V-Cut) */}
              <div className="absolute bottom-0 inset-x-0 h-3 bg-[#FBF6EC] dark:bg-[#281A12] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" />
            </div>
            {/* 리본 위 금박 인장 */}
            <div className="w-7 h-7 -mt-24 rounded-full bg-gradient-to-tr from-[#9E6F48] to-[#EAD0B9] shadow-md flex items-center justify-center text-[10px] font-bold text-[#2C1D13] border border-white/40">
              ✝
            </div>
          </div>

          {/* 
            ========================================================================
            책 상단 헤더 (Book Header Page Title)
            ========================================================================
          */}
          <div className="pt-8 sm:pt-12 px-6 sm:px-12 text-center relative z-10 border-b border-[#D6AF8A]/25 pb-6">
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.25em] text-[#9E6F48] uppercase">
              Corpus Doctrinae Reformatae
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#2C1D13] dark:text-[#FAF5EF] mt-1 tracking-tight">
              개혁주의 표준문서 도서관
            </h2>
            <p className="text-xs sm:text-sm text-[#583F2F]/80 dark:text-[#DBCAB9]/80 font-serif mt-2 max-w-xl mx-auto leading-relaxed">
              성경의 진리를 지켜온 세 가지 거룩한 유산입니다. 열람하고자 하는 서책을 선택하세요.
            </p>
          </div>

          {/* 
            ========================================================================
            책 내부: 3대 시각적 오브젝트 배치 (Scroll / Tome / Library)
            ========================================================================
          */}
          <div className="p-6 sm:p-10 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8 items-stretch relative z-10 my-auto">

            {/* 
              ----------------------------------------------------------------------
              오브젝트 1: 고대 양장피 두루마리 (Ancient Parchment Scroll - 신경)
              ----------------------------------------------------------------------
            */}
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedCategory('creed')}
              className="cursor-pointer group flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-gradient-to-b from-[#F7EED8] to-[#EDE0C4] dark:from-[#3A261A] dark:to-[#301F15] border-2 border-[#C9A982]/60 shadow-[0_8px_20px_rgba(88,63,47,0.12)] relative overflow-hidden"
            >
              {/* 두루마리 롤러 상단/하단 장식 */}
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#6E472A] via-[#A8794E] to-[#6E472A] shadow-xs" />
              <div className="absolute bottom-0 inset-x-0 h-2 bg-gradient-to-r from-[#6E472A] via-[#A8794E] to-[#6E472A] shadow-xs" />

              {/* 양피지 롤러 손잡이 */}
              <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-[#A8794E] shadow-inner" />
              <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-[#A8794E] shadow-inner" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#7A5333]/15 text-[#7A5333] dark:text-[#EAD0B9] border border-[#7A5333]/30">
                    AD 2세기~5세기
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#8C2424] text-white flex items-center justify-center text-xs shadow-md font-serif border border-amber-200/50">
                    Seal
                  </div>
                </div>

                {/* 두루마리 아이콘 & 타이틀 */}
                <div className="flex items-center gap-2 mb-2">
                  <Scroll className="w-6 h-6 text-[#9E6F48] group-hover:rotate-6 transition-transform" />
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2C1D13] dark:text-[#FAF5EF]">
                    고대 보편 신경
                  </h3>
                </div>
                <p className="text-[11px] font-mono text-[#9E6F48] mb-3">Ancient Creeds</p>

                <p className="text-xs text-[#583F2F] dark:text-[#DBCAB9] leading-relaxed font-serif">
                  사도들의 신앙과 삼위일체·기독론의 정통 진리를 수호하기 위해 <strong>말려 있는 고대 두루마리(Scroll)</strong>에 기록된 초대교회 신앙고백입니다.
                </p>

                <div className="mt-4 pt-3 border-t border-[#9E6F48]/20 flex flex-wrap gap-1.5">
                  <span className="text-[11px] px-2 py-0.5 rounded bg-white/70 dark:bg-[#2C1D13]/60 text-[#2C1D13] dark:text-white font-medium">
                    📜 사도신경
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-white/70 dark:bg-[#2C1D13]/60 text-[#2C1D13] dark:text-white font-medium">
                    📜 니케아 신경
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-3 flex items-center justify-between text-xs font-bold text-[#7A5333] dark:text-[#EAD0B9] group-hover:translate-x-1 transition-transform">
                <span>두루마리 펼치기</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>


            {/* 
              ----------------------------------------------------------------------
              오브젝트 2: 단권 가죽 양장본 책 (Single Leather-bound Tome - 신앙고백서)
              ----------------------------------------------------------------------
            */}
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedCategory('confession')}
              className="cursor-pointer group flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-gradient-to-b from-[#4A3222] via-[#382315] to-[#2B1A0E] text-[#FCFAF7] border-2 border-[#D6AF8A]/60 shadow-[0_12px_28px_rgba(31,18,10,0.3)] relative overflow-hidden"
            >
              {/* 책 등 엠보싱 띠 라인 (Book Spine Ridges) */}
              <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-black/40 to-transparent border-r border-[#D6AF8A]/30" />
              <div className="absolute top-8 left-0 right-0 h-px bg-[#D6AF8A]/30" />
              <div className="absolute bottom-8 left-0 right-0 h-px bg-[#D6AF8A]/30" />

              <div>
                <div className="flex items-center justify-between mb-4 pl-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#D6AF8A]/20 text-[#EAD0B9] border border-[#D6AF8A]/30">
                    AD 1646년 단권
                  </span>
                  <span className="text-[11px] font-serif tracking-widest text-[#EAD0B9]/80">
                    VOLUME I
                  </span>
                </div>

                <div className="pl-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Book className="w-6 h-6 text-[#EAD0B9] group-hover:rotate-6 transition-transform" />
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
                      개혁주의 신앙고백서
                    </h3>
                  </div>
                  <p className="text-[11px] font-mono text-[#D6AF8A] mb-3">Confessions of Faith</p>

                  <p className="text-xs text-[#E5D7C7] leading-relaxed font-serif">
                    성경 66권 전체 교리를 33장에 걸쳐 논리 정연하게 묶은 <strong>묵직한 가죽 양장본 단권(Hardcover Tome)</strong>입니다.
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#D6AF8A]/20 space-y-1.5">
                    <div className="text-[11px] flex items-center justify-between text-[#EAD0B9] font-medium">
                      <span>📕 웨스트민스터 신앙고백서</span>
                      <span className="text-[10px] opacity-75">33장 전체</span>
                    </div>
                    <div className="text-[10px] text-[#D6AF8A]/70">
                      신원균 목사님 강해 설교 134편 매핑
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3 pl-2 flex items-center justify-between text-xs font-bold text-[#EAD0B9] group-hover:translate-x-1 transition-transform">
                <span>책장 열기 (33장 탐색)</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>


            {/* 
              ----------------------------------------------------------------------
              오브젝트 3: 다권 서적 전집 (Multi-volume Library / Stack - 교리문답)
              ----------------------------------------------------------------------
            */}
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedCategory('catechism')}
              className="cursor-pointer group flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-gradient-to-b from-[#F2E7D0] to-[#E5D5BA] dark:from-[#352115] dark:to-[#2B1A0E] border-2 border-[#BFA07A]/60 shadow-[0_8px_20px_rgba(88,63,47,0.12)] relative overflow-hidden"
            >
              {/* 다권 서가 책등 효과 (Book Stacks / Shelves effect) */}
              <div className="absolute top-2 right-2 flex gap-1">
                <div className="w-2 h-7 rounded-xs bg-[#583F2F] shadow-xs" />
                <div className="w-2.5 h-8 rounded-xs bg-[#8C2424] shadow-xs" />
                <div className="w-2 h-7 rounded-xs bg-[#24422A] shadow-xs" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#7A5333]/15 text-[#7A5333] dark:text-[#EAD0B9] border border-[#7A5333]/30">
                    문답집 전집 서가
                  </span>
                  <span className="text-[11px] font-mono text-[#7A5333] dark:text-[#EAD0B9]">
                    107문 · 129문
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <Library className="w-6 h-6 text-[#9E6F48] group-hover:rotate-6 transition-transform" />
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2C1D13] dark:text-[#FAF5EF]">
                    개혁주의 교리문답
                  </h3>
                </div>
                <p className="text-[11px] font-mono text-[#9E6F48] mb-3">Reformed Catechisms</p>

                <p className="text-xs text-[#583F2F] dark:text-[#DBCAB9] leading-relaxed font-serif">
                  성도와 자녀를 가르치기 위해 질문과 답변으로 엮인 <strong>여러 권의 교리문답 전집 서가(Multi-volume Set)</strong>입니다.
                </p>

                <div className="mt-4 pt-3 border-t border-[#9E6F48]/20 space-y-1.5">
                  <div className="text-[11px] flex items-center justify-between text-[#2C1D13] dark:text-white font-medium">
                    <span>📚 웨스트민스터 소요리문답</span>
                    <span className="text-[10px] text-[#7A5333] dark:text-[#EAD0B9]">107문</span>
                  </div>
                  <div className="text-[11px] flex items-center justify-between text-[#2C1D13] dark:text-white font-medium">
                    <span>📚 하이델베르크 요리문답</span>
                    <span className="text-[10px] text-[#7A5333] dark:text-[#EAD0B9]">52주 129문</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3 flex items-center justify-between text-xs font-bold text-[#7A5333] dark:text-[#EAD0B9] group-hover:translate-x-1 transition-transform">
                <span>서가 열람 (암송 모드 지원)</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>

          </div>

          {/* 
            ========================================================================
            책 하단 페이지 마커 (Book Footer Page Number)
            ========================================================================
          */}
          <div className="pb-6 sm:pb-8 px-6 text-center text-xs text-[#9E6F48] font-serif border-t border-[#D6AF8A]/25 pt-4">
            — Soli Deo Gloria · 분당한마음개혁교회 —
          </div>
        </div>
      </div>


      {/* 
        ========================================================================
        모달 / 서브 드로어: 클릭 시 해당 종류의 상세 목록이 펼쳐지는 인터랙션
        ========================================================================
      */}
      <AnimatePresence>
        {selectedCategory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl rounded-3xl bg-[#FAF5ED] dark:bg-[#2A1B12] border-2 border-[#D6AF8A] shadow-2xl p-6 sm:p-8 text-[#2C1D13] dark:text-white overflow-hidden"
            >
              {/* 닫기 버튼 */}
              <button
                onClick={() => setSelectedCategory(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#D6AF8A]/20 transition text-[#7A5333] dark:text-[#EAD0B9]"
              >
                <X className="w-5 h-5" />
              </button>

              {/* 1. 두루마리 신경 모달 */}
              {selectedCategory === 'creed' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-[#D6AF8A]/30 pb-4">
                    <Scroll className="w-7 h-7 text-[#9E6F48]" />
                    <div>
                      <h3 className="text-xl font-serif font-bold text-[#2C1D13] dark:text-white">
                        고대 보편 신경 두루마리
                      </h3>
                      <p className="text-xs text-[#7A5333] dark:text-[#DBCAB9]">
                        열람하실 신경 두루마리를 선택하세요.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {creeds.map((creed) => (
                      <Link
                        key={creed.slug}
                        href={`/doctrines/creeds/${creed.slug}`}
                        className="p-4 rounded-2xl bg-white/80 dark:bg-[#3F2C20]/80 border border-[#D6AF8A]/40 hover:border-[#9E6F48] hover:shadow-md transition flex items-center justify-between group block"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#D6AF8A]/20 text-[#7A5333] dark:text-[#EAD0B9]">
                              {creed.year}
                            </span>
                            <h4 className="font-bold text-base text-[#2C1D13] dark:text-white group-hover:text-[#9E6F48] transition">
                              {creed.title}
                            </h4>
                          </div>
                          <p className="text-xs text-[#583F2F] dark:text-[#DBCAB9] line-clamp-1">
                            {creed.shortDescription}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#9E6F48] group-hover:translate-x-1 transition-transform shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. 신앙고백서 모달 */}
              {selectedCategory === 'confession' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-[#D6AF8A]/30 pb-4">
                    <Book className="w-7 h-7 text-[#9E6F48]" />
                    <div>
                      <h3 className="text-xl font-serif font-bold text-[#2C1D13] dark:text-white">
                        개혁주의 신앙고백서 양장본
                      </h3>
                      <p className="text-xs text-[#7A5333] dark:text-[#DBCAB9]">
                        33장 전체 서술문 및 목차 탐색기로 이동합니다.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {confessions.map((conf) => (
                      <Link
                        key={conf.slug}
                        href={`/doctrines/confessions/${conf.slug}`}
                        className="p-5 rounded-2xl bg-white/80 dark:bg-[#3F2C20]/80 border border-[#D6AF8A]/40 hover:border-[#9E6F48] hover:shadow-md transition flex items-center justify-between group block"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#D6AF8A]/20 text-[#7A5333] dark:text-[#EAD0B9]">
                              {conf.year}
                            </span>
                            <h4 className="font-bold text-base text-[#2C1D13] dark:text-white group-hover:text-[#9E6F48] transition">
                              {conf.title} (33장)
                            </h4>
                          </div>
                          <p className="text-xs text-[#583F2F] dark:text-[#DBCAB9] line-clamp-2 mt-1">
                            {conf.shortDescription}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#9E6F48] group-hover:translate-x-1 transition-transform shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. 교리문답 전집 모달 */}
              {selectedCategory === 'catechism' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-[#D6AF8A]/30 pb-4">
                    <Library className="w-7 h-7 text-[#9E6F48]" />
                    <div>
                      <h3 className="text-xl font-serif font-bold text-[#2C1D13] dark:text-white">
                        개혁주의 교리문답 서가
                      </h3>
                      <p className="text-xs text-[#7A5333] dark:text-[#DBCAB9]">
                        학습하실 교리문답 책을 꺼내어 확인하세요.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {catechisms.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/doctrines/catechisms/${cat.slug}`}
                        className="p-4 rounded-2xl bg-white/80 dark:bg-[#3F2C20]/80 border border-[#D6AF8A]/40 hover:border-[#9E6F48] hover:shadow-md transition flex items-center justify-between group block"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#D6AF8A]/20 text-[#7A5333] dark:text-[#EAD0B9]">
                              {cat.year}
                            </span>
                            <h4 className="font-bold text-base text-[#2C1D13] dark:text-white group-hover:text-[#9E6F48] transition">
                              {cat.title}
                            </h4>
                          </div>
                          <p className="text-xs text-[#583F2F] dark:text-[#DBCAB9] line-clamp-1">
                            {cat.shortDescription}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#9E6F48] group-hover:translate-x-1 transition-transform shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
