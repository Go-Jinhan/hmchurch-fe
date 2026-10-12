'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { CatechismDocument } from '@/data/doctrines/types';
import DoctrineToolbar, { FontSizeLevel } from './DoctrineToolbar';
import CatechismItemCard from './CatechismItemCard';
import PageHeader from '@/components/common/PageHeader';
import { ChevronRight, ArrowLeft } from 'lucide-react';

interface CatechismViewerProps {
  document: CatechismDocument;
}

export default function CatechismViewer({ document }: CatechismViewerProps) {
  const [fontSize, setFontSize] = useState<FontSizeLevel>('md');
  const [searchQuery, setSearchQuery] = useState('');
  const [hideAnswers, setHideAnswers] = useState(false);
  const [expandAllProofs, setExpandAllProofs] = useState(false);
  const [selectedGroupIndex, setSelectedGroupIndex] = useState<number | null>(null);

  // 검색어에 따른 필터링된 그룹 및 문항 계산
  const filteredGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      if (selectedGroupIndex !== null) {
        return document.groups.filter((g) => g.groupIndex === selectedGroupIndex);
      }
      return document.groups;
    }

    // 번호 검색 추출 (예: "1문", "45", "제 10문")
    const matchNum = query.match(/(\d+)/);
    const targetNum = matchNum ? parseInt(matchNum[1], 10) : null;

    return document.groups
      .map((group) => {
        const filteredItems = group.items.filter((item) => {
          if (targetNum !== null && item.number === targetNum) return true;
          const qMatch = item.question.toLowerCase().includes(query);
          const aMatch = item.answer.toLowerCase().includes(query);
          const proofMatch = item.proofTexts?.some((p) => p.verse.toLowerCase().includes(query));
          return qMatch || aMatch || proofMatch;
        });

        return {
          ...group,
          items: filteredItems,
        };
      })
      .filter((group) => group.items.length > 0);
  }, [document.groups, searchQuery, selectedGroupIndex]);

  const totalFilteredCount = useMemo(() => {
    return filteredGroups.reduce((acc, g) => acc + g.items.length, 0);
  }, [filteredGroups]);

  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28 pb-32">
      {/* 1. Page Header (교회 시그니처 배너) */}
      <PageHeader
        label={`CATECHISM · ${document.year}`}
        title={document.title}
        subtitle={document.shortDescription}
      />

      {/* 브레드크럼 (상단 여백 확보) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="flex items-center gap-2 text-xs text-brand-navy-light/70 dark:text-brand-grey/70">
          <Link href="/doctrines" className="hover:text-brand-gold flex items-center gap-1 transition">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>교리 학습 허브</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brand-gold/60" />
          <span>개혁주의 교리문답</span>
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
        isCatechism={true}
        hideAnswers={hideAnswers}
        onToggleHideAnswers={() => setHideAnswers(!hideAnswers)}
        expandAllProofs={expandAllProofs}
        onToggleExpandAllProofs={() => setExpandAllProofs(!expandAllProofs)}
        totalFilteredCount={totalFilteredCount}
        totalCount={document.totalItems}
      />

      {/* 3. 네비게이션 탭 (주일 또는 대주제별 필터) */}
      {!searchQuery && (
        <div className="bg-brand-beige/60 dark:bg-[#2A1B12]/60 border-b border-brand-gold/20 py-3.5 px-4 sm:px-6 overflow-x-auto scrollbar-none">
          <div className="max-w-6xl mx-auto flex items-center gap-2">
            <button
              onClick={() => setSelectedGroupIndex(null)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition shadow-xs ${
                selectedGroupIndex === null
                  ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy'
                  : 'bg-white/70 dark:bg-[#3F2C20]/70 text-brand-navy dark:text-brand-grey border border-brand-gold/25 hover:border-brand-gold hover:bg-white'
              }`}
            >
              전체 보기 ({document.totalItems}문)
            </button>
            {document.groups.map((group) => (
              <button
                key={group.groupIndex}
                onClick={() => setSelectedGroupIndex(group.groupIndex)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition shadow-xs ${
                  selectedGroupIndex === group.groupIndex
                    ? 'bg-brand-gold text-white font-bold'
                    : 'bg-white/70 dark:bg-[#3F2C20]/70 text-brand-navy dark:text-brand-grey border border-brand-gold/25 hover:border-brand-gold hover:bg-white'
                }`}
              >
                {group.groupTitle} {group.itemRange && `(${group.itemRange})`}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. 문답 본문 영역 (충분한 상하 여백 제공) */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 md:pt-16">
        {filteredGroups.length === 0 ? (
          <div data-glass className="py-24 text-center rounded-3xl border border-brand-gold/30 bg-white/80 dark:bg-[#3F2C20]/80 p-8">
            <p className="text-brand-gold font-bold text-lg mb-2">검색 결과가 없습니다.</p>
            <p className="text-brand-navy-light dark:text-brand-grey text-sm">
              다른 문항 번호나 다른 검색 키워드로 다시 검색해 보세요.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedGroupIndex(null);
              }}
              className="mt-6 px-5 py-2.5 text-xs font-bold rounded-full bg-brand-navy text-white hover:bg-brand-gold dark:bg-brand-gold dark:text-brand-navy dark:hover:bg-brand-gold-dark transition shadow-md"
            >
              전체 문답 보기
            </button>
          </div>
        ) : (
          <div className="space-y-16 md:space-y-20">
            {filteredGroups.map((group) => (
              <section key={group.groupIndex} className="space-y-6">
                {/* 그룹 타이틀 헤더 */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b-2 border-brand-gold/30">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl sm:text-2xl font-bold text-brand-navy dark:text-brand-beige">
                      {group.groupTitle}
                    </h2>
                    {group.itemRange && (
                      <span className="text-xs px-2.5 py-1 rounded-full bg-brand-gold/15 text-brand-gold-dark dark:text-brand-gold font-bold border border-brand-gold/25">
                        {group.itemRange}
                      </span>
                    )}
                  </div>
                  {group.groupDescription && (
                    <p className="text-xs sm:text-sm text-brand-navy-light/80 dark:text-brand-grey">
                      {group.groupDescription}
                    </p>
                  )}
                </div>

                {/* 해당 그룹의 문답 카드 목록 */}
                <div className="grid grid-cols-1 gap-5 md:gap-6">
                  {group.items.map((item) => (
                    <CatechismItemCard
                      key={item.number}
                      item={item}
                      fontSize={fontSize}
                      globalHideAnswer={hideAnswers}
                      forceExpandProofs={expandAllProofs}
                      catechismTitle={document.title}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
