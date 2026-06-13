"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, MessageCircleQuestion } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faqItems";

// 버튼의 입체감을 만드는 다층 그림자 (안쪽 하이라이트 + 음영 + 바닥 그림자)
const REST_SHADOW =
  "inset 0 2px 3px rgba(255,255,255,0.5), inset 0 -4px 7px rgba(0,0,0,0.28), 0 10px 20px -6px rgba(0,0,0,0.45), 0 4px 8px -3px rgba(0,0,0,0.3)";
const HOVER_SHADOW =
  "inset 0 2px 5px rgba(255,255,255,0.6), inset 0 -6px 11px rgba(0,0,0,0.32), 0 26px 40px -8px rgba(0,0,0,0.55), 0 12px 18px -5px rgba(0,0,0,0.42)";

export default function FaqWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // 드로어가 열렸을 때 ESC 키로 닫기 + 배경 스크롤 잠금
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  return (
    <>
      {/* 우측 하단 플로팅 버튼 */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="처음 오신 분들을 위한 자주 묻는 질문 열기"
        aria-expanded={isOpen}
        initial={{ opacity: 0, scale: 0.8, boxShadow: REST_SHADOW }}
        animate={{ opacity: 1, scale: 1, boxShadow: REST_SHADOW }}
        whileHover={{ y: -6, scale: 1.07, boxShadow: HOVER_SHADOW }}
        whileTap={{ y: -2, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 380, damping: 20 }}
        className="cursor-pointer fixed bottom-6 right-6 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#C08C5C] via-[#9E6F48] to-[#6E4A2D] dark:from-[#F7E4D2] dark:via-[#EAD0B9] dark:to-[#C9AE94] md:h-20 md:w-20"
      >
        <span className="select-none text-4xl font-black leading-none text-white [text-shadow:0_2px_3px_rgba(0,0,0,0.4),0_-1px_1px_rgba(255,255,255,0.35)] dark:text-[#2C1D13] dark:[text-shadow:0_1px_1px_rgba(255,255,255,0.6),0_-1px_2px_rgba(0,0,0,0.2)] md:text-5xl">
          ?
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* 배경 오버레이 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            />

            {/* 우측에서 좌측으로 슬라이드되는 드로어 */}
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="자주 묻는 질문"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-brand-beige shadow-2xl dark:bg-[#20140D]"
            >
              {/* 드로어 헤더 */}
              <div className="flex items-center justify-between border-b border-brand-gold/15 bg-white/50 px-6 py-5 dark:bg-brand-navy-light/20">
                <div className="flex items-center gap-2.5">
                  <MessageCircleQuestion className="text-brand-gold" size={22} />
                  <div className="flex flex-col">
                    <h2 className="text-lg font-bold leading-tight text-brand-navy dark:text-white">
                      자주 묻는 질문
                    </h2>
                    <p className="text-xs font-normal text-brand-navy-light/70 dark:text-brand-grey/70">
                      처음 오신 분들을 환영합니다
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="닫기"
                  className="cursor-pointer rounded-full p-2 text-brand-navy-light/60 transition-colors hover:bg-black/5 hover:text-brand-navy dark:text-brand-grey/60 dark:hover:bg-white/5 dark:hover:text-white"
                >
                  <X size={22} />
                </button>
              </div>

              {/* 질문 목록 */}
              <div className="custom-scrollbar flex-1 overflow-y-auto px-4 py-5">
                <ul className="flex flex-col gap-3">
                  {FAQ_ITEMS.map((item, index) => {
                    const isActive = openIndex === index;
                    return (
                      <li
                        key={item.question}
                        className="overflow-hidden rounded-2xl border border-brand-gold/15 bg-white shadow-sm dark:bg-[#32221A]"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenIndex(isActive ? null : index)}
                          aria-expanded={isActive}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-brand-grey/20 dark:hover:bg-brand-navy/30"
                        >
                          <span className="flex items-start gap-2.5 text-sm font-bold text-brand-navy dark:text-brand-grey">
                            <span className="mt-0.5 font-mono text-xs font-bold text-brand-gold">
                              Q{index + 1}
                            </span>
                            {item.question}
                          </span>
                          <motion.span
                            animate={{ rotate: isActive ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="shrink-0 text-brand-gold"
                          >
                            <ChevronDown size={18} />
                          </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              key="answer"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <p className="border-t border-brand-gold/10 px-5 py-4 text-sm font-normal leading-relaxed text-brand-navy-light dark:text-brand-grey/90">
                                {item.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-6 px-2 text-center text-xs font-normal leading-relaxed text-brand-navy-light/60 dark:text-brand-grey/60">
                  더 궁금하신 점은 목회자 및 새가족 담당 직분자에게
                  <br />
                  편하게 질문해 주세요.
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
