'use client';

import React, { useState, useEffect } from 'react';
import { CatechismItem } from '@/data/doctrines/types';
import { FontSizeLevel } from './DoctrineToolbar';
import { Copy, Check, ExternalLink, ChevronDown, ChevronUp, Sparkles, BookOpen } from 'lucide-react';

interface CatechismItemCardProps {
  item: CatechismItem;
  fontSize: FontSizeLevel;
  globalHideAnswer: boolean;
  forceExpandProofs?: boolean;
  catechismTitle: string;
}

export default function CatechismItemCard({
  item,
  fontSize,
  globalHideAnswer,
  forceExpandProofs = false,
  catechismTitle,
}: CatechismItemCardProps) {
  const [revealed, setRevealed] = useState(false);
  const [showProofs, setShowProofs] = useState(forceExpandProofs);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setRevealed(!globalHideAnswer);
  }, [globalHideAnswer]);

  useEffect(() => {
    setShowProofs(forceExpandProofs);
  }, [forceExpandProofs]);

  const questionSizeMap: Record<FontSizeLevel, string> = {
    sm: 'text-base sm:text-lg',
    md: 'text-lg sm:text-xl',
    lg: 'text-xl sm:text-2xl',
    xl: 'text-2xl sm:text-3xl',
  };

  const answerSizeMap: Record<FontSizeLevel, string> = {
    sm: 'text-sm sm:text-base leading-relaxed',
    md: 'text-base sm:text-lg leading-relaxed',
    lg: 'text-lg sm:text-xl leading-relaxed',
    xl: 'text-xl sm:text-2xl leading-relaxed',
  };

  const handleCopy = async () => {
    const textToCopy = `[${catechismTitle} 제 ${item.number}문]\n\nQ. ${item.question}\n\nA. ${item.answer}${
      item.proofTexts && item.proofTexts.length > 0
        ? `\n\n(성경 구절: ${item.proofTexts.map((p) => p.verse).join(', ')})`
        : ''
    }`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const cafeSearchKeyword = encodeURIComponent(`${catechismTitle.replace('웨스트민스터 ', '')} ${item.number}문`);
  const cafeLectureUrl =
    item.pastorLectureUrl ||
    `https://cafe.naver.com/ArticleSearchList.nhn?search.clubid=20815469&search.searchdate=all&search.query=${cafeSearchKeyword}`;

  return (
    <div
      id={`item-${item.number}`}
      data-glass
      className="scroll-mt-36 rounded-2xl md:rounded-3xl border border-brand-gold/30 dark:border-brand-gold/20 bg-white/85 dark:bg-[#3F2C20]/80 shadow-[0_4px_20px_-4px_rgba(88,63,47,0.08)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)] hover:border-brand-gold/50 transition-all overflow-hidden group"
    >
      {/* 헤더 & 질문 영역 */}
      <div className="p-5 sm:p-7 bg-brand-beige/35 dark:bg-[#4A3527]/40 border-b border-brand-gold/20">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-brand-gold/15 text-brand-gold-dark dark:text-brand-gold border border-brand-gold/30">
            제 {item.number}문
          </span>

          <div className="flex items-center gap-2">
            {/* 복사 버튼 */}
            <button
              onClick={handleCopy}
              className="p-1.5 text-brand-navy-light/60 hover:text-brand-navy dark:text-brand-grey/60 dark:hover:text-white rounded-lg hover:bg-brand-gold/15 transition"
              title="문답 내용 복사"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>

            {/* 신원균 목사님 카페 강해 바로가기 */}
            <a
              href={cafeLectureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg text-white bg-brand-navy-light hover:bg-brand-gold dark:bg-brand-gold dark:text-brand-navy dark:hover:bg-brand-gold-dark dark:hover:text-white transition shadow-xs"
              title="네이버 카페에서 신원균 목사님 강해 해설 보기"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>목사님 강해</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </div>

        {/* 질문 텍스트 */}
        <h3 className={`font-bold text-brand-navy dark:text-brand-beige tracking-tight ${questionSizeMap[fontSize]}`}>
          {item.question}
        </h3>
      </div>

      {/* 답변 영역 */}
      <div className="p-5 sm:p-7 space-y-5">
        {globalHideAnswer && !revealed ? (
          // 암송 모드 가림 상태
          <div
            onClick={() => setRevealed(true)}
            className="cursor-pointer py-10 px-6 rounded-2xl border-2 border-dashed border-brand-gold/45 bg-brand-gold/5 dark:bg-brand-gold/10 text-center select-none transition hover:bg-brand-gold/10 dark:hover:bg-brand-gold/15 hover:border-brand-gold"
          >
            <p className="text-brand-navy dark:text-brand-gold font-bold text-sm sm:text-base mb-1.5 flex items-center justify-center gap-1.5">
              <span>🔒</span>
              <span>답변이 가려져 있습니다 (암송 모드)</span>
            </p>
            <p className="text-brand-navy-light/75 dark:text-brand-grey text-xs sm:text-sm">
              머릿속으로 먼저 질문의 답을 고백해 본 뒤, 여기를 터치하여 확인하세요.
            </p>
          </div>
        ) : (
          // 답변 표시 상태
          <div className="space-y-4">
            <div className={`text-brand-navy-light dark:text-brand-grey font-medium ${answerSizeMap[fontSize]}`}>
              <span className="font-bold text-brand-gold-dark dark:text-brand-gold mr-2.5">
                답.
              </span>
              {item.answer}
            </div>

            {/* 암송 모드 켜져있을 때 다시 가리기 버튼 */}
            {globalHideAnswer && revealed && (
              <button
                onClick={() => setRevealed(false)}
                className="text-xs font-semibold text-brand-gold-dark dark:text-brand-gold hover:underline inline-block pt-1"
              >
                다시 답변 가리기
              </button>
            )}
          </div>
        )}

        {/* 성경 증명 구절 영역 */}
        {item.proofTexts && item.proofTexts.length > 0 && (
          <div className="pt-4 border-t border-brand-gold/15">
            <button
              onClick={() => setShowProofs(!showProofs)}
              className="flex items-center gap-1.5 text-xs font-bold text-brand-navy-light dark:text-brand-grey hover:text-brand-gold transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-brand-gold" />
              <span>성경 증명 구절 ({item.proofTexts.length})</span>
              {showProofs ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showProofs && (
              <div className="mt-3 flex flex-wrap gap-2 animate-in fade-in duration-200">
                {item.proofTexts.map((proof, idx) => (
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
    </div>
  );
}
