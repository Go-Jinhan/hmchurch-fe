"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Plus,
  Search,
  Trash2,
  ImageIcon,
  ArrowUpDown,
  ChevronRight,
  Loader2,
  DownloadCloud,
  ArrowRight,
} from "lucide-react";
import {
  listAlbums,
  createAlbum,
  deleteAlbum,
  crawlAlbums,
  AdminAlbum,
} from "@/lib/adminApi";
import {
  ALBUM_CATEGORIES,
  ALBUM_STATUSES,
  categoryLabel,
  statusLabel,
  STATUS_BADGE_CLASS,
} from "@/lib/albumCategories";

type SortKey = "date_desc" | "date_asc" | "title_asc" | "photos_desc";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "date_desc", label: "날짜 최신순" },
  { key: "date_asc", label: "날짜 오래된순" },
  { key: "title_asc", label: "제목 가나다순" },
  { key: "photos_desc", label: "사진 많은순" },
];

function AlbumsPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [albums, setAlbums] = useState<AdminAlbum[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 필터/검색/정렬 상태
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortKey, setSortKey] = useState<SortKey>("date_desc");

  // 새 앨범 모달 (대시보드에서 ?new=1 로 진입 시 자동 오픈)
  const [isCreateOpen, setIsCreateOpen] = useState(
    () => searchParams.get("new") === "1",
  );
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<string>(
    ALBUM_CATEGORIES[0].code,
  );
  const [newDate, setNewDate] = useState("");
  const [creating, setCreating] = useState(false);
  const [isCrawling, setIsCrawling] = useState(false);

  const handleCrawl = async () => {
    if (isCrawling) return;
    if (
      !confirm(
        "네이버 카페에서 아직 가져오지 않은 최신 앨범을 자동으로 수집·등록합니다.\n사진 수에 따라 1~수 분 걸릴 수 있습니다. 진행할까요?",
      )
    )
      return;
    setIsCrawling(true);
    try {
      const result = await crawlAlbums();
      fetchAlbums();
      if (result.added > 0) {
        alert(
          `자동 추가 완료!\n\n신규 ${result.added}개 추가 / ${result.skipped}개 건너뜀 / ${result.failed}개 실패\n\n새 앨범은 임시저장(DRAFT) 상태입니다. 앨범 관리에서 확인 후 발행하세요.`,
        );
      } else {
        alert(
          `새로 가져올 앨범이 없습니다.\n(검토 대상 ${result.totalFound}개 중 신규 0개 — 이미 모두 등록됨)`,
        );
      }
    } catch (e) {
      alert((e as Error)?.message ?? "자동 추가에 실패했습니다.");
    } finally {
      setIsCrawling(false);
    }
  };

  const fetchAlbums = () => {
    setIsLoading(true);
    listAlbums()
      .then(setAlbums)
      .catch((e) => setError(e?.message ?? "불러오기 실패"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    void Promise.resolve().then(fetchAlbums);
  }, []);

  const filtered = useMemo(() => {
    let result = albums;
    const q = query.trim().toLowerCase();
    if (q) result = result.filter((a) => a.title.toLowerCase().includes(q));
    if (categoryFilter !== "ALL")
      result = result.filter((a) => a.categoryCode === categoryFilter);
    if (statusFilter !== "ALL")
      result = result.filter((a) => a.status === statusFilter);

    const sorted = [...result];
    sorted.sort((a, b) => {
      switch (sortKey) {
        case "date_asc":
          return a.date.localeCompare(b.date);
        case "title_asc":
          return a.title.localeCompare(b.title, "ko");
        case "photos_desc":
          return (b.images?.length ?? 0) - (a.images?.length ?? 0);
        case "date_desc":
        default:
          return b.date.localeCompare(a.date);
      }
    });
    return sorted;
  }, [albums, query, categoryFilter, statusFilter, sortKey]);

  const handleDelete = async (e: React.MouseEvent, album: AdminAlbum) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm(`"${album.title}" 앨범을 삭제하시겠습니까?`)) return;
    try {
      await deleteAlbum(album.id);
      setAlbums((prev) => prev.filter((a) => a.id !== album.id));
    } catch (err) {
      alert((err as Error)?.message ?? "삭제에 실패했습니다.");
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (creating) return;
    setCreating(true);
    try {
      const created = await createAlbum({
        title: newTitle,
        category: newCategory,
        date: newDate || undefined,
        status: "DRAFT",
      });
      router.push(`/admin/albums/${created.id}`);
    } catch (err) {
      alert((err as Error)?.message ?? "생성에 실패했습니다.");
      setCreating(false);
    }
  };

  const closeCreate = () => {
    setIsCreateOpen(false);
    setNewTitle("");
    setNewDate("");
    setNewCategory(ALBUM_CATEGORIES[0].code);
    if (searchParams.get("new") === "1") router.replace("/admin/albums");
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy dark:text-brand-grey">
            앨범 관리
          </h2>
          <p className="text-sm text-brand-navy-light/70 dark:text-brand-grey/70 mt-1">
            {isLoading
              ? "불러오는 중..."
              : `총 ${albums.length}개 앨범 · ${filtered.length}개 표시`}
          </p>
        </div>
      </div>

      {/* 앨범 추가 액션 박스 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 자동 추가 (크롤링) */}
        <button
          onClick={handleCrawl}
          disabled={isCrawling}
          data-glass className="text-left cursor-pointer flex items-center gap-4 bg-[#FBF5E9]/80 dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-5 shadow-sm border border-brand-gold/10 hover:shadow-md hover:border-brand-gold/30 transition-all group disabled:opacity-70 disabled:cursor-wait"
        >
          <div className="w-11 h-11 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
            {isCrawling ? (
              <Loader2 size={22} className="animate-spin" />
            ) : (
              <DownloadCloud size={22} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-brand-navy dark:text-white">
              {isCrawling ? "수집 중..." : "자동 추가"}
            </p>
            <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
              {isCrawling
                ? "네이버 카페에서 앨범을 가져오는 중입니다."
                : "네이버 카페 최신 앨범을 자동 수집·최적화·등록합니다."}
            </p>
          </div>
          {!isCrawling && (
            <ArrowRight
              size={18}
              className="text-brand-navy-light/40 group-hover:text-brand-gold transition-colors shrink-0"
            />
          )}
        </button>

        {/* 수동 앨범 추가 */}
        <button
          onClick={() => setIsCreateOpen(true)}
          data-glass className="text-left cursor-pointer flex items-center gap-4 bg-[#FBF5E9]/80 dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-5 shadow-sm border border-brand-gold/10 hover:shadow-md hover:border-brand-gold/30 transition-all group"
        >
          <div className="w-11 h-11 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
            <Plus size={22} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-brand-navy dark:text-white">
              수동 앨범 추가
            </p>
            <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
              직접 새 앨범을 만들고 사진을 올립니다.
            </p>
          </div>
          <ArrowRight
            size={18}
            className="text-brand-navy-light/40 group-hover:text-brand-gold transition-colors shrink-0"
          />
        </button>
      </div>

      {/* 검색/필터/정렬 바 */}
      <div data-glass className="bg-[#FBF5E9]/80 dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-4 shadow-sm border border-brand-gold/10 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy-light/40"
          />
          <input
            type="text"
            placeholder="제목으로 검색..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-brand-beige/40 dark:bg-black/30 border border-brand-gold/20 rounded-xl text-sm focus:outline-none focus:border-brand-gold dark:text-white"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-brand-beige/40 dark:bg-black/30 border border-brand-gold/20 rounded-xl text-sm focus:outline-none focus:border-brand-gold dark:text-white cursor-pointer"
          >
            <option value="ALL">전체 카테고리</option>
            {ALBUM_CATEGORIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-brand-beige/40 dark:bg-black/30 border border-brand-gold/20 rounded-xl text-sm focus:outline-none focus:border-brand-gold dark:text-white cursor-pointer"
          >
            <option value="ALL">전체 상태</option>
            {ALBUM_STATUSES.map((s) => (
              <option key={s.code} value={s.code}>
                {s.label}
              </option>
            ))}
          </select>
          <div className="relative">
            <ArrowUpDown
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy-light/40 pointer-events-none"
            />
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
              className="pl-8 pr-3 py-2 bg-brand-beige/40 dark:bg-black/30 border border-brand-gold/20 rounded-xl text-sm focus:outline-none focus:border-brand-gold dark:text-white cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300 rounded-2xl px-5 py-4 text-sm">
          데이터를 불러오지 못했습니다: {error}
        </div>
      )}

      {/* 리스트 */}
      {isLoading ? (
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-gold" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-16 text-center text-brand-navy-light/50 bg-white/50 dark:bg-[#32221A]/50 rounded-2xl border border-dashed border-brand-gold/30">
          {albums.length === 0
            ? "등록된 앨범이 없습니다. 새 앨범을 추가해보세요."
            : "조건에 맞는 앨범이 없습니다."}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((album) => (
            <div
              key={album.id}
              onClick={() => router.push(`/admin/albums/${album.id}`)}
              data-glass className="group cursor-pointer flex items-center gap-4 bg-[#FBF5E9]/80 dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-3 sm:p-4 shadow-sm border border-brand-gold/10 hover:shadow-md hover:border-brand-gold/30 transition-all"
            >
              {/* 정보 영역 */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-gold/10 text-brand-gold">
                    {categoryLabel(album.categoryCode)}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      STATUS_BADGE_CLASS[album.status] ?? ""
                    }`}
                  >
                    {statusLabel(album.status)}
                  </span>
                </div>
                <h3 className="text-base font-bold text-brand-navy dark:text-white truncate group-hover:text-brand-gold transition-colors">
                  {album.title}
                </h3>
                <div className="mt-1 flex items-center gap-3 text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
                  <span>{album.date || "날짜 없음"}</span>
                  <span className="flex items-center gap-1">
                    <ImageIcon size={12} />
                    {album.images?.length ?? 0}장
                  </span>
                </div>
              </div>

              {/* 삭제 버튼 */}
              <button
                onClick={(e) => handleDelete(e, album)}
                className="cursor-pointer p-2 text-brand-navy-light/50 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors shrink-0"
                aria-label="삭제"
              >
                <Trash2 size={16} />
              </button>

              {/* 대표 이미지 (우측 끝) */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-brand-grey/20 shrink-0 flex items-center justify-center">
                {album.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={album.thumbnail}
                    alt={album.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon size={28} className="text-brand-navy-light/30" />
                )}
              </div>

              <ChevronRight
                size={18}
                className="text-brand-navy-light/30 group-hover:text-brand-gold transition-colors shrink-0 hidden sm:block"
              />
            </div>
          ))}
        </div>
      )}

      {/* 새 앨범 모달 */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div data-glass className="bg-[#FBF5E9]/80 dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-brand-gold/20">
            <div className="px-6 py-4 border-b border-brand-gold/10 bg-brand-beige/30 dark:bg-black/20 flex justify-between items-center">
              <h3 className="text-lg font-bold text-brand-navy dark:text-white">
                새 앨범 추가
              </h3>
              <button
                onClick={closeCreate}
                className="text-brand-navy-light hover:text-brand-navy dark:text-brand-grey dark:hover:text-white cursor-pointer p-1 text-xl leading-none"
              >
                &times;
              </button>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">
                  앨범 제목
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">
                  날짜
                </label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">
                  카테고리
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold dark:text-white cursor-pointer"
                >
                  {ALBUM_CATEGORIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
                생성 후 수정 페이지에서 사진을 업로드하고 발행할 수 있습니다.
              </p>
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeCreate}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-brand-navy-light bg-brand-grey/20 hover:bg-brand-grey/40 dark:text-brand-grey dark:bg-white/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-white dark:text-brand-navy bg-brand-gold hover:bg-[#c2a348] transition-colors shadow-md shadow-brand-gold/20 cursor-pointer disabled:opacity-60"
                >
                  {creating ? "생성 중..." : "생성하고 편집"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AlbumsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-gold" />
        </div>
      }
    >
      <AlbumsPageInner />
    </Suspense>
  );
}
