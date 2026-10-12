'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  allDoctrinesList,
  westminsterShorterCatechism,
  heidelbergCatechism,
  westminsterConfession,
} from '@/data/doctrines';
import PageHeader from '@/components/common/PageHeader';
import AncientBookHub from '@/components/doctrines/AncientBookHub';
import { Search, BookOpen, Scroll, CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function DoctrinesHubPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // 검색 결과 집계
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return null;

    // 신앙고백서 검색
    const confessionMatches = westminsterConfession.chapters.flatMap((chap) =>
      chap.articles
        .filter((art) => art.content.toLowerCase().includes(query))
        .map((art) => ({
          title: `제 ${chap.chapterNumber}장 ${chap.chapterTitle.split(':')[1]?.trim() || ''} · ${art.articleNumber}항`,
          question: `제 ${chap.chapterNumber}장 ${art.articleNumber}항`,
          answer: art.content,
          source: '웨스트민스터 신앙고백서',
          url: `/doctrines/confessions/westminster-confession#chapter-${chap.chapterNumber}`,
        }))
    );

    // 소요리문답 검색
    const shorterMatches = westminsterShorterCatechism.groups.flatMap((g) =>
      g.items
        .filter(
          (item) =>
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query) ||
            item.number.toString() === query.replace(/[^0-9]/g, '')
        )
        .map((item) => ({
          title: `제 ${item.number}문`,
          question: item.question,
          answer: item.answer,
          source: '웨스트민스터 소요리문답',
          url: `/doctrines/catechisms/westminster-shorter#item-${item.number}`,
        }))
    );

    // 하이델베르크 검색
    const heidelbergMatches = heidelbergCatechism.groups.flatMap((g) =>
      g.items
        .filter(
          (item) =>
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query) ||
            item.number.toString() === query.replace(/[^0-9]/g, '')
        )
        .map((item) => ({
          title: `제 ${item.number}문`,
          question: item.question,
          answer: item.answer,
          source: '하이델베르크 요리문답',
          url: `/doctrines/catechisms/heidelberg#item-${item.number}`,
        }))
    );

    return [...confessionMatches, ...shorterMatches, ...heidelbergMatches];
  }, [searchQuery]);

  const confessions = allDoctrinesList.filter((d) => d.category === 'confession');
  const catechisms = allDoctrinesList.filter((d) => d.category === 'catechism');
  const creeds = allDoctrinesList.filter((d) => d.category === 'creed');

  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28 pb-32">
      {/* 1. Header Banner (교회 시그니처 PageHeader) */}
      <PageHeader
        label="DOCTRINE STUDY"
        title="체계적인 교리 학습과 묵상"
        subtitle="성경의 진리를 가장 명쾌하고 순전하게 요약한 개혁주의 표준문서들을 배우고 암송합니다."
      />

      {/* 2. 인터랙티브 펼쳐진 고서 도서관 허브 (The Grand Open Book) */}
      <section className="pt-10 md:pt-14">
        <AncientBookHub />
      </section>

      {/* 3. 통합 검색 바 */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 md:pt-16">
        <div
          data-glass
          className="p-4 sm:p-5 rounded-2xl md:rounded-3xl bg-white/80 dark:bg-[#3F2C20]/80 border border-brand-gold/30 shadow-md"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-gold" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="궁금한 교리 키워드(예: 칭의, 성경, 작정, 성례) 또는 문항 번호(예: 1문, 3장) 검색..."
              className="w-full pl-12 pr-12 py-3.5 text-sm sm:text-base rounded-xl sm:rounded-2xl bg-brand-beige/40 dark:bg-[#302016]/60 text-brand-navy dark:text-brand-beige placeholder:text-brand-navy-light/50 dark:placeholder:text-brand-grey/50 border border-brand-gold/25 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30 transition shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-brand-gold hover:opacity-80"
              >
                지우기
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 3. 검색 모드일 때: 통합 검색 결과 노출 */}
      {searchQuery && searchResults && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 md:pt-16">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-brand-gold/25">
            <h2 className="text-xl sm:text-2xl font-bold text-brand-navy dark:text-brand-beige">
              "{searchQuery}" 검색 결과 ({searchResults.length}건)
            </h2>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-bold text-brand-gold hover:underline"
            >
              전체 목록으로 돌아가기
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div
              data-glass
              className="text-center py-20 bg-white/80 dark:bg-[#3F2C20]/80 rounded-3xl border border-brand-gold/30"
            >
              <p className="text-brand-gold font-bold text-lg mb-2">일치하는 조항 및 문답이 없습니다.</p>
              <p className="text-sm text-brand-navy-light dark:text-brand-grey">
                다른 단어로 검색해 보시거나 문항/장 번호를 입력해 보세요.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5">
              {searchResults.slice(0, 30).map((res, idx) => (
                <Link
                  key={idx}
                  href={res.url}
                  data-glass
                  className="p-6 rounded-2xl md:rounded-3xl bg-white/85 dark:bg-[#3F2C20]/85 border border-brand-gold/30 hover:border-brand-gold hover:shadow-lg transition-all group block"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-gold/15 text-brand-gold-dark dark:text-brand-gold border border-brand-gold/30">
                      {res.source} · {res.title}
                    </span>
                    <span className="text-xs font-semibold text-brand-gold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      해당 조항 바로가기 <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-brand-navy dark:text-brand-beige mb-2 group-hover:text-brand-gold transition-colors">
                    {res.question}
                  </h3>
                  <p className="text-sm text-brand-navy-light dark:text-brand-grey line-clamp-2 leading-relaxed">
                    {res.answer}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 4. 기본 둘러보기 모드 (3대 체계 분류) */}
      {!searchQuery && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 md:pt-24 space-y-20 md:space-y-28">
          {/* 4.1 신앙고백서 (Confessions) */}
          <div className="space-y-8">
            <div className="border-b border-brand-gold/25 pb-4">
              <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
                REFORMED CONFESSIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy dark:text-brand-beige mt-1 flex items-center gap-2.5">
                <ShieldCheck className="w-7 h-7 text-brand-gold" />
                <span>개혁주의 신앙고백서 (Confessions)</span>
              </h2>
              <p className="text-sm text-brand-navy-light dark:text-brand-grey mt-2">
                성경 66권 전체 교리를 장(Chapter)과 조항(Article)으로 논리 정연하게 서술한 교회의 신앙 헌법입니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {confessions.map((conf) => (
                <Link
                  key={conf.slug}
                  href={`/doctrines/confessions/${conf.slug}`}
                  data-glass
                  className="flex flex-col justify-between p-8 rounded-3xl bg-white/85 dark:bg-[#3F2C20]/85 border border-brand-gold/30 hover:border-brand-gold hover:shadow-xl transition-all group md:col-span-2"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-brand-gold/15 text-brand-gold-dark dark:text-brand-gold border border-brand-gold/30">
                        {conf.year}
                      </span>
                      <span className="text-xs font-bold text-brand-gold">
                        33장 전체 본문 · 성경 증명 구절 수록
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-brand-navy dark:text-brand-beige group-hover:text-brand-gold transition-colors">
                        {conf.title}
                      </h3>
                      {conf.englishTitle && (
                        <p className="text-xs font-semibold text-brand-gold/80 mt-1">
                          {conf.englishTitle}
                        </p>
                      )}
                    </div>

                    <p className="text-sm text-brand-navy-light dark:text-brand-grey leading-relaxed max-w-3xl">
                      {conf.shortDescription}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-brand-gold/20 flex items-center justify-between text-xs font-bold text-brand-gold group-hover:translate-x-0.5 transition-all">
                    <span>좌측 목차 사이드바 & 33장 전체 열람하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 4.2 교리문답 (Catechisms) */}
          <div className="space-y-8">
            <div className="border-b border-brand-gold/25 pb-4">
              <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
                REFORMED CATECHISMS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy dark:text-brand-beige mt-1 flex items-center gap-2.5">
                <BookOpen className="w-7 h-7 text-brand-gold" />
                <span>개혁주의 교리문답 (Catechisms)</span>
              </h2>
              <p className="text-sm text-brand-navy-light dark:text-brand-grey mt-2">
                문답(Q&A)을 통해 기독교 핵심 진리를 체계적으로 가르치는 표준 교육 문서입니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {catechisms.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/doctrines/catechisms/${cat.slug}`}
                  data-glass
                  className="flex flex-col justify-between p-8 rounded-3xl bg-white/85 dark:bg-[#3F2C20]/85 border border-brand-gold/30 hover:border-brand-gold hover:shadow-xl transition-all group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-brand-gold/15 text-brand-gold-dark dark:text-brand-gold border border-brand-gold/30">
                        {cat.year}
                      </span>
                      <span className="text-xs font-bold text-brand-gold">
                        {cat.slug === 'westminster-shorter' ? '107문 전체 수록' : '52주일 129문 전체'}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-brand-navy dark:text-brand-beige group-hover:text-brand-gold transition-colors">
                        {cat.title}
                      </h3>
                      {cat.englishTitle && (
                        <p className="text-xs font-semibold text-brand-gold/80 mt-1">
                          {cat.englishTitle}
                        </p>
                      )}
                    </div>

                    <p className="text-sm text-brand-navy-light dark:text-brand-grey leading-relaxed">
                      {cat.shortDescription}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-brand-gold/20 flex items-center justify-between text-xs font-bold text-brand-gold group-hover:translate-x-0.5 transition-all">
                    <span>학습 모드 / 암송 모드 열람하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 4.3 고대 보편 신경 (Creeds) */}
          <div className="space-y-8">
            <div className="border-b border-brand-gold/25 pb-4">
              <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
                ECUMENICAL CREEDS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy dark:text-brand-beige mt-1 flex items-center gap-2.5">
                <Scroll className="w-7 h-7 text-brand-gold" />
                <span>고대 보편 신경 (Creeds)</span>
              </h2>
              <p className="text-sm text-brand-navy-light dark:text-brand-grey mt-2">
                사도들의 신앙과 삼위일체·기독론의 정통 진리를 수호하기 위해 확립된 교회의 기초 신조입니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {creeds.map((creed) => (
                <Link
                  key={creed.slug}
                  href={`/doctrines/creeds/${creed.slug}`}
                  data-glass
                  className="flex flex-col justify-between p-8 rounded-3xl bg-white/85 dark:bg-[#3F2C20]/85 border border-brand-gold/30 hover:border-brand-gold hover:shadow-xl transition-all group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-brand-gold/15 text-brand-gold-dark dark:text-brand-gold border border-brand-gold/30">
                        {creed.year}
                      </span>
                      <span className="text-xs font-bold text-brand-gold">
                        라틴어 / 영문 대조
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-brand-navy dark:text-brand-beige group-hover:text-brand-gold transition-colors">
                        {creed.title}
                      </h3>
                      {creed.englishTitle && (
                        <p className="text-xs font-semibold text-brand-gold/80 mt-1">
                          {creed.englishTitle}
                        </p>
                      )}
                    </div>

                    <p className="text-sm text-brand-navy-light dark:text-brand-grey leading-relaxed">
                      {creed.shortDescription}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-brand-gold/20 flex items-center justify-between text-xs font-bold text-brand-gold group-hover:translate-x-0.5 transition-all">
                    <span>클린 리딩 뷰 열람하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 4.4 교리 학습 팁 & 목사님 강해 안내 배너 */}
          <div
            data-glass
            className="p-8 sm:p-10 rounded-3xl bg-white/80 dark:bg-[#3F2C20]/80 border border-brand-gold/35 shadow-md space-y-4"
          >
            <h3 className="text-lg sm:text-xl font-bold text-brand-navy dark:text-brand-beige flex items-center gap-2.5">
              <CheckCircle2 className="w-6 h-6 text-brand-gold" />
              <span>교리 학습 팁 & 신원균 목사님 강해 연계 안내</span>
            </h3>
            <p className="text-sm text-brand-navy-light dark:text-brand-grey leading-relaxed">
              신앙고백서와 교리문답 각 조항/문답 우측 상단의 <strong>[목사님 강해]</strong> 버튼을 클릭하시면 신원균 목사님께서 연재하신 해당 장/문항의 심층 강해 설교를 즉시 확인하실 수 있습니다. 또한 상단 툴바의 <strong>[답변 가리기 (암송)]</strong> 스위치를 켜면 질문만 보고 정답을 가린 채 스스로 암송해 보는 플래시카드 학습이 가능합니다.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-gold/15 text-brand-gold-dark dark:text-brand-gold border border-brand-gold/30">
                ⏳ 벨직 신앙고백서(37조) & 도르트 신조(5대 교리) 순차 탑재 예정
              </span>
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-gold/15 text-brand-gold-dark dark:text-brand-gold border border-brand-gold/30">
                ⏳ 웨스트민스터 대요리문답(196문) & 제네바 교리문답(373문) 추가 예정
              </span>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
