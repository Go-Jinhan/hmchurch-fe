"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  RotateCcw,
  Home,
  Copy,
  Check,
  Send,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  BookOpen,
} from "lucide-react";

interface OzicErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function OzicError({ error, reset }: OzicErrorProps) {
  const [copied, setCopied] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [userComment, setUserComment] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // 콘솔에 디버깅용 에러 출력
    console.error("[OZic AI Runtime Error]:", error);
  }, [error]);

  /** 깨진 세션 스토리지를 정리하고 안전하게 대화를 재시작 */
  const handleResetChat = () => {
    try {
      sessionStorage.removeItem("OZIC_CHAT_TURNS");
      sessionStorage.removeItem("OZIC_CHAT_IS_STREAMING");
    } catch (e) {
      console.warn("Failed to clear sessionStorage:", e);
    }
    reset();
  };

  /** 개발자 디버깅용 에러 로그 텍스트 구성 */
  const errorReportText = [
    `[OZic AI 오류 리포트]`,
    `일시: ${new Date().toLocaleString("ko-KR")}`,
    `에러 메시지: ${error?.message || "알 수 없는 런타임 오류"}`,
    error?.digest ? `Digest: ${error.digest}` : null,
    error?.stack ? `\n--- Stack Trace ---\n${error.stack}` : null,
    userComment.trim() ? `\n--- 사용자 상황 설명 ---\n${userComment.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(errorReportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // 복사 실패 시 폴백
      alert("클립보드 복사에 실패했습니다. 아래 상세 오류 내용을 직접 복사해 주세요.");
    }
  };

  const handleFakeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-dvh w-full bg-brand-beige px-4 py-24 dark:bg-[#20140D] md:px-8 md:py-28 flex items-center justify-center">
      <div className="mx-auto w-full max-w-3xl">
        {/* 메인 에러 안내 카드 */}
        <div
          data-glass="modal"
          className="relative overflow-hidden rounded-3xl border border-brand-gold/40 bg-white/70 p-6 shadow-2xl backdrop-blur-2xl dark:border-white/12 dark:bg-[#2E1F16]/85 sm:p-10"
        >
          {/* 상단 뱃지 */}
          <div className="flex items-center justify-between gap-3 border-b border-brand-gold/15 pb-5 dark:border-white/10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/40 bg-brand-gold/10 px-3 py-1 text-xs font-bold text-brand-gold-dark dark:text-brand-gold">
              <Sparkles className="h-3.5 w-3.5" />
              OZic AI 서비스 안내
            </span>
            <span className="text-[11px] font-mono font-medium text-brand-navy-light/60 dark:text-brand-grey/60">
              {error?.digest ? `ID: ${error.digest.slice(0, 8)}` : "SYSTEM_NOTICE"}
            </span>
          </div>

          {/* 타이틀 및 사과 문구 */}
          <div className="mt-6">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-amber-500/10 p-2.5 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400 shrink-0">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight text-brand-navy dark:text-white sm:text-2xl">
                  OZic AI 이용에 불편을 드려 죄송합니다.
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90">
                  신원균 목사님의 설교와 신학 자료를 바탕으로 성도님들의 질문에 답변해 드리는 도중,
                  일시적인 오류가 발생하여 대화가 중단되었습니다.
                </p>
              </div>
            </div>
          </div>

          {/* 무료 API 안내 및 양해 문구 (강조 박스) */}
          <div className="mt-6 rounded-2xl border border-amber-500/25 bg-amber-500/[0.07] p-4 text-xs sm:text-[13px] leading-relaxed text-brand-navy dark:border-amber-400/20 dark:bg-amber-400/[0.05] dark:text-brand-beige">
            <p className="font-semibold text-brand-gold-dark dark:text-brand-gold">
              💡 넓은 양해를 부탁드립니다
            </p>
            <p className="mt-1.5 text-brand-navy-light/95 dark:text-brand-beige/85">
              OZic AI는 외부 무료 AI API(Google Gemini)를 연동하여 교회 성도님들과 방문자분들께
              <strong> 전액 무료로 제공되고 있는 서비스</strong>입니다. 이로 인해 동시 접속량이
              급증하거나 API 일일 무료 쿼터 제한, 네트워크 순간 지연 등에 따라 예기치 못한 답변 생성
              오류가 발생할 수 있습니다. 성도님들의 너그러운 양해를 부탁드립니다.
            </p>
          </div>

          {/* 액션 버튼 그룹 */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleResetChat}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-gold px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand-gold/20 transition hover:bg-brand-gold-dark cursor-pointer dark:text-[#20140D]"
            >
              <RotateCcw className="h-4 w-4" />
              대화 초기화하고 다시 시작하기
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-gold/35 bg-white/60 px-5 py-3 text-sm font-bold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold cursor-pointer dark:border-white/12 dark:bg-white/[0.05] dark:text-brand-grey dark:hover:text-white"
            >
              <Home className="h-4 w-4" />
              홈으로 이동
            </Link>
          </div>

          {/* 대안 안내: Gemini NotebookLM 링크 */}
          <div className="mt-6 rounded-2xl border border-blue-400/30 bg-blue-500/[0.05] p-4 text-xs leading-relaxed text-brand-navy-light dark:border-blue-400/20 dark:text-brand-grey">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-bold text-blue-600 dark:text-blue-300">
                <BookOpen className="h-4 w-4" />
                대안 안내: 목사님 전용 NotebookLM
              </span>
              <Link
                href="/pastor"
                className="inline-flex items-center gap-1 font-semibold text-brand-gold hover:underline"
              >
                자료실 보기 <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
            <p className="mt-1 text-[12px] text-brand-navy-light/90 dark:text-brand-grey/80">
              OZic AI 복구가 지연되는 동안, 신원균 목사님의 원문 자료가 탑재된 6종의 구글
              NotebookLM을 통해 질문을 이어가실 수 있습니다.
            </p>
          </div>

          {/* ── 개발자 오류 제보 섹션 ── */}
          <div className="mt-8 border-t border-brand-gold/15 pt-6 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-brand-navy dark:text-brand-beige flex items-center gap-1.5">
                <span>🛠️</span>
                발생한 오류를 개발자에게 알려주기
              </h2>
              <button
                type="button"
                onClick={() => setShowDetails(!showDetails)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy-light/70 hover:text-brand-navy dark:text-brand-grey/70 dark:hover:text-white transition-colors cursor-pointer"
              >
                {showDetails ? "상세 정보 접기" : "상세 정보 보기"}
                {showDetails ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            </div>

            <p className="mt-1 text-xs text-brand-navy-light/70 dark:text-brand-grey/70 leading-relaxed">
              어떤 질문을 입력하셨는지 또는 어떤 상황에서 오류가 발생했는지 알려주시면, 개발자가 빠르게
              원인을 파악하여 서비스를 개선해 나가는 데 큰 도움이 됩니다.
            </p>

            {/* 에러 상세 내용 (접이식) */}
            {showDetails && (
              <div className="mt-3 rounded-xl border border-brand-gold/20 bg-black/5 p-3 dark:border-white/10 dark:bg-black/30">
                <div className="flex items-center justify-between pb-1.5 text-[11px] font-mono text-brand-navy-light/70 dark:text-brand-grey/70">
                  <span>에러 코드 / 내용</span>
                  <button
                    type="button"
                    onClick={handleCopyReport}
                    className="inline-flex items-center gap-1 font-bold text-brand-gold hover:underline cursor-pointer"
                  >
                    {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                    {copied ? "복사 완료" : "오류 내용 복사"}
                  </button>
                </div>
                <pre className="max-h-36 overflow-auto font-mono text-[11px] leading-tight text-red-700 dark:text-red-300 whitespace-pre-wrap break-all">
                  {error?.message || "알 수 없는 런타임 오류가 발생했습니다."}
                  {error?.digest ? `\nDigest: ${error.digest}` : ""}
                  {error?.stack ? `\n\nStack:\n${error.stack}` : ""}
                </pre>
              </div>
            )}

            {/* 제보 폼 */}
            {isSubmitted ? (
              <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center text-xs font-bold text-emerald-700 dark:text-emerald-300">
                ✅ 오류 제보가 접수되었습니다. 소중한 의견을 바탕으로 더욱 안정적인 OZic AI를
                만들어가겠습니다!
              </div>
            ) : (
              <form onSubmit={handleFakeSubmit} className="mt-4 space-y-3">
                <textarea
                  value={userComment}
                  onChange={(e) => setUserComment(e.target.value)}
                  placeholder="예: '십계명에 대해 질문하던 중 답변이 멈추고 에러가 났습니다' 등 당시 상황을 간단히 적어주세요."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-brand-gold/30 bg-white/80 p-3 text-xs leading-relaxed text-brand-navy placeholder:text-brand-navy-light/40 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold dark:border-white/12 dark:bg-[#1D120B]/80 dark:text-brand-beige dark:placeholder:text-brand-grey/40"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleCopyReport}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-gold/30 bg-white/50 px-3 py-1.5 text-xs font-semibold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold cursor-pointer dark:border-white/12 dark:bg-white/[0.04] dark:text-brand-grey"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "클립보드에 복사됨!" : "오류 리포트 클립보드 복사"}
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-navy px-4 py-1.5 text-xs font-bold text-white transition hover:bg-brand-navy-light cursor-pointer dark:bg-brand-gold dark:text-[#20140D] dark:hover:bg-brand-gold-dark"
                  >
                    <Send className="h-3.5 w-3.5" />
                    개발자에게 오류 제보하기
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
