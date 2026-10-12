'use client';

import React from 'react';
import { Search, Eye, EyeOff, BookOpen } from 'lucide-react';

export type FontSizeLevel = 'sm' | 'md' | 'lg' | 'xl';

interface DoctrineToolbarProps {
  fontSize: FontSizeLevel;
  onFontSizeChange: (size: FontSizeLevel) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  // 교리문답 전용
  isCatechism?: boolean;
  hideAnswers?: boolean;
  onToggleHideAnswers?: () => void;
  expandAllProofs?: boolean;
  onToggleExpandAllProofs?: () => void;
  totalFilteredCount?: number;
  totalCount?: number;
}

export default function DoctrineToolbar({
  fontSize,
  onFontSizeChange,
  searchQuery,
  onSearchChange,
  isCatechism = true,
  hideAnswers = false,
  onToggleHideAnswers,
  expandAllProofs = false,
  onToggleExpandAllProofs,
  totalFilteredCount,
  totalCount,
}: DoctrineToolbarProps) {
  const fontSizes: { level: FontSizeLevel; label: string }[] = [
    { level: 'sm', label: '보통' },
    { level: 'md', label: '조금 크게' },
    { level: 'lg', label: '크게' },
    { level: 'xl', label: '아주 크게' },
  ];

  return (
    <div className="sticky top-[72px] md:top-[80px] z-30 w-full bg-brand-beige/92 dark:bg-[#2A1B12]/92 backdrop-blur-md border-y border-brand-gold/25 py-3.5 px-4 sm:px-6 transition-all shadow-xs">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* 검색창 */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold-dark dark:text-brand-gold" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              isCatechism
                ? '문항 번호(예: 1문) 또는 키워드(예: 칭의, 성령) 검색'
                : '키워드 또는 구절 검색...'
            }
            className="w-full pl-10 pr-10 py-2.5 text-sm rounded-full bg-white/70 dark:bg-[#3F2C20]/80 text-brand-navy dark:text-brand-beige placeholder:text-brand-navy-light/50 dark:placeholder:text-brand-grey/50 border border-brand-gold/30 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold/40 focus:bg-white dark:focus:bg-[#3F2C20] transition shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-brand-gold-dark dark:text-brand-gold hover:opacity-80"
            >
              지우기
            </button>
          )}
        </div>

        {/* 컨트롤 버튼 그룹 */}
        <div className="flex flex-wrap items-center gap-2">
          {/* 교리문답 전용: 답변 가리기 (암송 모드) 토글 */}
          {isCatechism && onToggleHideAnswers && (
            <button
              onClick={onToggleHideAnswers}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition shadow-xs ${
                hideAnswers
                  ? 'bg-brand-gold text-white border-brand-gold shadow-md'
                  : 'bg-white/80 dark:bg-[#3F2C20]/80 text-brand-navy dark:text-brand-grey border-brand-gold/30 hover:bg-white dark:hover:bg-[#4A3527] hover:border-brand-gold'
              }`}
              title="질문만 먼저 보고 스스로 암송해 보는 모드입니다."
            >
              {hideAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-brand-gold" />}
              <span>{hideAnswers ? '암송 모드 켜짐' : '답변 가리기 (암송)'}</span>
            </button>
          )}

          {/* 교리문답 전용: 성경구절 일괄 열기/닫기 */}
          {isCatechism && onToggleExpandAllProofs && (
            <button
              onClick={onToggleExpandAllProofs}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition shadow-xs ${
                expandAllProofs
                  ? 'bg-brand-navy-light text-white border-brand-navy-light'
                  : 'bg-white/80 dark:bg-[#3F2C20]/80 text-brand-navy dark:text-brand-grey border-brand-gold/30 hover:bg-white dark:hover:bg-[#4A3527]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-brand-gold" />
              <span>{expandAllProofs ? '성경구절 접기' : '성경구절 펼치기'}</span>
            </button>
          )}

          {/* 폰트 크기 토글 */}
          <div className="flex items-center bg-white/70 dark:bg-[#3F2C20]/70 p-0.5 rounded-full border border-brand-gold/30 text-xs shadow-xs">
            {fontSizes.map((item) => (
              <button
                key={item.level}
                onClick={() => onFontSizeChange(item.level)}
                className={`px-2.5 py-1.5 rounded-full transition ${
                  fontSize === item.level
                    ? 'bg-brand-gold text-white shadow-xs font-bold'
                    : 'text-brand-navy-light dark:text-brand-grey hover:text-brand-navy dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 검색 결과 카운트 안내 */}
      {searchQuery && totalFilteredCount !== undefined && totalCount !== undefined && (
        <div className="max-w-6xl mx-auto mt-2 text-xs text-brand-navy-light/80 dark:text-brand-grey/80">
          검색어 <span className="font-bold text-brand-navy dark:text-brand-beige">"{searchQuery}"</span> 결과: 총 {totalCount}문 중 <span className="font-bold text-brand-gold">{totalFilteredCount}문</span> 일치
        </div>
      )}
    </div>
  );
}
