"use client";

import { useState } from "react";
import { ArrowUpRight, Cpu, Bug } from "lucide-react";
import { GEMINI_NOTEBOOKS_DATA } from "@/lib/geminiNotebooksData";
import { OZIC_REQUEST_TOO_LARGE_MESSAGE } from "@/lib/ozicApi";
import BugReportModal from "@/components/common/BugReportModal";

/**
 * OZic 답변 생성이 실패했을 때 답변 말풍선 안에 보여 주는 대체 화면.
 * 빨간 에러 문구 대신, 친절한 상황 안내와 버그 리포트 버튼, 그리고
 * 답변이 가능해질 때까지 Gemini Notebook 6종으로 계속 질문할 수 있도록 안내한다.
 */
export default function ErrorFallback({ error }: { error?: string }) {
  const [isBugModalOpen, setIsBugModalOpen] = useState(false);

  if (error === OZIC_REQUEST_TOO_LARGE_MESSAGE) {
    return (
      <div className="mt-1 flex flex-col gap-3">
        <p className="text-[13px] leading-relaxed text-brand-navy-light/85 dark:text-brand-grey/85">
          {OZIC_REQUEST_TOO_LARGE_MESSAGE}
        </p>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("ozic-new-chat"))}
          className="self-start rounded-xl border border-brand-gold/40 px-3 py-2 text-xs font-semibold text-brand-gold-dark dark:text-brand-gold"
        >
          새 대화 시작
        </button>
      </div>
    );
  }

  return (
    <div className="mt-1 flex flex-col gap-3.5">
      {/* 친절한 장애 안내 및 버그 리포트 동선 */}
      <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4 backdrop-blur-sm dark:border-amber-500/20 dark:bg-amber-500/10">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-200">
            <span className="text-base">⚠️</span>
            <span>지금은 답변 생성이 원활하지 않습니다</span>
          </div>
          <p className="text-[13px] leading-relaxed text-brand-navy-light/90 dark:text-brand-grey/90">
            담당 개발자에게 오류 알림이 전달되었으니, <strong>10분 ~ 30분 후</strong> 다시 시도해 주세요.
            <br className="hidden sm:inline" />
            이후에도 계속 답변이 나오지 않을 시 아래 버튼을 통해 <strong>개발자에게 직접 알려주시기 바랍니다.</strong>
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setIsBugModalOpen(true)}
              aria-label="버그 제보"
              data-glass
              className="relative isolate overflow-hidden cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-brand-gold/35 bg-white/40 dark:border-white/12 dark:bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-brand-navy-light dark:text-brand-grey transition-all duration-300 hover:border-brand-gold hover:text-brand-gold"
            >
              <Bug className="h-3 w-3 text-amber-600 dark:text-amber-400" />
              <span>버그 익명 제보</span>
            </button>
          </div>
        </div>
      </div>

      {/* 대안 제시: Gemini Notebook 안내 */}
      <div className="flex flex-col gap-2 pt-1">
        <p className="text-[13px] font-medium leading-relaxed text-brand-navy-light/85 dark:text-brand-grey/85">
          답변이 가능한 시점까지, 아래 <strong>Gemini Notebook</strong>에서 계속 질문해 보세요.
        </p>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {GEMINI_NOTEBOOKS_DATA.map((notebook) => (
            <a
              key={notebook.id}
              href={notebook.url}
              target="_blank"
              rel="noopener noreferrer"
              data-glass
              style={{ "--glass-glow-rgb": "59, 130, 246" } as React.CSSProperties}
              className="group flex items-center gap-3 overflow-hidden rounded-2xl border-2 border-blue-400/40 bg-gradient-to-r from-blue-500/10 via-brand-gold/5 to-transparent px-4 py-3 backdrop-blur-md transition-all hover:border-blue-400/70 hover:from-blue-500/15 dark:border-blue-400/30 dark:from-blue-500/10"
            >
              <div className="shrink-0 rounded-xl bg-blue-500/10 p-2.5 shadow-inner transition-colors group-hover:bg-blue-500/20">
                <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-300" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="mb-1 inline-flex items-center gap-1 text-[10px] font-black tracking-wider text-blue-600 dark:text-blue-300">
                  Gemini Notebook
                </span>
                <p className="text-xs leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/80">
                  <strong className="text-brand-navy dark:text-brand-beige">{notebook.title}</strong>{" "}
                  — {notebook.desc}
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-brand-gold-dark dark:text-brand-gold">
                  {notebook.title} 노트북에서 이어서 질문하기
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* 신학 주의사항 */}
      <div className="flex items-start gap-1.5 pt-3 text-[11px] font-semibold leading-relaxed text-brand-gold-dark dark:text-brand-gold mt-1 border-t border-brand-gold/15 dark:border-brand-gold/10">
        <span className="shrink-0" aria-hidden="true">⚠️</span>
        <span>
          OZic AI는 정확하지 않을 수 있으니, 출처 참고 자료를 다시 한 번 자세히 확인해 주시고
          중요한 질문은 신원균 목사님께 직접 상담받으시길 권장합니다.
        </span>
      </div>

      {/* 버그 리포트 모달 */}
      <BugReportModal
        isOpen={isBugModalOpen}
        onClose={() => setIsBugModalOpen(false)}
        errorInfo={{
          message: error || "OZic AI 답변 생성 오류 (사용자 직접 보고)",
        }}
      />
    </div>
  );
}
