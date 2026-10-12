// Keep this transport equivalent in the frontend and backend repositories.
const recent = new Map<string, number>();
let windowStart = 0;
let sentInWindow = 0;
const originalError = console.error.bind(console);

export function sanitize(value: string): string {
  return value
    .replace(/https?:\/\/[^\s<>"']+/gi, (url) => {
      try {
        const parsed = new URL(url);
        if (
          parsed.hostname.includes("discord.com") &&
          parsed.pathname.includes("/webhooks/")
        )
          return "[webhook redacted]";
        return `${parsed.protocol}//${parsed.host}${parsed.pathname}`;
      } catch {
        return "[url redacted]";
      }
    })
    .replace(/Bearer\s+[^\s,;]+/gi, "Bearer [redacted]")
    .replace(
      /((?:password|token|secret|api[_-]?key|authorization|cookie)["']?\s*[:=]\s*)[^\s,;]+/gi,
      "$1[redacted]",
    )
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, "[email redacted]")
    .slice(0, 3000);
}

export function errorText(values: unknown[]): string {
  // Do not serialize arbitrary objects: SDK errors can contain credentials/request bodies.
  return sanitize(
    values
      .map((value) => {
        if (value instanceof Error)
          return value.stack || `${value.name}: ${value.message}`;
        if (typeof value === "string" || typeof value === "number")
          return String(value);
        return "[object omitted]";
      })
      .join(" "),
  );
}

export async function reportError(
  message: string,
  source = "server",
  path = "",
): Promise<boolean> {
  const webhook = process.env.DISCORD_ERROR_WEBHOOK_URL;
  if (
    !webhook ||
    process.env.NODE_ENV !== "production" ||
    (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production")
  )
    return false;
  const clean = sanitize(message);
  const cleanPath = sanitize(path.split(/[?#]/)[0]);
  if (!clean.trim()) return false;
  const now = Date.now();
  for (const [key, time] of recent)
    if (now - time >= 300_000) recent.delete(key);
  const key = `${source}:${cleanPath}:${clean}`;
  if (recent.has(key)) return false;
  if (now - windowStart >= 60_000) {
    windowStart = now;
    sentInWindow = 0;
  }
  if (sentInWindow >= 10) return false;
  sentInWindow++;
  recent.set(key, now);
  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(3000),
      body: JSON.stringify({
        username: "한마음개혁교회 프론트엔드 오류 알림",
        avatar_url: "https://reformedchurch.or.kr/apple-icon.png",
        allowed_mentions: { parse: [] },
        embeds: [
          {
            title: "🚨 프론트엔드 자동 오류가 감지되었습니다",
            color: 0xed4245,
            description: `프론트엔드에서 수집한 시스템 오류 알림입니다.\n\n⏰ **발생 일시:** ${new Intl.DateTimeFormat(
              "ko-KR",
              {
                timeZone: "Asia/Seoul",
                year: "numeric",
                month: "long",
                day: "numeric",
                weekday: "short",
                hour: "numeric",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
              },
            ).format(new Date(now))} (KST)\n\u200b`,
            fields: [
              // Discord limits each field to 1024 characters. Preserve long stack traces
              // across multiple fields, and prevent log text from closing the code block.
              ...Array.from(
                { length: Math.ceil(clean.length / 900) },
                (_, index) => ({
                  name:
                    index === 0
                      ? "⚠️ 시스템 에러 로그"
                      : `📋 에러 로그 (계속 ${index + 1})`,
                  value:
                    "\x60\x60\x60text\n" +
                    clean
                      .slice(index * 900, (index + 1) * 900)
                      .replace(/`/g, "ˋ") +
                    "\n\x60\x60\x60\n\u200b",
                  inline: false,
                }),
              ),
              { name: "🖥️ 서비스", value: "프론트엔드 · Vercel", inline: true },
              {
                name: "🏷️ 실행 환경",
                value: "운영 (production)",
                inline: true,
              },
              {
                name: "📍 감지 위치",
                value: sanitize(source).slice(0, 100) || "server",
                inline: true,
              },
              ...(cleanPath
                ? [
                    {
                      name: "🌐 요청 경로",
                      value: cleanPath.slice(0, 1000),
                      inline: false,
                    },
                  ]
                : []),
            ],
            footer: {
              text: "Hanmaum Reformed Church · Automatic Error Monitor",
            },
            timestamp: new Date(now).toISOString(),
          },
        ],
      }),
    });
    if (!response.ok) {
      originalError(
        `[Discord error notification] delivery failed (HTTP ${response.status})`,
      );
      recent.delete(key);
      return false;
    }
    return true;
  } catch {
    recent.delete(key);
    originalError("[Discord error notification] delivery failed");
    return false;
  }
}
