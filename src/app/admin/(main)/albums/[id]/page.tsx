"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  Trash2,
  Upload,
  Star,
  ImageIcon,
  Loader2,
} from "lucide-react";
import {
  getAlbum,
  updateAlbum,
  deleteAlbum,
  uploadAlbumImage,
  deleteAlbumImage,
  updateAlbumImage,
  setAlbumThumbnail,
  toInputDate,
  AdminAlbum,
  AdminAlbumImage,
} from "@/lib/adminApi";
import { ALBUM_CATEGORIES, ALBUM_STATUSES } from "@/lib/albumCategories";

export default function AlbumEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [album, setAlbum] = useState<AdminAlbum | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 폼 상태
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState(ALBUM_CATEGORIES[0].code as string);
  const [status, setStatus] = useState("DRAFT");
  const [sortOrder, setSortOrder] = useState(0);
  const [saving, setSaving] = useState(false);

  // 이미지 상태
  const [images, setImages] = useState<AdminAlbumImage[]>([]);
  const [thumbnailId, setThumbnailId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const applyAlbum = (data: AdminAlbum) => {
    setAlbum(data);
    setTitle(data.title);
    setDate(toInputDate(data.date));
    setCategory(data.categoryCode);
    setStatus(data.status);
    setSortOrder(data.sortOrder);
    setImages(data.images);
    setThumbnailId(data.thumbnailId);
  };

  useEffect(() => {
    getAlbum(id)
      .then(applyAlbum)
      .catch((e) => setError(e?.message ?? "불러오기 실패"))
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      const updated = await updateAlbum(id, {
        title,
        date: date || undefined,
        category,
        status,
        sortOrder,
      });
      applyAlbum(updated);
      alert("저장되었습니다.");
    } catch (err) {
      alert((err as Error)?.message ?? "저장에 실패했습니다.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAlbum = async () => {
    if (!confirm("이 앨범을 삭제하시겠습니까? 모든 사진이 함께 삭제됩니다."))
      return;
    try {
      await deleteAlbum(id);
      alert("삭제되었습니다.");
      router.push("/admin/albums");
    } catch (err) {
      alert((err as Error)?.message ?? "삭제에 실패했습니다.");
    }
  };

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const created = await uploadAlbumImage(id, file);
        setImages((prev) => [...prev, created]);
      }
    } catch (err) {
      alert((err as Error)?.message ?? "업로드에 실패했습니다.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDeleteImage = async (imageId: string) => {
    if (!confirm("이 사진을 삭제하시겠습니까?")) return;
    try {
      await deleteAlbumImage(id, imageId);
      setImages((prev) => prev.filter((img) => img.id !== imageId));
      if (thumbnailId === imageId) setThumbnailId(null);
    } catch (err) {
      alert((err as Error)?.message ?? "삭제에 실패했습니다.");
    }
  };

  const handleSetThumbnail = async (imageId: string) => {
    const prev = thumbnailId;
    setThumbnailId(imageId); // 낙관적 업데이트
    try {
      await setAlbumThumbnail(id, imageId);
    } catch (err) {
      setThumbnailId(prev);
      alert((err as Error)?.message ?? "대표 이미지 설정에 실패했습니다.");
    }
  };

  const handleCaptionBlur = async (image: AdminAlbumImage, value: string) => {
    const next = value.trim();
    if (next === (image.caption ?? "")) return;
    try {
      await updateAlbumImage(id, image.id, { caption: next || null });
      setImages((prev) =>
        prev.map((img) =>
          img.id === image.id ? { ...img, caption: next || null } : img,
        ),
      );
    } catch (err) {
      alert((err as Error)?.message ?? "캡션 저장에 실패했습니다.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-gold" />
      </div>
    );
  }

  if (error || !album) {
    return (
      <div className="space-y-4">
        <Link
          href="/admin/albums"
          className="inline-flex items-center gap-1 text-sm text-brand-gold hover:underline"
        >
          <ArrowLeft size={16} /> 앨범 목록으로
        </Link>
        <div className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300 rounded-2xl px-5 py-4 text-sm">
          {error ?? "앨범을 찾을 수 없습니다."}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 상단 바 */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/admin/albums"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy-light dark:text-brand-grey hover:text-brand-gold transition-colors"
        >
          <ArrowLeft size={16} /> 앨범 목록
        </Link>
        <button
          onClick={handleDeleteAlbum}
          className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
        >
          <Trash2 size={16} /> 앨범 삭제
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 앨범 정보 폼 */}
        <form
          onSubmit={handleSave}
          data-glass className="lg:col-span-1 bg-[#FBF5E9]/80 dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-6 shadow-sm border border-brand-gold/10 space-y-4 h-fit lg:sticky lg:top-6"
        >
          <h3 className="font-bold text-brand-navy dark:text-white">앨범 정보</h3>

          <div>
            <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">
              제목
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">
              날짜
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">
              카테고리
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold dark:text-white cursor-pointer"
            >
              {ALBUM_CATEGORIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">
              상태
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold dark:text-white cursor-pointer"
            >
              {ALBUM_STATUSES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 mt-1">
              &lsquo;발행됨&rsquo; 상태만 홈페이지에 노출됩니다.
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">
              정렬 순서
            </label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold dark:text-white"
            />
            <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 mt-1">
              숫자가 작을수록 먼저 표시됩니다.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full cursor-pointer flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-gold hover:bg-[#c2a348] text-white dark:text-brand-navy text-sm font-bold rounded-xl transition-colors shadow-md shadow-brand-gold/20 disabled:opacity-60"
          >
            <Save size={16} />
            {saving ? "저장 중..." : "변경사항 저장"}
          </button>
        </form>

        {/* 이미지 관리 */}
        <section data-glass className="lg:col-span-2 bg-[#FBF5E9]/80 dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-6 shadow-sm border border-brand-gold/10 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-bold text-brand-navy dark:text-white">
              사진 관리{" "}
              <span className="text-sm font-normal text-brand-navy-light/60">
                ({images.length}장)
              </span>
            </h3>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-brand-navy dark:bg-black/40 hover:bg-brand-navy-light text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Upload size={16} />
              )}
              {uploading ? "업로드 중..." : "사진 업로드"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleUpload(e.target.files)}
            />
          </div>

          {images.length === 0 ? (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full cursor-pointer py-16 flex flex-col items-center justify-center gap-2 text-brand-navy-light/50 bg-brand-beige/30 dark:bg-black/20 rounded-2xl border border-dashed border-brand-gold/30 hover:border-brand-gold/60 transition-colors"
            >
              <ImageIcon size={36} />
              <span className="text-sm">
                사진을 업로드하세요 (여러 장 선택 가능)
              </span>
            </button>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {images.map((image) => {
                const isThumb = image.id === thumbnailId;
                return (
                  <div
                    key={image.id}
                    className={`group relative rounded-xl overflow-hidden border-2 transition-colors ${
                      isThumb
                        ? "border-brand-gold"
                        : "border-transparent hover:border-brand-gold/30"
                    }`}
                  >
                    <div className="aspect-square bg-brand-grey/20">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image.url}
                        alt={image.caption ?? ""}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {isThumb && (
                      <span className="absolute top-2 left-2 flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-gold text-white dark:text-brand-navy">
                        <Star size={10} fill="currentColor" /> 대표
                      </span>
                    )}

                    {/* 액션 오버레이 */}
                    <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      {!isThumb && (
                        <button
                          onClick={() => handleSetThumbnail(image.id)}
                          className="cursor-pointer p-1.5 bg-black/60 hover:bg-brand-gold text-white rounded-lg backdrop-blur-sm transition-colors"
                          aria-label="대표 이미지로 설정"
                          title="대표 이미지로 설정"
                        >
                          <Star size={14} />
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteImage(image.id)}
                        className="cursor-pointer p-1.5 bg-black/60 hover:bg-red-500 text-white rounded-lg backdrop-blur-sm transition-colors"
                        aria-label="사진 삭제"
                        title="사진 삭제"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <input
                      type="text"
                      defaultValue={image.caption ?? ""}
                      placeholder="캡션 입력..."
                      onBlur={(e) => handleCaptionBlur(image, e.target.value)}
                      className="w-full px-2 py-1.5 text-xs bg-white dark:bg-black/40 border-t border-brand-gold/10 focus:outline-none focus:bg-brand-beige/30 dark:text-white"
                    />
                  </div>
                );
              })}
            </div>
          )}

          <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
            별 아이콘을 눌러 대표 이미지를 지정할 수 있습니다. 캡션은 입력 후
            다른 곳을 클릭하면 자동 저장됩니다.
          </p>
        </section>
      </div>
    </div>
  );
}
