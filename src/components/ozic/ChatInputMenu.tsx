"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Image as ImageIcon, UserRound, X } from "lucide-react";
import { AGE_TIERS, getAgeTier, type AgeTierId } from "@/lib/ozicAgeTiers";

interface ChatInputMenuProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAge: AgeTierId;
  onSelectAge: (ageId: AgeTierId) => void;
  onAttachImage?: () => void;
  isCompactViewport: boolean;
  direction?: "down" | "up";
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export default function ChatInputMenu({
  isOpen,
  onClose,
  selectedAge,
  onSelectAge,
  onAttachImage,
  isCompactViewport,
  direction = "down",
  triggerRef,
}: ChatInputMenuProps) {
  const dragControls = useDragControls();
  const [expanded, setExpanded] = useState(false);
  const currentTier = getAgeTier(selectedAge);
  const containerRef = useRef<HTMLDivElement>(null);
  // 모바일: 1단계는 메인(사진 첨부 / 답변 눈높이 설정), 'age' 선택 시 연령대 상세 선택으로 전환
  const [mobileView, setMobileView] = useState<"main" | "age">("main");
  // 데스크톱: 호버/클릭 서브메뉴
  const [activeSubmenu, setActiveSubmenu] = useState<"age" | null>(null);
  const submenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 메뉴가 닫힐 때 서브메뉴 상태 초기화
  useEffect(() => {
    if (!isOpen) {
      setExpanded(false);
      setActiveSubmenu(null);
      setMobileView("main");
    }
  }, [isOpen]);

  // 바깥 클릭(Click Outside) 및 ESC 키 감지 시 닫기 (데스크톱 전용)
  useEffect(() => {
    if (!isOpen || isCompactViewport) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef?.current && triggerRef.current.contains(target)) {
        return;
      }
      if (
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isCompactViewport, onClose]);

  // 데스크톱 호버 지연 핸들러
  const handleMouseEnterItem = (menu: "age") => {
    if (isCompactViewport) return;
    if (submenuTimeoutRef.current) {
      clearTimeout(submenuTimeoutRef.current);
      submenuTimeoutRef.current = null;
    }
    setActiveSubmenu(menu);
  };

  const handleMouseLeaveItem = () => {
    if (isCompactViewport) return;
    submenuTimeoutRef.current = setTimeout(() => {
      setActiveSubmenu(null);
    }, 180);
  };

  const handleSubmenuMouseEnter = () => {
    if (isCompactViewport) return;
    if (submenuTimeoutRef.current) {
      clearTimeout(submenuTimeoutRef.current);
      submenuTimeoutRef.current = null;
    }
  };

  if (!isOpen && !isCompactViewport) return null;

  // ==========================================
  // 1. 모바일 전용: 바텀 시트 (2단계 계층형)
  // ==========================================
  if (isCompactViewport && mounted) {
    return createPortal(
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center select-none">
            {/* 반투명 어두운 배경 (Backdrop) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* 바텀 시트 패널 */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={mobileView === "main" ? "메뉴 선택" : "답변 눈높이 선택"}
              drag="y"
              dragControls={dragControls}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.18, bottom: 0.65 }}
              dragMomentum={false}
              onDragEnd={(_, { offset, velocity }) => {
                if (offset.y < -36 || velocity.y < -450) setExpanded(true);
                else if (offset.y > 36 || velocity.y > 450) {
                  if (expanded) setExpanded(false);
                  else onClose();
                }
              }}
              style={{ height: expanded ? "80dvh" : undefined }}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 flex max-h-[90dvh] w-full max-w-lg flex-col rounded-t-3xl border-t border-brand-gold/40 bg-[#FBF5EB] px-4 pb-[max(2rem,env(safe-area-inset-bottom))] shadow-2xl dark:border-brand-gold/30 dark:bg-[#2C1D13]"
            >
              {/* 상단 드래그 핸들 바 */}
              <div
                onPointerDown={(event) => dragControls.start(event)}
                className="flex h-11 shrink-0 touch-none items-center justify-center"
              >
                <span className="h-1.5 w-12 rounded-full bg-brand-navy-light/25 dark:bg-brand-grey/25" />
              </div>

              {/* 1단계: 메인 메뉴 (사진 첨부 / 답변 눈높이 설정) */}
              {mobileView === "main" ? (
                <div className="min-h-0 overflow-y-auto overscroll-contain">
                  <div className="mb-3 flex items-center justify-between px-2">
                    <span className="text-sm font-bold text-brand-navy dark:text-brand-beige">
                      메뉴 선택
                    </span>
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-full p-1.5 text-brand-navy-light/70 hover:bg-black/5 dark:text-brand-grey/70 dark:hover:bg-white/10 cursor-pointer"
                      aria-label="닫기"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    {/* 사진 첨부 버튼 */}
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onAttachImage?.();
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-colors text-brand-navy hover:bg-black/5 active:bg-black/10 dark:text-brand-beige dark:hover:bg-white/5 dark:active:bg-white/10"
                    >
                      <div className="flex items-center gap-3">
                        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-gold/20 text-brand-gold dark:bg-brand-gold/25 dark:text-brand-gold-light">
                          <span aria-hidden="true" className="-translate-y-[0.16em] text-2xl leading-none">📷</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold">사진 첨부</span>
                          <span className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
                            기기에서 이미지 선택 (글자 인식 및 질문 연계)
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-brand-navy-light/40 dark:text-brand-grey/40" />
                    </button>

                    {/* 답변 눈높이 설정 버튼 */}
                    <button
                      type="button"
                      onClick={() => setMobileView("age")}
                      className="flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-colors text-brand-navy hover:bg-black/5 active:bg-black/10 dark:text-brand-beige dark:hover:bg-white/5 dark:active:bg-white/10"
                    >
                      <div className="flex items-center gap-3">
                        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-gold/20 text-brand-gold dark:bg-brand-gold/25 dark:text-brand-gold-light">
                          <span aria-hidden="true" className="-translate-y-[0.16em] text-2xl leading-none">{currentTier.emoji}</span>
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-bold">답변 눈높이 설정</span>
                            <span className="rounded-md bg-brand-gold/20 px-1.5 py-0.5 text-[10px] font-bold text-brand-burgundy dark:bg-brand-gold/30 dark:text-brand-gold-light">
                              Beta
                            </span>
                          </div>
                          <span className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
                            현재: {currentTier.label}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-brand-navy-light/40 dark:text-brand-grey/40" />
                    </button>
                  </div>
                </div>
              ) : (
                /* 2단계: 답변 눈높이 세부 선택 */
                <div className="min-h-0 overflow-y-auto overscroll-contain">
                  <div className="mb-3 flex items-center justify-between px-2">
                    <button
                      type="button"
                      onClick={() => setMobileView("main")}
                      className="flex items-center gap-1.5 text-xs font-semibold text-brand-gold hover:underline cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>이전으로</span>
                    </button>
                    <span className="text-sm font-bold text-brand-navy dark:text-brand-beige">
                      답변 눈높이 선택
                    </span>
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-full p-1.5 text-brand-navy-light/70 hover:bg-black/5 dark:text-brand-grey/70 dark:hover:bg-white/10 cursor-pointer"
                      aria-label="닫기"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="space-y-1">
                    {AGE_TIERS.map((tier) => {
                      const isSelected = selectedAge === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => {
                            onSelectAge(tier.id);
                            onClose();
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3.5 py-3 text-left transition-colors ${
                            isSelected
                              ? "bg-brand-gold/25 font-semibold text-brand-burgundy dark:bg-brand-gold/30 dark:text-brand-gold-light"
                              : "text-brand-navy hover:bg-black/5 active:bg-black/10 dark:text-brand-beige dark:hover:bg-white/5 dark:active:bg-white/10"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl leading-none">{tier.emoji}</span>
                            <div className="flex flex-col">
                              <span className="text-sm font-semibold">{tier.label}</span>
                              <span className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
                                {tier.subLabel}
                              </span>
                            </div>
                          </div>
                          {isSelected && (
                            <Check className="h-5 w-5 shrink-0 text-brand-burgundy dark:text-brand-gold-light" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
    );
  }

  // ==========================================
  // 2. 데스크톱: 정갈한 우측 서브메뉴 드롭다운
  // ==========================================
  const positionClass =
    direction === "down"
      ? "top-full left-0 mt-2.5"
      : "bottom-full left-0 mb-2.5";

  return (
    <div
      ref={containerRef}
      className={`absolute ${positionClass} z-50 select-none animate-in fade-in-0 zoom-in-95 duration-150`}
    >
      {/* 1차 주 메뉴 (relative 기준점) */}
      <div className="relative w-52 rounded-2xl border border-brand-gold/30 bg-white/95 p-1.5 shadow-2xl backdrop-blur-xl dark:border-brand-gold/25 dark:bg-[#2C1D13]/95">
        {/* 1) 사진 첨부 메뉴 */}
        <button
          type="button"
          onClick={() => {
            onClose();
            onAttachImage?.();
          }}
          className="group flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium text-brand-navy hover:bg-black/5 dark:text-brand-beige dark:hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <ImageIcon className="h-4 w-4 text-brand-gold dark:text-brand-gold-light" />
            <span>사진 첨부</span>
          </div>
        </button>

        {/* 2) 답변 눈높이 설정 메뉴 (호버/클릭 시 우측 서브메뉴 오픈) */}
        <div
          onMouseEnter={() => handleMouseEnterItem("age")}
          onMouseLeave={handleMouseLeaveItem}
          onClick={() => setActiveSubmenu(activeSubmenu === "age" ? null : "age")}
          className={`group flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium transition-colors ${
            activeSubmenu === "age"
              ? "bg-brand-gold/15 text-brand-navy font-semibold dark:bg-brand-gold/25 dark:text-brand-beige"
              : "text-brand-navy hover:bg-black/5 dark:text-brand-beige dark:hover:bg-white/5"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <UserRound className="h-4 w-4 text-brand-gold dark:text-brand-gold-light" />
            <span className="flex items-center gap-1.5">
              답변 눈높이 설정
              <span className="rounded-md bg-brand-gold/20 px-1.5 py-0.5 text-[10px] font-bold text-brand-burgundy dark:bg-brand-gold/30 dark:text-brand-gold-light">
                Beta
              </span>
            </span>
          </div>
          <ChevronRight
            className={`h-4 w-4 transition-transform text-brand-navy-light/50 dark:text-brand-grey/50 ${
              activeSubmenu === "age" ? "translate-x-0.5 text-brand-gold" : ""
            }`}
          />
        </div>

        {/* 데스크톱 우측 플로팅 2차 서브메뉴 */}
        {activeSubmenu === "age" && (
          <div
            onMouseEnter={handleSubmenuMouseEnter}
            onMouseLeave={handleMouseLeaveItem}
            className={`absolute left-full ml-1.5 w-60 max-h-[calc(100dvh-120px)] overflow-y-auto rounded-2xl border border-brand-gold/30 bg-white/95 p-1.5 shadow-2xl backdrop-blur-xl animate-in fade-in-0 slide-in-from-left-2 duration-150 dark:border-brand-gold/25 dark:bg-[#2C1D13]/95 z-50 ${
              direction === "up" ? "bottom-0" : "top-0"
            }`}
          >
            <div className="space-y-0.5">
              {AGE_TIERS.map((tier) => {
                const isSelected = selectedAge === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => {
                      onSelectAge(tier.id);
                      onClose();
                    }}
                    className={`group flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors ${
                      isSelected
                        ? "bg-brand-gold/20 font-semibold text-brand-burgundy dark:bg-brand-gold/30 dark:text-brand-gold-light"
                        : "text-brand-navy hover:bg-black/5 dark:text-brand-beige dark:hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base leading-none">{tier.emoji}</span>
                      <div className="flex flex-col">
                        <span className="text-xs">{tier.label}</span>
                        <span className="text-[10px] text-brand-navy-light/60 dark:text-brand-grey/50">
                          {tier.subLabel}
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-brand-burgundy dark:text-brand-gold-light" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}