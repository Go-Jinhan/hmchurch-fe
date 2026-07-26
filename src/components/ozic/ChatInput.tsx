"use client";

import { useEffect, useRef } from "react";
import { SendHorizontal, Square } from "lucide-react";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onStop: () => void;
  isStreaming: boolean;
}

const MAX_LENGTH = 2000;

export default function ChatInput({ value, onChange, onSend, onStop, isStreaming }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 페이지 진입 시 바로 타이핑할 수 있도록 자동 포커스
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const adjustHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // 한글 IME 조합 중 Enter는 무시 (조합 확정 이벤트와 중복 전송 방지)
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (!isStreaming && value.trim()) onSend();
    }
  };

  return (
    <div
      data-glass
      onClick={() => textareaRef.current?.focus()}
      className="flex cursor-pointer items-end gap-2 rounded-2xl border-2 border-brand-gold/40 bg-white/80 p-2 shadow-lg backdrop-blur-md transition-colors focus-within:border-brand-gold dark:border-brand-gold/30 dark:bg-[#3A281C]/90"
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => {
          onChange(e.target.value.slice(0, MAX_LENGTH));
          adjustHeight();
        }}
        onKeyDown={handleKeyDown}
        rows={1}
        placeholder="목사님의 설교와 신학 자료에 대해 질문해 보세요"
        className="max-h-40 flex-1 cursor-text resize-none bg-transparent px-2 py-2 text-sm text-brand-navy outline-none placeholder:text-brand-navy-light/40 dark:text-brand-beige dark:placeholder:text-brand-grey/40"
      />
      {isStreaming ? (
        <button
          type="button"
          onClick={onStop}
          aria-label="답변 생성 중단"
          className="shrink-0 rounded-xl bg-brand-burgundy p-2.5 text-white shadow-md transition-transform hover:scale-105 dark:bg-brand-burgundy-light"
        >
          <Square className="h-4 w-4 fill-current" />
        </button>
      ) : (
        <button
          type="button"
          onClick={onSend}
          disabled={!value.trim()}
          aria-label="질문 전송"
          className="shrink-0 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-dark p-2.5 text-white shadow-md transition-all hover:scale-105 disabled:opacity-40 disabled:hover:scale-100 dark:text-[#2C1D13]"
        >
          <SendHorizontal className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
