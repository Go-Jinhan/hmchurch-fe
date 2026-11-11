"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, CircleAlert, ExternalLink, Play, MessageSquareText } from "lucide-react";
import { buildSourceLink, type OzicSource } from "@/lib/ozicApi";

/** 출처 종류를 나타내는 작은 아이콘 (유튜브=빨강, 네이버 카페=초록) */
export function SourceIcon({
  source,
  className = "h-3.5 w-3.5",
}: {
  source: string;
  className?: string;
}) {
  return source === "YOUTUBE" ? (
    <Play className={`${className} shrink-0 text-red-600 dark:text-red-400 translate-y-[1px]`} />
  ) : (
    <MessageSquareText className={`${className} shrink-0 text-green-700 dark:text-green-400 translate-y-[1px]`} />
  );
}

export function formatTimestamp(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${m}:${String(s).padStart(2, "0")}`;
}

interface SourceCardItemProps {
  source: OzicSource;
  index: number;
  /** 각주 툴팁 등 좁은 폭에 넣을 때 카드 자체 폭을 100%로 채운다 */
  fill?: boolean;
  /** 텍스트 위에 뜨는 툴팁 등에서 뒤 글자가 비치지 않도록 완전 불투명 배경을 쓴다 */
  solid?: boolean;
  /** 펼친 참고 자료 목록에서 쓰는 넓은 행 레이아웃 */
  variant?: "compact" | "detail";
}

/** 출처 카드 1건. 참고 자료 목록과 인용 각주 툴팁에서 공용으로 쓴다 */
export function SourceCardItem({
  source,
  index,
  fill,
  solid,
  variant = "compact",
}: SourceCardItemProps) {
  const isDetail = variant === "detail";

  if (isDetail) {
    const hasTimestamp = source.source === "YOUTUBE" && source.startTime != null;
    const sourceLink = hasTimestamp ? buildSourceLink(source) : source.url;

    return (
      <div className="group flex w-full items-start gap-2.5 px-3 py-3 text-xs text-brand-navy-light transition-colors hover:bg-brand-gold/[0.06] dark:text-brand-grey dark:hover:bg-brand-gold/[0.05]">
        <span className="shrink-0 font-bold text-brand-gold-dark dark:text-brand-gold">[{index}]</span>
        <div className="shrink-0 mt-0.5">
          <SourceIcon source={source.source} />
        </div>
        <a
          href={sourceLink}
          target="_blank"
          rel="noopener noreferrer"
          className="min-w-0 flex-1"
        >
          <span className="line-clamp-2 block leading-relaxed text-brand-navy transition-colors group-hover:text-brand-navy-light dark:text-brand-beige dark:group-hover:text-white">
            {source.title}
          </span>
          {source.category && (
            <span className="mt-1.5 inline-flex rounded-md bg-brand-gold/15 px-1.5 py-0.5 text-[10px] font-semibold text-brand-gold-dark dark:text-brand-gold">
              {source.category}
            </span>
          )}
        </a>
        <a
          href={sourceLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            hasTimestamp
              ? `${formatTimestamp(source.startTime!)}부터 영상 듣기`
              : `${source.title} 원문 열기`
          }
          className={`mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition-colors ${
            hasTimestamp
              ? "bg-red-500/10 text-red-700 hover:bg-red-500/20 dark:text-red-300"
              : "text-brand-navy-light/55 hover:bg-black/5 dark:text-brand-grey/55 dark:hover:bg-white/5"
          }`}
        >
          {hasTimestamp ? (
            <>
              <Play className="h-3 w-3 fill-current translate-y-[0.5px]" />
              {formatTimestamp(source.startTime!)}
              {source.endTime != null && `–${formatTimestamp(source.endTime)}`}
              <span className="hidden sm:inline">부터 듣기</span>
            </>
          ) : (
            <ExternalLink className="h-3.5 w-3.5" />
          )}
        </a>
      </div>
    );
  }

  return (
    <a
      href={buildSourceLink(source)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group cursor-pointer text-[11px] sm:text-xs text-brand-navy-light transition-colors dark:text-brand-grey ${
        `inline-flex items-start gap-1.5 rounded-lg border border-brand-gold/30 px-2 py-1.5 sm:px-2.5 sm:py-1.5 hover:border-brand-gold ${
              fill ? "w-full" : "max-w-full"
            } ${
              solid
                ? "bg-[#FBF5EB] hover:bg-[#FBF5EB] dark:bg-[#4A3524] dark:hover:bg-[#4A3524]"
                : "bg-white/60 hover:bg-white dark:bg-[#3A281C]/60 dark:hover:bg-[#3A281C]"
            }`
      }`}
    >
      <span className="shrink-0 font-bold text-brand-gold-dark dark:text-brand-gold">
        [{index}]
      </span>
      <span className="shrink-0 mt-0.5">
        <SourceIcon source={source.source} />
      </span>
      <span className="min-w-0 flex-1 break-words line-clamp-2 leading-relaxed" title={source.title}>{source.title}</span>
      {source.source === "YOUTUBE" && source.startTime != null && (
        <span className="shrink-0 rounded bg-brand-gold/15 px-1 font-mono text-[9.5px] sm:text-[10px] text-brand-gold-dark dark:text-brand-gold mt-0.5">
          ▶ {formatTimestamp(source.startTime)}
        </span>
      )}
      <ExternalLink className="h-3 w-3 shrink-0 opacity-40 transition-opacity group-hover:opacity-100 mt-0.5" />
    </a>
  );
}

const SOURCE_ORDER: Record<string, number> = { YOUTUBE: 0, NAVER_CAFE: 1 };
const SOURCE_LABEL: Record<string, string> = {
  YOUTUBE: "유튜브 설교",
  NAVER_CAFE: "네이버 카페",
};

