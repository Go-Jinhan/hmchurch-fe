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
            className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-brand-gold/20 bg-brand-beige p-6 text-center shadow-2xl dark:bg-[#20140D]"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-1.5 text-brand-navy-light/50 transition-colors hover:bg-black/5 hover:text-brand-navy dark:text-brand-grey/50 dark:hover:bg-white/5 dark:hover:text-white"
              aria-label="닫기"
            >
              <X size={18} />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-red-500 dark:text-red-400">
              <AlertCircle size={28} />
            </div>

            {title && (
              <h2 className="mt-4 text-lg font-bold text-brand-navy dark:text-white">
                {title}
              </h2>
            )}

            <p className="mt-2 text-sm leading-relaxed text-brand-navy-light/85 dark:text-brand-grey/80">
              {message}
            </p>

            <button
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-brand-gold px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#c2a348] dark:text-brand-navy"
            >
              {confirmLabel}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
