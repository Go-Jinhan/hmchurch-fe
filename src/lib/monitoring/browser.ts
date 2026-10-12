const recent = new Map<string, number>();

export function reportBrowserError(value: unknown) {
  if (process.env.NODE_ENV !== 'production') return;
  try {
    const message = value instanceof Error ? (value.stack || value.message) :
      typeof value === 'string' ? value : 'Unknown browser error';
    if (value instanceof Error && value.name === 'AbortError') return;
    const text = message.slice(0, 3000);
    const now = Date.now();
    for (const [key, time] of recent) if (now - time >= 300_000) recent.delete(key);
    if (recent.has(text) || recent.size >= 10) return;
    recent.set(text, now);
    void fetch('/api/error-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, path: window.location.pathname }),
      keepalive: true,
    }).catch(() => { /* Reporting must never generate another error report. */ });
  } catch { /* Ignore instrumentation errors. */ }
}