interface IndexedSource {
  source: OzicSource;
  index: number;
}

/**
 * 출처 유형(유튜브 우선)으로만 그룹화한다.
 * 카테고리는 각 자료의 보조 정보로 보여 주며, 인용 번호는 원래 검색 순위를 유지한다.
 */
function groupSources(sources: OzicSource[]) {
  const bySource = new Map<string, IndexedSource[]>();

  sources.forEach((source, i) => {
    const list = bySource.get(source.source) ?? [];
    list.push({ source, index: i + 1 });
    bySource.set(source.source, list);
  });

  const sourceGroups = [...bySource.entries()].sort(
    ([a], [b]) => (SOURCE_ORDER[a] ?? 99) - (SOURCE_ORDER[b] ?? 99),
  );

  return sourceGroups.map(([sourceType, items]) => ({
    sourceType,
    label: SOURCE_LABEL[sourceType] ?? sourceType,
    items,
  }));
}

const SOURCE_REVEAL_INTERVAL_MS = 700;

/** 답변 근거 출처 카드 목록 — 생성 중에는 자료를 하나씩 안내하고, 완료 뒤에는 접어 둔다 */
export default function SourceCards({
  sources,
  isStreaming = false,
  isContinuation = false,
  actions,
}: {
  sources: OzicSource[];
  isStreaming?: boolean;
  isContinuation?: boolean;
  /** 참고 자료 토글 오른쪽에 함께 배치할 답변 액션 */
  actions?: ReactNode;
}) {
  const [visibleCount, setVisibleCount] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const expandedSourcesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 새 답변의 출처는 항상 접힌 상태로 시작한다.
    const resetTimer = window.setTimeout(() => {
      setIsExpanded(false);
      setVisibleCount(isStreaming ? 1 : sources.length);
    }, 0);

    if (!isStreaming) return () => window.clearTimeout(resetTimer);

    const interval = window.setInterval(() => {
      setVisibleCount((count) => Math.min(count + 1, sources.length));
    }, SOURCE_REVEAL_INTERVAL_MS);
    return () => {
      window.clearTimeout(resetTimer);
      window.clearInterval(interval);
    };
  }, [sources, isStreaming]);

  if (sources.length === 0) return null;
  const groups = groupSources(sources);
  const currentSourceIndex = Math.min(visibleCount, sources.length) - 1;

  if (isStreaming) {
    const currentSource = sources[currentSourceIndex];
    return (
      <div
        aria-live="polite"
        className="ozic-fade-in flex flex-col gap-1.5 text-xs text-brand-navy-light/65 dark:text-brand-grey/65"
      >
        <span className="font-semibold">
          {isContinuation ? "이전 답변을 이어서 작성하고 있습니다" : "참고 자료를 살펴보고 있습니다"}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {currentSource && (
            <SourceCardItem source={currentSource} index={currentSourceIndex + 1} />
          )}
          <span className="font-medium text-brand-gold-dark dark:text-brand-gold">
            {isContinuation ? "이어서 작성 중입니다…" : "학습 중입니다…"}
          </span>
        </div>
      </div>
    );
  }

  const toggleExpanded = () => {
    if (isExpanded) {
      setIsExpanded(false);
      return;
    }

    setIsExpanded(true);
    // 목록이 렌더링된 다음, 채팅 스크롤 영역 안에서 참고 자료가 보이도록 맞춘다.
    requestAnimationFrame(() => {
      expandedSourcesRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    });
  };

  return (
    <div className="flex w-full min-w-0 max-w-full flex-col gap-2.5 overflow-x-hidden">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <button
          type="button"
          onClick={toggleExpanded}
          aria-expanded={isExpanded}
          className="flex w-fit shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-1 py-0.5 text-[11px] sm:text-xs md:text-[13.5px] font-bold tracking-wider text-brand-navy-light/60 transition-colors hover:bg-black/5 hover:text-brand-navy-light dark:text-brand-grey/60 dark:hover:bg-white/5 dark:hover:text-brand-grey"
        >
          참고 자료 {sources.length}개
          {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
        <span className="order-last flex basis-full items-start gap-1 text-left text-[11px] sm:text-xs md:text-[13px] lg:text-[13.5px] font-medium leading-relaxed text-brand-navy-light/55 sm:order-none sm:min-w-0 sm:flex-1 sm:basis-auto sm:items-center dark:text-brand-grey/55">
          <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold-dark sm:mt-0 dark:text-brand-gold" />
          OZic AI의 답변은 참고용입니다. 첨부된 참고 자료를 주의 깊게 확인하시기 바랍니다.
        </span>
        {actions && <div className="ml-auto shrink-0">{actions}</div>}
      </div>
      {isExpanded && (
        <div ref={expandedSourcesRef} className="flex flex-col gap-2.5">
          {groups.map((group) => (
            <div
              key={group.sourceType}
              className="overflow-hidden rounded-xl border border-brand-gold/25 bg-white/50 dark:border-brand-gold/15 dark:bg-[#3A281C]/45"
            >
              <div className="flex items-center justify-between border-b border-brand-gold/15 px-3 py-2 text-[11px] font-bold text-brand-navy-light/60 dark:border-brand-gold/10 dark:text-brand-grey/60">
                <span>{group.label}</span>
                <span>{group.items.length}개</span>
              </div>
              <div className="divide-y divide-brand-gold/15 dark:divide-brand-gold/10">
                {group.items.map(({ source, index }) => (
                  <SourceCardItem
                    key={`${source.url}-${index}`}
                    source={source}
                    index={index}
                    variant="detail"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
