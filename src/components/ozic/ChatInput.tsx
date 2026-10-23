"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Mic, Plus, SendHorizontal, Square, X } from "lucide-react";
import useSpeechRecognition from "@/hooks/useSpeechRecognition";
import ChatInputMenu from "./ChatInputMenu";
import { getAgeTier, type AgeTierId } from "@/lib/ozicAgeTiers";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onStop: () => void;
  isStreaming: boolean;
  userHistory?: string[];
  selectedAge?: AgeTierId;
  onSelectAge?: (age: AgeTierId) => void;
  menuDirection?: "down" | "up";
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
  selectedAge = "general",
  onSelectAge,
  menuDirection = "down",
}: ChatInputProps) {
  const isCompactViewport = useSyncExternalStore(
    subscribeToCompactViewport,
    getCompactViewportSnapshot,
    getServerViewportSnapshot,
  );
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showMobileLabel, setShowMobileLabel] = useState(false);
  const mobileLabelTimerRef = useRef<NodeJS.Timeout | null>(null);
  const tempInputRef = useRef<string>("");

  // 모바일에서 연령대가 선택되었을 때, 텍스트 라벨을 2초간 보여준 뒤 아이콘+X만 남기도록 자동 축소
  useEffect(() => {
    if (selectedAge && selectedAge !== "general") {
      setShowMobileLabel(true);
      if (mobileLabelTimerRef.current) clearTimeout(mobileLabelTimerRef.current);
      mobileLabelTimerRef.current = setTimeout(() => {
        setShowMobileLabel(false);
      }, 2000);
    } else {
      setShowMobileLabel(false);
      if (mobileLabelTimerRef.current) clearTimeout(mobileLabelTimerRef.current);
    }
    return () => {
      if (mobileLabelTimerRef.current) clearTimeout(mobileLabelTimerRef.current);
    };
  }, [selectedAge]);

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

  // 입력창에 포커스가 없을 때 사용자가 타이핑을 시작하면 자동으로 포커스 이동
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // 이미 입력창에 포커스가 있으면 브라우저 기본 타이핑 동작 수행
      if (document.activeElement === textareaRef.current) return;

      // 다른 편집 가능한 요소(input, select, 다른 textarea 등)에 포커스가 있으면 방해하지 않음
      const active = document.activeElement as HTMLElement | null;
      if (
        active &&
        (active.tagName === "INPUT" ||
          active.tagName === "TEXTAREA" ||
          active.tagName === "SELECT" ||
          active.isContentEditable)
      ) {
        return;
      }

      // 모달/다이얼로그가 열려 있으면 포커스를 가로채지 않음
      if (document.querySelector('[role="dialog"]')) return;

      // 브라우저/OS 시스템 단축키(Ctrl, Cmd, Alt 조합)는 무시 (단, Shift는 문자 입력에 쓰이므로 허용)
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // 기능 키, 내비게이션 키, 스크롤 키 등은 타이핑이 아니므로 무시
      if (
        e.key === "Escape" ||
        e.key === "Tab" ||
        e.key === "Enter" ||
        e.key === "Backspace" ||
        e.key === "Delete" ||
        e.key.startsWith("Arrow") ||
        e.key.startsWith("Page") ||
        e.key === "Home" ||
        e.key === "End" ||
        /^F\d+$/.test(e.key) ||
        e.key === "CapsLock" ||
        e.key === "Shift" ||
        e.key === "Control" ||
        e.key === "Alt" ||
        e.key === "Meta"
      ) {
        return;
      }

      // 스페이스바는 빈 화면에서 페이지 스크롤 동작을 유지하도록 단독 입력 제외
      if (e.key === " " || e.code === "Space") return;

      // 유효한 타이핑 문자인지 확인 (일반 문자 또는 한글 IME 키코드)
      const isPrintableChar = e.key.length === 1;
      const isImeKey =
        e.key === "Process" ||
        e.isComposing ||
        e.code.startsWith("Key") ||
        e.code.startsWith("Digit") ||
        e.code.startsWith("Numpad");

      if (!isPrintableChar && !isImeKey) return;

      const textarea = textareaRef.current;
      if (!textarea) return;

      textarea.focus();
      const len = textarea.value.length;
      textarea.setSelectionRange(len, len);
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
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
    // 모바일 가상 키보드 닫기 (blur 및 document.activeElement 강제 해제)
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.blur();
    }
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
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

  const currentTier = getAgeTier(selectedAge);

  return (
    <div>
      <div
        data-glass
        onClick={() => textareaRef.current?.focus()}
        className="flex cursor-pointer items-center gap-1.5 rounded-2xl border-2 border-brand-gold/40 bg-white/80 p-2 shadow-lg backdrop-blur-md transition-colors focus-within:border-brand-gold dark:border-brand-gold/30 dark:bg-[#3A281C]/90"
      >
        {/* Gemini 스타일 + / ✕ 버튼 및 메뉴 */}
        {onSelectAge && (
          <div className="relative z-30 shrink-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsMenuOpen((prev) => !prev);
              }}
              disabled={isStreaming}
              aria-label={isMenuOpen ? "도구 메뉴 닫기" : "도구 및 옵션 열기"}
              className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-all ${
                isMenuOpen
                  ? "bg-brand-gold/30 text-brand-navy rotate-90 dark:bg-white/20 dark:text-white"
                  : "text-brand-navy hover:bg-black/8 dark:text-white dark:hover:bg-white/15"
              }`}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={2.2} />
              ) : (
                <Plus className="h-5 w-5" strokeWidth={2.2} />
              )}
            </button>

            <ChatInputMenu
              isOpen={isMenuOpen}
              onClose={() => setIsMenuOpen(false)}
              triggerRef={menuButtonRef}
              selectedAge={selectedAge}
              onSelectAge={(age) => {
                onSelectAge(age);
                setIsMenuOpen(false);
              }}
              isCompactViewport={isCompactViewport}
              direction={menuDirection}
            />
          </div>
        )}

        {/* 선택된 연령대 칩: 버튼 자체 클릭 시에도 일반 모드로 해제 */}
        {selectedAge !== "general" && onSelectAge && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectAge("general");
            }}
            title="클릭 시 기본 모드로 변경"
            aria-label="연령대 모드 해제 (기본 모드로 변경)"
            className="my-auto flex shrink-0 items-center gap-1 rounded-full border border-brand-gold/50 bg-brand-gold/15 px-2.5 py-1 text-xs font-semibold text-brand-navy select-none transition-all duration-300 ease-in-out hover:bg-brand-gold/25 active:scale-95 dark:border-brand-gold/40 dark:bg-brand-gold/25 dark:text-brand-gold-light cursor-pointer overflow-hidden"
          >
            <span className="shrink-0">{currentTier.emoji}</span>
            {/* 데스크톱은 항상 라벨 표시, 모바일은 2초 뒤 부드럽게 0으로 수축 */}
            <span
              className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${
                !isCompactViewport || showMobileLabel
                  ? "max-w-[120px] opacity-100"
                  : "max-w-0 opacity-0 -mr-1"
              }`}
            >
              {currentTier.badge}
            </span>
            <X className="h-3 w-3 shrink-0 opacity-70 hover:opacity-100" />
          </button>
        )}

        {/* 모바일에서는 괄호 전체가 두 줄로 정렬되며, 나이 선택 여부에 맞춰 폰트 크기 최적화 */}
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
                ? "궁금한 점을 질문해 보세요\n(개인정보 입력 주의)."
                : "성경, 교리, 신학 관련 질문들을 해보세요 (개인정보 입력 주의)."
          }
          className={`max-h-40 flex-1 cursor-text resize-none bg-transparent px-2 text-base leading-normal text-brand-navy outline-none placeholder:text-brand-navy-light/45 md:text-sm md:py-2 md:placeholder:text-sm md:placeholder:leading-normal dark:text-brand-beige dark:placeholder:text-brand-grey/40 my-auto overflow-hidden ${
            isCompactViewport && !isListening
              ? `min-h-[42px] py-1 placeholder:whitespace-pre-line placeholder:break-keep placeholder:leading-[1.45] ${
                  selectedAge !== "general"
                    ? "placeholder:text-[11.5px]"
                    : "placeholder:text-[13px]"
                }`
              : "min-h-0 py-1.5 placeholder:truncate placeholder:text-sm placeholder:leading-normal"
          }`}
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
            onClick={(e) => {
              e.stopPropagation();
              onStop();
            }}
            aria-label="답변 생성 중단"
            className="shrink-0 cursor-pointer rounded-xl bg-brand-burgundy p-2.5 text-white shadow-md transition-transform hover:scale-105 dark:bg-brand-burgundy-light"
          >
            <Square className="h-4 w-4 fill-current" />
          </button>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleSend();
            }}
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
