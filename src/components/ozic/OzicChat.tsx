"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, RotateCcw, Sparkles } from "lucide-react";
import { streamOzicChat, type OzicMessage, type OzicSource } from "@/lib/ozicApi";
import MessageBubble, {
  ACTION_ROW_CLASS,
  CopyButton,
  INLINE_ACTION_ROW_CLASS,
  RegenerateButton,
} from "./MessageBubble";
import SourceCards from "./SourceCards";
import ChatInput from "./ChatInput";

import { PRESET_ANSWERS, SUGGESTED_HELPER_CHIPS } from "@/lib/presetAnswers";

interface ChatTurn {
  role: "user" | "model";
  content: string;
  sources?: OzicSource[];
  notebookId?: string;
  error?: string;
}

/** 백엔드로 보낼 이력 메시지 수 제한 (서버도 최근 6개만 사용) */
const MAX_REQUEST_MESSAGES = 10;

const SUGGESTED_QUESTIONS = [
  "교회 위치나 가는 방법 알려줘",
  "담임목사님 학력과 경력 알려줘",
  "주일예배와 수요예배 시간 알려줘",
  "칭의란 무엇인가요?",
  "웨스트민스터 신앙고백서는 어떤 문서인가요?",
];
/** 이 값(px)보다 하단에서 멀어지면 자동 스크롤을 멈추고 "맨 아래로" 버튼을 노출 */
const STICK_TO_BOTTOM_THRESHOLD = 80;
/** 스트림 델타를 한 프레임에 표시할 최대 글자 수 — 덩어리 출력 대신 부드러운 타이핑 효과 */
const STREAM_CHARS_PER_FRAME = 3;

