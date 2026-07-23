"use client";

import { useState } from "react";
import { 
  GEMINI_NOTEBOOKS_DATA, 
  GOOGLE_DRIVE_FOLDER_URL 
} from "@/lib/geminiNotebooksData";
import { 
  FolderLock, 
  ExternalLink, 
  Copy, 
  Check, 
  BookOpen, 
  Calendar, 
  FileText, 
  ArrowUpRight
} from "lucide-react";

export default function AdminNotebooksPage() {
  const [copied, setCopied] = useState(false);

  const copyDriveLink = () => {
    navigator.clipboard.writeText(GOOGLE_DRIVE_FOLDER_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 가장 최근 업데이트 일자 계산
  const latestUpdate = [...GEMINI_NOTEBOOKS_DATA].sort((a, b) =>
    b.lastUpdated.localeCompare(a.lastUpdated)
  )[0]?.lastUpdated;

  return (
    <div className="space-y-8">
      {/* 1. Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider mb-1">
          <BookOpen className="w-4 h-4" />
          <span>AI Knowledge Base Management</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-navy dark:text-white">
          Gemini Notebook 관리
        </h1>
        <p className="text-xs sm:text-sm text-brand-navy-light/70 dark:text-brand-grey/70 mt-1">
          구글 드라이브 학습 원본 자료 및 6개 Gemini Notebook AI 서재 링크를 한곳에서 관리합니다.
        </p>
      </div>

      {/* 2. Google Drive Data Archive Box */}
      <section className="relative overflow-hidden rounded-2xl border-2 border-brand-gold/30 bg-gradient-to-br from-white via-amber-50/40 to-amber-100/30 dark:from-[#261B14] dark:via-[#20150F] dark:to-[#1A110B] p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-700 dark:text-amber-400 shrink-0 border border-amber-500/20">
              <FolderLock className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300">
                  Google Drive
                </span>
                <span className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 font-mono">
                  최근 전체 업데이트: {latestUpdate}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-brand-navy dark:text-white mt-1">
                Gemini Notebook 학습 자료 구글 드라이브
              </h2>
              <p className="text-xs sm:text-sm text-brand-navy-light/80 dark:text-brand-grey/80 mt-1 leading-relaxed max-w-2xl">
                신원균 목사님의 설교 자막, 네이버 카페 요약 글, 조직신학 교리 정리 문서 등 AI가 학습하는 모든 원본 데이터 파일이 저장된 통합 구글 드라이브 아카이브입니다.
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col items-stretch justify-end gap-2.5 shrink-0">
            <a
              href={GOOGLE_DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gold hover:bg-brand-gold-dark text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200 cursor-pointer"
            >
              <span>구글 드라이브 열기</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              onClick={copyDriveLink}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-brand-gold/30 bg-white/80 dark:bg-white/5 hover:bg-white text-brand-navy dark:text-brand-grey font-semibold text-xs transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "복사됨!" : "링크 복사"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Quick Access Mini Box Buttons Bar */}
      <section className="space-y-3">
        <h3 className="text-sm font-bold text-brand-navy dark:text-white flex items-center gap-2">
          <span>빠른 노트북 연결 (미니 박스)</span>
          <span className="text-[11px] font-normal text-brand-gold">클릭 시 바로 이동</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {GEMINI_NOTEBOOKS_DATA.map((nb) => (
            <a
              key={nb.id}
              href={nb.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col p-3 rounded-xl border border-brand-gold/20 bg-white dark:bg-[#251A13] hover:border-brand-gold hover:bg-brand-gold/10 transition-all cursor-pointer shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-brand-gold group-hover:underline">
                  {nb.badge}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-brand-gold opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="text-xs font-bold text-brand-navy dark:text-white truncate mt-1">
                {nb.title}
              </span>
              <span className="text-[10px] text-brand-navy-light/60 dark:text-brand-grey/60 font-mono mt-0.5">
                {nb.lastUpdated}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 4. Notebook Details Grid */}
      <section className="space-y-4">
        <h3 className="text-base font-bold text-brand-navy dark:text-white">
          전체 Gemini Notebook 목록 및 상세 현황
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GEMINI_NOTEBOOKS_DATA.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between p-5 rounded-2xl border border-brand-gold/15 bg-white dark:bg-[#251A13] shadow-xs hover:border-brand-gold/40 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 text-[10px] font-extrabold rounded-md bg-brand-gold/15 text-brand-gold">
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-mono text-brand-navy-light/60 dark:text-brand-grey/60 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-brand-gold" />
                    {item.lastUpdated}
                  </span>
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-brand-navy dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-brand-navy-light/75 dark:text-brand-grey/75 mt-1 line-clamp-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-brand-gold/10 flex items-center justify-between">
                <span className="text-[11px] text-brand-navy-light/60 dark:text-brand-grey/60 flex items-center gap-1">
                  <FileText className="w-3 h-3 text-brand-gold" />
                  학습 문서 약 {item.docCount}개
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-navy dark:bg-white/10 hover:bg-brand-gold text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>노트북 열기</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
