"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, RotateCcw } from "lucide-react";
import {
  streamOzicChat,
  getOzicChatStatus,
  type OzicAttachedImage,
  type OzicMessage,
  type OzicSource,
  resetSessionId,
} from "@/lib/ozicApi";
import MessageBubble, {
  ACTION_ROW_CLASS,
  CopyButton,
  INLINE_ACTION_ROW_CLASS,
  RegenerateButton,
} from "./MessageBubble";
import SourceCards from "./SourceCards";
import ChatInput from "./ChatInput";
import AiNoticeModal from "./AiNoticeModal";
import TheologyQuestions from "./TheologyQuestions";

import { PRESET_ANSWERS, CHURCH_INFO_CHIPS } from "@/lib/presetAnswers";
import {
  getFallbackNotebookIds,
  isChurchInfoQuestion,
  isChitchatQuestion,
  isAboutSelfQuestion,
  isTheologyQuestion,
} from "@/lib/geminiNotebooksData";
import { injectAgePrompt, type AgeTierId } from "@/lib/ozicAgeTiers";

interface ChatTurn {
  role: "user" | "model";
  content: string;
  image?: OzicAttachedImage;
  sources?: OzicSource[];
  notebookIds?: string[];
  error?: string;
  isContinuation?: boolean;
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
const STICK_TO_BOTTOM_THRESHOLD = 50;
/** 스트림 델타를 한 프레임에 표시할 최대 글자 수 — 덩어리 출력 대신 부드러운 타이핑 효과 */
const STREAM_CHARS_PER_FRAME = 3;
const STORAGE_KEY_TURNS = "OZIC_CHAT_TURNS";
const STORAGE_KEY_STREAMING = "OZIC_CHAT_IS_STREAMING";

export default function OzicChat() {
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [selectedAge, setSelectedAge] = useState<AgeTierId>("general");
  const [isStreaming, setIsStreaming] = useState(false);
  const [stickToBottom, setStickToBottom] = useState(true);
  const [isNoticeOpen, setIsNoticeOpen] = useState(false);
  const [isRestored, setIsRestored] = useState(false);
  /** 첫 질문 답변 완료 1분 뒤 하단 'AI 사용 시 주의사항' 버튼 자동 숨김 상태 */
  const [showBottomNotice, setShowBottomNotice] = useState(true);
  /** 첫 대화 전 — 웰컴 화면과 입력창을 화면 중앙에 배치한다 */
  const isEmpty = turns.length === 0;

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputAreaRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const activeRequestIdRef = useRef<string | null>(null);
  const activeTargetIndexRef = useRef<number | null>(null);
  const welcomeInputTopRef = useRef<number | null>(null);
  const welcomeInputAnimationRef = useRef<Animation | null>(null);
  const pendingDeltaRef = useRef("");
  const deltaFrameRef = useRef<number | null>(null);
  const deltaTargetRef = useRef<number | null>(null);
  const pendingDeltaDrainRef = useRef<(() => void) | null>(null);
  const presetIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const bottomNoticeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hasStartedNoticeTimerRef = useRef(false);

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

    // 첫 화면은 제목부터 보여주고, 대화 중에는 하단 부근에서만 바닥 고정을 유지한다.
    el.scrollTop = turns.length === 0 ? 0 : el.scrollHeight - el.clientHeight;
  }, [turns, stickToBottom]);

  const handleNewChat = () => {
    // 1. 진행 중인 네트워크 스트림 및 타이머/애니메이션 전면 취소
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);

    if (presetIntervalRef.current) {
      clearInterval(presetIntervalRef.current);
      presetIntervalRef.current = null;
    }

    if (bottomNoticeTimerRef.current) {
      clearTimeout(bottomNoticeTimerRef.current);
      bottomNoticeTimerRef.current = null;
    }
    hasStartedNoticeTimerRef.current = false;
    setShowBottomNotice(true);

    pendingDeltaRef.current = "";
    deltaTargetRef.current = null;
    if (deltaFrameRef.current !== null) {
      cancelAnimationFrame(deltaFrameRef.current);
      deltaFrameRef.current = null;
    }
    pendingDeltaDrainRef.current?.();
    pendingDeltaDrainRef.current = null;

    welcomeInputTopRef.current = null;
    welcomeInputAnimationRef.current?.cancel();
    welcomeInputAnimationRef.current = null;

    // 2. 상태 및 세션 스토리지 안전 초기화
    setTurns([]);
    setInput("");
    setStickToBottom(true);
    resetSessionId();
    sessionStorage.removeItem(STORAGE_KEY_TURNS);
    sessionStorage.removeItem(STORAGE_KEY_STREAMING);
  };

  // 첫 질문에 대한 모델 답변이 완료되면 1분(60초) 뒤 하단 'AI 사용 시 주의사항' 버튼을 숨긴다 (랜딩 페이지 제외)
  useEffect(() => {
    if (isEmpty) {
      if (bottomNoticeTimerRef.current) {
        clearTimeout(bottomNoticeTimerRef.current);
        bottomNoticeTimerRef.current = null;
      }
      hasStartedNoticeTimerRef.current = false;
      setShowBottomNotice(true);
      return;
    }

    const hasModelAnswer = turns.some((t) => t.role === "model" && Boolean(t.content));
    if (hasModelAnswer && !isStreaming && !hasStartedNoticeTimerRef.current) {
      hasStartedNoticeTimerRef.current = true;
      bottomNoticeTimerRef.current = setTimeout(() => {
        setShowBottomNotice(false);
        bottomNoticeTimerRef.current = null;
      }, 60000); // 1분
    }
  }, [isEmpty, turns, isStreaming]);

  // 외부(GNB 헤더 등)에서 트리거하는 새 대화 이벤트 수신
  useEffect(() => {
    const handleGlobalNewChat = () => handleNewChat();
    window.addEventListener("ozic-new-chat", handleGlobalNewChat);
    return () => {
      window.removeEventListener("ozic-new-chat", handleGlobalNewChat);
    };
  }, []);

  // 페이지 이탈 시 진행 중인 스트림 및 타이머 정리
  useEffect(
    () => () => {
      abortRef.current?.abort();
      if (deltaFrameRef.current !== null) cancelAnimationFrame(deltaFrameRef.current);
      if (bottomNoticeTimerRef.current) clearTimeout(bottomNoticeTimerRef.current);
    },
    [],
  );

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    // 바닥과의 거리가 조금이라도 떨어지면(사용자가 위로 스크롤하면) 하단 자동 고정을 해제하여 자유로운 스크롤 허용
    setStickToBottom(distanceFromBottom < STICK_TO_BOTTOM_THRESHOLD);
  };

  const scrollToBottom = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    setStickToBottom(true);
  };

  const updateTurnAt = (
    index: number,
    updater: (turn: ChatTurn, allTurns: ChatTurn[]) => ChatTurn,
  ) => {
    setTurns((prev) => {
      if (!prev || index < 0 || index >= prev.length || !prev[index]) return prev;
      const next = [...prev];
      next[index] = updater(next[index], prev);
      return next;
    });
  };

  const renderNextDelta = () => {
    const targetIndex = deltaTargetRef.current;
    if (targetIndex === null) return;

    // 대기 큐 크기에 따라 적응형으로 속도 조절 (대용량 답변 시 지연 누적 방지)
    const queueLength = pendingDeltaRef.current.length;
    const step =
      queueLength > 800
        ? Math.min(24, STREAM_CHARS_PER_FRAME * 8)
        : queueLength > 300
        ? Math.min(12, STREAM_CHARS_PER_FRAME * 4)
        : STREAM_CHARS_PER_FRAME;

    const nextText = pendingDeltaRef.current.slice(0, step);
    pendingDeltaRef.current = pendingDeltaRef.current.slice(step);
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

  const flushQueuedDeltas = () => {
    const targetIndex = deltaTargetRef.current;
    const remaining = pendingDeltaRef.current;
    if (targetIndex !== null && remaining) {
      pendingDeltaRef.current = "";
      if (deltaFrameRef.current !== null) {
        cancelAnimationFrame(deltaFrameRef.current);
        deltaFrameRef.current = null;
      }
      deltaTargetRef.current = null;
      updateTurnAt(targetIndex, (turn) => ({ ...turn, content: turn.content + remaining }));
      pendingDeltaDrainRef.current?.();
      pendingDeltaDrainRef.current = null;
    }
  };

  const queueDelta = (targetIndex: number, text: string) => {
    // 사용자가 다른 탭이나 다른 프로그램을 보고 있는 경우:
    // requestAnimationFrame은 백그라운드에서 브라우저에 의해 일시 정지되므로,
    // 대기 큐에 지연시키지 않고 곧바로 본문에 반영하여 백그라운드에서도 답변이 쉬지 않고 완성되게 한다.
    if (typeof document !== "undefined" && document.hidden) {
      flushQueuedDeltas();
      updateTurnAt(targetIndex, (turn) => ({ ...turn, content: turn.content + text }));
      return;
    }

    pendingDeltaRef.current += text;
    deltaTargetRef.current = targetIndex;
    if (deltaFrameRef.current === null) {
      deltaFrameRef.current = requestAnimationFrame(renderNextDelta);
    }
  };

  /**
   * 서버가 답변을 재생성할 때 호출된다.
   * 아직 화면에 그려지지 않은 대기분과 이미 그려진 본문을 모두 비워,
   * 중간에 끊긴 답변과 새 답변이 뒤섞이지 않게 한다.
   */
  const resetDelta = (targetIndex: number) => {
    pendingDeltaRef.current = "";
    if (deltaFrameRef.current !== null) {
      cancelAnimationFrame(deltaFrameRef.current);
      deltaFrameRef.current = null;
    }
    deltaTargetRef.current = null;
    // 렌더 완료를 기다리던 쪽이 멈추지 않도록 대기 중인 drain을 풀어준다
    pendingDeltaDrainRef.current?.();
    pendingDeltaDrainRef.current = null;
    updateTurnAt(targetIndex, (turn) => ({ ...turn, content: "" }));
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
    sessionStorage.setItem(STORAGE_KEY_STREAMING, "true");
    setStickToBottom(true);
    const controller = new AbortController();
    abortRef.current = controller;
    const requestId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    activeRequestIdRef.current = requestId;
    activeTargetIndexRef.current = targetIndex;

    try {
      await streamOzicChat(
        apiMessages,
        {
          onSources: (items) => updateTurnAt(targetIndex, (t) => ({ ...t, sources: items })),
          onDelta: (text) => queueDelta(targetIndex, text),
          onReset: () => resetDelta(targetIndex),
          onNotebook: (ids) => {
            const lastUserMsg = apiMessages[apiMessages.length - 1]?.content ?? "";
            // 순수 교회 일반 안내(위치/시간표 등)나 순수 인사/자기소개 질문인 경우에만 차단
            if (isChurchInfoQuestion(lastUserMsg) || isAboutSelfQuestion(lastUserMsg) || isChitchatQuestion(lastUserMsg)) return;
            updateTurnAt(targetIndex, (t) => ({ ...t, notebookIds: ids }));
          },
          onError: (message) => {
            // 이미 화면에 의미 있는 본문이 출력되고 있는 중이라면,
            // 사소한 끝자락 에러로 인해 답변 전체를 ErrorFallback으로 덮어쓰지 않는다
            updateTurnAt(targetIndex, (t) => {
              if (t.content.trim().length >= 30 || pendingDeltaRef.current.length >= 30) {
                console.warn("[OZic] Stream onError ignored as partial content exists:", message);
                return t;
              }
              return { ...t, error: message };
            });
          },
        },
        controller.signal,
        requestId,
      );
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        const rawMessage = (error as Error).message || "";
        const errorMsg =
          rawMessage && !rawMessage.includes("Failed to fetch")
            ? rawMessage
            : "서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.";

        // 모바일/백그라운드 전환 등으로 인해 소켓이 끊긴 경우:
        // 백엔드에서 백그라운드로 답변이 완성되었거나 생성 중일 수 있으므로,
        // 캐시 확인 전 즉시 에러로 화면을 덮어쓰지 않고 status 조회를 시도한다.
        const reqId = activeRequestIdRef.current;
        let recovered = false;
        if (reqId) {
          try {
            const status = await getOzicChatStatus(reqId);
            if (status.found && (status.status === 'done' || status.fullAnswer)) {
              updateTurnAt(targetIndex, (t) => ({
                ...t,
                content: status.fullAnswer || t.content,
                sources: status.sources && status.sources.length > 0 ? status.sources : t.sources,
                notebookIds: status.notebookIds || t.notebookIds,
                error: undefined,
              }));
              recovered = true;
            }
          } catch {
            // ignore
          }
        }

        if (!recovered) {
          // 본문이 이미 30자 이상 출력되었거나 대기 큐에 남아 있는 경우,
          // 스트림 끝부분의 사소한 네트워크/버퍼 예외로 인해 전체 답변을 에러 화면으로 날리지 않고 정상 보존한다
          updateTurnAt(targetIndex, (t) => {
            if (t.content.trim().length >= 30 || pendingDeltaRef.current.length >= 30) {
              console.warn("[OZic] Stream catch ignored as partial content exists:", error);
              return t;
            }
            return {
              ...t,
              error: errorMsg,
            };
          });
        }
      }
    } finally {
      await drainQueuedDeltas();
      // 백엔드 이벤트 지연이나 누락 시 프론트엔드 안전망:
      // 1) 출처 안전망: 후속 질문/심화 요청 등으로 백엔드가 새 출처를 방출하지 않았지만 이전 문맥 지식을 활용한 경우 이전 출처 상속
      // 2) 노트북 안전망: 질문 주제 기반 또는 이전 대화 문맥의 신학/교리 노트북 보장
      const lastUserMsg = apiMessages[apiMessages.length - 1]?.content ?? "";
      updateTurnAt(targetIndex, (t, currentAllTurns) => {
        if (!t) return t;
        const updatedTurn = { ...t };

        if (!updatedTurn.sources || updatedTurn.sources.length === 0) {
          for (let pIdx = targetIndex - 1; pIdx >= 0; pIdx--) {
            const prevTurn = currentAllTurns[pIdx];
            if (prevTurn && prevTurn.role === "model" && prevTurn.sources && prevTurn.sources.length > 0) {
              updatedTurn.sources = prevTurn.sources;
              break;
            }
          }
        }

        // 순수 교회 일반 안내, 인사, 역할/자기소개 등 비신학 질문인 경우에만 노트북 차단
        const isNonTheology =
          isChurchInfoQuestion(lastUserMsg) ||
          isAboutSelfQuestion(lastUserMsg) ||
          isChitchatQuestion(lastUserMsg);
        if (isNonTheology) {
          return { ...updatedTurn, notebookIds: undefined };
        }

        // 현재 턴에 노트북 ID가 없으면 직전 모델 턴의 노트북 ID 상속 또는 질문 기반 폴백
        if (!updatedTurn.notebookIds || updatedTurn.notebookIds.length === 0) {
          for (let pIdx = targetIndex - 1; pIdx >= 0; pIdx--) {
            const prevTurn = currentAllTurns[pIdx];
            if (prevTurn && prevTurn.role === "model" && prevTurn.notebookIds && prevTurn.notebookIds.length > 0) {
              updatedTurn.notebookIds = prevTurn.notebookIds;
              break;
            }
          }
        }
        if (updatedTurn.notebookIds && updatedTurn.notebookIds.length > 0) return updatedTurn;
        const fallbackIds = getFallbackNotebookIds(lastUserMsg);
        if (fallbackIds.length > 0) {
          updatedTurn.notebookIds = fallbackIds;
        }
        return updatedTurn;
      });
      setIsStreaming(false);
      sessionStorage.setItem(STORAGE_KEY_STREAMING, "false");
      abortRef.current = null;
    }
  };

  /** F5 새로고침 당시 스트리밍 중이었던 대화를 자동으로 감지하여 멈춘 답변부터 이어서 계속 출력한다 */
  const resumeInterruptedStream = async (restoredTurns: ChatTurn[]) => {
    if (restoredTurns.length === 0) return;

    const lastIndex = restoredTurns.length - 1;
    const lastTurn = restoredTurns[lastIndex];

    let targetModelIndex: number;
    let userQuestion: string | undefined;
    let partialContent = "";
    const existingSources = lastTurn?.role === "model" ? lastTurn.sources : undefined;
    const existingNotebookIds = lastTurn?.role === "model" ? lastTurn.notebookIds : undefined;

    if (lastTurn.role === "model") {
      targetModelIndex = lastIndex;
      userQuestion = restoredTurns[lastIndex - 1]?.content;
      partialContent = lastTurn.content || "";
    } else {
      targetModelIndex = restoredTurns.length;
      userQuestion = lastTurn.content;
    }

    if (!userQuestion) return;

    // 이미 일부 출력된 본문이 있는지 확인 (5자 이상이면 이전 지점부터 이어서 작성)
    const isContinuation = partialContent.trim().length >= 5;

    // 답변 턴을 초기화하되, 이어서 작성할 경우 이미 출력되었던 본문 및 출처 카드를 화면에 유지한다
    setTurns((prev) => {
      const next = [...prev];
      if (lastTurn.role === "model") {
        next[targetModelIndex] = {
          role: "model",
          content: isContinuation ? partialContent : "",
          sources: existingSources,
          notebookIds: existingNotebookIds,
          isContinuation: isContinuation,
        };
      } else {
        next.push({ role: "model", content: "", isContinuation: false });
      }
      return next;
    });

    setStickToBottom(true);
    requestAnimationFrame(() => {
      scrollToBottom();
    });

    // Preset answer 검사
    const preset = PRESET_ANSWERS[userQuestion];
    if (preset) {
      setIsStreaming(true);
      sessionStorage.setItem(STORAGE_KEY_STREAMING, "true");
      const fullText = preset.content;
      let currentIndex = isContinuation ? Math.min(partialContent.length, fullText.length) : 0;

      if (presetIntervalRef.current) {
        clearInterval(presetIntervalRef.current);
      }

      const interval = setInterval(() => {
        currentIndex += 5;
        if (currentIndex >= fullText.length) {
          clearInterval(interval);
          presetIntervalRef.current = null;
          updateTurnAt(targetModelIndex, (t) => ({ ...t, role: "model", content: fullText }));
          setIsStreaming(false);
          sessionStorage.setItem(STORAGE_KEY_STREAMING, "false");
        } else {
          const partial = fullText.slice(0, currentIndex);
          updateTurnAt(targetModelIndex, (t) => ({ ...t, role: "model", content: partial }));
        }
      }, 16);
      presetIntervalRef.current = interval;
      return;
    }

    const priorTurnsCount = lastTurn.role === "model" ? lastIndex - 1 : lastIndex;
    const priorTurns = restoredTurns.slice(0, priorTurnsCount);

    const apiMessagesHistory: OzicMessage[] = priorTurns
      .filter((t) => t.content && !t.error)
      .map((t) => ({ role: t.role, content: t.content }));

    let currentQuestionPayload = userQuestion;
    if (isContinuation) {
      // 모델이 직전 문맥을 파악하고 자연스럽게 이어 쓰기 위해 필요한 것은 끊기기 직전의 마지막 내용입니다.
      // 본문 전체가 과도하게 길어지면 페이로드 한도 초과 및 토큰 낭비가 발생하므로 마지막 800자로 안전하게 발췌합니다.
      const safePartialContext =
        partialContent.length > 800
          ? `... (앞 내용 생략) ...\n${partialContent.slice(-800)}`
          : partialContent;

      currentQuestionPayload = `[원래 질문]: ${userQuestion}

[이전 답변 출력 내용 (네트워크/새로고침으로 중단됨)]:
"${safePartialContext}"

[지침]:
이전에 위 [원래 질문]에 대해 답변을 생성하던 중 새로고침/네트워크 렉으로 인해 답변이 [이전 답변 출력 내용]에서 중단되었습니다.
[이전 답변 출력 내용]의 마지막 문맥 바로 뒤에 이어질 내용(다음 단어/문장)부터 작성해 주세요.
주의사항:
1. "안녕하세요", "오직입니다", "[원래 질문]" 등의 인사말, 서두, 질문 재언급을 절대로 하지 마십시오.
2. 이미 출력된 [이전 답변 출력 내용]의 텍스트를 절대로 다시 중복해서 쓰지 마십시오.
3. 끊긴 지점 바로 다음 단어부터 이어지는 자연스러운 문장만 곧바로 출력하십시오.`;
    }

    const apiMessages: OzicMessage[] = [
      ...apiMessagesHistory,
      { role: "user" as const, content: currentQuestionPayload },
    ].slice(-MAX_REQUEST_MESSAGES);

    await runStream(apiMessages, targetModelIndex);
  };

  // 1. Mount 시 sessionStorage에서 대화 이력 및 F5 새로고침 이전 스트리밍 진행 여부 복원
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY_TURNS);
      const wasStreaming = sessionStorage.getItem(STORAGE_KEY_STREAMING) === "true";
      sessionStorage.removeItem(STORAGE_KEY_STREAMING); // 복원 후 플래그 해제

      if (saved) {
        const parsedTurns: ChatTurn[] = JSON.parse(saved);
        if (Array.isArray(parsedTurns) && parsedTurns.length > 0) {
          setTurns(parsedTurns);
          requestAnimationFrame(() => {
            scrollToBottom();
          });

          // F5 새로고침 당시 답변이 생성 중(렉/중단)이었던 경우, 해당 시점 답변 자동 재개/출력
          if (wasStreaming) {
            setTimeout(() => {
              resumeInterruptedStream(parsedTurns);
            }, 100);
          }
        }
      }
    } catch (e) {
      console.error("Failed to restore chat state from sessionStorage:", e);
    } finally {
      setIsRestored(true);
    }
  }, []);

  // 사용자가 다른 탭이나 다른 프로그램으로 전환하거나 다시 돌아올 때 처리
  useEffect(() => {
    const handleVisibilityChange = async () => {
      if (document.hidden) {
        // 다른 탭으로 이동 시: requestAnimationFrame 정지에 대비해 대기 큐를 즉시 본문에 플러시
        flushQueuedDeltas();
      } else {
        // 다시 탭으로 복귀 시: 혹시 남아있는 큐를 비우고 스크롤을 최하단으로 정돈
        flushQueuedDeltas();
        scrollToBottom();

        // 모바일/백그라운드 복귀 시: 서버에서 백그라운드로 완주된 답변 복원
        const reqId = activeRequestIdRef.current;
        const targetIdx = activeTargetIndexRef.current;
        if (reqId && targetIdx !== null) {
          try {
            const status = await getOzicChatStatus(reqId);
            if (status.found && (status.status === 'done' || status.fullAnswer)) {
              updateTurnAt(targetIdx, (t) => ({
                ...t,
                content: status.fullAnswer || t.content,
                sources: status.sources && status.sources.length > 0 ? status.sources : t.sources,
                notebookIds: status.notebookIds || t.notebookIds,
                status: 'done',
              }));
              if (status.status === 'done') {
                setIsStreaming(false);
                sessionStorage.removeItem(STORAGE_KEY_STREAMING);
                activeRequestIdRef.current = null;
                activeTargetIndexRef.current = null;
              }
            }
          } catch {
            // ignore
          }
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // 2. turns가 변경될 때마다 sessionStorage에 저장 (단, 마운트 시 복원이 완료된 후에만 저장)
  useEffect(() => {
    if (!isRestored) return;
    if (turns.length === 0) {
      sessionStorage.removeItem(STORAGE_KEY_TURNS);
    } else {
      sessionStorage.setItem(STORAGE_KEY_TURNS, JSON.stringify(turns));
    }
  }, [turns, isRestored]);

  const handleSend = async (question?: string, attachedImg?: OzicAttachedImage | null) => {
    const content = (question ?? input).trim();
    if ((!content && !attachedImg) || isStreaming) return;

    if (isEmpty) {
      welcomeInputTopRef.current = inputAreaRef.current?.getBoundingClientRect().top ?? null;
    }

    const targetModelIndex = turns.length + 1;

    setInput("");
    setTurns((prev) => [
      ...prev,
      { role: "user", content, image: attachedImg ?? undefined },
      { role: "model", content: "" },
    ]);

    // 질문 전송 시 즉시 아래쪽으로 스크롤 및 자동 스크롤 추적 활성화
    setStickToBottom(true);
    requestAnimationFrame(() => {
      scrollToBottom();
    });

    // 헬퍼 정적 답변(Preset Answer) 검사 — 일반 모드(general)이고 첨부 이미지가 없을 때만 토큰 절약을 위해 정적 답변을 활용
    const preset = (selectedAge === "general" && !attachedImg) ? PRESET_ANSWERS[content] : undefined;
    if (preset) {
      setIsStreaming(true);
      sessionStorage.setItem(STORAGE_KEY_STREAMING, "true");
      const fullText = preset.content;
      let currentIndex = 0;

      if (presetIntervalRef.current) {
        clearInterval(presetIntervalRef.current);
      }

      const interval = setInterval(() => {
        currentIndex += 5;
        if (currentIndex >= fullText.length) {
          clearInterval(interval);
          presetIntervalRef.current = null;
          updateTurnAt(targetModelIndex, (t) => ({
            ...t,
            role: "model",
            content: fullText,
          }));
          setIsStreaming(false);
          sessionStorage.setItem(STORAGE_KEY_STREAMING, "false");
        } else {
          const partial = fullText.slice(0, currentIndex);
          updateTurnAt(targetModelIndex, (t) => ({
            ...t,
            role: "model",
            content: partial,
          }));
        }
      }, 16);
      presetIntervalRef.current = interval;
      return;
    }

    const userPrompt = content ? injectAgePrompt(content, selectedAge) : (attachedImg ? "이 사진 속 내용을 분석하고 설명해 주세요." : "");
    const apiMessages: OzicMessage[] = [
      ...turns
        .filter((t) => (t.content || t.image) && !t.error)
        .map((t) => ({
          role: t.role,
          content: t.content || (t.image ? "[사진 첨부 질문]" : ""),
        })),
      { role: "user" as const, content: userPrompt, image: attachedImg ?? undefined },
    ].slice(-MAX_REQUEST_MESSAGES);

    await runStream(apiMessages, targetModelIndex);
  };

  /** 마지막 답변을 지우고 같은 질문으로 다시 생성한다 */
  const handleRegenerate = async () => {
    const lastIndex = turns.length - 1;
    if (isStreaming || lastIndex < 0 || turns[lastIndex].role !== "model") return;

    const priorTurns = turns.slice(0, lastIndex);
    const lastUserTurn = priorTurns[priorTurns.length - 1];
    if (!lastUserTurn || lastUserTurn.role !== "user") return;

    const userPrompt = lastUserTurn.content
      ? injectAgePrompt(lastUserTurn.content, selectedAge)
      : lastUserTurn.image
        ? "이 사진 속 내용을 분석하고 설명해 주세요."
        : "";
    const apiMessages: OzicMessage[] = [
      ...priorTurns
        .slice(0, -1)
        .filter((t) => (t.content || t.image) && !t.error)
        .map((t) => ({
          role: t.role,
          content: t.content || (t.image ? "[사진 첨부 질문]" : ""),
        })),
      { role: "user" as const, content: userPrompt, image: lastUserTurn.image },
    ].slice(-MAX_REQUEST_MESSAGES);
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
    const userPrompt = injectAgePrompt(newContent, selectedAge);
    const apiMessages: OzicMessage[] = [
      ...priorTurns
        .filter((t) => t.content && !t.error)
        .map((t) => ({ role: t.role, content: t.content })),
      { role: "user" as const, content: userPrompt },
    ].slice(-MAX_REQUEST_MESSAGES);

    const newTurns: ChatTurn[] = [
      ...priorTurns,
      { role: "user", content: newContent },
      { role: "model", content: "" },
    ];
    setTurns(newTurns);

    await runStream(apiMessages, newTurns.length - 1);
  };

  const handleStop = () => abortRef.current?.abort();

  const lastTurn = turns[turns.length - 1];
  const canRegenerate =
    !isStreaming && lastTurn?.role === "model" && Boolean(lastTurn.content || lastTurn.error);

  const userHistory = turns
    .filter((t) => t.role === "user" && t.content)
    .map((t) => t.content);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative flex h-full w-full min-w-0 flex-col overflow-x-hidden overflow-y-hidden"
    >
      {/* 첫 화면 배경 오라 — UI 요소들이 모두 등장한 후 가장 늦게 화사한 황금빛 오라가 서서히 피어난다 */}
      {isEmpty && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.45 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="ozic-aura" />
          {/* 중앙 화사한 핀포인트 코어 글로우 (prod 스타일 샴페인 황금 빛번짐) */}
          <div className="absolute left-1/2 top-[35%] h-[360px] w-[580px] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#FDE8CB] via-[#EBB881]/60 to-transparent blur-[70px] dark:from-[#EAD0B9]/40 dark:via-[#A8764B]/25" />
        </motion.div>
      )}

      {/* 메시지 영역 — 첫 화면에서는 웰컴 콘텐츠를 화면 상중단(중앙)으로 균형 있게 끌어올린다 */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className={`relative z-10 min-w-0 flex-1 overscroll-x-none touch-pan-y px-3 md:px-6 ${
          isEmpty ? "flex flex-col overflow-y-auto overflow-x-hidden" : "overflow-x-visible overflow-y-auto"
        }`}
      >
        <div
          className={`mx-auto flex w-full min-w-0 flex-col overflow-x-visible ${
            isEmpty
              ? "max-w-5xl my-auto shrink-0 gap-4 py-2 pb-8 sm:gap-6 sm:pb-6"
              : "max-w-3xl gap-3 pb-4 pt-3 md:gap-4 md:pb-6 md:pt-4"
          }`}
        >
          {isEmpty ? (
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              >
                <h1 className="text-2xl font-black tracking-tight md:text-3xl">
                  <span className="bg-gradient-to-r from-brand-gold via-[#CBA583] to-[#8C603F] bg-clip-text text-transparent dark:from-[#F0D5C1] dark:via-brand-gold dark:to-[#BFA07A]">
                    OZic AI에서 질문해보세요.
                  </span>
                </h1>
                {/* 배경 오라 위에 얹히므로 대비를 충분히 확보한다 */}
                <p className="mt-2 max-w-md text-[13px] font-medium leading-relaxed text-brand-navy sm:mt-2 sm:text-[15px] dark:text-brand-beige/95">
                  신원균 목사님의 유튜브 설교 영상과 네이버 카페 자료를 바탕으로 답변해주는
                  한마음개혁교회 AI 챗봇입니다.
                </p>
              </motion.div>

              {/* 첫 화면에서는 신학 질문만 추천한다 */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className="mt-6 flex w-full flex-col items-center sm:mt-8"
              >
                <TheologyQuestions onSelect={handleSend} ageTier={selectedAge} />
              </motion.div>
            </div>
          ) : (
            turns.map((turn, i) => {
              const isLastModelTurn = turn.role === "model" && i === turns.length - 1;
              const showActions = turn.role === "model" && turn.content && !isStreaming;

              // 현재 모델 턴에 출처가 없더라도, 이전 대화에서 전달된 출처가 있거나 후속 질문인 경우
              // 이전 모델 턴의 출처를 탐색하여 인라인 인용 뱃지 및 출처 카드가 항상 온전하게 표시되도록 연계
              let effectiveSources = turn.sources;
              if (turn.role === "model" && (!effectiveSources || effectiveSources.length === 0)) {
                for (let prevIdx = i - 1; prevIdx >= 0; prevIdx--) {
                  const candidate = turns[prevIdx];
                  if (candidate && candidate.role === "model" && candidate.sources && candidate.sources.length > 0) {
                    effectiveSources = candidate.sources;
                    break;
                  }
                }
              }

              // 노트북 카드(Gemini Notebook) 역시 이전 모델 턴의 노트북을 상속하여 후속 질문에서도 온전하게 노출
              let effectiveNotebookIds = turn.notebookIds;
              if (turn.role === "model" && (!effectiveNotebookIds || effectiveNotebookIds.length === 0)) {
                for (let prevIdx = i - 1; prevIdx >= 0; prevIdx--) {
                  const candidate = turns[prevIdx];
                  if (candidate && candidate.role === "model" && candidate.notebookIds && candidate.notebookIds.length > 0) {
                    effectiveNotebookIds = candidate.notebookIds;
                    break;
                  }
                }
              }

              const turnBody = (
                <>
                  <MessageBubble
                    role={turn.role}
                    content={turn.content}
                    image={turn.image}
                    isStreaming={isStreaming && isLastModelTurn}
                    sources={effectiveSources}
                    notebookIds={effectiveNotebookIds}
                    error={turn.error}
                    onEdit={
                      turn.role === "user" && !isStreaming
                        ? (newContent) => handleEditMessage(i, newContent)
                        : undefined
                    }
                  />
                  {turn.role === "model" && effectiveSources && effectiveSources.length > 0 && (
                    <SourceCards
                      sources={effectiveSources}
                      isStreaming={isStreaming && isLastModelTurn}
                      isContinuation={turn.isContinuation}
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
                  {showActions && (!effectiveSources || effectiveSources.length === 0) && (
                    <div className={ACTION_ROW_CLASS}>
                      <CopyButton text={turn.content} />
                      {canRegenerate && isLastModelTurn && (
                        <RegenerateButton onClick={handleRegenerate} />
                      )}
                    </div>
                  )}
                  {/* 답변 내용 없이 실패한 경우에도 다시 시도할 수 있도록 액션 행을 둔다. */}
                  {turn.role === "model" &&
                    !turn.content &&
                    turn.error &&
                    !isStreaming &&
                    canRegenerate &&
                    isLastModelTurn && (
                      <div className={ACTION_ROW_CLASS}>
                        <RegenerateButton onClick={handleRegenerate} />
                      </div>
                    )}
                  {/* 일반 헬퍼 질문 답변 하단에 나머지 다른 일반 헬퍼 질문 버튼들 배치 (답변 박스 외곽선에 더욱 바짝 밀착) */}
                  {(() => {
                    if (
                      turn.role !== "model" ||
                      !turn.content ||
                      (isStreaming && isLastModelTurn) ||
                      i === 0 ||
                      !turns[i - 1] ||
                      turns[i - 1]?.role !== "user"
                    ) {
                      return null;
                    }

                    const userMsg = turns[i - 1]?.content || "";
                    if (!userMsg) return null;

                    const isChurchMsg =
                      CHURCH_INFO_CHIPS.includes(userMsg) ||
                      Boolean(PRESET_ANSWERS[userMsg]) ||
                      isChurchInfoQuestion(userMsg);

                    if (!isChurchMsg) return null;

                    const activeChip = CHURCH_INFO_CHIPS.find(
                      (chip) =>
                        chip === userMsg ||
                        chip.replace(/^[^\s]+\s+/, "") === userMsg ||
                        userMsg.includes(chip.replace(/^[^\s]+\s+/, "")),
                    );

                    const otherChips = CHURCH_INFO_CHIPS.filter(
                      (chip) => chip !== userMsg && chip !== activeChip,
                    );

                    return (
                      <div className="mt-1 flex flex-wrap gap-1.5 sm:gap-2">
                        {otherChips.map((otherChip) => (
                          <button
                            key={otherChip}
                            type="button"
                            onClick={() => handleSend(otherChip)}
                            className="relative z-10 cursor-pointer rounded-full border border-brand-gold/40 bg-white/60 px-3 py-1.5 text-xs font-semibold text-brand-navy-light transition-colors hover:border-brand-gold hover:bg-white dark:bg-[#3A281C]/60 dark:text-brand-grey dark:hover:bg-[#3A281C]"
                          >
                            {otherChip}
                          </button>
                        ))}
                      </div>
                    );
                  })()}
                </>
              );

              return (
                <div
                  key={i}
                  className={`group/msg flex flex-col gap-2.5 ${
                    turn.role === "model" ? "w-full min-w-0 max-w-full items-start" : "min-w-0"
                  }`}
                >
                  {turnBody}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* 입력 영역 — DOM 위치는 고정하고, 첫 화면에서만 아래 스페이서로 중앙까지 밀어 올린다 */}
      <div
        ref={inputAreaRef}
        className="relative z-20 shrink-0 px-4 pb-4 will-change-transform md:px-6 md:pb-6"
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
            className="absolute -top-14 left-1/2 z-10 -translate-x-1/2 cursor-pointer rounded-full border border-brand-gold/40 bg-[#FBF5EB] p-2 text-brand-navy-light shadow-lg transition-transform hover:scale-105 dark:bg-[#4A3524] dark:text-brand-grey"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
        )}
        <motion.div
          initial={isEmpty ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
          className="relative z-20 mx-auto max-w-3xl"
        >
          {/* 첫 화면에서는 입력창 바로 위에 크고 눈에 띄는 주의사항 버튼을 노출 */}
          {isEmpty && (
            <div className="mb-2 sm:mb-2.5 flex justify-center">
              <button
                type="button"
                onClick={() => setIsNoticeOpen(true)}
                className="ozic-notice-glow relative z-10 cursor-pointer rounded-lg border-2 border-brand-burgundy bg-white/90 px-5 py-2 text-sm font-extrabold text-brand-burgundy transition-transform hover:scale-105 dark:bg-[#3A281C]/90 dark:text-brand-burgundy-light"
              >
                ⚠️ AI 사용 시 주의사항
              </button>
            </div>
          )}
          <ChatInput
            value={input}
            onChange={setInput}
            onSend={(attachedImg) => handleSend(undefined, attachedImg)}
            onStop={handleStop}
            isStreaming={isStreaming}
            userHistory={userHistory}
            selectedAge={selectedAge}
            onSelectAge={setSelectedAge}
            menuDirection={isEmpty ? "down" : "up"}
          />
          {/* 입력창 바로 아래 안내 문구 — 질문 이후(!isEmpty)에는 우측 하단(안내 문구 옆)에 주의사항 버튼을 함께 노출 (답변 후 1분 뒤 자동 소멸) */}
          {isEmpty ? (
            <p className="mt-2 text-center text-[11px] text-brand-navy-light/75 dark:text-brand-grey/70">
              OZic AI는 교회 자료를 근거로 답변하지만 실수할 수 있습니다. 중요한 내용은 신원균 목사님과 상담해 주시기 바랍니다.
            </p>
          ) : (
            <div className="mt-2 flex items-end justify-between gap-2.5 px-2 text-[11px] sm:px-3">
              <p className="min-w-0 flex-1 break-keep text-[11px] leading-snug text-brand-navy-light/50 dark:text-brand-grey/50">
                OZic AI는 교회 자료를 근거로 답변하지만 실수할 수 있습니다. 중요한 내용은 신원균 목사님과 상담해 주시기 바랍니다.
              </p>
              <AnimatePresence>
                {showBottomNotice && (
                  <motion.button
                    key="bottom-ai-notice-btn"
                    initial={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                    type="button"
                    onClick={() => setIsNoticeOpen(true)}
                    className="shrink-0 cursor-pointer rounded-md border border-brand-burgundy/50 bg-white/70 px-2 py-1 text-[10.5px] font-bold text-brand-burgundy transition-colors hover:border-brand-burgundy hover:bg-white dark:bg-[#3A281C]/70 dark:text-brand-burgundy-light dark:hover:bg-[#3A281C] sm:px-2.5 sm:text-[11px]"
                  >
                    ⚠️ AI 사용 시 주의사항
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>

      {/*
        첫 화면 전용 하단 스페이서.
        데스크톱/태블릿(md 이상)에서 입력창을 위로 올려 나이 선택 드롭다운(세부 항목 전체 ~262px)이
        화면 하단에 잘리지 않고 온전히 다 보이도록 고정 높이(250px) 공간을 확보한다.
      */}
      {isEmpty && (
        <div
          className="hidden min-h-0 md:block md:h-[250px] md:shrink-0"
          aria-hidden="true"
        />
      )}

      <AiNoticeModal isOpen={isNoticeOpen} onClose={() => setIsNoticeOpen(false)} />
    </motion.div>
  );
}
