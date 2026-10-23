import { getApiUrl } from "./api";

export const OZIC_REQUEST_TOO_LARGE_MESSAGE =
  "대화 내용이 너무 길어 요청을 보낼 수 없습니다. 새 대화를 시작하거나 질문을 줄여 다시 시도해 주세요.";

const MAX_REQUEST_BYTES = 3 * 1024 * 1024;
const MAX_CONTENT_LENGTH = 20000;

export interface OzicAttachedImage {
  data: string; // base64 encoded string
  mimeType: string;
  previewUrl?: string;
}

export interface OzicMessage {
  role: "user" | "model";
  content: string;
  image?: OzicAttachedImage;
}

export interface OzicAttachedImage {
  data: string; // base64 encoded string
  mimeType: string;
  previewUrl?: string;
}

export interface OzicSource {
  id: string;
  title: string;
  author?: string;
  sourceType?: string;
  snippet?: string;
  documentId?: string;
  chunkIndex?: number;
  score?: number;
  publishedAt?: string;
  pageNumber?: number;
  bookTitle?: string;
  articleType?: string;
  url?: string;
  timeSeconds?: number;
  category?: string;
}

export interface OzicStreamHandlers {
  onSources: (items: OzicSource[]) => void;
  onDelta: (text: string) => void;
  /** 서버가 답변을 재생성하므로 지금까지 받은 delta를 버려야 할 때 호출된다 */
  onReset?: () => void;
  onDone?: () => void;
  onNotebook?: (ids: string[]) => void;
}

export interface OzicSendOptions {
  ageTier?: string;
  image?: OzicAttachedImage | null;
}

function countUtf8Bytes(str: string): number {
  return new TextEncoder().encode(str).length;
}

export function prepareOzicMessages(messages: OzicMessage[]): OzicMessage[] {
  const cleaned: OzicMessage[] = [];
  for (const m of messages) {
    if (m.role !== "user" && m.role !== "model") continue;
    if (typeof m.content !== "string") continue;
    if (m.content.length > MAX_CONTENT_LENGTH) {
      cleaned.push({ ...m, content: m.content.slice(0, MAX_CONTENT_LENGTH) });
    } else {
      cleaned.push(m);
    }
  }

  if (cleaned.length === 0) return [];

  const last = cleaned[cleaned.length - 1];
  if (last.role !== "user") return cleaned;

  const history = cleaned.slice(0, -1);
  let trimmedHistory = [...history];

  const serialize = (h: OzicMessage[]) =>
    JSON.stringify({ messages: [...h, last] });

  if (countUtf8Bytes(serialize(trimmedHistory)) > MAX_REQUEST_BYTES * 0.9) {
    while (trimmedHistory.length > 0) {
      trimmedHistory.shift();
      if (countUtf8Bytes(serialize(trimmedHistory)) <= MAX_REQUEST_BYTES * 0.9) {
        break;
      }
    }
  }

  if (countUtf8Bytes(serialize(trimmedHistory)) > MAX_REQUEST_BYTES) {
    throw new Error(OZIC_REQUEST_TOO_LARGE_MESSAGE);
  }

  return [...trimmedHistory, last];
}

export async function streamOzicChat(
  messages: OzicMessage[],
  options: OzicSendOptions | undefined,
  handlers: OzicStreamHandlers,
  signal: AbortSignal,
  requestId?: string,
  sessionId?: string,
): Promise<void> {
  const preparedMessages = prepareOzicMessages(messages);
  const activeAge = options?.ageTier;
  const attachedImage = options?.image;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (requestId) headers["x-request-id"] = requestId;
  if (sessionId) headers["x-ozic-session-id"] = sessionId;
  if (activeAge) headers["x-ozic-age-tier"] = activeAge;

  const payloadBody: Record<string, unknown> = {
    messages: preparedMessages,
    sessionId,
  };
  if (attachedImage?.data) {
    payloadBody.image = {
      data: attachedImage.data,
      mimeType: attachedImage.mimeType,
    };
  }

  const res = await fetch(`${getApiUrl()}/ozic/chat`, {
    method: "POST",
    headers,
    body: JSON.stringify(payloadBody),
    signal,
  });

  if (!res.ok) {
    let errorMsg = `오류가 발생했습니다 (${res.status})`;
    try {
      const errJson = await res.json();
      if (errJson.message) errorMsg = errJson.message;
    } catch {
      // ignore
    }
    throw new Error(errorMsg);
  }

  if (!res.body) {
    throw new Error("응답 스트림을 열 수 없습니다.");
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;

        try {
          const event = JSON.parse(trimmed);
          if (event.type === "sources" && Array.isArray(event.data)) {
            handlers.onSources(event.data as OzicSource[]);
          } else if (event.type === "delta" && typeof event.data === "string") {
            handlers.onDelta(event.data);
          } else if (event.type === "reset") {
            handlers.onReset?.();
          } else if (event.type === "notebook" && Array.isArray(event.data)) {
            handlers.onNotebook?.(event.data as string[]);
          } else if (event.type === "done") {
            handlers.onDone?.();
          }
        } catch {
          // JSON 파싱 실패한 줄은 건너뜀
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}
