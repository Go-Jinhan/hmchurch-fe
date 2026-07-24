"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, MessageCircleQuestion, ArrowRight } from "lucide-react";
import { FAQ_ITEMS, FAQ_CATEGORIES, type FaqCategory } from "@/data/faqItems";

// "전체"를 포함한 인덱스 탭 목록
const TABS: { id: "all" | FaqCategory; label: string }[] = [
  { id: "all", label: "전체" },
  ...FAQ_CATEGORIES,
];

export default function FaqWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | FaqCategory>("all");
  // 펼쳐진 질문을 질문 문자열로 추적 (탭 전환 시 인덱스 꼬임 방지)
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const visibleItems =
    activeTab === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeTab);

  // 외부(예: 주요 링크 카드)에서 발행하는 open-faq 이벤트로 드로어 열기
  useEffect(() => {
    const openDrawer = () => setIsOpen(true);
    window.addEventListener("open-faq", openDrawer);
    return () => window.removeEventListener("open-faq", openDrawer);
  }, []);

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
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.1 }}
        data-glass className="group cursor-pointer fixed bottom-6 right-6 z-40 flex h-12 w-12 lg:h-[68px] lg:w-[68px] items-center justify-center rounded-full bg-brand-gold/95 backdrop-blur-md border border-white/20 shadow-[0_5px_14px_rgba(0,0,0,0.18)] ring-1 ring-inset ring-white/12 overflow-hidden transition-all duration-300 hover:bg-brand-gold dark:bg-[#EAD0B9]/95 dark:border-white/12 dark:ring-white/8 dark:hover:bg-[#EAD0B9]"
      >
        {/* 유리 표면 하이라이트 */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/28 via-transparent to-black/8 dark:from-white/22"
        />

        {/* 입체감을 살짝 준 물음표 */}
        <span className="relative z-10 select-none text-xl lg:text-3xl font-bold leading-none text-white dark:text-[#2C1D13] drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.28)] dark:drop-shadow-[0_1px_1px_rgba(255,255,255,0.35)]">
          ?
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* 배경 오버레이 — 헤더(z-50)까지 덮어 함께 블러 처리 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[55] bg-black/50 backdrop-blur-sm"
            />

            {/* 우측에서 좌측으로 슬라이드되는 드로어 */}
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="자주 묻는 질문"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={{ left: 0.02, right: 1 }}
              dragSnapToOrigin
              onDragEnd={(_event, info) => {
                // 오른쪽으로 60px 이상 밀었거나 스와이프 속도가 빠를 때 드로어 완전 닫기
                if (info.offset.x > 60 || info.velocity.x > 200) {
                  setIsOpen(false);
                }
              }}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 32 }}
              className="fixed right-0 top-0 z-[56] flex h-full w-full max-w-md flex-col border-l border-white/30 bg-brand-beige/90 backdrop-blur-2xl backdrop-saturate-150 shadow-2xl md:max-w-lg lg:max-w-xl dark:border-white/10 dark:bg-[#20140D]/90 touch-pan-y"
            >
              {/* 드로어 헤더 */}
              <div className="flex items-center justify-between border-b border-brand-gold/15 bg-white/45 backdrop-blur-xl backdrop-saturate-150 px-6 py-5 dark:bg-brand-navy-light/20">
                <div className="flex items-center gap-4">
                  <MessageCircleQuestion className="text-brand-gold" size={22} />
                  <div className="flex flex-col gap-1.5">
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
                  data-glass
                  className="relative cursor-pointer rounded-full border border-brand-gold/55 bg-white/45 p-2 text-brand-navy-light/70 shadow-[0_2px_8px_rgba(88,63,47,0.10)] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-md transition-colors hover:bg-white/70 hover:text-brand-navy dark:border-white/12 dark:bg-white/[0.06] dark:text-brand-grey/70 dark:ring-white/8 dark:hover:bg-white/[0.12] dark:hover:text-white"
                >
                  <X size={22} />
                </button>
              </div>

              {/* 주제별 인덱스 탭 */}
              <div className="custom-scrollbar flex shrink-0 gap-2 overflow-x-auto border-b border-brand-gold/15 px-4 py-3">
                {TABS.map((tab) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id);
                        setOpenQuestion(null);
                      }}
                      aria-pressed={isSelected}
                      data-glass
                      className={`relative shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide ring-1 ring-inset backdrop-blur-md transition-colors ${
                        isSelected
                          ? "border-white/35 bg-brand-gold/85 text-white shadow-[0_2px_8px_rgba(88,63,47,0.18)] ring-white/25 dark:border-white/15 dark:bg-[#EAD0B9]/85 dark:text-[#2C1D13] dark:ring-white/10"
                          : "border-brand-gold/55 bg-white/45 text-brand-navy-light/70 shadow-[0_2px_6px_rgba(88,63,47,0.08)] ring-brand-gold/35 hover:bg-white/70 dark:border-white/12 dark:bg-white/[0.06] dark:text-brand-grey/70 dark:ring-white/8 dark:hover:bg-white/[0.12]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* 질문 목록 */}
              <div className="custom-scrollbar flex-1 overflow-y-auto px-4 py-5">
                <ul className="flex flex-col gap-3">
                  {visibleItems.map((item) => {
                    const isActive = openQuestion === item.question;
                    return (
                      <li
                        key={item.question}
                        data-glass
                        className="relative overflow-hidden rounded-2xl border border-brand-gold/55 bg-white/50 shadow-[0_2px_10px_rgba(88,63,47,0.08)] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#32221A]/60 dark:ring-white/8"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenQuestion(isActive ? null : item.question)}
                          aria-expanded={isActive}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-brand-grey/20 dark:hover:bg-brand-navy/30"
                        >
                          <span className="flex items-start gap-2.5 text-[13px] font-bold text-brand-navy sm:text-sm lg:text-base dark:text-brand-grey">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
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
                              <div className="border-t border-brand-gold/10 px-5 py-4">
                                <p className="text-[13px] font-normal leading-relaxed text-brand-navy-light sm:text-sm lg:text-base dark:text-brand-grey/90">
                                  {item.answer}
                                </p>
                                {item.link && (
                                  <Link
                                    href={item.link.href}
                                    onClick={() => setIsOpen(false)}
                                    data-glass
                                    className="relative mt-3 inline-flex items-center gap-1 rounded-full border border-brand-gold/55 bg-brand-gold/12 px-3 py-1.5 text-xs font-bold text-brand-gold shadow-[0_2px_6px_rgba(88,63,47,0.10)] ring-1 ring-inset ring-white/30 backdrop-blur-md transition-colors hover:bg-brand-gold/22 dark:border-white/12 dark:bg-[#EAD0B9]/12 dark:text-[#EAD0B9] dark:ring-white/8 dark:hover:bg-[#EAD0B9]/22"
                                  >
                                    {item.link.label}
                                    <ArrowRight size={13} />
                                  </Link>
                                )}
                              </div>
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
