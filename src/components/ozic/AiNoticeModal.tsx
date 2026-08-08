"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

type AiNoticeModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const NOTICE_INTRO = "AI는 답변 속도와 편의성에서 큰 유익이 있지만 반드시 주의해야 하는 부분이 있습니다.";

/** 핵심 주의사항만 추려 하이라이트로 강조한다 */
const NOTICE_KEY_POINTS = [
  "분당한마음개혁교회 AI는 신원균 목사님의 설교와 가르침 자료를 기반으로 하여 정확도가 90~100%에 가깝지만, 개인의 주관적인 상황을 분석하고 적용하는 데는 정확도가 떨어집니다.",
  "진학, 결혼, 사업, 투자, 이사 등 개인의 사적이고 구체적인 질문에는 오류가 발생할 수 있습니다.",
  "자신의 상황을 객관적으로 적지 못하고 주관적인 감정으로 질문하면, AI가 객관적 답변이 아니라 원하는 방향으로 답할 수 있습니다.",
];

const NOTICE_CLOSING =
  "이런 문제는 반드시 목회자와의 상담을 통해 올바른 방향을 잡아야 합니다. AI는 항상 보조적 도구로 사용하시고, 신원균 목사님과의 상담을 우선적으로 여겨 주시기 바랍니다.";

export default function AiNoticeModal({ isOpen, onClose }: AiNoticeModalProps) {
  // body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ESC 키로 닫기
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            data-glass="modal"
            className="relative w-full max-w-2xl max-h-[85vh] bg-brand-beige/88 dark:bg-[#20140D]/88 border border-white/45 ring-1 ring-inset ring-white/25 backdrop-blur-2xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between gap-3 p-5 md:p-6 border-b border-brand-gold/10 bg-white/50 dark:bg-brand-navy-light/20">
              <h3 className="flex items-center gap-2 text-lg font-bold leading-tight text-brand-navy dark:text-white">
                <span aria-hidden="true">⚠️</span>
                AI 사용 시 주의사항
              </h3>
              <button
                onClick={onClose}
                data-glass
                className="relative p-2 text-brand-navy-light/70 hover:text-brand-navy dark:text-brand-grey/70 dark:hover:text-white transition-colors rounded-full shrink-0 border border-brand-gold/55 bg-white/45 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-md dark:border-white/12 dark:bg-white/[0.06] dark:ring-white/8 cursor-pointer"
                aria-label="모달 닫기"
              >
                <X size={22} />
              </button>
            </div>

            {/* ── Body (scroll) ── */}
            <div className="overflow-y-auto p-5 md:p-8 custom-scrollbar space-y-5">
              <p className="text-sm md:text-[15px] leading-relaxed text-brand-navy-light dark:text-brand-grey/90">
                {NOTICE_INTRO}
              </p>

              <div className="flex items-start gap-2 rounded-lg bg-amber-100 p-3.5 dark:bg-amber-300/20">
                <span aria-hidden="true" className="mt-0.5 shrink-0">
                  ⚠️
                </span>
                <div className="space-y-2">
                  {NOTICE_KEY_POINTS.map((point, i) => (
                    <p
                      key={i}
                      className="text-sm font-bold leading-relaxed text-brand-navy dark:text-amber-100 md:text-[15px]"
                    >
                      {point}
                    </p>
                  ))}
                </div>
              </div>

              <p className="text-sm font-semibold leading-relaxed text-brand-navy dark:text-brand-grey md:text-[15px]">
                {NOTICE_CLOSING}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
