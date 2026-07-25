"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { streamOzicChat, type OzicMessage, type OzicSource } from "@/lib/ozicApi";
import MessageBubble from "./MessageBubble";
import SourceCards from "./SourceCards";
import NotebookCard from "./NotebookCard";
import ChatInput from "./ChatInput";

interface ChatTurn {
  role: "user" | "model";
  content: string;
  sources?: OzicSource[];
  notebookId?: string;
  error?: string;
}

const SUGGESTED_QUESTIONS = [
  "칭의란 무엇인가요?",
  "웨스트민스터 신앙고백서는 어떤 문서인가요?",
  "예정론을 쉽게 설명해 주세요",
  "성찬의 의미는 무엇인가요?",
];

/** 백엔드로 보낼 이력 메시지 수 제한 (서버도 최근 6개만 사용) */
const MAX_REQUEST_MESSAGES = 10;

export default function OzicChat() {
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns]);

  // 페이지 이탈 시 진행 중인 스트림 정리
  useEffect(() => () => abortRef.current?.abort(), []);

  const updateLastTurn = (updater: (turn: ChatTurn) => ChatTurn) => {
    setTurns((prev) => {
      const next = [...prev];
      next[next.length - 1] = updater(next[next.length - 1]);
      return next;
    });
  };

  const handleSend = async (question?: string) => {
    const content = (question ?? input).trim();
    if (!content || isStreaming) return;

    const apiMessages: OzicMessage[] = [
      ...turns
        .filter((t) => t.content && !t.error)
        .map((t) => ({ role: t.role, content: t.content })),
      { role: "user" as const, content },
    ].slice(-MAX_REQUEST_MESSAGES);

    setInput("");
    setIsStreaming(true);
    setTurns((prev) => [
      ...prev,
      { role: "user", content },
      { role: "model", content: "" },
    ]);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamOzicChat(
        apiMessages,
        {
          onSources: (items) => updateLastTurn((t) => ({ ...t, sources: items })),
          onDelta: (text) => updateLastTurn((t) => ({ ...t, content: t.content + text })),
          onNotebook: (id) => updateLastTurn((t) => ({ ...t, notebookId: id })),
          onError: (message) => updateLastTurn((t) => ({ ...t, error: message })),
        },
        controller.signal,
      );
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        updateLastTurn((t) => ({
          ...t,
          error: "서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.",
        }));
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleStop = () => abortRef.current?.abort();

  return (
    <div className="flex h-full flex-col">
      {/* 메시지 영역 */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 md:px-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 py-6">
          {turns.length === 0 ? (
            <div className="flex flex-col items-center gap-5 pt-16 text-center md:pt-24">
              <div
                data-glass
                className="rounded-3xl border-2 border-brand-gold/40 bg-brand-gold/10 p-5 backdrop-blur-md"
              >
                <Sparkles className="h-9 w-9 text-brand-gold-dark dark:text-brand-gold" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight md:text-3xl">
                  <span className="bg-gradient-to-r from-brand-gold via-[#CBA583] to-[#8C603F] bg-clip-text text-transparent dark:from-[#F0D5C1] dark:via-brand-gold dark:to-[#BFA07A]">
                    ozic에게 질문하기
                  </span>
                </h1>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/80">
                  신원균 목사님의 설교와 신학 자료를 바탕으로 답변하는 한마음개혁교회 AI 조력자입니다.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => handleSend(question)}
                    className="rounded-full border border-brand-gold/40 bg-white/60 px-3.5 py-1.5 text-xs font-semibold text-brand-navy-light transition-colors hover:border-brand-gold hover:bg-white dark:bg-[#3A281C]/60 dark:text-brand-grey dark:hover:bg-[#3A281C]"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            turns.map((turn, i) => (
              <div key={i} className="flex flex-col gap-2.5">
                <MessageBubble
                  role={turn.role}
                  content={turn.content}
                  isStreaming={isStreaming && turn.role === "model" && i === turns.length - 1}
                />
                {turn.role === "model" && turn.sources && turn.sources.length > 0 && (
                  <SourceCards sources={turn.sources} />
                )}
                {turn.role === "model" && turn.notebookId && (
                  <NotebookCard notebookId={turn.notebookId} />
                )}
                {turn.error && (
                  <p className="text-xs font-semibold text-brand-burgundy dark:text-brand-burgundy-light">
                    {turn.error}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* 입력 영역 */}
      <div className="shrink-0 px-4 pb-4 md:px-6 md:pb-6">
        <div className="mx-auto max-w-3xl">
          <ChatInput
            value={input}
            onChange={setInput}
            onSend={() => handleSend()}
            onStop={handleStop}
            isStreaming={isStreaming}
          />
          <p className="mt-2 text-center text-[11px] text-brand-navy-light/50 dark:text-brand-grey/50">
            ozic은 교회 자료를 근거로 답변하지만 실수할 수 있습니다. 중요한 내용은 목회자와 상담해 주세요.
          </p>
        </div>
      </div>
    </div>
  );
}
