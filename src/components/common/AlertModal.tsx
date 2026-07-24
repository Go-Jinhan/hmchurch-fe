"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, X } from "lucide-react";

type AlertModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message: string;
  confirmLabel?: string;
};

/**
 * 단일 메시지를 보여주는 재사용 알림 모달. 로그인 실패 등 사용자 피드백에 사용한다.
 */
export default function AlertModal({
  isOpen,
  onClose,
  title = "알림",
  message,
  confirmLabel = "확인",
}: AlertModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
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
            data-glass="modal"
            className="relative w-full max-w-[19rem] overflow-hidden rounded-3xl border-2 border-white/60 bg-brand-beige/88 dark:bg-[#20140D]/88 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-inset ring-white/30 p-5 text-center shadow-2xl dark:border-white/18 sm:max-w-sm sm:p-6 md:max-w-md md:p-7"
          >
            <button
              onClick={onClose}
              data-glass="glow"
              className="absolute right-3 top-3 rounded-full p-1.5 text-brand-navy-light/50 transition-colors hover:bg-black/5 hover:text-brand-navy dark:text-brand-grey/50 dark:hover:bg-white/5 dark:hover:text-white sm:right-4 sm:top-4"
              aria-label="닫기"
            >
              <X size={18} />
            </button>

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500 dark:text-red-400 sm:h-14 sm:w-14">
              <AlertCircle className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>

            {title && (
              <h2 className="mt-3 text-base font-bold text-brand-navy dark:text-white sm:mt-4 sm:text-lg md:text-xl">
                {title}
              </h2>
            )}

            <p className="mt-2 whitespace-pre-line text-[13px] leading-relaxed text-brand-navy-light/85 dark:text-brand-grey/80 sm:text-sm md:text-base">
              {message}
            </p>

            <button
              onClick={onClose}
              data-glass="glow"
              className="relative mt-5 w-full cursor-pointer rounded-xl bg-brand-gold px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#c2a348] dark:text-brand-navy sm:mt-6 sm:py-3 md:text-base"
            >
              {confirmLabel}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
