"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Pin, ExternalLink } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ── 타입 ── */
export type MissionTone = "gold" | "green" | "burgundy" | "navy";

export type MissionGoal = {
  title: string;
  /** 카드 겉면에 보이는 한 줄 요약 */
  summary: string;
  /** 모달 안에 보여줄 상세 본문 (여러 단락) */
  details: string[];
  meta: { label: string; value: string }[];
  tags?: string[];
  /** 악법 목록 등 리스트 항목 */
  bulletList?: { heading?: string; items: string[] };
  /** 재정 계획 등 서브 섹션 */
  subSections?: { icon?: string; title: string; content: string }[];
  /** 영상 참고 링크 */
  links?: { label: string; href: string }[];
  /** 완료/미완료 체크리스트 */
  checklist?: { label: string; done: boolean; href?: string }[];
};

export type MissionCategory = {
  id: string;
  title: string;
  eyebrow: string;
  /** 카드 겉면 한 줄 요약 */
  summary: string;
  /** 모달 상단에 보여줄 카테고리 상세 설명 */
  detailSummary: string[];
  icon: LucideIcon;
  tone: MissionTone;
  goals: MissionGoal[];
};

type MissionDetailModalProps = {
  isOpen: boolean;
  onClose: () => void;
  category: MissionCategory;
  goalIndex: number;
};

const TONE_ACCENT: Record<MissionTone, string> = {
  gold: "text-brand-gold",
  green: "text-brand-green",
  burgundy: "text-brand-burgundy",
  navy: "text-brand-navy dark:text-brand-gold",
};

const TONE_BG: Record<MissionTone, string> = {
  gold: "bg-brand-gold/10 border-brand-gold/55",
  green: "bg-brand-green/10 border-brand-green/30",
  burgundy: "bg-brand-burgundy/10 border-brand-burgundy/30",
  navy: "bg-brand-navy/5 border-brand-navy/10 dark:bg-brand-gold/10 dark:border-brand-gold/55",
};

