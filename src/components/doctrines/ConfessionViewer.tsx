'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ConfessionDocument } from '@/data/doctrines/types';
import DoctrineToolbar, { FontSizeLevel } from './DoctrineToolbar';
import PageHeader from '@/components/common/PageHeader';
import { ChevronRight, ArrowLeft, BookOpen, ExternalLink, Copy, Check, ChevronDown, ChevronUp, Sparkles, List } from 'lucide-react';

interface ConfessionViewerProps {
  document: ConfessionDocument;
}

export default function ConfessionViewer({ document }: ConfessionViewerProps) {
  const [fontSize, setFontSize] = useState<FontSizeLevel>('md');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChapterNumber, setSelectedChapterNumber] = useState<number | null>(null);
  const [copiedArticleId, setCopiedArticleId] = useState<string | null>(null);
  const [expandedProofs, setExpandedProofs] = useState<Record<string, boolean>>({});

  const articleTextSizeMap: Record<FontSizeLevel, string> = {
    sm: 'text-sm sm:text-base leading-relaxed',
    md: 'text-base sm:text-lg leading-relaxed',
    lg: 'text-lg sm:text-xl leading-relaxed',
    xl: 'text-xl sm:text-2xl leading-relaxed',
  };

  // 검색 필터링
  const filteredChapters = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      if (selectedChapterNumber !== null) {
        return document.chapters.filter((c) => c.chapterNumber === selectedChapterNumber);
      }
      return document.chapters;
    }

    // 장 번호 검색 (예: "1장", "제 3장")
    const matchChapter = query.match(/(\d+)\s*장/);
    const targetChapter = matchChapter ? parseInt(matchChapter[1], 10) : null;

    return document.chapters
      .map((chap) => {
        if (targetChapter !== null && chap.chapterNumber === targetChapter) {
          return chap;
        }

        const titleMatch = chap.chapterTitle.toLowerCase().includes(query);
        const filteredArticles = chap.articles.filter((art) => {
          const contentMatch = art.content.toLowerCase().includes(query);
          const proofMatch = art.proofTexts?.some((p) => p.verse.toLowerCase().includes(query));
          return contentMatch || proofMatch;
        });

        if (titleMatch) return chap;
        if (filteredArticles.length > 0) {
          return {
            ...chap,
            articles: filteredArticles,
          };
        }
        return null;
      })
      .filter((chap): chap is typeof document.chapters[0] => chap !== null);
  }, [document.chapters, searchQuery, selectedChapterNumber]);

  const handleCopy = async (chapNumber: number, artNumber: number, content: string) => {
    const copyId = `${chapNumber}-${artNumber}`;
    const textToCopy = `[${document.title} 제 ${chapNumber}장 ${artNumber}항]\n\n${content}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedArticleId(copyId);
      setTimeout(() => setCopiedArticleId(null), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const toggleProof = (id: string) => {
    setExpandedProofs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28 pb-32">
      {/* 1. Page Header (교회 시그니처 배너) */}
      <PageHeader
        label={`CONFESSION OF FAITH · ${document.year}`}
        title={document.title}
        subtitle={document.shortDescription}
      />

      {/* 브레드크럼 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="flex items-center gap-2 text-xs text-brand-navy-light/70 dark:text-brand-grey/70">
          <Link href="/doctrines" className="hover:text-brand-gold flex items-center gap-1 transition">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>교리 학습 허브</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brand-gold/60" />
          <span>개혁주의 신앙고백서</span>
          <ChevronRight className="w-3.5 h-3.5 text-brand-gold/60" />
          <span className="font-bold text-brand-navy dark:text-brand-beige">{document.title}</span>
        </div>
      </div>

      {/* 2. 조작 툴바 (스티키) */}
      <DoctrineToolbar
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isCatechism={false}
      />

      {/* 3. 메인 콘텐츠: 좌측 목차 사이드바 + 우측 본문 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 md:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 좌측 사이드바: 33장 전체 목차 (데스크톱 Sticky) */}
          <aside className="lg:col-span-4 xl:col-span-3 sticky top-[150px] hidden lg:block max-h-[calc(100vh-180px)] overflow-y-auto pr-2 scrollbar-thin">
            <div
              data-glass
              className="p-5 rounded-2xl bg-white/80 dark:bg-[#3F2C20]/80 border border-brand-gold/30 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-brand-gold/20">
                <span className="text-xs font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1.5">
                  <List className="w-4 h-4" />
                  <span>전체 33장 목차</span>
                </span>
                {selectedChapterNumber !== null && (
                  <button
                    onClick={() => setSelectedChapterNumber(null)}
                    className="text-[11px] font-bold text-brand-gold hover:underline"
                  >
                    전체 보기
                  </button>
                )}
              </div>

              <nav className="flex flex-col gap-1">
                {document.chapters.map((chap) => {
                  const isSelected = selectedChapterNumber === chap.chapterNumber;
                  return (
                    <button
                      key={chap.chapterNumber}
                      onClick={() => {
                        setSelectedChapterNumber(chap.chapterNumber);
                        const el = typeof window !== 'undefined' ? window.document.getElementById(`chapter-${chap.chapterNumber}`) : null;
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`text-left px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center justify-between ${
                        isSelected
                          ? 'bg-brand-gold text-white font-bold shadow-xs'
                          : 'text-brand-navy-light dark:text-brand-grey hover:bg-brand-gold/15 hover:text-brand-navy'
                      }`}
                    >
                      <span className="truncate">{chap.chapterTitle}</span>
                      <span className="text-[10px] opacity-70 ml-1 shrink-0">
                        {chap.articles.length}항
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* 모바일 장 선택 칩 (가로 스크롤) */}
          <div className="lg:hidden col-span-1 overflow-x-auto scrollbar-none pb-2">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setSelectedChapterNumber(null)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition shadow-xs ${
                  selectedChapterNumber === null
                    ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy'
                    : 'bg-white/70 dark:bg-[#3F2C20]/70 text-brand-navy dark:text-brand-grey border border-brand-gold/25'
                }`}
              >
                전체 (33장)
              </button>
              {document.chapters.map((chap) => (
                <button
                  key={chap.chapterNumber}
                  onClick={() => setSelectedChapterNumber(chap.chapterNumber)}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold transition shadow-xs ${
                    selectedChapterNumber === chap.chapterNumber
                      ? 'bg-brand-gold text-white font-bold'
                      : 'bg-white/70 dark:bg-[#3F2C20]/70 text-brand-navy dark:text-brand-grey border border-brand-gold/25'
                  }`}
                >
                  제 {chap.chapterNumber}장
                </button>
              ))}
            </div>
          </div>

          {/* 우측 본문 영역 */}
          <main className="lg:col-span-8 xl:col-span-9 space-y-16 md:space-y-20">
            {filteredChapters.length === 0 ? (
              <div
                data-glass
                className="py-24 text-center rounded-3xl border border-brand-gold/30 bg-white/80 dark:bg-[#3F2C20]/80 p-8"
              >
                <p className="text-brand-gold font-bold text-lg mb-2">일치하는 조항이 없습니다.</p>
                <p className="text-brand-navy-light dark:text-brand-grey text-sm">
                  다른 키워드나 장 번호로 다시 검색해 보세요.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedChapterNumber(null);
                  }}
                  className="mt-6 px-5 py-2.5 text-xs font-bold rounded-full bg-brand-navy text-white hover:bg-brand-gold dark:bg-brand-gold dark:text-brand-navy transition shadow-md"
                >
                  전체 신앙고백서 보기
                </button>
              </div>
            ) : (
              filteredChapters.map((chap) => {
                const cafeSearchKeyword = encodeURIComponent(`웨스트민스터 신앙고백서 제${chap.chapterNumber}장`);
                const cafeLectureUrl = `https://cafe.naver.com/ArticleSearchList.nhn?search.clubid=20815469&search.searchdate=all&search.query=${cafeSearchKeyword}`;

                return (
                  <section
                    key={chap.chapterNumber}
                    id={`chapter-${chap.chapterNumber}`}
                    className="scroll-mt-36 space-y-6"
                  >
                    {/* 챕터 타이틀 & 목사님 강해 링크 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-brand-gold/30">
                      <div>
                        <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                          Chapter {chap.chapterNumber}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-brand-navy dark:text-brand-beige mt-0.5">
                          {chap.chapterTitle}
                        </h2>
                      </div>

                      <a
                        href={cafeLectureUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-brand-navy-light hover:bg-brand-gold dark:bg-brand-gold dark:text-brand-navy dark:hover:bg-brand-gold-dark dark:hover:text-white transition shadow-xs self-start sm:self-auto"
                        title="신원균 목사님의 해당 장 상세 강해 설교 보기"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>제 {chap.chapterNumber}장 목사님 강해</span>
                        <ExternalLink className="w-3 h-3 opacity-80" />
                      </a>
                    </div>

                    {/* 조항(Article) 목록 */}
                    <div className="space-y-5">
                      {chap.articles.map((art) => {
                        const artId = `${chap.chapterNumber}-${art.articleNumber}`;
                        const isCopied = copiedArticleId === artId;
                        const isProofOpen = !!expandedProofs[artId];

                        return (
                          <div
                            key={art.articleNumber}
                            data-glass
                            className="p-6 sm:p-8 rounded-2xl md:rounded-3xl bg-white/85 dark:bg-[#3F2C20]/80 border border-brand-gold/30 shadow-sm space-y-4 group hover:border-brand-gold/50 transition-all"
                          >
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-brand-gold/15 text-brand-gold-dark dark:text-brand-gold border border-brand-gold/30">
                                제 {art.articleNumber}항
                              </span>

                              <button
                                onClick={() => handleCopy(chap.chapterNumber, art.articleNumber, art.content)}
                                className="p-1.5 text-brand-navy-light/60 hover:text-brand-navy dark:text-brand-grey/60 dark:hover:text-white rounded-lg hover:bg-brand-gold/15 transition"
                                title="조항 내용 복사"
                              >
                                {isCopied ? (
                                  <Check className="w-4 h-4 text-emerald-600" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                              </button>
                            </div>

                            {/* 조항 본문 서술 */}
                            <p className={`text-brand-navy-light dark:text-brand-grey font-medium ${articleTextSizeMap[fontSize]}`}>
                              {art.content}
                            </p>

                            {/* 성경 증명 구절 */}
                            {art.proofTexts && art.proofTexts.length > 0 && (
                              <div className="pt-3 border-t border-brand-gold/15">
                                <button
                                  onClick={() => toggleProof(artId)}
                                  className="flex items-center gap-1.5 text-xs font-bold text-brand-navy-light dark:text-brand-grey hover:text-brand-gold transition"
                                >
                                  <BookOpen className="w-3.5 h-3.5 text-brand-gold" />
                                  <span>성경 증명 구절 ({art.proofTexts.length})</span>
                                  {isProofOpen ? (
                                    <ChevronUp className="w-3.5 h-3.5" />
                                  ) : (
                                    <ChevronDown className="w-3.5 h-3.5" />
                                  )}
                                </button>

                                {isProofOpen && (
                                  <div className="mt-2.5 flex flex-wrap gap-2 animate-in fade-in duration-200">
                                    {art.proofTexts.map((proof, idx) => (
                                      <span
                                        key={idx}
                                        className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-brand-beige/60 dark:bg-[#302016]/80 text-brand-navy dark:text-brand-grey border border-brand-gold/25"
                                      >
                                        📖 {proof.verse}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
