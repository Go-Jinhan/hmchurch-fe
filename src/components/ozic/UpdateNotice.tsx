"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, X } from "lucide-react";

/** 새 업데이트 안내를 띄우려면 버전 키를 올린다 */
const NOTICE_VERSION = "2026-12-multi-image";
const STORAGE_KEY = `OZIC_UPDATE_NOTICE_${NOTICE_VERSION}`;
const MAX_VIEWS = 3;
const AUTO_HIDE_MS = 20_000;

interface NoticeState {
  views: number;
  dismissed: boolean;
}

function readState(): NoticeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<NoticeState>;
      return { views: Number(parsed.views) || 0, dismissed: Boolean(parsed.dismissed) };
    }
  } catch {
    // 저장소 접근/파싱 실패 시 처음 보는 것으로 취급한다
  }
  return { views: 0, dismissed: false };
}

function writeState(state: NoticeState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 저장 불가 환경(시크릿 모드 등)에서는 이번 방문에만 표시된다
  }
}

export default function UpdateNotice() {
  const [visible, setVisible] = useState(false);
  const countedRef = useRef(false);

  // 방문(마운트) 1회당 확인 횟수를 1 올리고, 한도에 도달하면 이후 방문부터 숨긴다
  useEffect(() => {
    if (countedRef.current) return;
    countedRef.current = true;
    const state = readState();
    if (state.dismissed || state.views >= MAX_VIEWS) return;
    writeState({ ...state, views: state.views + 1 });
    // 하이드레이션 불일치를 피하려고 마운트 이후에 표시한다
    const showTimer = setTimeout(() => setVisible(true), 0);
    const hideTimer = setTimeout(() => setVisible(false), AUTO_HIDE_MS);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    writeState({ ...readState(), dismissed: true });
    setVisible(false);
  };

  return (
    <div
      role="status"
      className="relative z-20 mx-auto mt-2 flex w-[calc(100%-1.5rem)] max-w-3xl items-start gap-2 rounded-xl border border-brand-gold/40 bg-[#FBF5EB] px-3 py-2 text-[12px] leading-relaxed text-brand-navy shadow-sm md:text-[13px] dark:bg-[#4A3524] dark:text-brand-beige"
    >
      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
      <p className="min-w-0 flex-1 break-keep">
        <span className="font-bold">업데이트 안내</span> · 이제 여러 장(최대 10장)의 이미지를 한 번에
        첨부해 질문할 수 있습니다.
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="shrink-0 cursor-pointer rounded-full p-0.5 text-brand-navy-light transition-colors hover:text-brand-gold dark:text-brand-grey"
        aria-label="업데이트 안내 닫기"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
