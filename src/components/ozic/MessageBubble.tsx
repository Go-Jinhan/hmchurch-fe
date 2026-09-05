"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Pencil, RotateCcw } from "lucide-react";
import { buildSourceLink } from "@/lib/ozicApi";
import { SourceCardItem, SourceIcon } from "./SourceCards";
import NotebookCard from "./NotebookCard";
import ErrorFallback from "./ErrorFallback";
import OnlineChannelCards, { SingleChannelCard } from "./OnlineChannelCards";
import ChannelIcon, { type ChannelIconName } from "@/components/ChannelIcon";
import type { OzicSource } from "@/lib/ozicApi";

/**
 * 각주 배지 [n] — 출처 아이콘(유튜브/네이버 카페) + 번호가 붙은 작은 버튼.
 * 클릭하면 바로 원본으로 이동하고, 호버하면 출처 카드가 툴팁으로 뜬다.
 */
function CitationRef({ index, source }: { index: number; source?: OzicSource }) {
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  const [tooltipDirection, setTooltipDirection] = useState<"above" | "below">("above");
  const [horizontalDirection, setHorizontalDirection] = useState<"left" | "right">("left");
  const triggerRef = useRef<HTMLSpanElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  if (!source) {
    return (
      <sup className="ml-0.5 font-bold text-brand-gold-dark dark:text-brand-gold">[{index}]</sup>
    );
  }

  const openTooltip = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setTooltipDirection(rect.top < window.innerHeight / 2 ? "below" : "above");
      setHorizontalDirection(rect.left > window.innerWidth / 2 ? "right" : "left");
    }
    setIsTooltipOpen(true);
  };

  const closeTooltipSoon = () => {
    closeTimerRef.current = setTimeout(() => setIsTooltipOpen(false), 200);
  };

  return (
    <span
      ref={triggerRef}
      className="relative inline-flex"
      onMouseEnter={openTooltip}
      onMouseLeave={closeTooltipSoon}
      onFocus={openTooltip}
      onBlur={closeTooltipSoon}
    >
      <a
        href={buildSourceLink(source)}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-0.5 inline-flex h-[18px] cursor-pointer items-center gap-0.5 rounded-full border border-brand-gold/35 bg-brand-gold/10 px-1.5 align-text-top text-[10px] font-bold text-brand-gold-dark no-underline transition-colors hover:border-brand-gold hover:bg-brand-gold/25 dark:border-brand-gold/25 dark:bg-brand-gold/10 dark:text-brand-gold"
      >
        <SourceIcon source={source.source} className="h-2.5 w-2.5" />
        {index}
      </a>
      {/*
        z-index를 답변 버블의 [data-glass]::after 광택 효과(z-30)보다 확실히 높게 둔다.
        solid: 뒤 답변 텍스트가 비쳐 보이지 않도록 불투명 배경을 쓴다.
      */}
      <span
        className={`absolute z-[100] w-72 sm:w-80 max-w-[calc(100vw-3rem)] shadow-2xl transition-opacity duration-150 ${
          horizontalDirection === "right" ? "right-0" : "left-0"
        } ${
          tooltipDirection === "below" ? "top-full mt-1.5" : "bottom-full mb-1.5"
        } ${
          isTooltipOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <SourceCardItem source={source} index={index} fill solid />
      </span>
    </span>
  );
}

/** 여러 출처가 한 번에 인용되면 번호 대신 줄임표를 보여 주고, 호버 시 출처 목록을 연다. */
function CitationGroup({ indices, sources }: { indices: number[]; sources?: OzicSource[] }) {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [showAllSources, setShowAllSources] = useState(false);
  const [tooltipDirection, setTooltipDirection] = useState<"above" | "below">("above");
  const [horizontalDirection, setHorizontalDirection] = useState<"left" | "right">("left");
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
  }, []);

  if (indices.length === 1) {
    const index = indices[0];
    return <CitationRef index={index} source={sources?.[index - 1]} />;
  }

  const showTooltip = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setShowAllSources(false);
    if (triggerRef.current) {
      const triggerRect = triggerRef.current.getBoundingClientRect();
      const tooltipHeight = tooltipRef.current?.getBoundingClientRect().height ?? 0;
      const spaceAbove = triggerRect.top - 16;
      const spaceBelow = window.innerHeight - triggerRect.bottom - 16;
      // 긴 목록은 답변 위를 크게 가리지 않도록, 아래 공간이 충분하면 아래를 우선한다.
      const shouldOpenBelow =
        (tooltipHeight > 260 && spaceBelow >= tooltipHeight) ||
        (spaceAbove < tooltipHeight && spaceBelow >= spaceAbove);
      setTooltipDirection(shouldOpenBelow ? "below" : "above");
      setHorizontalDirection(triggerRect.left > window.innerWidth / 2 ? "right" : "left");
    }
    setIsTooltipVisible(true);
  };

  const hideTooltipSoon = () => {
    hideTimerRef.current = setTimeout(() => {
      setIsTooltipVisible(false);
      hideTimerRef.current = null;
    }, 200);
  };

  return (
    <span
      ref={triggerRef}
      className="relative inline-flex align-text-top"
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltipSoon}
      onFocus={showTooltip}
      onBlur={hideTooltipSoon}
    >
      <span
        tabIndex={0}
        aria-label={`출처 ${indices.length}개 보기`}
        className="mx-0.5 inline-flex h-[18px] cursor-pointer items-center rounded-full border border-brand-gold/35 bg-brand-gold/10 px-1.5 text-[11px] font-bold leading-none text-brand-gold-dark dark:border-brand-gold/25 dark:bg-brand-gold/10 dark:text-brand-gold"
      >
        …
      </span>
      <span
        ref={tooltipRef}
        className={`absolute z-[100] flex w-72 sm:w-80 max-w-[calc(100vw-3rem)] max-h-56 flex-col gap-1 overflow-y-auto rounded-xl bg-[#FBF5EB] p-1.5 shadow-2xl transition-opacity duration-150 dark:bg-[#4A3524] ${
          horizontalDirection === "right" ? "right-0" : "left-0"
        } ${
          tooltipDirection === "below" ? "top-full mt-1.5" : "bottom-full mb-1.5"
        } ${
          isTooltipVisible ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {indices.slice(0, showAllSources ? undefined : CITATION_PREVIEW_COUNT).map((index, position) => {
          const source = sources?.[index - 1];
          return source ? (
            <a
              key={`${index}-${position}`}
              href={buildSourceLink(source)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-brand-navy-light transition-colors hover:bg-brand-gold/10 dark:text-brand-grey"
            >
              <span className="shrink-0 font-bold text-brand-gold-dark dark:text-brand-gold">[{index}]</span>
              <SourceIcon source={source.source} className="h-3 w-3" />
              <span className="truncate whitespace-nowrap">{source.title}</span>
            </a>
          ) : (
            <span
              key={`${index}-${position}`}
              className="rounded-lg px-2.5 py-1.5 text-xs font-bold text-brand-gold-dark dark:text-brand-gold"
            >
              [{index}]
            </span>
          );
        })}
        {!showAllSources && indices.length > CITATION_PREVIEW_COUNT && (
          <button
            type="button"
            onClick={() => setShowAllSources(true)}
            className="self-start rounded-md px-2 py-1 text-[11px] font-bold text-brand-gold-dark transition-colors hover:bg-brand-gold/15 dark:text-brand-gold"
          >
            +{indices.length - CITATION_PREVIEW_COUNT}개 더 보기
          </button>
        )}
      </span>
    </span>
  );
}

/**
 * 미니 마크다운 렌더러 — 외부 라이브러리 없이 시스템 프롬프트가 허용한
 * 문법(굵게, 목록)과 [n] 출처 인용만 처리한다.
 */
function renderStreamingText(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(\s+)/).map((token, index) =>
    /\s/.test(token) ? (
      token
    ) : (
      <span key={`${keyPrefix}-token-${index}-${token}`} className="ozic-stream-token">
        {token}
      </span>
    ),
  );
}

/** 백틱(`code`) 텍스트를 클릭하면 즉시 클립보드로 복사되는 텍스트 컴포넌트 (박스 테두리 없이 진한 텍스트 스타일) */
function CopyableCode({ codeText }: { codeText: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!codeText) return;
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="클릭 시 복사됩니다"
      aria-label={`${codeText} 복사`}
      className="group/copy-code relative inline-flex items-center gap-1.5 cursor-pointer font-bold text-brand-gold-dark dark:text-brand-gold hover:underline underline-offset-4 transition-colors select-all"
    >
      <span className="font-extrabold tracking-tight">{codeText}</span>
      {copied ? (
        <span className="inline-flex items-center gap-0.5 text-xs font-black text-emerald-600 dark:text-emerald-400 no-underline animate-in fade-in duration-200">
          <Check className="h-3.5 w-3.5 stroke-[3]" /> 복사됨!
        </span>
      ) : (
        <Copy className="h-3.5 w-3.5 opacity-60 group-hover/copy-code:opacity-100 transition-opacity no-underline" />
      )}
    </button>
  );
}

