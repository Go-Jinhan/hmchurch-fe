"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bug, X, Send, Check, Loader2, Image as ImageIcon, Trash2 } from "lucide-react";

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
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const processImageFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("이미지 파일만 첨부할 수 있습니다.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      alert("이미지 용량은 최대 8MB까지 첨부할 수 있습니다.");
      return;
    }
    setImageFile(file);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // 클립보드 붙여넣기(Ctrl+V / Cmd+V)로 스크린샷 즉시 첨부 지원
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (!isOpen) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith("image/")) {
          const file = items[i].getAsFile();
          if (file) {
            processImageFile(file);
            break;
          }
        }
      }
    };
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [isOpen, imagePreview]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const formData = new FormData();
      formData.append("content", content.trim());
      if (imageFile) {
        formData.append("image", imageFile);
      }
      if (errorInfo?.message) {
        formData.append("errorMessage", errorInfo.message);
      }
      if (errorInfo?.digest) {
        formData.append("errorDigest", errorInfo.digest);
      }
      if (typeof window !== "undefined") {
        formData.append("pageUrl", window.location.href);
        formData.append("clientTime", new Date().toISOString());
      }
      if (typeof navigator !== "undefined") {
        formData.append("userAgent", navigator.userAgent);
      }

      const res = await fetch("/api/bug-report", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "전송에 실패했습니다.");
      }

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setContent("");
        handleRemoveImage();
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
                    개발자에게 익명으로 버그 제보하기
                  </h3>
                  <p className="text-xs text-brand-navy-light/70 dark:text-brand-grey/70">
                    버그 제보는 개발자에게 큰 힘이 됩니다. 개인정보 없이 안전하게 전달됩니다.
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
                  개발자에게 익명으로 전달되었습니다. 빠르게 확인 후 개선하겠습니다.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-brand-navy dark:text-brand-beige mb-1.5">
                    버그 및 오류 발생 상황 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="어떤 질문을 하던 중이었는지, 어떤 문제가 발생했는지 자유롭게 적어주세요. 개인정보나 연락처는 적지 않으셔도 괜찮습니다."
                    className="w-full resize-none rounded-xl border border-brand-gold/30 bg-white/70 p-3 text-xs leading-relaxed text-brand-navy placeholder:text-brand-navy-light/40 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold dark:border-white/12 dark:bg-[#2C1D13]/70 dark:text-white dark:placeholder:text-brand-grey/40"
                    required
                  />

                  {/* 스크린샷 이미지 첨부 및 미리보기 */}
                  {imagePreview ? (
                    <div className="mt-2.5 overflow-hidden rounded-2xl border border-brand-gold/35 bg-brand-gold/10 p-2 dark:border-white/12 dark:bg-white/5">
                      <div className="flex items-center gap-3">
                        <img
                          src={imagePreview}
                          alt="첨부 스크린샷 미리보기"
                          className="h-14 w-14 rounded-xl object-cover border border-black/10 dark:border-white/10"
                        />
                        <div className="flex-1 min-w-0 text-left">
                          <p className="truncate text-xs font-bold text-brand-navy dark:text-white">
                            {imageFile?.name || "첨부 이미지"}
                          </p>
                          <p className="text-[11px] text-brand-navy-light/70 dark:text-brand-grey/70">
                            {imageFile ? `${(imageFile.size / 1024).toFixed(1)} KB` : ""} · 스크린샷 첨부됨
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="rounded-full p-1.5 text-brand-navy-light/70 hover:bg-black/10 hover:text-red-600 dark:text-brand-grey/70 dark:hover:bg-white/10 dark:hover:text-red-400 transition-colors cursor-pointer"
                          title="이미지 삭제"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        data-glass
                        className="inline-flex items-center gap-1.5 rounded-xl border border-brand-gold/35 bg-white/50 px-3 py-1.5 text-[11px] font-semibold text-brand-navy-light hover:border-brand-gold hover:text-brand-gold dark:border-white/12 dark:bg-white/[0.06] dark:text-brand-grey dark:hover:text-brand-gold transition-colors cursor-pointer"
                      >
                        <ImageIcon className="h-3.5 w-3.5" />
                        <span>스크린샷 첨부 (또는 붙여넣기)</span>
                      </button>
                      <span className="text-[10px] text-brand-navy-light/50 dark:text-brand-grey/50">
                        선택 사항 · 최대 8MB
                      </span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </div>
                  )}

                  <p className="mt-1.5 text-[11px] text-brand-navy-light/60 dark:text-brand-grey/60">
                    이메일이나 전화번호 등 개인정보는 일체 요구하거나 수집하지 않습니다.
                  </p>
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
                        익명으로 제보하기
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
