'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CreedDocument } from '@/data/doctrines/types';
import DoctrineToolbar, { FontSizeLevel } from './DoctrineToolbar';
import PageHeader from '@/components/common/PageHeader';
import { Copy, Check, ArrowLeft, ChevronRight, History, BookOpen } from 'lucide-react';
import RichDoctrineContent from './RichDoctrineContent';

interface CreedViewerProps {
  document: CreedDocument;
}

export default function CreedViewer({ document }: CreedViewerProps) {
  const [fontSize, setFontSize] = useState<FontSizeLevel>('md');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'korean' | 'latin' | 'english'>('korean');
  const [copied, setCopied] = useState(false);

  const textSizeMap: Record<FontSizeLevel, string> = {
    sm: 'text-base sm:text-lg leading-loose',
    md: 'text-lg sm:text-xl leading-loose',
    lg: 'text-xl sm:text-2xl leading-loose',
    xl: 'text-2xl sm:text-3xl leading-loose',
  };

  const handleCopy = async () => {
    let textToCopy = `[${document.title}]\n\n${document.content}`;
    if (activeTab === 'latin' && document.latinText) textToCopy = `[${document.title} (Latin)]\n\n${document.latinText}`;
    if (activeTab === 'english' && document.englishText) textToCopy = `[${document.title} (English)]\n\n${document.englishText}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28 pb-32">
      {/* 1. Page Header (교회 시그니처 배너) */}
      <PageHeader
        label={`ECUMENICAL CREED · ${document.year}`}
        title={document.title}
        subtitle={document.shortDescription}
      />

      {/* 브레드크럼 */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="flex items-center gap-2 text-xs text-brand-navy-light/70 dark:text-brand-grey/70">
          <Link href="/doctrines" className="hover:text-brand-gold flex items-center gap-1 transition">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>교리 학습 허브</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brand-gold/60" />
          <span>고대 보편 신경</span>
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

      {/* 3. 본문 컨테이너 (충분한 상하 여백) */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 md:pt-16 space-y-10">
        {/* 역사적 배경 카드 */}
        {document.historicalContext && (
          <div
            data-glass
            className="p-6 sm:p-7 rounded-2xl md:rounded-3xl bg-white/75 dark:bg-[#3F2C20]/75 border border-brand-gold/30 text-sm text-brand-navy-light dark:text-brand-grey flex items-start gap-4 shadow-sm"
          >
            <History className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-brand-navy dark:text-brand-beige block text-base mb-1.5">
                역사적 배경 및 신학적 의의
              </span>
              <p className="leading-relaxed">{document.historicalContext}</p>
            </div>
          </div>
        )}

        {/* 언어 선택 탭 및 복사 버튼 */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-gold/25 pb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('korean')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition shadow-xs ${
                activeTab === 'korean'
                  ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy'
                  : 'bg-white/70 dark:bg-[#3F2C20]/70 text-brand-navy dark:text-brand-grey border border-brand-gold/25 hover:border-brand-gold'
              }`}
            >
              한국어 고백문
            </button>
            {document.latinText && (
              <button
                onClick={() => setActiveTab('latin')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition shadow-xs ${
                  activeTab === 'latin'
                    ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy'
                    : 'bg-white/70 dark:bg-[#3F2C20]/70 text-brand-navy dark:text-brand-grey border border-brand-gold/25 hover:border-brand-gold'
                }`}
              >
                라틴어 (Latin)
              </button>
            )}
            {document.englishText && (
              <button
                onClick={() => setActiveTab('english')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition shadow-xs ${
                  activeTab === 'english'
                    ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy'
                    : 'bg-white/70 dark:bg-[#3F2C20]/70 text-brand-navy dark:text-brand-grey border border-brand-gold/25 hover:border-brand-gold'
                }`}
              >
                영어 (English)
              </button>
            )}
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white/80 dark:bg-[#3F2C20]/80 border border-brand-gold/30 text-brand-navy dark:text-brand-grey hover:bg-brand-gold hover:text-white transition shadow-xs"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? '복사됨' : '본문 복사'}</span>
          </button>
        </div>

        {/* 본문 리딩 카드 (고풍스럽고 아늑한 성서 양식) */}
        <article
          data-glass
          className="p-8 sm:p-14 md:p-16 rounded-3xl md:rounded-[2.5rem] bg-white/90 dark:bg-[#3F2C20]/85 border border-brand-gold/35 shadow-[0_8px_30px_rgb(88,63,47,0.1)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
        >
          {activeTab === 'korean' && (
            <div className={`whitespace-pre-line text-brand-navy dark:text-brand-beige font-serif tracking-normal ${textSizeMap[fontSize]}`}>
              <RichDoctrineContent content={document.content} />
            </div>
          )}

          {activeTab === 'latin' && document.latinText && (
            <div className={`whitespace-pre-line text-brand-navy-light dark:text-brand-grey font-serif italic ${textSizeMap[fontSize]}`}>
              {document.latinText}
            </div>
          )}

          {activeTab === 'english' && document.englishText && (
            <div className={`whitespace-pre-line text-brand-navy-light dark:text-brand-grey font-serif ${textSizeMap[fontSize]}`}>
              {document.englishText}
            </div>
          )}
        </article>

        {/* 한국어 탭일 때: 구조적 섹션 분해 설명 */}
        {activeTab === 'korean' && document.sections && document.sections.length > 0 && (
          <div className="space-y-6 pt-8">
            <h3 className="text-lg font-bold text-brand-navy dark:text-brand-beige flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-gold" />
              <span>신경 구조 분해 및 교리적 구분</span>
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {document.sections.map((sec, idx) => (
                <div
                  key={idx}
                  data-glass
                  className="p-6 rounded-2xl bg-white/80 dark:bg-[#3F2C20]/75 border border-brand-gold/25 shadow-xs"
                >
                  {sec.subtitle && (
                    <span className="text-xs font-bold text-brand-gold block mb-2">
                      {sec.subtitle}
                    </span>
                  )}
                  <p className="text-sm sm:text-base text-brand-navy-light dark:text-brand-grey whitespace-pre-line leading-relaxed">
                    {sec.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
