'use client';

import React, { useState, useRef, useEffect } from 'react';
import { BookOpen, Copy, Check, Loader2 } from 'lucide-react';

interface ProofTextBadgeProps {
  verse: string;
  className?: string;
}

// 전역 클라이언트 메모리 캐시 (한번 가져온 구절은 영구 캐싱되어 0ms 즉시 표시)
const verseCache = new Map<string, { formattedReference: string; combinedText: string }>();

export default function ProofTextBadge({ verse, className = '' }: ProofTextBadgeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verseData, setVerseData] = useState<{ formattedReference: string; combinedText: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [popoverPlacement, setPopoverPlacement] = useState<'top' | 'bottom'>('top');
  const badgeRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const fetchVerse = async () => {
    if (verseCache.has(verse)) {
      setVerseData(verseCache.get(verse)!);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/bible?q=${encodeURIComponent(verse)}&v=2`);
      if (res.ok) {
        const json = await res.json();
        if (json.result) {
          const data = {
            formattedReference: json.result.formattedReference,
            combinedText: json.result.combinedText,
          };
          verseCache.set(verse, data);
          setVerseData(data);
        }
      } else {
        setVerseData({
          formattedReference: verse,
          combinedText: '성경 본문 구절을 불러올 수 없습니다.',
        });
      }
    } catch (err) {
      console.error('Failed to fetch verse', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMouseEnter = () => {
    clearCloseTimer();
    setIsOpen(true);
    fetchVerse();
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    // 마우스가 배지와 팝오버 사이를 이동할 때 끊기지 않도록 150ms 미세 전환 버퍼 적용 (1초 지연 제거)
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    clearCloseTimer();
    if (!isOpen) {
      setIsOpen(true);
      fetchVerse();
    } else {
      setIsOpen(false);
    }
  };

  // 언마운트 시 타이머 정리
  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, []);

  // 팝오버가 화면 상단을 벗어날 경우 아래쪽에 띄우도록 위치 계산
  useEffect(() => {
    if (isOpen && badgeRef.current) {
      const rect = badgeRef.current.getBoundingClientRect();
      if (rect.top < 220) {
        setPopoverPlacement('bottom');
      } else {
        setPopoverPlacement('top');
      }
    }
  }, [isOpen]);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!verseData) return;
    const textToCopy = `[${verseData.formattedReference} (개역한글)]\n${verseData.combinedText}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed', err);
    }
  };

  return (
    <span
      className="relative inline-block my-0.5"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        ref={badgeRef}
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-brand-beige/60 dark:bg-[#302016]/80 text-brand-navy dark:text-brand-grey border border-brand-gold/30 hover:border-brand-gold hover:bg-brand-gold/15 transition-all select-none cursor-pointer ${className}`}
        title={`${verse} (호버 시 개역한글 본문 확인)`}
      >
        <BookOpen className="w-3.5 h-3.5 text-brand-gold shrink-0 opacity-80" />
        <span>{verse}</span>
      </button>

      {/* 호버/클릭 시 노출되는 성경 본문 팝오버 툴팁 */}
      {isOpen && (
        <div
          ref={popoverRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={`absolute z-50 w-72 sm:w-88 p-4 bg-[#2A1D15] dark:bg-[#1F150F] text-brand-grey rounded-2xl shadow-2xl border border-brand-gold/40 text-left text-xs pointer-events-auto transition-all duration-150 animate-in fade-in-0 zoom-in-95 ${
            popoverPlacement === 'top'
              ? 'bottom-full left-1/2 -translate-x-1/2 mb-2.5 before:absolute before:inset-x-0 before:top-full before:h-3.5 before:content-[\'\']'
              : 'top-full left-1/2 -translate-x-1/2 mt-2.5 after:absolute after:inset-x-0 after:bottom-full after:h-3.5 after:content-[\'\']'
          }`}
        >
          {/* 말풍선 꼬리표 화살표 */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#2A1D15] dark:bg-[#1F150F] border-brand-gold/40 rotate-45 ${
              popoverPlacement === 'top'
                ? '-bottom-1.5 border-r border-b'
                : '-top-1.5 border-l border-t'
            }`}
          />

          {loading && !verseData ? (
            <div className="flex items-center justify-center py-4 text-brand-grey/80 gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-brand-gold" />
              <span>성경 말씀 로딩 중...</span>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between pb-2 border-b border-brand-gold/20">
                <div className="flex items-center gap-1.5 font-bold text-brand-gold text-xs sm:text-sm">
                  <BookOpen className="w-3.5 h-3.5 text-brand-gold" />
                  <span>{verseData?.formattedReference || verse}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-gold/15 text-brand-gold border border-brand-gold/30 font-semibold">
                    개역한글
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-1 rounded-lg hover:bg-brand-gold/20 text-brand-grey/80 hover:text-white transition flex items-center gap-1 text-[11px]"
                  title="구절 복사"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">복사됨</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>복사</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-brand-beige/95 dark:text-brand-grey text-xs sm:text-[13px] leading-relaxed font-serif whitespace-pre-wrap max-h-56 overflow-y-auto pr-1">
                {verseData?.combinedText || verse}
              </p>
            </div>
          )}
        </div>
      )}
    </span>
  );
}