export default function MissionDetailModal({
  isOpen,
  onClose,
  category,
  goalIndex,
}: MissionDetailModalProps) {
  const goal = category.goals[goalIndex];
  const CategoryIcon = category.icon;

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

  if (!goal) return null;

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
            data-glass="modal" className="relative w-full max-w-3xl max-h-[90vh] bg-brand-beige/88 dark:bg-[#20140D]/88 border border-white/45 ring-1 ring-inset ring-white/25 backdrop-blur-2xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between gap-3 p-5 md:p-6 border-b border-brand-gold/10 bg-white/50 dark:bg-brand-navy-light/20">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${TONE_BG[category.tone]}`}
                >
                  <CategoryIcon
                    className={`h-5 w-5 ${TONE_ACCENT[category.tone]}`}
                    aria-hidden="true"
                  />
                </span>
                <div className="min-w-0">
                  <span
                    className={`block text-[10px] font-semibold uppercase tracking-widest ${TONE_ACCENT[category.tone]}`}
                  >
                    {category.eyebrow} — Goal{" "}
                    {String(goalIndex + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-0.5 text-lg font-bold leading-tight text-brand-navy dark:text-white truncate">
                    {goal.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={onClose}
                data-glass className="relative p-2 text-brand-navy-light/70 hover:text-brand-navy dark:text-brand-grey/70 dark:hover:text-white transition-colors rounded-full shrink-0 border border-brand-gold/55 bg-white/45 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-md dark:border-white/12 dark:bg-white/[0.06] dark:ring-white/8"
                aria-label="모달 닫기"
              >
                <X size={22} />
              </button>
            </div>

            {/* ── Body (scroll) ── */}
            <div className="overflow-y-auto p-5 md:p-8 custom-scrollbar space-y-6">
              {/* 상세 본문 */}
              <div className="space-y-3">
                {goal.details.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm md:text-[15px] leading-relaxed text-brand-navy-light dark:text-brand-grey/90"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* 악법 목록 등 bullet list */}
              {goal.bulletList && (
                <div data-glass className="relative rounded-2xl bg-white/45 dark:bg-white/[0.06] p-4 md:p-5 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-md dark:border-white/12 dark:ring-white/8">
                  {goal.bulletList.heading && (
                    <p className="mb-3 text-sm font-bold text-brand-navy dark:text-brand-grey">
                      {goal.bulletList.heading}
                    </p>
                  )}
                  <ul className="space-y-2">
                    {goal.bulletList.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-brand-navy-light dark:text-brand-grey/90"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 서브 섹션 (재정 계획 등) */}
              {goal.subSections && goal.subSections.length > 0 && (
                <div className="space-y-3">
                  {goal.subSections.map((sub, i) => (
                    <div
                      key={i}
                      data-glass className="relative rounded-2xl bg-white/45 dark:bg-white/[0.06] p-4 md:p-5 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-md dark:border-white/12 dark:ring-white/8"
                    >
                      <h5 className="flex items-center gap-2 text-sm font-bold text-brand-navy dark:text-brand-grey mb-2">
                        {sub.icon && <span>{sub.icon}</span>}
                        {sub.title}
                      </h5>
                      <p className="text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90">
                        {sub.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* 체크리스트 (유튜브 영상 구축 등) */}
              {goal.checklist && goal.checklist.length > 0 && (
                <div data-glass className="relative rounded-2xl bg-white/45 dark:bg-white/[0.06] p-4 md:p-5 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-md dark:border-white/12 dark:ring-white/8">
                  <ul className="space-y-2.5">
                    {goal.checklist.map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                            item.done
                              ? "bg-brand-green/20 text-brand-green border border-brand-green/30"
                              : "bg-brand-gold/10 text-brand-gold/60 border border-brand-gold/55"
                          }`}
                        >
                          {item.done ? "✓" : "–"}
                        </span>
                        <span
                          className={`text-sm ${
                            item.done
                              ? "text-brand-navy dark:text-brand-grey font-medium"
                              : "text-brand-navy-light/70 dark:text-brand-grey/60"
                          }`}
                        >
                          {item.label}
                        </span>
                        {item.href && (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="ml-auto text-brand-gold hover:text-brand-gold-dark transition-colors"
                            aria-label={`${item.label} 참고 영상`}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 메타 정보 */}
              {goal.meta.length > 0 && (
                <dl data-glass className="relative grid gap-3 rounded-2xl bg-white/45 dark:bg-white/[0.06] p-4 md:p-5 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-md dark:border-white/12 dark:ring-white/8">
                  {goal.meta.map((item) => (
                    <div
                      key={`${goal.title}-${item.label}`}
                      className="grid gap-1 sm:grid-cols-[100px_1fr] sm:items-start"
                    >
                      <dt className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
                        {item.label}
                      </dt>
                      <dd className="text-sm font-semibold leading-snug text-brand-navy dark:text-brand-grey">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {/* 태그 */}
              {goal.tags && goal.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {goal.tags.map((tag) => (
                    <span
                      key={tag}
                      data-glass className="relative rounded-full bg-white/45 px-3 py-1 text-[11px] font-medium text-brand-navy-light dark:bg-white/[0.06] dark:text-brand-grey/90 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-md dark:border-white/12 dark:ring-white/8"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* 참고 링크 */}
              {goal.links && goal.links.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-brand-gold/10">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
                    참고 영상
                  </p>
                  {goal.links.map((link, i) => (
                    <a
                      key={i}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm text-brand-navy-light hover:text-brand-gold dark:text-brand-grey/80 dark:hover:text-brand-gold transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-brand-gold" />
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* ── Footer ── */}
            <div className="flex justify-end p-4 md:p-5 border-t border-brand-gold/10 bg-white/30 dark:bg-brand-navy-light/10">
              <button
                onClick={onClose}
                data-glass className="relative rounded-full bg-white/50 px-5 py-2 text-xs font-semibold text-brand-navy shadow-sm transition-colors hover:border-brand-gold/45 hover:bg-white/75 dark:bg-white/[0.06] dark:text-brand-grey dark:hover:bg-white/[0.12] border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-md dark:border-white/12 dark:ring-white/8"
              >
                닫기
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
