"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Image as ImageIcon, Mic, Plus, SendHorizontal, Square, X } from "lucide-react";
import useSpeechRecognition from "@/hooks/useSpeechRecognition";
import ChatInputMenu from "./ChatInputMenu";
import { getAgeTier, type AgeTierId } from "@/lib/ozicAgeTiers";
import { MAX_OZIC_IMAGES, type OzicAttachedImage } from "@/lib/ozicApi";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: (images?: OzicAttachedImage[]) => void;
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
  const fileInputRef = useRef<HTMLInputElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showMobileLabel, setShowMobileLabel] = useState(false);
  const mobileLabelTimerRef = useRef<NodeJS.Timeout | null>(null);
  const tempInputRef = useRef<string>("");
  const [attachedImages, setAttachedImages] = useState<OzicAttachedImage[]>([]);
  const [attachNotice, setAttachNotice] = useState<string | null>(null);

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
    if (!getCompactViewportSnapshot()) textareaRef.current?.focus();
  }, []);

  // 입력창에 포커스가 없을 때 사용자가 타이핑을 시작하면 자동으로 포커스 이동
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (getCompactViewportSnapshot() || document.activeElement === textareaRef.current) return;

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

      if (document.querySelector('[role="dialog"]')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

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

      if (e.key === " " || e.code === "Space") return;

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

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  useEffect(() => {
    if (isStreaming) cancelMic();
  }, [isStreaming, cancelMic]);

  // 클라이언트 이미지 리사이즈/압축 (최대 폭/높이 1600px, JPEG 압축으로 전송 부하 최소화)
  const processFileToImage = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1600;
        let width = img.width;
        let height = img.height;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, width, height);
        const mimeType = "image/jpeg";
        const dataUrl = canvas.toDataURL(mimeType, 0.82);
        const base64Data = dataUrl.split(",")[1];
        setAttachedImages((prev) =>
          prev.length >= MAX_OZIC_IMAGES
            ? prev
            : [...prev, { data: base64Data, mimeType, previewUrl: dataUrl }],
        );
      };
      if (typeof e.target?.result === "string") {
        img.src = e.target.result;
      }
    };
    reader.readAsDataURL(file);
  }, []);

  // 여러 파일을 남은 슬롯만큼만 받아 처리하고, 초과분은 안내한다
  const addFiles = useCallback(
    (files: File[]) => {
      const images = files.filter((f) => f.type.startsWith("image/"));
      if (images.length === 0) return;
      const room = MAX_OZIC_IMAGES - attachedImages.length;
      if (images.length > room) {
        setAttachNotice(`사진은 최대 ${MAX_OZIC_IMAGES}장까지 첨부할 수 있어요.`);
      }
      images.slice(0, Math.max(room, 0)).forEach(processFileToImage);
    },
    [attachedImages.length, processFileToImage],
  );

  useEffect(() => {
    if (!attachNotice) return;
    const timer = setTimeout(() => setAttachNotice(null), 3000);
    return () => clearTimeout(timer);
  }, [attachNotice]);

  // 클립보드 붙여넣기(Paste) 핸들러 (이미지 복사본 붙여넣기 지원)
  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    const files: File[] = [];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.indexOf("image") !== -1) {
        const file = item.getAsFile();
        if (file) files.push(file);
      }
    }
    if (files.length > 0) {
      e.preventDefault();
      addFiles(files);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(Array.from(e.target.files ?? []));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSend = () => {
    cancelMic();
    setHistoryIndex(-1);
    tempInputRef.current = "";
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.blur();
    }
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    const imagesToSend = attachedImages;
    setAttachedImages([]);
    onSend(imagesToSend);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (!isStreaming && (value.trim() || attachedImages.length > 0)) handleSend();
      return;
    }

    if (!userHistory || userHistory.length === 0) return;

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
  const hasImages = attachedImages.length > 0;
  const canSend = Boolean(value.trim() || hasImages);

  return (
    <div>
      {/* 숨김 파일 업로드 input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFileChange}
      />

      {/* 첨부된 사진 미리보기 썸네일 바 */}
      {hasImages && (
        <div className="mb-2 px-1 select-none animate-in fade-in-0 duration-200">
          <div className="flex flex-wrap items-center gap-2">
            {attachedImages.map((img, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-xl border border-brand-gold/40 bg-black/5 dark:bg-white/5 p-1"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.previewUrl || `data:${img.mimeType};base64,${img.data}`}
                  alt={`첨부된 사진 ${idx + 1}`}
                  className="h-14 w-14 rounded-lg object-cover border border-black/10 dark:border-white/10"
                />
                <button
                  type="button"
                  onClick={() => setAttachedImages((prev) => prev.filter((_, i) => i !== idx))}
                  className="absolute top-1 right-1 rounded-full bg-black/60 p-1 text-white hover:bg-black/80 transition-colors cursor-pointer"
                  aria-label={`첨부 사진 ${idx + 1} 삭제`}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            <span className="flex items-center gap-1 text-[11px] text-brand-navy-light/70 dark:text-brand-grey/70">
              <ImageIcon className="h-3.5 w-3.5 text-brand-gold" />
              {attachedImages.length}/{MAX_OZIC_IMAGES}장 · 텍스트 질문과 함께 전송됩니다
            </span>
          </div>
        </div>
      )}
      {attachNotice && (
        <p role="status" className="mb-2 px-1 text-[11px] font-semibold text-brand-gold">
          {attachNotice}
        </p>
      )}

      <div
        data-glass
        onClick={(event) => {
          if (event.target === event.currentTarget && !isCompactViewport) textareaRef.current?.focus();
        }}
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
                if (isCompactViewport) textareaRef.current?.blur();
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
              onAttachImage={() => {
                fileInputRef.current?.click();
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
            <span
              className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${
                !isCompactViewport || showMobileLabel
                  ? "max-w-[120px] opacity-100"
                  : "max-w-0 opacity-0 -mr-1"
              }`}
            >
              {currentTier.badge}
            </span>
            {!isCompactViewport && <X className="h-3 w-3 shrink-0 opacity-70 hover:opacity-100" />}
          </button>
        )}

        {/* 텍스트 입력창 (붙여넣기 시 이미지 감지 지원) */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => {
            onChange(e.target.value.slice(0, MAX_LENGTH));
            adjustHeight();
          }}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          rows={1}
          placeholder={
            isListening
              ? "듣고 있습니다. 말씀해 주세요..."
              : isCompactViewport
                ? hasImages
                  ? "사진과 함께 질문할 내용을 입력하세요..."
                  : "궁금한 점을 질문해 보세요\n(개인정보 입력 주의)."
                : hasImages
                  ? "사진에 대해 궁금한 점이나 질문을 입력해 보세요."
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

        {/* 음성 입력 버튼 */}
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

        {/* 전송 또는 중단 버튼 */}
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
            disabled={!canSend}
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