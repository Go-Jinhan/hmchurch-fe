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

  const fetchVerse = async () => {
    if (verseCache.has(verse)) {
      setVerseData(verseCache.get(verse)!);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/bible?q=${encodeURIComponent(verse)}`);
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
        // 구절을 못 찾았을 경우 기본 텍스트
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
    setIsOpen(true);
    fetchVerse();
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isOpen) {
      setIsOpen(true);
      fetchVerse();
    } else {
      setIsOpen(false);
    }
  };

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
    <span className="relative inline-block my-0.5">
      <button
        ref={badgeRef}
        type="button"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-medium border transition-colors cursor-pointer select-none bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 hover:border-blue-300 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60 dark:hover:bg-blue-900/50 ${className}`}
        title={`${verse} (호버 시 개역한글 본문 확인)`}
      >
        <BookOpen className="w-3 h-3 shrink-0 opacity-70" />
        <span>{verse}</span>
      </button>

      {/* 호버/클릭 시 노출되는 성경 본문 팝오버 툴팁 */}
      {isOpen && (
        <div
          ref={popoverRef}
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          className={`absolute z-50 w-72 sm:w-84 p-3.5 bg-gray-900 text-gray-100 rounded-xl shadow-xl border border-gray-700 text-left text-xs pointer-events-auto transition-all duration-150 animate-in fade-in-0 zoom-in-95 ${
            popoverPlacement === 'top'
              ? 'bottom-full left-1/2 -translate-x-1/2 mb-2'
              : 'top-full left-1/2 -translate-x-1/2 mt-2'
          }`}
        >
          {/* 말풍선 꼬리표 화살표 */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-gray-900 border-gray-700 rotate-45 ${
              popoverPlacement === 'top'
                ? '-bottom-1.5 border-r border-b'
                : '-top-1.5 border-l border-t'
            }`}
          />

          {loading && !verseData ? (
            <div className="flex items-center justify-center py-4 text-gray-400 gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
              <span>성경 말씀 로딩 중...</span>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between pb-1.5 border-b border-gray-800">
                <div className="flex items-center gap-1.5 font-bold text-blue-300 text-xs">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{verseData?.formattedReference || verse}</span>
                  <span className="text-[10px] px-1 py-0.2 rounded bg-blue-900/60 text-blue-200 border border-blue-700/50">
                    개역한글
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-1 rounded hover:bg-gray-800 text-gray-400 hover:text-gray-200 transition"
                  title="구절 복사"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <p className="text-gray-200 text-xs sm:text-[13px] leading-relaxed font-serif whitespace-pre-wrap max-h-56 overflow-y-auto pr-1">
                {verseData?.combinedText || verse}
              </p>
            </div>
          )}
        </div>
      )}
    </span>
  );
}
