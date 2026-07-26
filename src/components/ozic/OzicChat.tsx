"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, RotateCcw, Sparkles } from "lucide-react";
import { streamOzicChat, type OzicMessage, type OzicSource } from "@/lib/ozicApi";
import MessageBubble, { ACTION_ROW_CLASS, CopyButton, RegenerateButton } from "./MessageBubble";
import SourceCards from "./SourceCards";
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
/** 이 값(px)보다 하단에서 멀어지면 자동 스크롤을 멈추고 "맨 아래로" 버튼을 노출 */
const STICK_TO_BOTTOM_THRESHOLD = 80;

export default function OzicChat() {
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [stickToBottom, setStickToBottom] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // 풀스크린 챗 페이지에서는 body가 함께 스크롤되면 안 된다.
  // main이 flex-1이고 이 페이지가 h-dvh를 강제하다 보니 body 문서 높이가
  // 뷰포트를 미세하게 초과해 트랙패드 오버스크롤(바운스)로 전체 페이지가 밀리는 문제가 있었다.
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom) el.scrollTop = el.scrollHeight;
  }, [turns, stickToBottom]);

  // 페이지 이탈 시 진행 중인 스트림 정리
  useEffect(() => () => abortRef.current?.abort(), []);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setStickToBottom(distanceFromBottom < STICK_TO_BOTTOM_THRESHOLD);
  };

  const scrollToBottom = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    setStickToBottom(true);
  };

  const updateTurnAt = (index: number, updater: (turn: ChatTurn) => ChatTurn) => {
    setTurns((prev) => {
      const next = [...prev];
      next[index] = updater(next[index]);
      return next;
    });
  };

  /** 지정된 인덱스의 model turn을 스트리밍 이벤트로 채우는 공통 로직 */
  const runStream = async (apiMessages: OzicMessage[], targetIndex: number) => {
    setIsStreaming(true);
    setStickToBottom(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamOzicChat(
        apiMessages,
        {
          onSources: (items) => updateTurnAt(targetIndex, (t) => ({ ...t, sources: items })),
          onDelta: (text) =>
            updateTurnAt(targetIndex, (t) => ({ ...t, content: t.content + text })),
          onNotebook: (id) => updateTurnAt(targetIndex, (t) => ({ ...t, notebookId: id })),
          onError: (message) => updateTurnAt(targetIndex, (t) => ({ ...t, error: message })),
        },
        controller.signal,
      );
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        updateTurnAt(targetIndex, (t) => ({
          ...t,
          error: "서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.",
        }));
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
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
    setTurns((prev) => [
      ...prev,
      { role: "user", content },
      { role: "model", content: "" },
    ]);

    await runStream(apiMessages, turns.length + 1);
  };

  /** 마지막 답변을 지우고 같은 질문으로 다시 생성한다 */
  const handleRegenerate = async () => {
    const lastIndex = turns.length - 1;
    if (isStreaming || lastIndex < 0 || turns[lastIndex].role !== "model") return;

    const apiMessages: OzicMessage[] = turns
      .slice(0, lastIndex)
      .filter((t) => t.content && !t.error)
      .map((t) => ({ role: t.role, content: t.content }))
      .slice(-MAX_REQUEST_MESSAGES);
    if (apiMessages.length === 0) return;

    setTurns((prev) => {
      const next = [...prev];
      next[lastIndex] = { role: "model", content: "" };
      return next;
    });

    await runStream(apiMessages, lastIndex);
  };

  /**
   * 이전 질문을 수정해 그 시점부터 다시 답변을 받는다.
   * 편집한 메시지 이후의 대화(그 답변과 후속 질문들)는 모두 사라지고 새로 이어진다.
   */
  const handleEditMessage = async (index: number, newContent: string) => {
    if (isStreaming) return;

    const priorTurns = turns.slice(0, index);
    const apiMessages: OzicMessage[] = [
      ...priorTurns
        .filter((t) => t.content && !t.error)
        .map((t) => ({ role: t.role, content: t.content })),
      { role: "user" as const, content: newContent },
    ].slice(-MAX_REQUEST_MESSAGES);

    const newTurns: ChatTurn[] = [
      ...priorTurns,
      { role: "user", content: newContent },
      { role: "model", content: "" },
    ];
    setTurns(newTurns);

    await runStream(apiMessages, newTurns.length - 1);
  };

  const handleNewChat = () => {
    abortRef.current?.abort();
    setTurns([]);
    setInput("");
    setStickToBottom(true);
  };

  const handleStop = () => abortRef.current?.abort();

  const lastTurn = turns[turns.length - 1];
  const canRegenerate =
    !isStreaming && lastTurn?.role === "model" && lastTurn.content && !lastTurn.error;
  /** 첫 대화 전 — 웰컴 화면과 입력창을 화면 중앙에 배치한다 */
  const isEmpty = turns.length === 0;

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      {/* 첫 화면 배경 오라 — 입력창 뒤에서 은은한 빛이 서서히 피어난다 */}
      {isEmpty && <div className="ozic-aura" aria-hidden="true" />}

      {/* 새 대화 버튼 — 대화가 시작된 뒤, 이 영역에 호버했을 때만 노출 */}
      {turns.length > 0 && (
        <div className="group/newchat flex shrink-0 justify-center px-4 py-2">
          <button
            type="button"
            onClick={handleNewChat}
            className="flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-brand-navy-light/60 opacity-0 transition-opacity duration-200 hover:bg-black/5 hover:text-brand-navy-light group-hover/newchat:opacity-100 dark:text-brand-grey/60 dark:hover:bg-white/5 dark:hover:text-brand-grey"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            새 대화
          </button>
        </div>
      )}

      {/* 메시지 영역 — 첫 화면에서는 웰컴 콘텐츠를 아래쪽에 붙여 입력창과 함께 중앙에 모인다 */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className={`relative z-10 flex-1 overscroll-contain px-4 md:px-6 ${
          isEmpty ? "flex flex-col justify-end overflow-hidden" : "overflow-y-auto"
        }`}
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 py-6">
          {isEmpty ? (
            <div className="flex flex-col items-center gap-5 text-center">
              <div
                data-glass
                className="rounded-3xl border-2 border-brand-gold/40 bg-brand-gold/10 p-5 backdrop-blur-md"
              >
                <Sparkles className="h-9 w-9 text-brand-gold-dark dark:text-brand-gold" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight md:text-3xl">
                  <span className="bg-gradient-to-r from-brand-gold via-[#CBA583] to-[#8C603F] bg-clip-text text-transparent dark:from-[#F0D5C1] dark:via-brand-gold dark:to-[#BFA07A]">
                    OZic이에게 질문해보세요.
                  </span>
                </h1>
                {/* 배경 오라 위에 얹히므로 대비를 충분히 확보한다 */}
                <p className="mt-2 max-w-md text-[15px] font-medium leading-relaxed text-brand-navy dark:text-brand-beige/95">
                  신원균 목사님의 유튜브 설교 영상과 네이버 카페 자료를 바탕으로 답변해주는
                  한마음개혁교회 AI Agent입니다.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => handleSend(question)}
                    className="relative z-10 cursor-pointer rounded-full border border-brand-gold/40 bg-white/60 px-3.5 py-1.5 text-xs font-semibold text-brand-navy-light transition-colors hover:border-brand-gold hover:bg-white dark:bg-[#3A281C]/60 dark:text-brand-grey dark:hover:bg-[#3A281C]"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            turns.map((turn, i) => {
              const isLastModelTurn = turn.role === "model" && i === turns.length - 1;
              const showActions = turn.role === "model" && turn.content && !isStreaming;

              return (
                <div
                  key={i}
                  className={`group/msg flex flex-col gap-2.5 ${
                    turn.role === "model" ? "items-start" : ""
                  }`}
                >
                  <MessageBubble
                    role={turn.role}
                    content={turn.content}
                    isStreaming={isStreaming && isLastModelTurn}
                    sources={turn.sources}
                    notebookId={turn.notebookId}
                    onEdit={
                      turn.role === "user" && !isStreaming
                        ? (newContent) => handleEditMessage(i, newContent)
                        : undefined
                    }
                  />
                  {turn.role === "model" && turn.sources && turn.sources.length > 0 && (
                    <SourceCards sources={turn.sources} />
                  )}
                  {/* 참고자료 카드까지 포함한 답변 전체의 맨 아래에 액션 행을 둔다 */}
                  {showActions && (
                    <div className={ACTION_ROW_CLASS}>
                      <CopyButton text={turn.content} />
                      {canRegenerate && isLastModelTurn && (
                        <RegenerateButton onClick={handleRegenerate} />
                      )}
                    </div>
                  )}
                  {turn.error && (
                    <p className="text-xs font-semibold text-brand-burgundy dark:text-brand-burgundy-light">
                      {turn.error}
                    </p>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* 입력 영역 — DOM 위치는 고정하고, 첫 화면에서만 아래 스페이서로 중앙까지 밀어 올린다 */}
      <div className="relative z-10 shrink-0 px-4 pb-4 md:px-6 md:pb-6">
        {/*
          맨 아래로 이동 버튼 — 입력창 바로 위에 띄운다.
          이전에는 bottom-24로 두어 입력창과 겹치고 반투명 배경 탓에 뒤 텍스트가 비쳤다.
        */}
        {!stickToBottom && turns.length > 0 && (
          <button
            type="button"
            onClick={scrollToBottom}
            aria-label="맨 아래로 이동"
            className="absolute -top-14 left-1/2 z-20 -translate-x-1/2 cursor-pointer rounded-full border border-brand-gold/40 bg-[#FBF5EB] p-2 text-brand-navy-light shadow-lg transition-transform hover:scale-105 dark:bg-[#4A3524] dark:text-brand-grey"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
        )}
        <div className="mx-auto max-w-3xl">
          <ChatInput
            value={input}
            onChange={setInput}
            onSend={() => handleSend()}
            onStop={handleStop}
            isStreaming={isStreaming}
          />
          {/* 첫 화면에서는 배경 오라 위에 얹히므로 대비를 조금 더 확보한다 */}
          <p
            className={`mt-2 text-center text-[11px] ${
              isEmpty
                ? "text-brand-navy-light/75 dark:text-brand-grey/70"
                : "text-brand-navy-light/50 dark:text-brand-grey/50"
            }`}
          >
            OZic이는 교회 자료를 근거로 답변하지만 실수할 수 있습니다. 중요한 내용은 신원균 목사님과 상담해 주시기 바랍니다.
          </p>
        </div>
      </div>

      {/* 첫 화면 전용 하단 스페이서 — 입력창을 화면 중앙으로 올린다 */}
      {isEmpty && <div className="min-h-0 flex-1" aria-hidden="true" />}
    </div>
  );
}
