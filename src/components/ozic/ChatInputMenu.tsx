"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronRight, UserRound } from "lucide-react";
import { AGE_TIERS, type AgeTierId } from "@/lib/ozicAgeTiers";

interface ChatInputMenuProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAge: AgeTierId;
  onSelectAge: (ageId: AgeTierId) => void;
  isCompactViewport: boolean;
}

export default function ChatInputMenu({
  isOpen,
  onClose,
  selectedAge,
  onSelectAge,
  isCompactViewport,
}: ChatInputMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<"age" | null>(null);
  const submenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 메뉴가 닫힐 때 서브메뉴 상태 초기화
  useEffect(() => {
    if (!isOpen) {
      setActiveSubmenu(null);
    }
  }, [isOpen]);

  // 바깥 클릭(Click Outside) 및 ESC 키 감지 시 닫기
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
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
  }, [isOpen, onClose]);

  // 데스크톱 호버 지연 핸들러 (마우스가 서브메뉴로 이동할 때 바로 닫히지 않도록 안전 마진)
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

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      className="absolute bottom-full left-0 mb-3 z-50 select-none animate-in fade-in-0 zoom-in-95 duration-150"
    >
      <div className="relative flex items-start gap-1.5">
        {/* 1차 주 메뉴 */}
        <div className="w-56 rounded-2xl border border-brand-gold/30 bg-white/95 p-1.5 shadow-2xl backdrop-blur-xl dark:border-brand-gold/25 dark:bg-[#2C1D13]/95">
          <div className="px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-brand-navy-light/60 dark:text-brand-grey/50">
            도구 및 옵션
          </div>

          {/* 나이 선택 메뉴 항목 */}
          <div
            onMouseEnter={() => handleMouseEnterItem("age")}
            onMouseLeave={handleMouseLeaveItem}
            onClick={() => {
              // 모바일/터치에서는 클릭 시 토글
              setActiveSubmenu((prev) => (prev === "age" ? null : "age"));
            }}
            className={`group flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium transition-colors ${
              activeSubmenu === "age"
                ? "bg-brand-gold/15 text-brand-navy font-semibold dark:bg-brand-gold/25 dark:text-brand-beige"
                : "text-brand-navy hover:bg-black/5 dark:text-brand-beige dark:hover:bg-white/5"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <UserRound className="h-4 w-4 text-brand-gold dark:text-brand-gold-light" />
              <span>답변 대상 (나이)</span>
            </div>
            <ChevronRight
              className={`h-4 w-4 transition-transform text-brand-navy-light/50 dark:text-brand-grey/50 ${
                activeSubmenu === "age" ? "translate-x-0.5 text-brand-gold" : ""
              }`}
            />
          </div>

          {/* 모바일 화면에서 아코디언 형태로 바로 아래 펼쳐지는 서브메뉴 */}
          {isCompactViewport && activeSubmenu === "age" && (
            <div className="mt-1 border-t border-brand-gold/20 pt-1 space-y-0.5">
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
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                      isSelected
                        ? "bg-brand-gold/20 font-semibold text-brand-burgundy dark:bg-brand-gold/30 dark:text-brand-gold-light"
                        : "text-brand-navy hover:bg-black/5 dark:text-brand-beige dark:hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{tier.emoji}</span>
                      <div className="flex flex-col">
                        <span>{tier.label}</span>
                        <span className="text-[10px] text-brand-navy-light/60 dark:text-brand-grey/60">
                          {tier.subLabel}
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 text-brand-burgundy dark:text-brand-gold-light" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* 추후 추가될 다른 기능들을 위한 확장 안내 (주석 또는 서브 가이드) */}
        </div>

        {/* 데스크톱 우측 플로팅 2차 서브메뉴 */}
        {!isCompactViewport && activeSubmenu === "age" && (
          <div
            onMouseEnter={handleSubmenuMouseEnter}
            onMouseLeave={handleMouseLeaveItem}
            className="w-64 rounded-2xl border border-brand-gold/30 bg-white/95 p-1.5 shadow-2xl backdrop-blur-xl animate-in fade-in-0 slide-in-from-left-2 duration-150 dark:border-brand-gold/25 dark:bg-[#2C1D13]/95"
          >
            <div className="px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-brand-navy-light/60 dark:text-brand-grey/50">
              눈높이 난이도 선택
            </div>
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