function renderInline(
  text: string,
  keyPrefix: string,
  sources?: OzicSource[],
  animateTokens = false,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  // `백틱코드`, **굵게**, OZic 이름, ![alt](src) 이미지, [1, 2] 인용 배지, 또는 [버튼 텍스트](url) 링크 박스 분리
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|OZic|!\[[^\]]*\]\([^)]+\)|\[\d+(?:,\s*\d+)*\](?:\s*,\s*\[\d+(?:,\s*\d+)*\])*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(pattern);

  parts.forEach((part, i) => {
    if (/^`[^`]+`$/.test(part)) {
      const codeText = part.slice(1, -1);
      nodes.push(<CopyableCode key={`${keyPrefix}-${i}`} codeText={codeText} />);
    } else if (/^\*\*[^*]+\*\*$/.test(part)) {
      nodes.push(
        <strong key={`${keyPrefix}-${i}`} className="font-bold">
          {part.slice(2, -2)}
        </strong>,
      );
    } else if (part === "OZic") {
      nodes.push(
        <strong key={`${keyPrefix}-${i}`} className="font-bold">
          OZic
        </strong>,
      );
    } else if (/^!\[[^\]]*\]\([^)]+\)$/.test(part)) {
      const match = part.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (match) {
        const alt = match[1];
        const src = match[2];
        if (src.includes("instagram")) {
          nodes.push(
            <span key={`${keyPrefix}-${i}`} className="my-0.5 inline-block shrink-0 align-middle mr-1.5 shadow-sm">
              <ChannelIcon name="instagram" className="h-6 w-6 rounded-md" />
            </span>,
          );
        } else if (src.includes("youtube")) {
          nodes.push(
            <span key={`${keyPrefix}-${i}`} className="my-0.5 inline-block shrink-0 align-middle mr-1.5 shadow-sm">
              <ChannelIcon name="youtube" className="h-6 w-6 rounded-md" />
            </span>,
          );
        } else if (src.includes("facebook")) {
          nodes.push(
            <span key={`${keyPrefix}-${i}`} className="my-0.5 inline-block shrink-0 align-middle mr-1.5 shadow-sm">
              <ChannelIcon name="facebook" className="h-6 w-6 rounded-md" />
            </span>,
          );
        } else {
          nodes.push(
            <img
              key={`${keyPrefix}-${i}`}
              src={src}
              alt={alt}
              className="my-0.5 inline-block h-6 w-6 shrink-0 rounded-md object-contain align-middle mr-1.5 shadow-sm"
            />,
          );
        }
      }
    } else if (/^\[\d+/.test(part)) {
      const indices = (part.match(/\d+/g) ?? []).map(Number);
      nodes.push(
        <span key={`${keyPrefix}-${i}`} className="inline-flex items-center">
          <CitationGroup indices={indices} sources={sources} />
        </span>,
      );
    } else if (/^\[[^\]]+\]\([^)]+\)$/.test(part)) {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (match) {
        const linkText = match[1];
        const href = match[2];

        if (linkText === "CHANNEL_CARD") {
          nodes.push(
            <SingleChannelCard key={`${keyPrefix}-${i}`} name={href as ChannelIconName} />,
          );
        } else {
          const isExternal = href.startsWith("http://") || href.startsWith("https://");
          nodes.push(
            <a
              key={`${keyPrefix}-${i}`}
              href={href}
              target={isExternal ? "_blank" : "_self"}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="my-1.5 inline-flex items-center gap-1.5 rounded-xl border border-brand-gold/45 bg-gradient-to-r from-brand-gold/15 to-brand-gold/30 px-3.5 py-2 text-xs sm:text-sm font-bold text-brand-gold-dark shadow-sm transition-all hover:scale-[1.01] hover:border-brand-gold hover:bg-brand-gold/35 dark:border-brand-gold/30 dark:from-brand-gold/20 dark:to-brand-gold/30 dark:text-brand-gold dark:hover:bg-brand-gold/40 no-underline"
            >
              <span>{linkText}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
            </a>,
          );
        }
      }
    } else if (part) {
      nodes.push(
        animateTokens ? renderStreamingText(part, `${keyPrefix}-${i}`) : part,
      );
    }
  });
  return nodes;
}

/** 리스트 항목 앞에 붙는 골드 도트 마커 (브라우저 기본 list-disc 대신 커스텀) */
function ListMarker() {
  return (
    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold-dark dark:bg-brand-gold" />
  );
}

/** 표 셀 정렬 마커(:--, --:, :-:)를 읽어 text-align 값으로 변환한다 */
type CellAlign = "left" | "center" | "right";

/** "| a | b |" 형태의 한 줄을 셀 배열로 분리한다 */
function parseTableRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}

/** 표 헤더 다음 줄에 오는 구분선(|---|:--:|--:|) 여부 판정 */
function isTableSeparatorRow(line: string): boolean {
  return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);
}

function renderMarkdown(content: string, sources?: OzicSource[], animateTokens = false): ReactNode[] {
  const blocks: ReactNode[] = [];
  const lines = content.split("\n");
  let listBuffer: string[] = [];
  let orderedListBuffer: string[] = [];
  let quoteBuffer: string[] = [];
  let tableBuffer: string[][] = [];
  let tableAlign: CellAlign[] = [];

  const flushList = (key: string) => {
    if (listBuffer.length === 0) return;
    blocks.push(
      <ul key={key} className="my-1.5 space-y-1">
        {listBuffer.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <ListMarker />
            <span>{renderInline(item, `${key}-li${i}`, sources, animateTokens)}</span>
          </li>
        ))}
      </ul>,
    );
    listBuffer = [];
  };

  const flushOrderedList = (key: string) => {
    if (orderedListBuffer.length === 0) return;
    blocks.push(
      <ol key={key} className="my-1.5 space-y-1">
        {orderedListBuffer.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-px min-w-[1.1rem] shrink-0 text-right text-[13px] font-bold text-brand-gold-dark dark:text-brand-gold">
              {i + 1}.
            </span>
            <span>{renderInline(item, `${key}-oli${i}`, sources, animateTokens)}</span>
          </li>
        ))}
      </ol>,
    );
    orderedListBuffer = [];
  };

  const flushQuote = (key: string) => {
    if (quoteBuffer.length === 0) return;
    blocks.push(
      <blockquote
        key={key}
        className="my-2 rounded-r-md border-l-[3px] border-brand-gold/50 bg-brand-gold/5 py-1.5 pl-3 pr-2 text-brand-navy-light/90 italic dark:border-brand-gold/35 dark:bg-brand-gold/5 dark:text-brand-grey/90"
      >
        {quoteBuffer.map((line, i) => (
          <p key={i} className="my-0.5 first:mt-0 last:mb-0">
            {renderInline(line, `${key}-q${i}`, sources, animateTokens)}
          </p>
        ))}
      </blockquote>,
    );
    quoteBuffer = [];
  };

  const flushTable = (key: string) => {
    if (tableBuffer.length === 0) return;
    const [headerRow, ...bodyRows] = tableBuffer;
    blocks.push(
      <div
        key={key}
        className="my-3 w-full max-w-full overflow-hidden rounded-xl border border-brand-gold/35 shadow-sm dark:border-brand-gold/25"
      >
        <table className="w-full border-collapse text-left text-[12.5px] sm:text-[13.5px] md:text-sm">
          <thead>
            <tr className="bg-brand-gold/15 dark:bg-brand-gold/20 font-bold text-brand-gold-dark dark:text-brand-gold">
              {headerRow.map((cell, ci) => (
                <th
                  key={ci}
                  style={{ textAlign: tableAlign[ci] ?? "left" }}
                  className="border-b border-r border-brand-gold/35 dark:border-brand-gold/25 last:border-r-0 px-2.5 py-2 font-bold break-words [overflow-wrap:anywhere]"
                >
                  {renderInline(cell, `${key}-th${ci}`, sources, animateTokens)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bodyRows.map((row, ri) => (
              <tr
                key={ri}
                className="border-b border-brand-gold/20 dark:border-brand-gold/15 last:border-b-0 hover:bg-brand-gold/[0.04] dark:hover:bg-brand-gold/[0.04] transition-colors"
              >
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    style={{ textAlign: tableAlign[ci] ?? "left" }}
                    className="border-r border-brand-gold/25 dark:border-brand-gold/15 last:border-r-0 px-2.5 py-2 align-top break-words [overflow-wrap:anywhere] leading-relaxed"
                  >
                    {renderInline(cell, `${key}-td${ri}-${ci}`, sources, animateTokens)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>,
    );
    tableBuffer = [];
    tableAlign = [];
  };

  const flushAll = (key: string) => {
    flushList(`ul-${key}`);
    flushOrderedList(`ol-${key}`);
    flushQuote(`bq-${key}`);
    flushTable(`tb-${key}`);
  };

  lines.forEach((line, i) => {
    // 제목 헤더 (# ~ ####) 파싱
    const headerMatch = line.match(/^(\#{1,4})\s+(.*)$/);
    if (headerMatch) {
      flushAll(String(i));
      const level = headerMatch[1].length;
      const titleText = headerMatch[2];
      const inlineContent = renderInline(titleText, `h-${i}`, sources, animateTokens);

      if (level === 1) {
        blocks.push(
          <h1 key={`h1-${i}`} className="mt-3 mb-1.5 text-base sm:text-lg md:text-xl font-extrabold text-brand-gold-dark dark:text-brand-gold border-b border-brand-gold/30 pb-1">
            {inlineContent}
          </h1>,
        );
      } else if (level === 2) {
        blocks.push(
          <h2 key={`h2-${i}`} className="mt-2.5 mb-1.5 text-sm sm:text-base md:text-lg font-bold text-brand-gold-dark dark:text-brand-gold">
            {inlineContent}
          </h2>,
        );
      } else if (level === 3) {
        blocks.push(
          <h3 key={`h3-${i}`} className="mt-3 sm:mt-4 mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-[15px] sm:text-[17px] md:text-[18px] font-extrabold text-brand-navy dark:text-brand-beige">
            <span className="h-3.5 sm:h-4 w-1 sm:w-1.5 rounded-full bg-brand-gold shrink-0" />
            <span>{inlineContent}</span>
          </h3>,
        );
      } else {
        blocks.push(
          <h4 key={`h4-${i}`} className="mt-2.5 sm:mt-3 mb-1 sm:mb-1.5 text-[13.5px] sm:text-[15px] md:text-[16px] font-bold text-brand-navy/90 dark:text-brand-grey">
            {inlineContent}
          </h4>,
        );
      }
      return;
    }

    // 표: "| a | b |" 행이 이어지고, 첫 행 다음이 구분선(|---|:--:|)이면 표로 인식
    const trimmedLine = line.trim();
    if (trimmedLine.startsWith("|") && trimmedLine.length > 1 && trimmedLine.includes("|", 1)) {
      if (tableBuffer.length > 0) {
        if (tableBuffer.length === 1 && isTableSeparatorRow(trimmedLine)) {
          tableAlign = parseTableRow(trimmedLine).map((cell): CellAlign => {
            const left = cell.startsWith(":");
            const right = cell.endsWith(":");
            if (left && right) return "center";
            if (right) return "right";
            return "left";
          });
          return;
        }
        tableBuffer.push(parseTableRow(line));
        return;
      }
      const nextLine = (lines[i + 1] ?? "").trim();
      if (isTableSeparatorRow(nextLine)) {
        flushList(`ul-${i}`);
        flushOrderedList(`ol-${i}`);
        flushQuote(`bq-${i}`);
        tableBuffer.push(parseTableRow(line));
        return;
      }
    }

    // 순서 있는 목록 (1. 2. ...)
    const orderedMatch = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (orderedMatch) {
      flushList(`ul-${i}`);
      flushQuote(`bq-${i}`);
      flushTable(`tb-${i}`);
      orderedListBuffer.push(orderedMatch[1]);
      return;
    }

    // 인용문 (> ...)
    const quoteMatch = line.match(/^\s*>\s?(.*)$/);
    if (quoteMatch) {
      flushList(`ul-${i}`);
      flushOrderedList(`ol-${i}`);
      flushTable(`tb-${i}`);
      quoteBuffer.push(quoteMatch[1]);
      return;
    }

    const listMatch = line.match(/^\s*[-*]\s+(.*)$/);
    if (listMatch) {
      flushOrderedList(`ol-${i}`);
      flushQuote(`bq-${i}`);
      flushTable(`tb-${i}`);
      listBuffer.push(listMatch[1]);
      return;
    }

    // 구분선(---, ***, ___ 3개 이상) — 시스템 프롬프트로 지양시켰지만 방어적으로 처리
    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
      flushAll(String(i));
      blocks.push(
        <hr
          key={`hr-${i}`}
          className="my-3 border-t border-brand-gold/25 dark:border-brand-gold/20"
        />,
      );
      return;
    }

    flushAll(String(i));
    if (line.trim()) {
      blocks.push(
        <p key={`p-${i}`} className="my-2 first:mt-0 last:mb-0">
          {renderInline(line, `p-${i}`, sources, animateTokens)}
        </p>,
      );
    }
  });
  flushAll("end");
  return blocks;
}

const ACTION_BUTTON_CLASS =
  "flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 text-xs text-brand-navy-light/55 transition-colors hover:bg-black/5 hover:text-brand-navy-light dark:text-brand-grey/55 dark:hover:bg-white/5 dark:hover:text-brand-grey";

const CITATION_PREVIEW_COUNT = 2;

/**
 * 액션 버튼 행 — 한 줄로 우측 정렬한다.
 * 노출/자동 숨김 동작은 globals.css의 `.ozic-actions`가 담당한다
 * (메시지 호버 시 잠깐 보였다가 사라지고, 행에 호버하면 계속 보인다).
 * 답변의 복사/다시 생성 행은 참고자료 카드까지 포함한 전체 답변 맨 아래에 두어야 하므로
 * OzicChat이 SourceCards 다음에 직접 배치한다 — 그래서 export한다.
 */
export const ACTION_ROW_CLASS = "ozic-actions mt-1 flex items-center gap-0.5 self-end";
/** 참고 자료 토글처럼 다른 컨트롤과 같은 줄에 둘 때 쓰는 액션 행 */
export const INLINE_ACTION_ROW_CLASS = "ozic-actions flex items-center gap-0.5";

/** 호버 시 나타나는 복사 버튼. 클립보드 API 실패 시(비보안 컨텍스트 등) 버튼을 숨긴다 */
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  if (typeof navigator === "undefined" || !navigator.clipboard) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // 클립보드 권한이 없는 환경 — 조용히 무시
    }
  };

  return (
    <button type="button" onClick={handleCopy} aria-label="메시지 복사" className={ACTION_BUTTON_CLASS}>
      {copied ? (
        <>
          <Check className="h-3 w-3" /> 복사됨
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" /> 복사
        </>
      )}
    </button>
  );
}

/** 사용자 질문을 수정해 그 시점부터 다시 답변을 받게 하는 편집 버튼 */
function EditButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="메시지 편집" className={ACTION_BUTTON_CLASS}>
      <Pencil className="h-3 w-3" /> 편집
    </button>
  );
}

/** 같은 질문으로 답변을 다시 받는 버튼 */
export function RegenerateButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="답변 다시 생성" className={ACTION_BUTTON_CLASS}>
      <RotateCcw className="h-3 w-3" /> 다시 생성
    </button>
  );
}

/** 사용자 메시지를 인라인으로 고쳐서 재전송할 수 있는 편집 폼 */
function EditForm({
  initialValue,
  onCancel,
  onSubmit,
}: {
  initialValue: string;
  onCancel: () => void;
  onSubmit: (value: string) => void;
}) {
  const [draft, setDraft] = useState(initialValue);

  const submit = () => {
    const trimmed = draft.trim();
    if (trimmed) onSubmit(trimmed);
  };

  return (
    <div className="flex w-full max-w-[85%] flex-col items-end gap-1.5">
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            submit();
          } else if (e.key === "Escape") {
            onCancel();
          }
        }}
        rows={2}
        autoFocus
        className="w-full resize-none rounded-2xl border-2 border-brand-gold bg-white px-4 py-2.5 text-sm leading-relaxed text-brand-navy outline-none dark:bg-[#3A281C] dark:text-brand-beige"
      />
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full px-3 py-1 text-xs font-semibold text-brand-navy-light/60 transition-colors hover:bg-black/5 dark:text-brand-grey/60 dark:hover:bg-white/5"
        >
          취소
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={!draft.trim()}
          className="rounded-full bg-brand-gold px-3 py-1 text-xs font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-40 dark:text-[#2C1D13]"
        >
          저장 및 재전송
        </button>
      </div>
    </div>
  );
}

interface MessageBubbleProps {
  role: "user" | "model";
  content: string;
  isStreaming?: boolean;
  sources?: OzicSource[];
  /** 추천 Gemini Notebook (관련도 순, 최대 2개) */
  notebookIds?: string[];
  /** 답변 생성 실패 시 메시지. 있으면 말풍선 안에 대체 안내(Gemini Notebook 유도)를 보여준다 */
  error?: string;
  /** 있으면 사용자 메시지에 편집 버튼이 노출된다 (스트리밍 중에는 상위에서 넘기지 않는다) */
  onEdit?: (newContent: string) => void;
}

export default function MessageBubble({
  role,
  content,
  isStreaming,
  sources,
  notebookIds,
  error,
  onEdit,
}: MessageBubbleProps) {
  const [isEditing, setIsEditing] = useState(false);

  if (role === "user") {
    if (isEditing) {
      return (
        <div className="flex flex-col items-end">
          <EditForm
            initialValue={content}
            onCancel={() => setIsEditing(false)}
            onSubmit={(value) => {
              setIsEditing(false);
              onEdit?.(value);
            }}
          />
        </div>
      );
    }

    return (
      <div className="group/msg flex min-w-0 flex-col items-end">
        <div className="ozic-fade-in max-w-[88%] break-words rounded-2xl rounded-br-md bg-brand-gold/90 px-3 py-1.5 text-[13px] leading-relaxed text-white shadow-md sm:px-3.5 sm:py-2 sm:text-[14px] md:px-4 md:py-2.5 md:text-[15px] dark:bg-brand-gold dark:text-[#2C1D13]">
          <p className="whitespace-pre-wrap break-words">{content}</p>
        </div>
        <div className={ACTION_ROW_CLASS}>
          <CopyButton text={content} />
          {onEdit && <EditButton onClick={() => setIsEditing(true)} />}
        </div>
      </div>
    );
  }

  // 액션 행(복사/다시 생성)은 여기서 렌더링하지 않는다.
  // 참고자료 카드까지 포함한 전체 답변의 맨 아래에 와야 하므로 OzicChat이 직접 배치한다.
  const isDeclined =
    content.includes("답변을 드릴 수 없습니다") ||
    content.includes("자료에 해당 내용이 없어") ||
    content.includes("자료를 찾지 못했습니다");

  return (
    <div
      data-glass
      className={`ozic-fade-in min-w-0 rounded-2xl rounded-bl-md border border-brand-gold/25 bg-gradient-to-br from-white/85 to-brand-gold/[0.04] px-3 py-2 text-[13px] leading-[1.65] text-brand-navy shadow-sm backdrop-blur-md sm:px-4 sm:py-2.5 sm:text-[14px] sm:leading-[1.75] md:px-5 md:py-3.5 md:text-[15px] md:leading-[1.8] dark:border-brand-gold/15 dark:from-[#3A281C]/85 dark:to-brand-gold/[0.03] dark:text-brand-beige ${
        isStreaming && !content && !error
          ? "w-fit"
          : "w-full max-w-full overflow-visible break-words [overflow-wrap:anywhere]"
      }`}
    >
      {content ? (
        renderMarkdown(content, sources, isStreaming)
      ) : isStreaming ? (
        <span className="inline-flex gap-1 py-1">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-gold [animation-delay:0ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-gold [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-gold [animation-delay:300ms]" />
        </span>
      ) : null}
      {content && isStreaming && (
        <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-brand-gold align-middle" />
      )}
      {error && (
        <div className={content ? "mt-3.5 border-t border-brand-gold/15 pt-3.5 dark:border-brand-gold/10" : ""}>
          <ErrorFallback />
        </div>
      )}
      {/*
        자료가 없어 답변을 못 드린 경우(isDeclined)에도 노트북은 보여준다.
        이어서 물어볼 곳이 가장 필요한 순간이기 때문이다.
      */}
      {content &&
        !isStreaming &&
        !error &&
        notebookIds &&
        notebookIds.length > 0 && (
          <div className="mt-3.5 border-t border-brand-gold/15 pt-3.5 dark:border-brand-gold/10">
            {notebookIds.length > 1 && (
              <p className="mb-2.5 text-xs leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/80">
                이 주제는 아래 노트북에서 더 깊이 다루고 있습니다. 이어지는 심화 질문은 Gemini
                Notebook에서 계속해 보세요.
              </p>
            )}
            <div className="flex flex-col gap-2.5">
              {notebookIds.map((id) => (
                <NotebookCard key={id} notebookId={id} compact={notebookIds.length > 1} />
              ))}
            </div>
          </div>
        )}
      {content &&
        !isStreaming &&
        !isDeclined &&
        !error &&
        sources &&
        sources.length > 0 && (
          <div
            className={`flex items-start gap-1.5 pt-3 text-[11px] font-semibold leading-relaxed text-brand-gold-dark dark:text-brand-gold ${
              notebookIds && notebookIds.length > 0
                ? ""
                : "mt-3.5 border-t border-brand-gold/15 dark:border-brand-gold/10"
            }`}
          >
            <span className="shrink-0" aria-hidden="true">⚠️</span>
            <span>
              OZic은 정확하지 않을 수 있으니, 출처 참고 자료를 다시 한 번 자세히 확인해 주시고
              중요한 질문은 신원균 목사님께 직접 상담받으시길 권장합니다.
            </span>
          </div>
        )}
    </div>
  );
}
