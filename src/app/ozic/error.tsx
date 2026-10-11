"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";
import StatusPage from "@/components/common/StatusPage";
import BugReportModal from "@/components/common/BugReportModal";

interface OzicErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function OzicError({ error, reset }: OzicErrorProps) {
  const [isBugModalOpen, setIsBugModalOpen] = useState(false);

  useEffect(() => {
    console.error("[OZic AI Runtime Error]:", error);
  }, [error]);

  /** 대화 내용을 삭제하지 않고 새로고침하듯 다시 시도 */
  const handleRetry = () => {
    try {
      reset();
    } catch {
      window.location.reload();
    }
  };

  return (
    <>
      <StatusPage
        status="500"
        eyebrow="OZic AI Temporary Error"
        title="OZic AI 이용에 불편을 드려 죄송합니다."
        description={
          <div className="space-y-3">
            <p className="text-base sm:text-lg leading-relaxed text-brand-navy dark:text-brand-grey font-medium">
              일시적인 시스템 오류로 대화가 중단되었습니다. 잦은 오류로 불편을 드려 죄송합니다.
            </p>
            <div className="rounded-xl border border-brand-gold/30 bg-brand-gold/10 px-4 py-3 text-xs sm:text-sm leading-relaxed text-brand-navy dark:border-brand-gold/20 dark:bg-brand-gold/5 dark:text-brand-beige">
              💡 <strong>[안내]</strong> OZic AI는 무료 API를 기반으로 운영되는 무료 서비스로, 간혹 오류가 발생할 수 있으니 너그러운 양해를 부탁드립니다. 지속적인 문제 발생 시 아래 버튼을 통해 개발자에게 익명으로 버그 내용을 보내주시기 바랍니다 (버그 제보는 개발자에게 큰 힘이 됩니다). 빠른 시일 내에 수정하도록 하겠습니다.
            </div>
          </div>
        }
        imageCaption="일시적인 오류입니다. '다시 시도하기' 버튼을 누르시거나 잠시 후 이용해 주세요."
        primaryAction={{
          label: "다시 시도하기",
          onClick: handleRetry,
          icon: "retry",
        }}
        secondaryAction={{
          label: "홈으로 이동",
          href: "/",
          icon: "home",
        }}
        extraAction={{
          label: "익명으로 버그 제보",
          onClick: () => setIsBugModalOpen(true),
          icon: "bug",
        }}
        quickLinks={[]}
        bottomContent={
          <Link
            href="/pastor#notebook-lm"
            data-glass
            style={{ "--glass-glow-rgb": "59, 130, 246" } as React.CSSProperties}
            className="group flex items-center justify-between gap-4 overflow-hidden rounded-2xl border-2 border-blue-400/40 bg-gradient-to-r from-blue-500/15 via-blue-500/5 to-transparent p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:border-blue-400/70 hover:from-blue-500/25 hover:shadow-lg hover:shadow-blue-500/10 dark:border-blue-400/30 dark:from-blue-500/10 dark:hover:border-blue-400/60"
          >
            <div className="flex items-center gap-3.5">
              <div className="rounded-xl bg-blue-500/15 p-2.5 text-blue-600 dark:bg-blue-400/15 dark:text-blue-300 shadow-inner group-hover:scale-105 transition-transform">
                <Cpu className="h-6 w-6" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-black tracking-wider text-blue-600 dark:text-blue-300 uppercase">
                  Gemini Notebook
                </span>
                <h3 className="text-sm sm:text-base font-bold text-brand-navy dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                  Gemini Notebook에 질문하기
                </h3>
                <p className="text-xs text-brand-navy-light/80 dark:text-brand-grey/80 mt-0.5">
                  답변이 복구되는 동안 신원균 목사님 전용 NotebookLM(6종) 섹션에서 질문을 이어가실 수 있습니다.
                </p>
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-300 pr-2">
              <span>바로가기</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        }
      />

      {/* 개발자 버그 제보 모달 */}
      <BugReportModal
        isOpen={isBugModalOpen}
        onClose={() => setIsBugModalOpen(false)}
        errorInfo={{
          message: error?.message,
          digest: error?.digest,
        }}
      />
    </>
  );
}
