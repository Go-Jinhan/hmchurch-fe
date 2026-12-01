import { getApiUrl } from "./api";

export const OZIC_REQUEST_TOO_LARGE_MESSAGE =
  "대화 내용이 너무 길어 요청을 보낼 수 없습니다. 새 대화를 시작하거나 질문을 줄여 다시 시도해 주세요.";

const MAX_REQUEST_BYTES = 3 * 1024 * 1024;
const HISTORY_TRIM_BYTES = Math.floor(MAX_REQUEST_BYTES * 0.9);
const MAX_MESSAGE_LENGTH = 20000;
const OMITTED_HISTORY_PREFIX = "[이전 답변 앞부분 생략]\n";

/** 요청 본문의 실제 UTF-8 크기를 기준으로 오래된 대화부터 제외한다. */
export function prepareOzicMessages(messages: OzicMessage[]): OzicMessage[] {
  const lastIndex = messages.length - 1;
  const prepared = messages.map((message, idx) => {
    // 이전 턴의 대용량 base64 이미지는 요청 크기 폭발을 막기 위해 히스토리 전송에서 제외한다 (마지막 현재 질문의 이미지만 유지)
    const stripped: OzicMessage =
      idx < lastIndex && getMessageImages(message).length > 0
        ? { role: message.role, content: message.content || "[사진 첨부 질문]" }
        : message;
    return stripped.role === "model" && stripped.content.length > MAX_MESSAGE_LENGTH
      ? {
          ...stripped,
          content:
            OMITTED_HISTORY_PREFIX +
            stripped.content.slice(-(MAX_MESSAGE_LENGTH - OMITTED_HISTORY_PREFIX.length)),
        }
      : stripped;
  });
  const requestBytes = () =>
    new TextEncoder().encode(JSON.stringify({ messages: prepared })).byteLength;

  while (prepared.length > 1 && requestBytes() > HISTORY_TRIM_BYTES) {
    prepared.shift();
  }
  while (prepared.length > 1 && prepared[0].role !== "user") {
    prepared.shift();
  }
  if (requestBytes() > MAX_REQUEST_BYTES) {
    throw new Error(OZIC_REQUEST_TOO_LARGE_MESSAGE);
  }
  return prepared;
}

export interface OzicAttachedImage {
  data: string; // base64 encoded string
  mimeType: string;
  previewUrl?: string;
}

export interface OzicMessage {
  role: "user" | "model";
  content: string;
  images?: OzicAttachedImage[];
  /** 기존 단일 이미지 히스토리 호환용 */
  image?: OzicAttachedImage;
}

/** 백엔드가 허용하는 한 번에 첨부 가능한 최대 이미지 수 */
export const MAX_OZIC_IMAGES = 10;

/** images 배열과 구버전 단일 image를 합쳐 항상 배열로 돌려준다 */
export function getMessageImages(
  message: { images?: OzicAttachedImage[]; image?: OzicAttachedImage },
): OzicAttachedImage[] {
  if (message.images && message.images.length > 0) return message.images;
  return message.image ? [message.image] : [];
}

export interface OzicSource {
  title: string;
  source: string;
  url: string;
  category: string | null;
  startTime: number | null;
  endTime: number | null;
  similarity: number;
}

type OzicStreamEvent =
  | { type: "sources"; items: OzicSource[] }
  | { type: "delta"; text: string }
  | { type: "reset" }
  /** ids는 관련도 순 전체 목록. 구버전 서버는 id만 보내므로 없을 수 있다 */
  | { type: "notebook"; id: string; ids?: string[] }
  | { type: "done" }
  | { type: "error"; message: string };

export interface OzicStreamHandlers {
  onSources: (items: OzicSource[]) => void;
  onDelta: (text: string) => void;
  /** 서버가 답변을 재생성하므로 지금까지 받은 delta를 버려야 할 때 호출된다 */
  onReset: () => void;
  onNotebook: (ids: string[]) => void;
  onError: (message: string) => void;
}

const STORAGE_KEY_SESSION_ID = "OZIC_SESSION_ID";

export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "server-session";
  let sessionId = localStorage.getItem(STORAGE_KEY_SESSION_ID);
  if (!sessionId) {
    sessionId =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `sess_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    localStorage.setItem(STORAGE_KEY_SESSION_ID, sessionId);
  }
  return sessionId;
}

export function resetSessionId(): string {
  if (typeof window === "undefined") return "server-session";
  const newSessionId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `sess_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  localStorage.setItem(STORAGE_KEY_SESSION_ID, newSessionId);
  return newSessionId;
}

