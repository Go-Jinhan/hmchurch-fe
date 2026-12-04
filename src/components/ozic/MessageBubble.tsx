"use client";

import { type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { Check, Copy, ExternalLink, Pencil, RotateCcw } from "lucide-react";
import { buildSourceLink } from "@/lib/ozicApi";
import { SourceCardItem, SourceIcon } from "./SourceCards";
import NotebookCard from "./NotebookCard";
import ErrorFallback from "./ErrorFallback";
import OnlineChannelCards, { SingleChannelCard } from "./OnlineChannelCards";
import PastorProfileDetail from "./PastorProfileDetail";
import ChannelIcon, { type ChannelIconName } from "@/components/ChannelIcon";
import { getMessageImages, type OzicAttachedImage, type OzicSource } from "@/lib/ozicApi";

const OzicRing3D = dynamic(() => import("./OzicRing3D"), { ssr: false });

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

interface FixedTooltipStyle extends React.CSSProperties {
  position: "fixed";
  left: number;
  width: number;
  top?: number;
  bottom?: number;
  zIndex: number;
}

function computeFixedTooltipStyle(triggerEl: HTMLElement, desiredWidth = 280): FixedTooltipStyle {
  const rect = triggerEl.getBoundingClientRect();
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  const safeMargin = 12;
  const width = Math.min(desiredWidth, screenWidth - safeMargin * 2);

  const badgeCenterX = rect.left + rect.width / 2;
  const idealLeft = badgeCenterX - width / 2;
  const maxLeft = screenWidth - width - safeMargin;
  const left = Math.max(safeMargin, Math.min(idealLeft, maxLeft));

  const spaceBelow = screenHeight - rect.bottom;
  const spaceAbove = rect.top;
  const placeAbove = spaceBelow < 220 && spaceAbove > spaceBelow;

  if (placeAbove) {
    return {
      position: "fixed",
      left,
      bottom: screenHeight - rect.top + 6,
      width,
      zIndex: 9999,
    };
  } else {
    return {
      position: "fixed",
      left,
      top: rect.bottom + 6,
      width,
      zIndex: 9999,
    };
  }
}

/**
 * 각주 배지 [n] — 출처 아이콘(유튜브/네이버 카페) + 번호가 붙은 작은 버튼.
 * 클릭하면 바로 원본으로 이동하고, 호버하면 출처 카드가 툴팁으로 뜬다.
 */
function CitationRef({ index, source }: { index: number; source?: OzicSource }) {
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  const isClient = useIsClient();
  const [tooltipStyle, setTooltipStyle] = useState<React.CSSProperties>({});
  const triggerRef = useRef<HTMLSpanElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const updatePosition = () => {
    if (triggerRef.current) {
      setTooltipStyle(computeFixedTooltipStyle(triggerRef.current, 320));
    }
  };

  const openTooltip = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    updatePosition();
    setIsTooltipOpen(true);
  };

  const closeTooltipSoon = () => {
    closeTimerRef.current = setTimeout(() => setIsTooltipOpen(false), 200);
  };

  useEffect(() => {
    if (!isTooltipOpen) return;

    const handleScrollOrResize = () => {
      updatePosition();
    };

    window.addEventListener("resize", handleScrollOrResize);
    window.addEventListener("scroll", handleScrollOrResize, true);

    return () => {
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("scroll", handleScrollOrResize, true);
    };
  }, [isTooltipOpen]);

  // Hook 선언 이후에 조건부 조기 리턴을 수행하여 React Hook 규칙을 보장한다
  if (!source) {
    return (
      <sup className="ml-0.5 font-bold text-brand-gold-dark dark:text-brand-gold">[{index}]</sup>
    );
  }

  const tooltipElement = isTooltipOpen && isClient ? (
    createPortal(
      <span
        style={tooltipStyle}
        onMouseEnter={openTooltip}
        onMouseLeave={closeTooltipSoon}
        className="fixed z-[9999] shadow-2xl transition-opacity duration-150 visible opacity-100"
      >
        <SourceCardItem source={source} index={index} fill solid />
      </span>,
      document.body
    )
  ) : null;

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
      {tooltipElement}
    </span>
  );
}

