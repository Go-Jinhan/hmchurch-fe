import { getApiUrl } from "./api";

export interface OzicMessage {
  role: "user" | "model";
  content: string;
}

export interface OzicSource {
  title: string;
  source: string;
  url: string;
  category: string | null;
  startTime: number | null;
  similarity: number;
}

type OzicStreamEvent =
  | { type: "sources"; items: OzicSource[] }
  | { type: "delta"; text: string }
  | { type: "notebook"; id: string }
  | { type: "done" }
  | { type: "error"; message: string };

export interface OzicStreamHandlers {
  onSources: (items: OzicSource[]) => void;
  onDelta: (text: string) => void;
  onNotebook: (id: string) => void;
  onError: (message: string) => void;
}

/** 출처 링크 생성 — YouTube는 타임스탬프 파라미터를 붙인다 */
export function buildSourceLink(source: OzicSource): string {
  if (source.source === "YOUTUBE" && source.startTime != null) {
    const separator = source.url.includes("?") ? "&" : "?";
    return `${source.url}${separator}t=${source.startTime}s`;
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
): Promise<void> {
  const response = await fetch(getApiUrl("/ozic/chat"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal,
  });

  if (!response.ok || !response.body) {
    throw new Error(`요청 실패 (HTTP ${response.status})`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  const dispatch = (line: string) => {
    if (!line.trim()) return;
    const event = JSON.parse(line) as OzicStreamEvent;
    switch (event.type) {
      case "sources":
        handlers.onSources(event.items);
        break;
      case "delta":
        handlers.onDelta(event.text);
        break;
      case "notebook":
        handlers.onNotebook(event.id);
        break;
      case "error":
        handlers.onError(event.message);
        break;
      case "done":
        break;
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
