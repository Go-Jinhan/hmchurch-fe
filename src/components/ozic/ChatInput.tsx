"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Mic, SendHorizontal, Square } from "lucide-react";
import useSpeechRecognition from "@/hooks/useSpeechRecognition";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onStop: () => void;
  isStreaming: boolean;
  userHistory?: string[];
}

const MAX_LENGTH = 10000;
const COMPACT_VIEWPORT_QUERY = "(max-width: 1023px)";

function subscribeToCompactViewport(callback: () => void) {
  const mediaQuery = window.matchMedia(COMPACT_VIEWPORT_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getCompactViewportSnapshot() {
  return window.matchMedia(COMPACT_VIEWPORT_QUERY).matches;
}

function getServerViewportSnapshot() {
  return false;
}

export default function ChatInput({
  value,
  onChange,
  onSend,
  onStop,
  isStreaming,
  userHistory = [],
}: ChatInputProps) {
  const isCompactViewport = useSyncExternalStore(
    subscribeToCompactViewport,
    getCompactViewportSnapshot,
    getServerViewportSnapshot,
  );
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const tempInputRef = useRef<string>("");

  const {
    isSupported: isMicSupported,
    isListening,
    error: micError,
    toggle: toggleMic,
    cancel: cancelMic,
  } = useSpeechRecognition({
    onTranscript: (text) => onChange(text.slice(0, MAX_LENGTH)),
  });

  // 페이지 진입 시 바로 타이핑할 수 있도록 자동 포커스
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, []);

  // 음성 입력이나 전송 후 초기화처럼 값이 밖에서 바뀌는 경우까지 높이를 맞춘다
  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  // 추천 질문 클릭 등 이 컴포넌트를 거치지 않는 전송에 대비한 안전장치
  useEffect(() => {
    if (isStreaming) cancelMic();
  }, [isStreaming, cancelMic]);

  const handleSend = () => {
    // 전송 직후 도착하는 인식 결과가 비워진 입력창을 되살리지 않도록 먼저 끊는다
    cancelMic();
    setHistoryIndex(-1);
    tempInputRef.current = "";
    onSend();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // 한글 IME 조합 중 Enter는 무시 (조합 확정 이벤트와 중복 전송 방지)
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (!isStreaming && value.trim()) handleSend();
      return;
    }

    if (!userHistory || userHistory.length === 0) return;

    // ArrowUp: 커서가 맨 앞/첫 줄/빈 입력일 때 이전 질문 히스토리 불러오기
    if (e.key === "ArrowUp") {
      const el = textareaRef.current;
      if (!el) return;
      const isAtStart = el.selectionStart === 0 && el.selectionEnd === 0;
      const isFirstLine = !value.slice(0, el.selectionStart).includes("\n");

      if (isAtStart || isFirstLine || !value) {
        e.preventDefault();
        const nextIndex = historyIndex === -1 ? userHistory.length - 1 : Math.max(0, historyIndex - 1);
        if (historyIndex === -1) {
          tempInputRef.current = value;
        }
        setHistoryIndex(nextIndex);
        onChange(userHistory[nextIndex]);
      }
    }

    // ArrowDown: 다음 히스토리 또는 작성 중이던 입력값으로 복귀
    if (e.key === "ArrowDown" && historyIndex !== -1) {
      const el = textareaRef.current;
      if (!el) return;
      const isAtEnd = el.selectionStart === value.length;
      const isLastLine = !value.slice(el.selectionStart).includes("\n");

      if (isAtEnd || isLastLine || !value) {
        e.preventDefault();
        const nextIndex = historyIndex + 1;
        if (nextIndex >= userHistory.length) {
          setHistoryIndex(-1);
          onChange(tempInputRef.current);
        } else {
          setHistoryIndex(nextIndex);
          onChange(userHistory[nextIndex]);
        }
      }
    }
  };

  return (
    <div>
      <div
        data-glass
        onClick={() => textareaRef.current?.focus()}
        className="flex cursor-pointer items-center gap-1 rounded-2xl border-2 border-brand-gold/40 bg-white/80 p-2 shadow-lg backdrop-blur-md transition-colors focus-within:border-brand-gold dark:border-brand-gold/30 dark:bg-[#3A281C]/90"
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
          placeholder={
            isListening
              ? "듣고 있습니다. 말씀해 주세요..."
              : isCompactViewport
                ? "성경, 교리, 신학 질문을 해보세요. (질문·답변 미저장)"
                : "성경, 교리, 신학 관련 질문들을 해보세요. (질문 및 답변은 저장되지 않습니다.)"
          }
          className="max-h-40 flex-1 cursor-text resize-none bg-transparent px-2 py-2 text-base leading-normal text-brand-navy outline-none placeholder:truncate placeholder:text-xs placeholder:leading-normal placeholder:text-brand-navy-light/40 md:text-sm md:placeholder:text-sm dark:text-brand-beige dark:placeholder:text-brand-grey/40 my-auto overflow-hidden"
        />
        {/* 미지원 브라우저(사파리 등)에서는 버튼 자체를 숨긴다 */}
        {isMicSupported && (
          <button
            type="button"
            onClick={() => toggleMic(value)}
            disabled={isStreaming}
            aria-label={isListening ? "음성 입력 중지" : "음성으로 입력"}
            aria-pressed={isListening}
            className={`shrink-0 cursor-pointer rounded-xl p-2.5 transition-colors disabled:opacity-40 ${
              isListening
                ? "animate-pulse bg-brand-burgundy text-white shadow-md dark:bg-brand-burgundy-light dark:text-[#2C1D13]"
                : "text-brand-navy-light/60 hover:bg-black/5 hover:text-brand-navy-light dark:text-brand-grey/60 dark:hover:bg-white/5 dark:hover:text-brand-grey"
            }`}
          >
            <Mic className="h-4 w-4" />
          </button>
        )}
        {isStreaming ? (
          <button
            type="button"
            onClick={onStop}
            aria-label="답변 생성 중단"
            className="shrink-0 cursor-pointer rounded-xl bg-brand-burgundy p-2.5 text-white shadow-md transition-transform hover:scale-105 dark:bg-brand-burgundy-light"
          >
            <Square className="h-4 w-4 fill-current" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSend}
            disabled={!value.trim()}
            aria-label="질문 전송"
            className="shrink-0 cursor-pointer rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-dark p-2.5 text-white shadow-md transition-all hover:scale-105 disabled:bg-none disabled:bg-black/10 disabled:text-black/30 disabled:shadow-none disabled:opacity-100 disabled:hover:scale-100 dark:text-[#2C1D13] dark:disabled:bg-white/10 dark:disabled:text-white/40 dark:disabled:border dark:disabled:border-white/15"
          >
            <SendHorizontal className="h-4 w-4" />
          </button>
        )}
      </div>
      {micError && (
        <p
          role="alert"
          className="mt-1.5 px-1 text-[11px] font-semibold text-brand-burgundy dark:text-brand-burgundy-light"
        >
          {micError}
        </p>
      )}
    </div>
  );
}