/** 여러 출처가 한 번에 인용될 때 렌더링되는 서브 컴포넌트 (Hook 순서 안전 보장) */
function MultipleCitationGroup({ indices, sources }: { indices: number[]; sources?: OzicSource[] }) {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [showAllSources, setShowAllSources] = useState(false);
  const isClient = useIsClient();
  const [tooltipStyle, setTooltipStyle] = useState<React.CSSProperties>({});
  const triggerRef = useRef<HTMLSpanElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const updatePosition = () => {
    if (triggerRef.current) {
      setTooltipStyle(computeFixedTooltipStyle(triggerRef.current, 340));
    }
  };

  const showTooltip = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setShowAllSources(false);
    updatePosition();
    setIsTooltipVisible(true);
  };

  const hideTooltipSoon = () => {
    hideTimerRef.current = setTimeout(() => {
      setIsTooltipVisible(false);
      hideTimerRef.current = null;
    }, 200);
  };

  useEffect(() => {
    if (!isTooltipVisible) return;

    const handleScrollOrResize = () => {
      updatePosition();
    };

    window.addEventListener("resize", handleScrollOrResize);
    window.addEventListener("scroll", handleScrollOrResize, true);

    return () => {
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("scroll", handleScrollOrResize, true);
    };
  }, [isTooltipVisible]);

  const tooltipElement = isTooltipVisible && isClient ? (
    createPortal(
      <span
        style={tooltipStyle}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltipSoon}
        className="fixed z-[9999] flex max-h-60 flex-col gap-1 overflow-y-auto rounded-xl border border-brand-gold/25 bg-[#FBF5EB] p-2 shadow-2xl backdrop-blur-md transition-opacity duration-150 dark:border-brand-gold/15 dark:bg-[#4A3524] visible opacity-100"
      >
        {indices.slice(0, showAllSources ? undefined : CITATION_PREVIEW_COUNT).map((index, position) => {
          const source = sources?.[index - 1];
          return source ? (
            <a
              key={`${index}-${position}`}
              href={buildSourceLink(source)}
              target="_blank"
              rel="noopener noreferrer"
              title={source.title}
              className="group flex min-w-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] sm:text-xs text-brand-navy-light transition-colors hover:bg-brand-gold/15 dark:text-brand-grey dark:hover:bg-brand-gold/20"
            >
              <span className="shrink-0 font-bold text-brand-gold-dark dark:text-brand-gold">[{index}]</span>
              <SourceIcon source={source.source} className="h-3 w-3 shrink-0" />
              <span
                className="ozic-citation-scroll min-w-0 flex-1 text-brand-navy dark:text-brand-beige"
                onWheel={(e) => {
                  const el = e.currentTarget;
                  if (el.scrollWidth > el.clientWidth && e.deltaY !== 0) {
                    const isAtLeft = el.scrollLeft <= 0;
                    const isAtRight = Math.ceil(el.scrollLeft + el.clientWidth) >= el.scrollWidth;
                    if ((e.deltaY > 0 && !isAtRight) || (e.deltaY < 0 && !isAtLeft)) {
                      el.scrollLeft += e.deltaY;
                      e.stopPropagation();
                    }
                  }
                }}
              >
                {source.title}
              </span>
            </a>
          ) : (
            <span
              key={`${index}-${position}`}
              className="rounded-lg px-2 py-1 text-[11px] sm:text-xs font-bold text-brand-gold-dark dark:text-brand-gold"
            >
              [{index}]
            </span>
          );
        })}
        {!showAllSources && indices.length > CITATION_PREVIEW_COUNT && (
          <button
            type="button"
            onClick={() => setShowAllSources(true)}
            className="self-start rounded-md px-2 py-1 text-[10.5px] sm:text-[11px] font-bold text-brand-gold-dark transition-colors hover:bg-brand-gold/15 dark:text-brand-gold"
          >
            +{indices.length - CITATION_PREVIEW_COUNT}개 더 보기
          </button>
        )}
      </span>,
      document.body
    )
  ) : null;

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
      {tooltipElement}
    </span>
  );
}