export default function OzicChat() {
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [stickToBottom, setStickToBottom] = useState(true);
  /** 첫 대화 전 — 웰컴 화면과 입력창을 화면 중앙에 배치한다 */
  const isEmpty = turns.length === 0;
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputAreaRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const welcomeInputTopRef = useRef<number | null>(null);
  const welcomeInputAnimationRef = useRef<Animation | null>(null);
  const pendingDeltaRef = useRef("");
  const deltaFrameRef = useRef<number | null>(null);
  const deltaTargetRef = useRef<number | null>(null);
  const pendingDeltaDrainRef = useRef<(() => void) | null>(null);

  // 첫 질문을 보낼 때 중앙의 입력창이 하단으로 즉시 점프하지 않도록,
  // 브라우저 Web Animations API로 현재 위치에서 새 위치까지 직접 이동시킨다.
  // React 상태 전환과 별개로 시작 프레임을 보장하므로 레이아웃 변경에 묻히지 않는다.
  useLayoutEffect(() => {
    if (isEmpty || welcomeInputTopRef.current === null || !inputAreaRef.current) return;

    const offset = welcomeInputTopRef.current - inputAreaRef.current.getBoundingClientRect().top;
    welcomeInputTopRef.current = null;
    const animation = inputAreaRef.current.animate(
      [{ transform: `translateY(${offset}px)` }, { transform: "translateY(0)" }],
      { duration: 400, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" },
    );
    welcomeInputAnimationRef.current = animation;

    return () => animation.cancel();
  }, [isEmpty]);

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
    if (!el || !stickToBottom) return;

    let frame: number | null = null;
    const scrollSmoothly = () => {
      const target = el.scrollHeight - el.clientHeight;
      const remaining = target - el.scrollTop;
      if (Math.abs(remaining) < 1) {
        el.scrollTop = target;
        return;
      }
      el.scrollTop += remaining * 0.2;
      frame = requestAnimationFrame(scrollSmoothly);
    };

    scrollSmoothly();
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [turns, stickToBottom]);

  // 페이지 이탈 시 진행 중인 스트림 정리
  useEffect(
    () => () => {
      abortRef.current?.abort();
      if (deltaFrameRef.current !== null) cancelAnimationFrame(deltaFrameRef.current);
    },
    [],
  );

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

  const renderNextDelta = () => {
    const targetIndex = deltaTargetRef.current;
    if (targetIndex === null) return;

    const nextText = pendingDeltaRef.current.slice(0, STREAM_CHARS_PER_FRAME);
    pendingDeltaRef.current = pendingDeltaRef.current.slice(STREAM_CHARS_PER_FRAME);
    if (nextText) {
      updateTurnAt(targetIndex, (turn) => ({ ...turn, content: turn.content + nextText }));
    }

    if (pendingDeltaRef.current) {
      deltaFrameRef.current = requestAnimationFrame(renderNextDelta);
      return;
    }

    deltaFrameRef.current = null;
    deltaTargetRef.current = null;
    pendingDeltaDrainRef.current?.();
    pendingDeltaDrainRef.current = null;
  };

  const queueDelta = (targetIndex: number, text: string) => {
    pendingDeltaRef.current += text;
    deltaTargetRef.current = targetIndex;
    if (deltaFrameRef.current === null) {
      deltaFrameRef.current = requestAnimationFrame(renderNextDelta);
    }
  };

  const drainQueuedDeltas = () =>
    new Promise<void>((resolve) => {
      if (!pendingDeltaRef.current && deltaFrameRef.current === null) {
        resolve();
        return;
      }
      pendingDeltaDrainRef.current = resolve;
    });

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
          onDelta: (text) => queueDelta(targetIndex, text),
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
      await drainQueuedDeltas();
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleSend = async (question?: string) => {
    const content = (question ?? input).trim();
    if (!content || isStreaming) return;

    if (isEmpty) {
      welcomeInputTopRef.current = inputAreaRef.current?.getBoundingClientRect().top ?? null;
    }

    const targetModelIndex = turns.length + 1;

    setInput("");
    setTurns((prev) => [
      ...prev,
      { role: "user", content },
      { role: "model", content: "" },
    ]);

    // 질문 전송 시 즉시 아래쪽으로 스크롤 및 자동 스크롤 추적 활성화
    setStickToBottom(true);
    requestAnimationFrame(() => {
      scrollToBottom();
    });

    // 헬퍼 정적 답변(Preset Answer) 검사 — 존재하는 경우 백엔드 API 호출을 스킵하여 토큰 절약
    const preset = PRESET_ANSWERS[content];
    if (preset) {
      setIsStreaming(true);
      const fullText = preset.content;
      let currentIndex = 0;

      const interval = setInterval(() => {
        currentIndex += 5;
        if (currentIndex >= fullText.length) {
          clearInterval(interval);
          setTurns((prev) => {
            const next = [...prev];
            next[targetModelIndex] = {
              role: "model",
              content: fullText,
            };
            return next;
          });
          setIsStreaming(false);
        } else {
          const partial = fullText.slice(0, currentIndex);
          setTurns((prev) => {
            const next = [...prev];
            next[targetModelIndex] = {
              role: "model",
              content: partial,
            };
            return next;
          });
        }
      }, 16);
      return;
    }

    const apiMessages: OzicMessage[] = [
      ...turns
        .filter((t) => t.content && !t.error)
        .map((t) => ({ role: t.role, content: t.content })),
      { role: "user" as const, content },
    ].slice(-MAX_REQUEST_MESSAGES);

    await runStream(apiMessages, targetModelIndex);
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
    welcomeInputAnimationRef.current?.cancel();
  };

  const handleStop = () => abortRef.current?.abort();

  const lastTurn = turns[turns.length - 1];
  const canRegenerate =
    !isStreaming && lastTurn?.role === "model" && lastTurn.content && !lastTurn.error;

  const userHistory = turns
    .filter((t) => t.role === "user" && t.content)
    .map((t) => t.content);

  return (
    <div className="relative flex h-full w-full min-w-0 flex-col overflow-x-hidden overflow-y-hidden">
      {/* 첫 화면 배경 오라 — 입력창과 웰컴 타이틀 뒤에서 화사한 황금빛이 서서히 피어난다 */}
      {isEmpty && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="ozic-aura" />
          {/* 중앙 화사한 핀포인트 코어 글로우 */}
          <div className="absolute left-1/2 top-[42%] h-[320px] w-[540px] max-w-[85vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#FCE8CC]/80 via-[#E8B884]/40 to-transparent blur-[75px] dark:from-[#EAD0B9]/30 dark:via-[#9E6F48]/20" />
        </div>
      )}

      {/* 대화 중에도 서비스 상태를 알 수 있도록 채팅 화면 상단에 고정한다. */}
      {turns.length > 0 && (
        <span className="pointer-events-none absolute left-1/2 top-3 z-20 -translate-x-1/2 rounded-full border border-brand-gold/45 bg-[#FBF5EB]/95 px-2 py-0.5 text-[9px] font-black tracking-wider text-brand-gold-dark shadow-sm backdrop-blur-sm dark:bg-[#4A3524]/95 dark:text-brand-gold">
          BETA
        </span>
      )}

      {/* 새 대화 버튼 — 대화가 시작된 뒤, 이 영역에 호버했을 때만 노출 */}
      {turns.length > 0 && (
        <div className="group/newchat flex shrink-0 justify-center px-4 pb-2 pt-9">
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
        className={`relative z-10 min-w-0 flex-1 overscroll-x-none px-4 md:px-6 ${
          isEmpty ? "flex flex-col justify-start overflow-y-auto sm:justify-end" : "overflow-x-hidden overflow-y-auto"
        }`}
      >
        <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-4 overflow-x-hidden py-3 sm:py-6">
          {isEmpty ? (
            <div className="my-auto flex flex-col items-center gap-3 py-2 text-center sm:gap-5">
              <div
                data-glass
                className="relative rounded-3xl border-2 border-brand-gold/40 bg-brand-gold/10 p-3.5 sm:p-5 backdrop-blur-md"
              >
                <Sparkles className="h-7 w-7 text-brand-gold-dark sm:h-9 sm:w-9 dark:text-brand-gold" />
                <span className="absolute -right-4 -top-2 rounded-full border border-brand-gold/45 bg-[#FBF5EB] px-1.5 py-0.5 text-[9px] font-black tracking-wider text-brand-gold-dark shadow-sm dark:bg-[#4A3524] dark:text-brand-gold">
                  BETA
                </span>
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight sm:text-2xl md:text-3xl">
                  <span className="bg-gradient-to-r from-brand-gold via-[#CBA583] to-[#8C603F] bg-clip-text text-transparent dark:from-[#F0D5C1] dark:via-brand-gold dark:to-[#BFA07A]">
                    OZic<span className="text-[0.62em]">(오직)</span>이에게 질문해보세요.
                  </span>
                </h1>
                {/* 배경 오라 위에 얹히므로 대비를 충분히 확보한다 */}
                <p className="mt-1.5 max-w-md text-xs font-medium leading-relaxed text-brand-navy sm:mt-2 sm:text-[15px] dark:text-brand-beige/95">
                  신원균 목사님의 유튜브 설교 영상과 네이버 카페 자료를 바탕으로 답변해주는
                  한마음개혁교회 AI Agent입니다.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                {SUGGESTED_HELPER_CHIPS.map((question) => (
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
                    turn.role === "model" ? "w-full min-w-0 max-w-[92%] items-start" : "min-w-0"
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
                    <SourceCards
                      sources={turn.sources}
                      isStreaming={isStreaming && isLastModelTurn}
                      actions={
                        showActions ? (
                          <div className={INLINE_ACTION_ROW_CLASS}>
                            <CopyButton text={turn.content} />
                            {canRegenerate && isLastModelTurn && (
                              <RegenerateButton onClick={handleRegenerate} />
                            )}
                          </div>
                        ) : undefined
                      }
                    />
                  )}
                  {/* 출처가 없을 때만 답변 바로 아래에 액션 행을 둔다. */}
                  {showActions && (!turn.sources || turn.sources.length === 0) && (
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
      <div
        ref={inputAreaRef}
        className="relative z-10 shrink-0 px-4 pb-4 will-change-transform md:px-6 md:pb-6"
      >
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
            userHistory={userHistory}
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

      {/*
        첫 화면 전용 하단 스페이서. 모바일은 스페이서를 제거해 긴 웰컴 콘텐츠가
        잘리지 않도록 하고, 태블릿 이상에서만 화면 폭에 맞춰 위치를 조정한다.
      */}
      {isEmpty && <div className="hidden min-h-0 min-[600px]:block min-[600px]:flex-[0.55] md:flex-[0.8]" aria-hidden="true" />}
    </div>
  );
}
