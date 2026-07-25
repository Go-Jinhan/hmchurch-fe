import type { ReactNode } from "react";

/**
 * 미니 마크다운 렌더러 — 외부 라이브러리 없이 시스템 프롬프트가 허용한
 * 문법(굵게, 목록)과 [n] 출처 인용만 처리한다.
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  // **굵게** 또는 [숫자] 인용 토큰 분리
  const pattern = /(\*\*[^*]+\*\*|\[\d+\])/g;
  const parts = text.split(pattern);

  parts.forEach((part, i) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      nodes.push(
        <strong key={`${keyPrefix}-${i}`} className="font-bold">
          {part.slice(2, -2)}
        </strong>,
      );
    } else if (/^\[\d+\]$/.test(part)) {
      nodes.push(
        <sup
          key={`${keyPrefix}-${i}`}
          className="ml-0.5 font-bold text-brand-gold-dark dark:text-brand-gold"
        >
          {part}
        </sup>,
      );
    } else if (part) {
      nodes.push(part);
    }
  });
  return nodes;
}

function renderMarkdown(content: string): ReactNode[] {
  const blocks: ReactNode[] = [];
  const lines = content.split("\n");
  let listBuffer: string[] = [];

  const flushList = (key: string) => {
    if (listBuffer.length === 0) return;
    blocks.push(
      <ul key={key} className="my-1.5 list-disc space-y-1 pl-5">
        {listBuffer.map((item, i) => (
          <li key={i}>{renderInline(item, `${key}-li${i}`)}</li>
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
    flushList(`ul-${i}`);
    if (line.trim()) {
      blocks.push(
        <p key={`p-${i}`} className="my-1.5">
          {renderInline(line, `p-${i}`)}
        </p>,
      );
    }
  });
  flushList("ul-end");
  return blocks;
}

interface MessageBubbleProps {
  role: "user" | "model";
  content: string;
  isStreaming?: boolean;
}

export default function MessageBubble({ role, content, isStreaming }: MessageBubbleProps) {
  if (role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-brand-gold/90 px-4 py-2.5 text-sm leading-relaxed text-white shadow-md dark:bg-brand-gold dark:text-[#2C1D13]">
          <p className="whitespace-pre-wrap">{content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div
        data-glass
        className="max-w-[92%] rounded-2xl rounded-bl-md border border-brand-gold/30 bg-white/75 px-4 py-2.5 text-sm leading-relaxed text-brand-navy shadow-sm backdrop-blur-md dark:border-brand-gold/20 dark:bg-[#3A281C]/80 dark:text-brand-beige"
      >
        {content ? (
          renderMarkdown(content)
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
      </div>
    </div>
  );
}