/** 여러 출처가 한 번에 인용되면 번호 대신 줄임표를 보여 주고, 호버 시 출처 목록을 연다. */
function CitationGroup({ indices, sources }: { indices: number[]; sources?: OzicSource[] }) {
  if (indices.length === 1) {
    const index = indices[0];
    return <CitationRef index={index} source={sources?.[index - 1]} />;
  }
  return <MultipleCitationGroup indices={indices} sources={sources} />;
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
  // `백틱코드`, **굵게**, OZic 이름, ![alt](src) 이미지, [1, 2] 인용 배지, [버튼 텍스트](url) 링크 박스, 또는 <br/> 줄바꿈 태그 분리
  const pattern = /(`[^`]+`|==[^=]+==|\*\*[^*]+\*\*|\*(?![\s*])[^*\n]*?[^\s*]\*|OZic|!\[[^\]]*\]\([^)]+\)|\[\d+(?:,\s*\d+)*\](?:\s*,\s*\[\d+(?:,\s*\d+)*\])*|\[[^\]]+\]\([^)]+\)|<\/?(?:br|BR)\s*\/?>)/g;
  const parts = text.split(pattern);

  let lastWasBr = false;
  parts.forEach((rawPart, i) => {
    let part = rawPart;
    if (lastWasBr) {
      // <br /> 바로 다음 줄의 선두 공백을 제거하여 줄바꿈 후 들여쓰기 불일치 방지
      part = part.replace(/^[ \t]+/, "");
    }
    if (!part) return;
    lastWasBr = false;

    if (/^<\/?(?:br|BR)\s*\/?>$/i.test(part)) {
      nodes.push(<br key={`${keyPrefix}-${i}`} />);
      lastWasBr = true;
    } else if (/^`[^`]+`$/.test(part)) {
      const codeText = part.slice(1, -1);
      nodes.push(<CopyableCode key={`${keyPrefix}-${i}`} codeText={codeText} />);
    } else if (/^==[^=]+==$/.test(part)) {
      nodes.push(
        <mark key={`${keyPrefix}-${i}`} className="bg-brand-gold/25 text-brand-navy-dark dark:bg-brand-gold/30 dark:text-amber-200 px-1 py-0.5 rounded font-semibold max-md:box-decoration-clone max-md:rounded-[5px] max-md:px-[5px] max-md:py-[3px] max-md:leading-[2.2]">
          {renderInline(part.slice(2, -2), `${keyPrefix}-${i}-m`, sources, animateTokens)}
        </mark>,
      );
    } else if (/^\*\*[^*]+\*\*$/.test(part)) {
      nodes.push(
        <strong key={`${keyPrefix}-${i}`} className="font-bold">
          {renderInline(part.slice(2, -2), `${keyPrefix}-${i}-s`, sources, animateTokens)}
        </strong>,
      );
    } else if (/^\*(?![\s*])[^*\n]*?[^\s*]\*$/.test(part)) {
      nodes.push(
        <em key={`${keyPrefix}-${i}`} className="italic font-medium text-brand-navy dark:text-zinc-300">
          {renderInline(part.slice(1, -1), `${keyPrefix}-${i}-e`, sources, animateTokens)}
        </em>,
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
        } else if (linkText === "PASTOR_PROFILE_DETAIL") {
          nodes.push(
            <PastorProfileDetail key={`${keyPrefix}-${i}`} />,
          );
        } else {
          const isExternal = href.startsWith("http://") || href.startsWith("https://");
          nodes.push(
            <a
              key={`${keyPrefix}-${i}`}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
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

/** 리스트 항목 앞에 붙는 골드 도트 마커 (하위 설명용 차분한 미니 불릿) */
function ListMarker() {
  return (
    <span className="mt-2 flex h-1.5 w-1.5 shrink-0 items-center justify-center rounded-full bg-brand-gold/80 dark:bg-brand-gold/70" />
  );
}

/** 순서 있는 리스트 항목 앞에 붙는 원형 번호 뱃지 */
function OrderMarker({ num }: { num: number }) {
  return (
    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-gold/20 text-[11px] font-black leading-none tracking-normal text-brand-gold-dark dark:bg-brand-gold/25 dark:text-brand-gold shadow-xs">
      <span className="flex items-center justify-center leading-none text-center">{num}</span>
    </span>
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

interface ParsedSubItem {
  rawTitle: string;
  subLines: string[];
}

interface ParsedListItem {
  rawTitle: string;
  subLines: string[];
  nestedItems: ParsedSubItem[];
}

function renderMarkdown(content: string, sources?: OzicSource[], animateTokens = false): ReactNode[] {
  const blocks: ReactNode[] = [];
  const lines = content.split("\n");
  let listBuffer: ParsedListItem[] = [];
  let listBaseIndent = -1;
  let orderedListBuffer: ParsedListItem[] = [];
  let orderedListBaseIndent = -1;
  let quoteBuffer: string[] = [];
  let tableBuffer: string[][] = [];
  let tableAlign: CellAlign[] = [];
  let hasPendingEmptyLine = false;

  const flushList = (key: string) => {
    listBaseIndent = -1;
    if (listBuffer.length === 0) return;
    blocks.push(
      <ul key={key} className="my-3.5 sm:my-4 space-y-3.5 sm:space-y-4">
        {listBuffer.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 sm:gap-3 leading-relaxed">
            <ListMarker />
            <div className="min-w-0 flex-1">
              <div className="font-medium text-brand-navy dark:text-brand-beige">
                {renderInline(item.rawTitle, `${key}-li${i}`, sources, animateTokens)}
              </div>
              {item.subLines.length > 0 && (
                <div className="mt-1.5 space-y-1.5 pl-0.5 text-[14px] sm:text-[15px] md:text-[16px] lg:text-[16.5px] leading-relaxed text-brand-navy-light/95 dark:text-brand-beige/85">
                  {item.subLines.map((sub, si) => (
                    <p key={si} className="my-1 first:mt-0 last:mb-0">
                      {renderInline(sub, `${key}-li${i}-s${si}`, sources, animateTokens)}
                    </p>
                  ))}
                </div>
              )}
              {item.nestedItems && item.nestedItems.length > 0 && (
                <ul className="mt-2.5 space-y-2.5 pl-3 sm:pl-4 border-l-2 border-brand-gold/30 dark:border-brand-gold/20">
                  {item.nestedItems.map((nested, ni) => (
                    <li key={ni} className="flex items-start gap-2 text-[14px] sm:text-[15px] md:text-[15.5px] lg:text-[16px]">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-gold/70 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-brand-navy dark:text-brand-beige">
                          {renderInline(nested.rawTitle, `${key}-li${i}-n${ni}`, sources, animateTokens)}
                        </div>
                        {nested.subLines.length > 0 && (
                          <div className="mt-1 space-y-1 text-brand-navy-light/85 dark:text-brand-grey/85">
                            {nested.subLines.map((nsub, nsi) => (
                              <p key={nsi} className="my-0.5 first:mt-0 last:mb-0">
                                {renderInline(nsub, `${key}-li${i}-n${ni}-s${nsi}`, sources, animateTokens)}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>,
    );
    listBuffer = [];
  };

  const flushOrderedList = (key: string) => {
    orderedListBaseIndent = -1;
    if (orderedListBuffer.length === 0) return;
    blocks.push(
      <ol key={key} className="my-3.5 sm:my-4 space-y-3.5 sm:space-y-4">
        {orderedListBuffer.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 sm:gap-3 leading-relaxed">
            <OrderMarker num={i + 1} />
            <div className="min-w-0 flex-1">
              <div className="font-medium text-brand-navy dark:text-brand-beige">
                {renderInline(item.rawTitle, `${key}-oli${i}`, sources, animateTokens)}
              </div>
              {item.subLines.length > 0 && (
                <div className="mt-1.5 space-y-1.5 pl-0.5 text-[14px] sm:text-[15px] md:text-[16px] lg:text-[16.5px] leading-relaxed text-brand-navy-light/95 dark:text-brand-beige/85">
                  {item.subLines.map((sub, si) => (
                    <p key={si} className="my-1 first:mt-0 last:mb-0">
                      {renderInline(sub, `${key}-oli${i}-s${si}`, sources, animateTokens)}
                    </p>
                  ))}
                </div>
              )}
              {item.nestedItems && item.nestedItems.length > 0 && (
                <ul className="mt-2.5 space-y-2.5 pl-3 sm:pl-4 border-l-2 border-brand-gold/30 dark:border-brand-gold/20">
                  {item.nestedItems.map((nested, ni) => (
                    <li key={ni} className="flex items-start gap-2 text-[14px] sm:text-[15px] md:text-[15.5px] lg:text-[16px]">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-gold/70 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-brand-navy dark:text-brand-beige">
                          {renderInline(nested.rawTitle, `${key}-oli${i}-n${ni}`, sources, animateTokens)}
                        </div>
                        {nested.subLines.length > 0 && (
                          <div className="mt-1 space-y-1 text-brand-navy-light/85 dark:text-brand-grey/85">
                            {nested.subLines.map((nsub, nsi) => (
                              <p key={nsi} className="my-0.5 first:mt-0 last:mb-0">
                                {renderInline(nsub, `${key}-oli${i}-n${ni}-s${nsi}`, sources, animateTokens)}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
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
        className="my-3.5 sm:my-4 rounded-r-xl rounded-l-sm border-l-4 border-brand-gold bg-gradient-to-r from-brand-gold/15 via-brand-gold/[0.04] to-transparent py-2.5 pl-4 pr-3 text-brand-navy dark:text-brand-beige shadow-xs"
      >
        {quoteBuffer.map((line, i) => (
          <p key={i} className="my-1 first:mt-0 last:mb-0 leading-relaxed font-medium">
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
        className="my-4.5 w-full max-w-full overflow-x-auto rounded-xl border border-brand-gold/30 bg-brand-gold/[0.03] shadow-xs dark:border-brand-gold/25 dark:bg-brand-gold/[0.02]"
      >
        <table className="w-full min-w-[320px] border-collapse text-left text-[13.5px] sm:text-[14.5px] md:text-[15px] lg:text-[16px]">
          <thead>
            <tr className="bg-brand-gold/15 font-bold text-brand-gold-dark dark:bg-brand-gold/20 dark:text-brand-gold">
              {headerRow.map((cell, ci) => (
                <th
                  key={ci}
                  style={{ textAlign: tableAlign[ci] ?? "left" }}
                  className="border-b border-r border-brand-gold/30 px-3 py-2.5 font-extrabold break-words [overflow-wrap:anywhere] first:rounded-tl-xl last:rounded-tr-xl last:border-r-0 sm:px-3.5 sm:py-3 dark:border-brand-gold/25"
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
                className="border-b border-brand-gold/20 transition-colors hover:bg-brand-gold/[0.05] last:border-b-0 dark:border-brand-gold/15 dark:hover:bg-brand-gold/[0.04]"
              >
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    style={{ textAlign: tableAlign[ci] ?? "left" }}
                    className={`border-r border-brand-gold/25 px-2.5 py-2 align-top break-words [overflow-wrap:anywhere] leading-relaxed last:border-r-0 sm:px-3 sm:py-2.5 dark:border-brand-gold/15 ${
                      ri === bodyRows.length - 1 ? "first:rounded-bl-xl last:rounded-br-xl" : ""
                    }`}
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
    hasPendingEmptyLine = false;
  };

  lines.forEach((line, i) => {
    // 0. 불릿/번호 기호 뒤에 헤딩(#)이 붙은 비정상 마크다운 (* #### 제목, - ### 제목 등) 정규화
    const normalizedLine = line.replace(/^\s*(?:[-*]|\d+[.)])\s+(\#{1,4}\s+.*)$/, "$1");

    // 1. 제목 헤더 (# ~ ####) 파싱
    const headerMatch = normalizedLine.match(/^(\#{1,4})\s+(.*)$/);
    if (headerMatch) {
      flushAll(String(i));
      const level = headerMatch[1].length;
      let titleText = headerMatch[2].replace(/^#+\s*/, "");
      // '1)' 처럼 닫는 괄호 번호가 오면 단정한 '1.' 마침표 번호로 자동 정규화
      titleText = titleText.replace(/^(\d+)\)\s*/, "$1. ");
      const inlineContent = renderInline(titleText, `h-${i}`, sources, animateTokens);

      if (level === 1) {
        blocks.push(
          <h1 key={`h1-${i}`} className="mt-5 mb-3.5 first:mt-1 text-[19px] sm:text-[22px] md:text-[26px] lg:text-[28px] font-black tracking-tight text-brand-navy dark:text-brand-beige border-b-2 border-brand-gold/30 pb-2.5 flex items-center gap-2.5">
            <span>{inlineContent}</span>
          </h1>,
        );
      } else if (level === 2) {
        blocks.push(
          <h2 key={`h2-${i}`} className="mt-7 mb-3 text-[17px] sm:text-[19px] md:text-[23px] lg:text-[25px] font-extrabold tracking-tight text-brand-navy dark:text-brand-beige flex items-center gap-2.5">
            <span className="h-5 sm:h-6 w-1.5 rounded-full bg-gradient-to-b from-brand-gold to-brand-gold-dark shrink-0 shadow-sm" />
            <span>{inlineContent}</span>
          </h2>,
        );
      } else if (level === 3) {
        // H3 앞머리에 번호('1)', '1.', '1' 등)가 있으면 원형 숫자 뱃지로 표시
        const numMatch = titleText.match(/^(\d+)[.)]?\s+(.*)$/);
        if (numMatch) {
          const num = numMatch[1];
          const cleanTitle = numMatch[2];
          blocks.push(
            <h3 key={`h3-${i}`} className="mt-5 sm:mt-6 mb-2 flex items-center gap-2 text-[15px] sm:text-[17px] md:text-[20px] lg:text-[22px] font-bold tracking-tight text-brand-navy dark:text-brand-beige">
              <span className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-brand-gold/25 text-[11.5px] sm:text-[12px] font-black leading-none tracking-normal text-brand-gold-dark dark:bg-brand-gold/20 dark:text-brand-gold border border-brand-gold/35 shadow-2xs">
                <span className="flex items-center justify-center leading-none text-center">{num}</span>
              </span>
              <span>{renderInline(cleanTitle, `h-${i}`, sources, animateTokens)}</span>
            </h3>,
          );
        } else {
          blocks.push(
            <h3 key={`h3-${i}`} className="mt-5 sm:mt-6 mb-2 flex items-center gap-2 text-[15px] sm:text-[17px] md:text-[20px] lg:text-[22px] font-bold tracking-tight text-brand-navy dark:text-brand-beige">
              <span className="w-3 sm:w-3.5 h-1 sm:h-1.5 rounded-full bg-brand-gold shrink-0" />
              <span>{renderInline(titleText, `h-${i}`, sources, animateTokens)}</span>
            </h3>,
          );
        }
      } else {
        blocks.push(
          <h4 key={`h4-${i}`} className="mt-5 mb-2.5 flex items-center gap-2 text-[14px] sm:text-[15.5px] md:text-[18px] lg:text-[19px] font-bold text-brand-gold-dark dark:text-brand-gold">
            <span className="inline-flex h-2.5 w-2.5 rounded-xs bg-brand-gold rotate-45 shrink-0 shadow-[0_0_8px_rgba(158,111,72,0.45)] dark:shadow-[0_0_8px_rgba(234,208,185,0.4)]" />
            <span>{inlineContent}</span>
          </h4>,
        );
      }
      return;
    }

    // 2. 표: "| a | b |" 행이 이어지고, 첫 행 다음이 구분선(|---|:--:|)이면 표로 인식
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
        flushAll(String(i));
        tableBuffer.push(parseTableRow(line));
        return;
      }
    }

    // 3. 인용문 (> ...)
    const quoteMatch = line.match(/^\s*>\s?(.*)$/);
    if (quoteMatch) {
      flushList(`ul-${i}`);
      flushOrderedList(`ol-${i}`);
      flushTable(`tb-${i}`);
      quoteBuffer.push(quoteMatch[1]);
      return;
    }

    // 4. 구분선(---, ***, ___ 3개 이상)
    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
      flushAll(String(i));
      blocks.push(
        <hr
          key={`hr-${i}`}
          className="my-5 sm:my-6 border-t border-brand-gold/25 dark:border-brand-gold/20"
        />,
      );
      return;
    }

    // 5. 순서 있는 목록 (1. 2. ...)
    const orderedMatch = line.match(/^(\s*)(\d+[.)])\s+(.*)$/);
    if (orderedMatch) {
      flushList(`ul-${i}`);
      flushQuote(`bq-${i}`);
      flushTable(`tb-${i}`);
      hasPendingEmptyLine = false;

      const indentLen = orderedMatch[1].length;
      const content = orderedMatch[3].replace(/^#+\s*/, "");

      if (orderedListBuffer.length === 0) {
        orderedListBaseIndent = indentLen;
        orderedListBuffer.push({ rawTitle: content, subLines: [], nestedItems: [] });
      } else if (orderedListBaseIndent >= 0 && indentLen >= orderedListBaseIndent + 2) {
        orderedListBuffer[orderedListBuffer.length - 1].nestedItems.push({ rawTitle: content, subLines: [] });
      } else {
        if (indentLen < orderedListBaseIndent) orderedListBaseIndent = indentLen;
        orderedListBuffer.push({ rawTitle: content, subLines: [], nestedItems: [] });
      }
      return;
    }

    // 6. 순서 없는 목록 ([-*] ...)
    const listMatch = line.match(/^(\s*)([-*])\s+(.*)$/);
    if (listMatch) {
      flushOrderedList(`ol-${i}`);
      flushQuote(`bq-${i}`);
      flushTable(`tb-${i}`);
      hasPendingEmptyLine = false;

      const indentLen = listMatch[1].length;
      const content = listMatch[3].replace(/^#+\s*/, "");

      if (listBuffer.length === 0) {
        listBaseIndent = indentLen;
        listBuffer.push({ rawTitle: content, subLines: [], nestedItems: [] });
      } else if (listBaseIndent >= 0 && indentLen >= listBaseIndent + 2) {
        listBuffer[listBuffer.length - 1].nestedItems.push({ rawTitle: content, subLines: [] });
      } else {
        if (indentLen < listBaseIndent) listBaseIndent = indentLen;
        listBuffer.push({ rawTitle: content, subLines: [], nestedItems: [] });
      }
      return;
    }

    // 7. 빈 줄(공백행) 처리
    if (!trimmedLine) {
      hasPendingEmptyLine = true;
      return;
    }

    // 8. 일반 텍스트인데, 직전 리스트 항목의 하위 문장인 경우 (빈 줄 없이 바로 이어짐)
    if (!hasPendingEmptyLine) {
      if (listBuffer.length > 0) {
        const lastItem = listBuffer[listBuffer.length - 1];
        if (lastItem.nestedItems.length > 0) {
          lastItem.nestedItems[lastItem.nestedItems.length - 1].subLines.push(trimmedLine);
        } else {
          lastItem.subLines.push(trimmedLine);
        }
        return;
      }
      if (orderedListBuffer.length > 0) {
        const lastItem = orderedListBuffer[orderedListBuffer.length - 1];
        if (lastItem.nestedItems.length > 0) {
          lastItem.nestedItems[lastItem.nestedItems.length - 1].subLines.push(trimmedLine);
        } else {
          lastItem.subLines.push(trimmedLine);
        }
        return;
      }
    }

    // 9. 리스트 종료 후 일반 문단
    flushAll(String(i));
    blocks.push(
      <p key={`p-${i}`} className="my-3 sm:my-3.5 text-[15px] sm:text-[15.5px] md:text-[17px] lg:text-[17.5px] leading-[1.75] sm:leading-[1.8] md:leading-[1.88] text-brand-navy/90 dark:text-brand-beige/90 first:mt-0 last:mb-0">
        {renderInline(line, `p-${i}`, sources, animateTokens)}
      </p>,
    );
  });
  flushAll("end");
  return blocks;
}

const ACTION_BUTTON_CLASS =
  "flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 text-xs md:text-[13.5px] text-brand-navy-light/55 transition-colors hover:bg-black/5 hover:text-brand-navy-light dark:text-brand-grey/55 dark:hover:bg-white/5 dark:hover:text-brand-grey";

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
  images?: OzicAttachedImage[];
  /** 기존 단일 이미지 히스토리 호환용 */
  image?: OzicAttachedImage;
  isStreaming?: boolean;
  sources?: OzicSource[];
  /** 추천 Gemini Notebook (관련도 순, 최대 2개) */
  notebookIds?: string[];
  /** 답변 생성 실패 시 메시지. 있으면 말풍선 안에 대체 안내(Gemini Notebook 유도)를 보여준다 */
  error?: string;
  /** 있으면 사용자 메시지에 편집 버튼이 노출된다 (스트리밍 중에는 상위에서 넘기지 않는다) */
  onEdit?: (newContent: string) => void;
}

const LOADING_MESSAGES = [
  "자료 조사 중입니다...",
  "관련 설교와 문서를 분석하는 중...",
  "더 좋은 답변을 위해 생각 중입니다...",
  "조금만 기다려주세요...",
  "답변 내용을 정돈하고 있습니다...",
  "이제 곧 답변이 나옵니다...",
];

function LoadingStateMessage() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
        setVisible(true);
      }, 250);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2.5 py-0.5 text-xs sm:text-[13.5px] font-medium text-brand-navy-light/90 dark:text-brand-grey/90 whitespace-nowrap">
      <span className="inline-flex items-center gap-1 shrink-0">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-gold [animation-delay:0ms]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-gold [animation-delay:150ms]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-gold [animation-delay:300ms]" />
      </span>
      <span
        className={`transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {LOADING_MESSAGES[index]}
      </span>
    </div>
  );
}

export default function MessageBubble({
  role,
  content,
  images,
  image,
  isStreaming,
  sources,
  notebookIds,
  error,
  onEdit,
}: MessageBubbleProps) {
  const [isEditing, setIsEditing] = useState(false);
  const allImages = getMessageImages({ images, image });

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
      <div className="group/msg flex min-w-0 flex-col items-end gap-1.5">
        {allImages.length > 0 && (
          <div
            className={`grid max-w-[88%] gap-1.5 sm:max-w-xs ${
              allImages.length === 1 ? "grid-cols-1" : "grid-cols-2"
            }`}
          >
            {allImages.map((img, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-brand-gold/40 shadow-md"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.previewUrl || `data:${img.mimeType};base64,${img.data}`}
                  alt={`질문 첨부 사진 ${idx + 1}`}
                  className={`h-auto w-full bg-black/10 dark:bg-white/5 ${
                    allImages.length === 1 ? "max-h-60 object-contain" : "aspect-square object-cover"
                  }`}
                />
              </div>
            ))}
          </div>
        )}
        {content && (
          <div className="ozic-fade-in max-w-[88%] break-words rounded-2xl rounded-br-md bg-brand-gold/90 px-3 py-1.5 text-[14px] leading-relaxed text-white shadow-md sm:px-3.5 sm:py-2 sm:text-[15px] md:px-4 md:py-2.5 md:text-[16px] lg:text-[16.5px] dark:bg-brand-gold dark:text-[#2C1D13]">
            <p className="whitespace-pre-wrap break-words">{content}</p>
          </div>
        )}
        <div className={ACTION_ROW_CLASS}>
          {content && <CopyButton text={content} />}
          {onEdit && <EditButton onClick={() => setIsEditing(true)} />}
        </div>
      </div>
    );
  }

  const safeContent = content || "";
  const isDeclined =
    safeContent.includes("답변을 드릴 수 없습니다") ||
    safeContent.includes("자료에 해당 내용이 없어") ||
    safeContent.includes("자료를 찾지 못했습니다");

  return (
    <div className="min-w-0">
      <div className="mb-2 flex items-center gap-2 text-[13.5px] font-bold text-brand-navy-light dark:text-brand-beige/85">
        {/* 생성 중에는 hovered 상태로 빠르게, 완료 후에는 idle 속도로 천천히 계속 회전 */}
        <OzicRing3D
          size={22}
          interactive={false}
          hovered={isStreaming}
          autoRotateSpeed={0.8}
          fastRotateSpeed={2.4}
        />
        <span>오직 AI</span>
      </div>
      <div
        data-glass
        className={`ozic-fade-in min-w-0 rounded-2xl rounded-bl-md border border-brand-gold/25 bg-gradient-to-br from-white/90 via-white/80 to-brand-gold/[0.05] px-4 py-3.5 text-[15px] leading-[1.75] text-brand-navy shadow-md backdrop-blur-md sm:px-5 sm:py-4.5 sm:text-[15.5px] sm:leading-[1.8] md:px-6 md:py-5 md:text-[17px] lg:text-[17.5px] md:leading-[1.88] dark:border-brand-gold/20 dark:from-[#3A281C]/90 dark:via-[#352418]/85 dark:to-brand-gold/[0.04] dark:text-brand-beige ${
          isStreaming && !content && !error
            ? "w-fit transition-all duration-300 ease-in-out"
            : "w-full max-w-full overflow-visible break-words [overflow-wrap:anywhere]"
        }`}
      >
        {content ? (
          (() => {
            try {
              return renderMarkdown(content, sources, isStreaming);
            } catch (renderErr) {
              console.error("[MessageBubble] renderMarkdown failed, falling back to plain text:", renderErr);
              return <p className="whitespace-pre-wrap leading-relaxed">{content}</p>;
            }
          })()
        ) : isStreaming ? (
          <LoadingStateMessage />
        ) : null}
        {content && isStreaming && (
          <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-brand-gold align-middle" />
        )}
        {error && (
          <div className={content ? "mt-3.5 border-t border-brand-gold/15 pt-3.5 dark:border-brand-gold/10" : ""}>
            <ErrorFallback error={error} />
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
              className={`flex items-start gap-1.5 pt-3 text-[11px] sm:text-xs md:text-[13.5px] lg:text-[14px] font-semibold leading-relaxed text-brand-gold-dark dark:text-brand-gold ${
                notebookIds && notebookIds.length > 0
                  ? ""
                  : "mt-3.5 border-t border-brand-gold/15 dark:border-brand-gold/10"
              }`}
            >
              <span className="shrink-0" aria-hidden="true">⚠️</span>
              <span>
                OZic AI는 정확하지 않을 수 있으니, 출처 참고 자료를 다시 한 번 자세히 확인해 주시고
                중요한 질문은 신원균 목사님께 직접 상담받으시길 권장합니다.
              </span>
            </div>
          )}
      </div>
    </div>
  );
}
