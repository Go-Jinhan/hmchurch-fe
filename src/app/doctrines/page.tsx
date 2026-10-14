'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  allDoctrinesList,
  korean12Articles,
  westminsterConfession,
  scotsConfession,
  frenchConfession,
  belgicConfession,
  dortCanons,
  secondHelveticConfession,
  swissConsensusFormula,
  westminsterShorterCatechism,
  westminsterLargerCatechism,
  heidelbergCatechism,
  genevaCatechism,
  apostlesCreed,
  niceneCreed,
  chalcedonianCreed,
  athanasianCreed,
} from '@/data/doctrines';
import { Search, ArrowRight } from 'lucide-react';

export default function DoctrinesHubPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // 16대 표준문서 전체 본문 검색
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return null;

    const results: Array<{
      source: string;
      title: string;
      content: string;
      url: string;
    }> = [];

    // 1. 신앙고백서 8종 검색
    const confessions = [
      { doc: korean12Articles, name: '한국장로교회 12신조', path: 'korean-12' },
      { doc: westminsterConfession, name: '웨스트민스터 신앙고백서', path: 'westminster-confession' },
      { doc: scotsConfession, name: '스코틀랜드 신앙고백서', path: 'scots' },
      { doc: frenchConfession, name: '프랑스 신앙고백서', path: 'french' },
      { doc: belgicConfession, name: '벨직 신앙고백서', path: 'belgic' },
      { doc: dortCanons, name: '도르트 신조', path: 'dort' },
      { doc: secondHelveticConfession, name: '제2 스위스 신앙고백서', path: 'second-helvetic' },
      { doc: swissConsensusFormula, name: '스위스 일치신조', path: 'swiss-consensus' },
    ];

    confessions.forEach(({ doc, name, path }) => {
      doc.chapters.forEach((chap) => {
        chap.articles.forEach((art) => {
          if (
            art.content.toLowerCase().includes(query) ||
            chap.chapterTitle.toLowerCase().includes(query) ||
            (art.articleTitle && art.articleTitle.toLowerCase().includes(query))
          ) {
            results.push({
              source: name,
              title: `${chap.chapterTitle} · ${art.articleNumber}항`,
              content: art.content,
              url: `/doctrines/confessions/${path}#chapter-${chap.chapterNumber}`,
            });
          }
        });
      });
    });

    // 2. 교리문답 4종 검색 (소요리, 대요리, 하이델베르크, 제네바)
    const catechisms = [
      { doc: westminsterShorterCatechism, name: '웨스트민스터 소요리문답', path: 'westminster-shorter' },
      { doc: westminsterLargerCatechism, name: '웨스트민스터 대요리문답', path: 'westminster-larger' },
      { doc: heidelbergCatechism, name: '하이델베르크 요리문답', path: 'heidelberg' },
      { doc: genevaCatechism, name: '제네바 요리문답', path: 'geneva' },
    ];

    catechisms.forEach(({ doc, name, path }) => {
      doc.groups.forEach((group) => {
        group.items.forEach((item) => {
          if (
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query) ||
            item.number.toString() === query.replace(/[^0-9]/g, '')
          ) {
            results.push({
              source: name,
              title: `제 ${item.number}문: ${item.question}`,
              content: item.answer,
              url: `/doctrines/catechisms/${path}#item-${item.number}`,
            });
          }
        });
      });
    });

    // 3. 고대 신경 4종 검색 (사도신경, 니케아, 칼케돈, 아타나시우스)
    const creeds = [
      { doc: apostlesCreed, name: '사도신경', path: 'apostles' },
      { doc: niceneCreed, name: '니케아 신경', path: 'nicene' },
      { doc: chalcedonianCreed, name: '칼케돈 신경', path: 'chalcedon' },
      { doc: athanasianCreed, name: '아타나시우스 신경', path: 'athanasian' },
    ];

    creeds.forEach(({ doc, name, path }) => {
      if (doc.content.toLowerCase().includes(query) || doc.title.toLowerCase().includes(query)) {
        results.push({
          source: name,
          title: doc.title,
          content: doc.content,
          url: `/doctrines/creeds/${path}`,
        });
      }
    });

    return results;
  }, [searchQuery]);

  const creedsList = allDoctrinesList.filter((d) => d.category === 'creed');
  const confessionsList = allDoctrinesList.filter((d) => d.category === 'confession');
  const catechismsList = allDoctrinesList.filter((d) => d.category === 'catechism');

  return (
    <div className="w-full min-h-screen bg-gray-50 text-gray-900 pt-28 pb-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* 상단 기본 텍스트 헤더 */}
        <header className="border-b border-gray-200 pb-8 pt-4">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
            Reformed Standards Archive
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
            개혁주의 표준문서 자료실
          </h1>
          <p className="text-base text-gray-600 mt-3 leading-relaxed max-w-3xl">
            고대 4대 보편 신경, 개혁주의 8대 신앙고백서, 개혁주의 4대 교리문답서 등 분당한마음개혁교회 카페 신조 자료실에 등록된 총 16종의 표준문서 전체 본문과 정보를 열람하고 검색할 수 있는 텍스트 아카이브입니다.
          </p>

          {/* 간략 요약 통계 */}
          <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-gray-100 text-sm text-gray-600">
            <div>
              <span className="font-semibold text-gray-900">고대 보편 신경:</span> 4편 (사도, 니케아, 칼케돈, 아타나시우스)
            </div>
            <div>
              <span className="font-semibold text-gray-900">개혁주의 신앙고백서:</span> 8편 (한국장로교 12신조, 웨스트민스터, 스코틀랜드, 프랑스, 벨직, 도르트, 제2스위스, 스위스 일치신조)
            </div>
            <div>
              <span className="font-semibold text-gray-900">개혁주의 교리문답:</span> 4편 (소요리, 대요리, 하이델베르크, 제네바)
            </div>
          </div>
        </header>

        {/* 통합 검색창 */}
        <section className="my-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="전체 16종 문서에서 키워드(예: 칭의, 성령, 작정, 성례, 안식일, 12신조) 또는 번호(예: 1문, 3장) 검색..."
              className="w-full pl-12 pr-12 py-3.5 text-base bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-900"
              >
                지우기
              </button>
            )}
          </div>
        </section>

        {/* 검색 결과 모드 */}
        {searchQuery && searchResults && (
          <section className="my-8">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200 mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                "{searchQuery}" 검색 결과 ({searchResults.length}건)
              </h2>
              <button
                onClick={() => setSearchQuery('')}
                className="text-sm font-semibold text-gray-600 hover:underline"
              >
                전체 목록으로
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div className="py-16 text-center bg-white border border-gray-200 rounded-lg">
                <p className="text-gray-500">일치하는 본문이나 문항이 없습니다.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {searchResults.slice(0, 40).map((res, idx) => (
                  <Link
                    key={idx}
                    href={res.url}
                    className="block p-5 bg-white border border-gray-200 rounded-lg hover:border-gray-400 hover:shadow-sm transition"
                  >
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                      <span className="font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                        {res.source}
                      </span>
                      <span className="flex items-center gap-1 text-gray-900 font-medium">
                        본문 확인 <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-1">{res.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                      {res.content}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 기본 전체 문서 텍스트 목록 (3대 체계) */}
        {!searchQuery && (
          <div className="space-y-14 my-10">
            
            {/* 1. 고대 4대 보편 신경 */}
            <section>
              <div className="border-b-2 border-gray-900 pb-2 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center justify-between">
                  <span>1. 고대 4대 보편 신경 (Ecumenical Creeds)</span>
                  <span className="text-sm font-normal text-gray-500">4편 수록</span>
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  초대교회 공의회에서 삼위일체론과 기독론의 정통 신앙을 수호하기 위해 고백된 보편 신경입니다.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {creedsList.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/doctrines/creeds/${doc.slug}`}
                    className="p-5 bg-white border border-gray-200 rounded-lg hover:border-gray-400 hover:shadow-sm transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-700 font-medium">
                          {doc.year}
                        </span>
                        <span className="text-gray-400">{doc.englishTitle}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{doc.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                        {doc.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-sm font-semibold text-gray-900">
                      <span>전문 텍스트 열람</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* 2. 개혁주의 8대 신앙고백서 */}
            <section>
              <div className="border-b-2 border-gray-900 pb-2 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center justify-between">
                  <span>2. 개혁주의 신앙고백서 (Reformed Confessions)</span>
                  <span className="text-sm font-normal text-gray-500">8편 수록</span>
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  종교개혁의 성경적 교리를 장과 조항으로 서술한 역사적 표준 신앙고백서입니다. 한국장로교 12신조를 비롯해 스코틀랜드, 프랑스, 벨직, 도르트, 스위스 신앙고백을 망라합니다.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {confessionsList.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/doctrines/confessions/${doc.slug}`}
                    className="p-5 bg-white border border-gray-200 rounded-lg hover:border-gray-400 hover:shadow-sm transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-700 font-medium">
                          {doc.year}
                        </span>
                        <span className="text-gray-400">{doc.englishTitle}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{doc.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                        {doc.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-sm font-semibold text-gray-900">
                      <span>조항별 본문 열람</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* 3. 개혁주의 4대 교리문답서 */}
            <section>
              <div className="border-b-2 border-gray-900 pb-2 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center justify-between">
                  <span>3. 개혁주의 교리문답서 (Reformed Catechisms)</span>
                  <span className="text-sm font-normal text-gray-500">4편 수록</span>
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  문답(질문과 답변) 형식으로 성경 전체의 진리를 배우고 가르치도록 구성된 표준 교육서입니다.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {catechismsList.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/doctrines/catechisms/${doc.slug}`}
                    className="p-5 bg-white border border-gray-200 rounded-lg hover:border-gray-400 hover:shadow-sm transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-700 font-medium">
                          {doc.year}
                        </span>
                        <span className="text-gray-400">{doc.englishTitle}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{doc.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                        {doc.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-sm font-semibold text-gray-900">
                      <span>문답 전체 열람</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

          </div>
        )}

      </div>
    </div>
  );
}
