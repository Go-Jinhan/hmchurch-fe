import { ExternalLink, Play, MessageSquareText } from "lucide-react";
import { buildSourceLink, type OzicSource } from "@/lib/ozicApi";

/** 출처 종류를 나타내는 작은 아이콘 (유튜브=빨강, 네이버 카페=초록) */
export function SourceIcon({
  source,
  className = "h-3.5 w-3.5",
}: {
  source: string;
  className?: string;
}) {
  return source === "YOUTUBE" ? (
    <Play className={`${className} shrink-0 text-red-600 dark:text-red-400`} />
  ) : (
    <MessageSquareText className={`${className} shrink-0 text-green-700 dark:text-green-400`} />
  );
}

export function formatTimestamp(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${m}:${String(s).padStart(2, "0")}`;
}

interface SourceCardItemProps {
  source: OzicSource;
  index: number;
  /** 각주 툴팁 등 좁은 폭에 넣을 때 카드 자체 폭을 100%로 채운다 */
  fill?: boolean;
  /** 텍스트 위에 뜨는 툴팁 등에서 뒤 글자가 비치지 않도록 완전 불투명 배경을 쓴다 */
  solid?: boolean;
}

/** 출처 카드 1건. 참고 자료 목록과 인용 각주 툴팁에서 공용으로 쓴다 */
export function SourceCardItem({ source, index, fill, solid }: SourceCardItemProps) {
  return (
    <a
      href={buildSourceLink(source)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-brand-gold/30 px-2.5 py-1.5 text-xs text-brand-navy-light transition-colors hover:border-brand-gold dark:border-brand-gold/20 dark:text-brand-grey ${
        fill ? "w-full" : "max-w-full"
      } ${
        solid
          ? "bg-[#FBF5EB] hover:bg-[#FBF5EB] dark:bg-[#4A3524] dark:hover:bg-[#4A3524]"
          : "bg-white/60 hover:bg-white dark:bg-[#3A281C]/60 dark:hover:bg-[#3A281C]"
      }`}
    >
      <span className="shrink-0 font-bold text-brand-gold-dark dark:text-brand-gold">
        [{index}]
      </span>
      <SourceIcon source={source.source} />
      <span className="truncate">{source.title}</span>
      {source.source === "YOUTUBE" && source.startTime != null && (
        <span className="shrink-0 rounded bg-brand-gold/15 px-1 font-mono text-[10px] text-brand-gold-dark dark:text-brand-gold">
          {formatTimestamp(source.startTime)}
        </span>
      )}
      <ExternalLink className="h-3 w-3 shrink-0 opacity-40 transition-opacity group-hover:opacity-100" />
    </a>
  );
}

const SOURCE_ORDER: Record<string, number> = { YOUTUBE: 0, NAVER_CAFE: 1 };
const SOURCE_LABEL: Record<string, string> = {
  YOUTUBE: "유튜브 설교",
  NAVER_CAFE: "네이버 카페",
};

interface IndexedSource {
  source: OzicSource;
  index: number;
}

/**
 * source(유튜브 우선) → category 순으로 그룹화한다.
 * 그룹 순서만 바뀔 뿐 인용 번호는 원래 검색 순위([1]~[10])를 그대로 유지한다.
 */
function groupSources(sources: OzicSource[]) {
  const bySource = new Map<string, IndexedSource[]>();

  sources.forEach((source, i) => {
    const list = bySource.get(source.source) ?? [];
    list.push({ source, index: i + 1 });
    bySource.set(source.source, list);
  });

  const sourceGroups = [...bySource.entries()].sort(
    ([a], [b]) => (SOURCE_ORDER[a] ?? 99) - (SOURCE_ORDER[b] ?? 99),
  );

  return sourceGroups.map(([sourceType, items]) => {
    const byCategory = new Map<string, IndexedSource[]>();
    for (const item of items) {
      const key = item.source.category ?? "기타";
      const list = byCategory.get(key) ?? [];
      list.push(item);
      byCategory.set(key, list);
    }
    return {
      sourceType,
      label: SOURCE_LABEL[sourceType] ?? sourceType,
      categories: [...byCategory.entries()],
    };
  });
}

/** 답변 근거 출처 카드 목록 — 유튜브/네이버 카페, 카테고리 순으로 그룹화한다 */
export default function SourceCards({ sources }: { sources: OzicSource[] }) {
  if (sources.length === 0) return null;
  const groups = groupSources(sources);

  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-[11px] font-bold tracking-wider text-brand-navy-light/60 dark:text-brand-grey/60">
        참고 자료
      </span>
      {groups.map((group) => (
        <div key={group.sourceType} className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-brand-navy-light/45 dark:text-brand-grey/45">
            {group.label}
          </span>
          {group.categories.map(([category, items]) => (
            <div key={category} className="flex flex-col gap-1.5">
              {group.categories.length > 1 && (
                <span className="w-fit shrink-0 rounded-lg border border-brand-gold/30 bg-brand-gold/15 px-2.5 py-1 text-xs font-bold text-brand-gold-dark dark:border-brand-gold/25 dark:bg-brand-gold/15 dark:text-brand-gold">
                  {category}
                </span>
              )}
              <div className="flex flex-wrap items-center gap-1.5">
                {items.map(({ source, index }) => (
                  <SourceCardItem key={`${source.url}-${index}`} source={source} index={index} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
