"use client";

import { type ReactNode, useState } from "react";
import { Check, Copy, Pencil, RotateCcw } from "lucide-react";
import { buildSourceLink } from "@/lib/ozicApi";
import { SourceCardItem, SourceIcon } from "./SourceCards";
import NotebookCard from "./NotebookCard";
import type { OzicSource } from "@/lib/ozicApi";

/**
 * 각주 배지 [n] — 출처 아이콘(유튜브/네이버 카페) + 번호가 붙은 작은 버튼.
 * 클릭하면 바로 원본으로 이동하고, 호버하면 출처 카드가 툴팁으로 뜬다.
 */
function CitationRef({ index, source }: { index: number; source?: OzicSource }) {
  if (!source) {
    return (
      <sup className="ml-0.5 font-bold text-brand-gold-dark dark:text-brand-gold">[{index}]</sup>
    );
  }

  return (
    <span className="group/cite relative inline-flex">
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
        같은 z-30이면 나중에 그려지는 ::after가 이겨서 툴팁이 버블 테두리 아래에 깔려 보인다.
        solid: 뒤 답변 텍스트가 비쳐 보이지 않도록 불투명 배경을 쓴다.
      */}
      <span className="invisible absolute bottom-full left-0 z-[100] mb-1.5 w-64 max-w-[75vw] opacity-0 shadow-lg transition-opacity duration-150 group-hover/cite:visible group-hover/cite:opacity-100">
        <SourceCardItem source={source} index={index} fill solid />
      </span>
    </span>
  );
}

/**
 * 미니 마크다운 렌더러 — 외부 라이브러리 없이 시스템 프롬프트가 허용한
 * 문법(굵게, 목록)과 [n] 출처 인용만 처리한다.
 */
function renderInline(text: string, keyPrefix: string, sources?: OzicSource[]): ReactNode[] {
  const nodes: ReactNode[] = [];
  // **굵게** 또는 [숫자] / [숫자, 숫자, ...] 인용 토큰 분리 (모델이 여러 근거를 한 대괄호에 합쳐 쓰기도 함)
  const pattern = /(\*\*[^*]+\*\*|\[\d+(?:,\s*\d+)*\])/g;
  const parts = text.split(pattern);

  parts.forEach((part, i) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      nodes.push(
        <strong key={`${keyPrefix}-${i}`} className="font-bold">
          {part.slice(2, -2)}
        </strong>,
      );
    } else if (/^\[\d+(?:,\s*\d+)*\]$/.test(part)) {
      const indices = part
        .slice(1, -1)
        .split(",")
        .map((n) => Number(n.trim()));
      nodes.push(
        <span key={`${keyPrefix}-${i}`} className="inline-flex items-center">
          {indices.map((index) => (
            <CitationRef key={index} index={index} source={sources?.[index - 1]} />
          ))}
        </span>,
      );
    } else if (part) {
      nodes.push(part);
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

function renderMarkdown(content: string, sources?: OzicSource[]): ReactNode[] {
  const blocks: ReactNode[] = [];
  const lines = content.split("\n");
  let listBuffer: string[] = [];

  const flushList = (key: string) => {
    if (listBuffer.length === 0) return;
    blocks.push(
      <ul key={key} className="my-2 space-y-1.5">
        {listBuffer.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <ListMarker />
            <span>{renderInline(item, `${key}-li${i}`, sources)}</span>
          </li>
        ))}
      </ul>,
    );
    listBuffer = [];
  };

  lines.forEach((line, i) => {
    const listMatch = line.match(/^\s*[-*]\s+(.*)$/);
    if (listMatch) {
      listBuffer.push(listMatch[1]);
      return;
    }

    // 구분선(---, ***, ___ 3개 이상) — 시스템 프롬프트로 지양시켰지만 방어적으로 처리
    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
      flushList(`ul-${i}`);
      blocks.push(
        <hr
          key={`hr-${i}`}
          className="my-3 border-t border-brand-gold/25 dark:border-brand-gold/20"
        />,
      );
      return;
    }

    flushList(`ul-${i}`);
    if (line.trim()) {
      blocks.push(
        <p key={`p-${i}`} className="my-2 first:mt-0 last:mb-0">
          {renderInline(line, `p-${i}`, sources)}
        </p>,
      );
    }
  });
  flushList("ul-end");
  return blocks;
}

const ACTION_BUTTON_CLASS =
  "flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 text-xs text-brand-navy-light/55 transition-colors hover:bg-black/5 hover:text-brand-navy-light dark:text-brand-grey/55 dark:hover:bg-white/5 dark:hover:text-brand-grey";

/**
 * 액션 버튼 행 — 한 줄로 우측 정렬한다.
 * 노출/자동 숨김 동작은 globals.css의 `.ozic-actions`가 담당한다
 * (메시지 호버 시 잠깐 보였다가 사라지고, 행에 호버하면 계속 보인다).
 */
const ACTION_ROW_CLASS = "ozic-actions mt-1 flex items-center gap-0.5 self-end";

/** 호버 시 나타나는 복사 버튼. 클립보드 API 실패 시(비보안 컨텍스트 등) 버튼을 숨긴다 */
function CopyButton({ text }: { text: string }) {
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
function RegenerateButton({ onClick }: { onClick: () => void }) {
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
  notebookId?: string;
  /** 있으면 사용자 메시지에 편집 버튼이 노출된다 (스트리밍 중에는 상위에서 넘기지 않는다) */
  onEdit?: (newContent: string) => void;
  /** 있으면 답변에 다시 생성 버튼이 노출된다 (마지막 답변에만 상위에서 넘긴다) */
  onRegenerate?: () => void;
}

export default function MessageBubble({
  role,
  content,
  isStreaming,
  sources,
  notebookId,
  onEdit,
  onRegenerate,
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
      <div className="group/msg flex flex-col items-end">
        <div className="ozic-fade-in max-w-[85%] rounded-2xl rounded-br-md bg-brand-gold/90 px-4 py-2.5 text-[16px] leading-relaxed text-white shadow-md dark:bg-brand-gold dark:text-[#2C1D13]">
          <p className="whitespace-pre-wrap">{content}</p>
        </div>
        <div className={ACTION_ROW_CLASS}>
          <CopyButton text={content} />
          {onEdit && <EditButton onClick={() => setIsEditing(true)} />}
        </div>
      </div>
    );
  }

  return (
    <div className="group/msg flex flex-col items-start">
      <div
        data-glass
        className="ozic-fade-in max-w-[92%] rounded-2xl rounded-bl-md border border-brand-gold/25 bg-gradient-to-br from-white/85 to-brand-gold/[0.04] px-5 py-3.5 text-[16px] leading-[1.8] text-brand-navy shadow-sm backdrop-blur-md dark:border-brand-gold/15 dark:from-[#3A281C]/85 dark:to-brand-gold/[0.03] dark:text-brand-beige"
      >
        {content ? (
          renderMarkdown(content, sources)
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
        {content && !isStreaming && notebookId && (
          <div className="mt-3.5 border-t border-brand-gold/15 pt-3.5 dark:border-brand-gold/10">
            <NotebookCard notebookId={notebookId} />
          </div>
        )}
      </div>
      {content && !isStreaming && (
        <div className={ACTION_ROW_CLASS}>
          <CopyButton text={content} />
          {onRegenerate && <RegenerateButton onClick={onRegenerate} />}
        </div>
      )}
    </div>
  );
}
