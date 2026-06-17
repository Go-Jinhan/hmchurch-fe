// 앨범 카테고리/상태 공통 정의 (백엔드 AlbumCategory enum과 일치)

export const ALBUM_CATEGORIES = [
  { code: "FOOD_SHARING", label: "음식나눔" },
  { code: "EVENT", label: "행사" },
  { code: "FELLOWSHIP", label: "친교" },
  { code: "RETREAT", label: "수련회" },
  { code: "WORSHIP", label: "예배" },
  { code: "REGISTRATION", label: "등록식" },
  { code: "COMMUNION", label: "성찬식" },
  { code: "DOCTRINE_STUDY", label: "교리공부" },
  { code: "CHURCH_NEWS", label: "교회 소식" },
] as const;

export type AlbumCategoryCode = (typeof ALBUM_CATEGORIES)[number]["code"];

export const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(
  ALBUM_CATEGORIES.map((c) => [c.code, c.label]),
);

export function categoryLabel(code: string): string {
  return CATEGORY_LABEL[code] ?? code;
}

export type AlbumStatus = "DRAFT" | "PUBLISHED" | "HIDDEN";

export const ALBUM_STATUSES: { code: AlbumStatus; label: string }[] = [
  { code: "PUBLISHED", label: "발행됨" },
  { code: "DRAFT", label: "임시저장" },
  { code: "HIDDEN", label: "숨김" },
];

export const STATUS_LABEL: Record<string, string> = Object.fromEntries(
  ALBUM_STATUSES.map((s) => [s.code, s.label]),
);

export function statusLabel(code: string): string {
  return STATUS_LABEL[code] ?? code;
}

// 상태별 배지 색상 (Tailwind 클래스)
export const STATUS_BADGE_CLASS: Record<string, string> = {
  PUBLISHED:
    "bg-brand-green/10 text-brand-green dark:bg-brand-green-light/20 dark:text-green-300",
  DRAFT: "bg-amber-500/10 text-amber-600 dark:bg-amber-400/20 dark:text-amber-300",
  HIDDEN: "bg-brand-grey/20 text-brand-navy-light dark:bg-white/10 dark:text-brand-grey",
};