/** 출처 링크 생성 — YouTube는 타임스탬프 파라미터를 붙인다 */
export function buildSourceLink(source: OzicSource): string {
  if (source.source === "YOUTUBE" && source.startTime != null) {
    // 문자열을 단순히 이어 붙이면 기존 t 파라미터·URL fragment가 있는 원본에서
    // 시간값이 무시될 수 있다. URL API로 YouTube의 표준 `t` 쿼리를 명시적으로 설정한다.
    try {
      const url = new URL(source.url);
      url.searchParams.set("t", String(Math.floor(source.startTime)));
      return url.toString();
    } catch {
      // 비정상 URL이어도 기존 출처를 열 수 있도록 최소한의 폴백을 둔다.
      const separator = source.url.includes("?") ? "&" : "?";
      return `${source.url}${separator}t=${Math.floor(source.startTime)}`;
    }
  }
  return source.url;
}

/**
 * POST /ozic/chat NDJSON 스트림을 소비한다.
 * 이벤트 순서: sources → delta* → notebook → done (오류 시 error)
 */
export async function streamOzicChat(
  messages: OzicMessage[],
  handlers: OzicStreamHandlers,
  signal: AbortSignal,
  requestId?: string,
  sessionId?: string,
): Promise<void> {
  const preparedMessages = prepareOzicMessages(messages);
  const activeSessionId = sessionId || getOrCreateSessionId();
  const lastMsg = preparedMessages[preparedMessages.length - 1];
  const attachedImages = (lastMsg ? getMessageImages(lastMsg) : [])
    .slice(0, MAX_OZIC_IMAGES)
    .map(({ data, mimeType }) => ({ data, mimeType }));

  const response = await fetch(getApiUrl("/ozic/chat"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-session-id": activeSessionId,
    },
    body: JSON.stringify({
      messages: preparedMessages,
      sessionId: activeSessionId,
      requestId,
      ...(attachedImages.length > 0 ? { images: attachedImages } : {}),
    }),
    signal,
  });

  if (response.status === 413) {
    throw new Error(OZIC_REQUEST_TOO_LARGE_MESSAGE);
  }

  if (!response.ok || !response.body) {
    let errorDetail = `요청 실패 (HTTP ${response.status})`;
    try {
      const errJson = await response.json();
      if (errJson?.message) {
        errorDetail = Array.isArray(errJson.message)
          ? errJson.message.join(", ")
          : String(errJson.message);
      }
    } catch {
      // response가 JSON이 아니거나 파싱 실패 시 기본 상태 코드 메시지 사용
    }
    throw new Error(errorDetail);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  const dispatch = (line: string) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const event = JSON.parse(trimmed) as OzicStreamEvent;
      switch (event.type) {
        case "sources":
          handlers.onSources(event.items);
          break;
        case "delta":
          handlers.onDelta(event.text);
          break;
        case "reset":
          handlers.onReset();
          break;
        case "notebook":
          handlers.onNotebook(event.ids ?? [event.id]);
          break;
        case "error":
          handlers.onError(event.message);
          break;
        case "done":
          break;
      }
    } catch {
      // 스트림 끝부분의 잘린 JSON 조각이나 개행 오류로 전체 스트림이 중단되지 않도록 방어
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let newlineIndex = buffer.indexOf("\n");
    while (newlineIndex !== -1) {
      dispatch(buffer.slice(0, newlineIndex));
      buffer = buffer.slice(newlineIndex + 1);
      newlineIndex = buffer.indexOf("\n");
    }
  }
  dispatch(buffer);
}

export interface OzicChatStatusResponse {
  found: boolean;
  status?: 'generating' | 'done' | 'error';
  fullAnswer?: string;
  sources?: OzicSource[];
  notebookIds?: string[];
  error?: string;
}

export async function getOzicChatStatus(
  requestId: string,
): Promise<OzicChatStatusResponse> {
  try {
    const res = await fetch(getApiUrl(`/ozic/status/${encodeURIComponent(requestId)}`));
    if (!res.ok) return { found: false };
    return res.json();
  } catch {
    return { found: false };
  }
}
