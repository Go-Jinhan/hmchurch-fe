"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bug, X, Send, Copy, Check, Loader2 } from "lucide-react";

interface BugReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  errorInfo?: {
    message?: string;
    digest?: string;
  };
}

export default function BugReportModal({
  isOpen,
  onClose,
  errorInfo,
}: BugReportModalProps) {
  const [content, setContent] = useState("");
  const [contact, setContact] = useState("");
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // 모달 열릴 때 body 스크롤 잠금
  useEffect(() => {
    if (isOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      setSubmitError("");
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [isOpen]);

  // ESC 키 닫기
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    const text = [
      `[버그 리포트 정보]`,
      `일시: ${new Date().toLocaleString("ko-KR")}`,
      errorInfo?.message ? `에러: ${errorInfo.message}` : null,
      errorInfo?.digest ? `ID: ${errorInfo.digest}` : null,
      content.trim() ? `내용: ${content.trim()}` : null,
      contact.trim() ? `연락처: ${contact.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("클립보드 복사에 실패했습니다.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/bug-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: content.trim(),
          contact: contact.trim(),
          errorMessage: errorInfo?.message,
          errorDigest: errorInfo?.digest,
          pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
          userAgent: typeof navigator !== "undefined" ? navigator.userAgent : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "전송에 실패했습니다.");
      }

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setContent("");
        setContact("");
        onClose();
      }, 2500);
    } catch (err: unknown) {
      console.error("[Bug Report Error]:", err);
      const msg = err instanceof Error ? err.message : "디스코드 전송에 실패했습니다.";
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overscroll-contain"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            data-glass="modal"
            className="relative w-full max-w-lg rounded-3xl border border-brand-gold/40 bg-brand-beige/95 p-6 shadow-2xl backdrop-blur-2xl dark:border-white/12 dark:bg-[#20140D]/95 sm:p-8 flex flex-col overscroll-contain"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-brand-gold/15 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-amber-500/15 p-2 text-amber-600 dark:text-amber-400">
                  <Bug className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-brand-navy dark:text-white">
                    개발자에게 버그 내용 제보하기
                  </h3>
                  <p className="text-xs text-brand-navy-light/70 dark:text-brand-grey/70">
                    빠른 시일 내에 확인하여 수정하도록 하겠습니다.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                data-glass
                className="relative p-2 text-brand-navy-light/70 hover:text-brand-navy dark:text-brand-grey/70 dark:hover:text-white transition-colors rounded-full border border-brand-gold/35 bg-white/40 cursor-pointer"
                aria-label="닫기"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            {isSubmitted ? (
              <div className="py-8 text-center space-y-2">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-bold text-brand-navy dark:text-white">
                  소중한 제보 감사합니다!
                </h4>
                <p className="text-xs text-brand-navy-light/80 dark:text-brand-grey/80">
                  개발자에게 내용이 전달되었습니다. 빠르게 개선하겠습니다.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {errorInfo?.message && (
                  <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-xs font-mono text-red-600 dark:text-red-400 flex items-start justify-between gap-2">
                    <span className="line-clamp-2">{errorInfo.message}</span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="shrink-0 text-brand-gold hover:underline font-bold"
                    >
                      {copied ? "복사됨" : "복사"}
                    </button>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-brand-navy dark:text-brand-beige mb-1.5">
                    버그 및 오류 발생 상황 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="어떤 질문을 하던 중이었는지, 어떤 문제가 발생했는지 자유롭게 적어주세요."
                    className="w-full resize-none rounded-xl border border-brand-gold/30 bg-white/70 p-3 text-xs leading-relaxed text-brand-navy placeholder:text-brand-navy-light/40 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold dark:border-white/12 dark:bg-[#2C1D13]/70 dark:text-white dark:placeholder:text-brand-grey/40"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy dark:text-brand-beige mb-1.5">
                    연락처 또는 이메일 (선택)
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="결과 안내나 추가 확인이 필요할 경우 남겨주세요."
                    className="w-full rounded-xl border border-brand-gold/30 bg-white/70 px-3 py-2.5 text-xs text-brand-navy placeholder:text-brand-navy-light/40 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold dark:border-white/12 dark:bg-[#2C1D13]/70 dark:text-white dark:placeholder:text-brand-grey/40"
                  />
                </div>

                {submitError && (
                  <div className="rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400">
                    ⚠️ {submitError}
                  </div>
                )}

                {/* Footer buttons */}
                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isSubmitting}
                    className="rounded-xl border border-brand-gold/30 px-4 py-2.5 text-xs font-semibold text-brand-navy hover:bg-black/5 dark:border-white/10 dark:text-brand-grey dark:hover:bg-white/5 cursor-pointer disabled:opacity-50"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gold px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-brand-gold-dark dark:text-[#20140F] cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        전송 중...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        제보하기
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
