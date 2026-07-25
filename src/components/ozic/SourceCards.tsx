import { ExternalLink, Play, MessageSquareText } from "lucide-react";
import { buildSourceLink, type OzicSource } from "@/lib/ozicApi";

function formatTimestamp(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${m}:${String(s).padStart(2, "0")}`;
}

/** 답변 근거 출처 카드 목록 — [n] 인용 번호와 순서가 일치한다 */
export default function SourceCards({ sources }: { sources: OzicSource[] }) {
  if (sources.length === 0) return null;

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[11px] font-bold tracking-wider text-brand-navy-light/60 dark:text-brand-grey/60">
        참고 자료
      </span>
      <div className="flex flex-wrap gap-1.5">
        {sources.map((source, i) => (
          <a
            key={`${source.url}-${i}`}
            href={buildSourceLink(source)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex max-w-full items-center gap-1.5 rounded-lg border border-brand-gold/30 bg-white/60 px-2.5 py-1.5 text-xs text-brand-navy-light transition-colors hover:border-brand-gold hover:bg-white dark:border-brand-gold/20 dark:bg-[#3A281C]/60 dark:text-brand-grey dark:hover:bg-[#3A281C]"
          >
            <span className="shrink-0 font-bold text-brand-gold-dark dark:text-brand-gold">
              [{i + 1}]
            </span>
            {source.source === "YOUTUBE" ? (
              <Play className="h-3.5 w-3.5 shrink-0 text-red-600 dark:text-red-400" />
            ) : (
              <MessageSquareText className="h-3.5 w-3.5 shrink-0 text-green-700 dark:text-green-400" />
            )}
            <span className="truncate">{source.title}</span>
            {source.source === "YOUTUBE" && source.startTime != null && (
              <span className="shrink-0 rounded bg-brand-gold/15 px-1 font-mono text-[10px] text-brand-gold-dark dark:text-brand-gold">
                {formatTimestamp(source.startTime)}
              </span>
            )}
            <ExternalLink className="h-3 w-3 shrink-0 opacity-40 transition-opacity group-hover:opacity-100" />
          </a>
        ))}
      </div>
    </div>
  );
}
