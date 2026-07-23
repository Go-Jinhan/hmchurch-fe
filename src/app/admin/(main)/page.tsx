"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Images,
  ImageIcon,
  CheckCircle2,
  FileEdit,
  Plus,
  ArrowRight,
  BarChart3,
  Users,
  MessageSquare,
  CalendarDays,
  DownloadCloud,
  Loader2,
  Globe2,
  ServerCog,
  MonitorSmartphone,
  Database,
  Cloud,
  BookOpen,
} from "lucide-react";
import { listAlbums, crawlAlbums, listUsers, AdminAlbum, AdminUser } from "@/lib/adminApi";
import { GEMINI_NOTEBOOKS_DATA } from "@/lib/geminiNotebooksData";
import {
  ALBUM_CATEGORIES,
  categoryLabel,
  statusLabel,
  STATUS_BADGE_CLASS,
} from "@/lib/albumCategories";

export default function AdminDashboardPage() {
  const [albums, setAlbums] = useState<AdminAlbum[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCrawling, setIsCrawling] = useState(false);

  // 사용자 데이터 상태
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [usersError, setUsersError] = useState<string | null>(null);

  useEffect(() => {
    // 앨범 로드
    listAlbums()
      .then(setAlbums)
      .catch((e) => setError(e?.message ?? "불러오기 실패"))
      .finally(() => setIsLoading(false));

    // 유저 로드
    listUsers()
      .then(setUsers)
      .catch((e) => setUsersError(e?.message ?? "유저 정보 불러오기 실패"))
      .finally(() => setIsLoadingUsers(false));
  }, []);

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
      const refreshed = await listAlbums();
      setAlbums(refreshed);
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

  // 앨범 통계
  const stats = useMemo(() => {
    const total = albums.length;
    const published = albums.filter((a) => a.status === "PUBLISHED").length;
    const draft = albums.filter((a) => a.status === "DRAFT").length;
    const hidden = albums.filter((a) => a.status === "HIDDEN").length;
    const photos = albums.reduce((sum, a) => sum + (a.images?.length ?? 0), 0);
    return { total, published, draft, hidden, photos };
  }, [albums]);

  // 유저 통계
  const userStats = useMemo(() => {
    const total = users.length;
    const active = users.filter((u) => u.accountStatus === "ACTIVE").length;
    const registered = users.filter((u) => u.churchPosition === "REGISTERED_MEMBER").length;
    const newcomer = users.filter((u) => u.churchPosition === "NEWCOMER").length;
    return { total, active, registered, newcomer };
  }, [users]);

  // 최근 추가된 앨범
  const recentAlbums = useMemo(
    () =>
      [...albums]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
        .slice(0, 5),
    [albums],
  );

  // 최근 가입 사용자
  const recentUsers = useMemo(
    () =>
      [...users]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
        .slice(0, 5),
    [users],
  );

  // 카테고리별 앨범 분포
  const categoryCounts = useMemo(() => {
    const counts = ALBUM_CATEGORIES.map((c) => ({
      ...c,
      count: albums.filter((a) => a.categoryCode === c.code).length,
    })).filter((c) => c.count > 0);
    const max = Math.max(1, ...counts.map((c) => c.count));
    return { counts, max };
  }, [albums]);

  const kpis = [
    {
      label: "전체 앨범",
      value: stats.total,
      icon: Images,
      accent: "text-brand-gold",
    },
    {
      label: "발행됨",
      value: stats.published,
      icon: CheckCircle2,
      accent: "text-brand-green dark:text-green-400",
    },
    {
      label: "임시저장",
      value: stats.draft,
      icon: FileEdit,
      accent: "text-amber-500",
    },
    {
      label: "전체 사진",
      value: stats.photos,
      icon: ImageIcon,
      accent: "text-brand-navy-light dark:text-brand-grey",
    },
  ];

  const userKpis = [
    {
      label: "전체 회원",
      value: userStats.total,
      icon: Users,
      accent: "text-brand-gold",
    },
    {
      label: "활성 회원",
      value: userStats.active,
      icon: CheckCircle2,
      accent: "text-brand-green dark:text-green-400",
    },
    {
      label: "등록교인",
      value: userStats.registered,
      icon: MessageSquare,
      accent: "text-violet-500",
    },
    {
      label: "새신자",
      value: userStats.newcomer,
      icon: Plus,
      accent: "text-amber-500",
    },
  ];

  const infrastructureItems = [
    {
      label: "도메인",
      name: "reformedchurch.or.kr",
      provider: "Hosting.kr",
      description: "홈페이지 주소 구매 및 DNS 연결 관리",
      badge: "구매 완료",
      icon: Globe2,
      accent: "text-amber-700 dark:text-amber-300",
      surface: "border-amber-300 dark:border-amber-800/70",
      iconSurface: "bg-amber-100 dark:bg-amber-900/40",
    },
    {
      label: "검색 등록",
      name: "네이버",
      provider: "홈페이지 등록",
      description: "네이버 검색 노출을 위한 사이트 등록 완료",
      badge: "등록 완료",
      icon: CheckCircle2,
      accent: "text-green-600 dark:text-green-400",
      surface: "border-green-300 dark:border-green-800/70",
      iconSurface: "bg-green-100 dark:bg-green-900/40",
    },
    {
      label: "백엔드",
      name: "Railway",
      provider: "hmchurch-be.up.railway.app",
      description: "관리 기능과 데이터 처리를 담당하는 서버",
      badge: "유료 티어",
      icon: ServerCog,
      accent: "text-sky-600 dark:text-sky-300",
      surface: "border-sky-300 dark:border-sky-800/70",
      iconSurface: "bg-sky-100 dark:bg-sky-900/40",
    },
    {
      label: "프론트엔드",
      name: "Vercel",
      provider: "Next.js 배포",
      description: "교인들이 보는 홈페이지 화면 배포",
      badge: "무료 티어",
      icon: MonitorSmartphone,
      accent: "text-violet-600 dark:text-violet-300",
      surface: "border-violet-300 dark:border-violet-800/70",
      iconSurface: "bg-violet-100 dark:bg-violet-900/40",
    },
    {
      label: "데이터베이스",
      name: "PostgreSQL",
      provider: "Supabase",
      description: "앨범, 관리자 데이터 등 주요 정보 저장",
      badge: "무료 티어",
      icon: Database,
      accent: "text-emerald-600 dark:text-emerald-300",
      surface: "border-emerald-300 dark:border-emerald-800/70",
      iconSurface: "bg-emerald-100 dark:bg-emerald-900/40",
    },
    {
      label: "스토리지",
      name: "Cloudflare",
      provider: "파일/이미지 보관",
      description: "홈페이지에서 사용하는 파일과 이미지 저장",
      badge: "무료 티어",
      icon: Cloud,
      accent: "text-orange-500",
      surface: "border-orange-300 dark:border-orange-800/70",
      iconSurface: "bg-orange-100 dark:bg-orange-900/40",
    },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h2 className="text-2xl font-bold text-brand-navy dark:text-brand-grey">
          대시보드
        </h2>
        <p className="text-sm text-brand-navy-light/70 dark:text-brand-grey/70 mt-1">
          한마음개혁교회 홈페이지 콘텐츠 및 사용자 현황을 한눈에 확인하세요.
        </p>
      </header>

      {/* 1. 사용자 및 교인 현황 섹션 (상단) */}
      <section className="space-y-5">
        <div className="border-b border-brand-gold/10 pb-2">
          <h3 className="text-lg font-bold text-brand-navy dark:text-brand-gold flex items-center gap-2">
            <Users size={20} />
            사용자 및 교인 현황
          </h3>
          <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 mt-0.5">
            가입한 유저 현황 및 최근 가입자를 확인합니다.
          </p>
        </div>

        {usersError && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300 rounded-2xl px-5 py-4 text-sm">
            유저 데이터를 불러오지 못했습니다: {usersError}
          </div>
        )}

        {/* 유저 KPI 카드 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {userKpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="bg-white dark:bg-[#32221A] rounded-2xl p-5 shadow-sm border border-brand-gold/10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-brand-navy-light/70 dark:text-brand-grey/70">
                    {kpi.label}
                  </span>
                  <Icon size={20} className={kpi.accent} />
                </div>
                <div className="mt-3 text-3xl font-bold text-brand-navy dark:text-white">
                  {isLoadingUsers ? "—" : kpi.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* 최근 가입 사용자 리스트 */}
        <div className="bg-white dark:bg-[#32221A] rounded-2xl p-6 shadow-sm border border-brand-gold/10">
          <div className="flex items-center justify-between mb-5">
            <h4 className="font-bold text-brand-navy dark:text-white flex items-center gap-2">
              <CalendarDays size={18} className="text-brand-gold" />
              최근 가입 사용자
            </h4>
            <Link
              href="/admin/users"
              className="text-xs font-semibold text-brand-gold hover:underline flex items-center gap-1"
            >
              사용자 관리로 이동 <ArrowRight size={12} />
            </Link>
          </div>

          {isLoadingUsers ? (
            <p className="text-sm text-brand-navy-light/50">불러오는 중...</p>
          ) : recentUsers.length === 0 ? (
            <p className="text-sm text-brand-navy-light/50">가입한 유저가 없습니다.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-brand-gold/10 text-brand-navy-light/70 dark:text-brand-grey/70 font-semibold">
                    <th className="py-2.5">이름 (닉네임)</th>
                    <th className="py-2.5">이메일</th>
                    <th className="py-2.5">가입일</th>
                    <th className="py-2.5 text-right">계정 상태</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gold/5">
                  {recentUsers.map((u) => (
                    <tr key={u.id} className="text-brand-navy dark:text-brand-grey">
                      <td className="py-3 font-semibold">
                        {u.name || "—"} ({u.nickname || "—"})
                      </td>
                      <td className="py-3 text-brand-navy-light/80 dark:text-brand-grey/80">
                        {u.email || "—"}
                      </td>
                      <td className="py-3 text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
                        {new Date(u.createdAt).toLocaleDateString("ko-KR", {
                          year: "numeric",
                          month: "2-digit",
                          day: "2-digit",
                        })}
                      </td>
                      <td className="py-3 text-right">
                        <span
                          className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full ${
                            u.accountStatus === "ACTIVE"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          }`}
                        >
                          {u.accountStatus === "ACTIVE" ? "활성" : "정지/비활성"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* 2. 앨범 및 콘텐츠 현황 섹션 (하단) */}
      <section className="space-y-6">
        <div className="border-b border-brand-gold/10 pb-2">
          <h3 className="text-lg font-bold text-brand-navy dark:text-brand-gold flex items-center gap-2">
            <Images size={20} />
            앨범 및 콘텐츠 현황
          </h3>
          <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 mt-0.5">
            등록된 사진 앨범 및 카테고리별 현황을 분석합니다.
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300 rounded-2xl px-5 py-4 text-sm">
            앨범 데이터를 불러오지 못했습니다: {error}
          </div>
        )}

        {/* 앨범 KPI 카드 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="bg-white dark:bg-[#32221A] rounded-2xl p-5 shadow-sm border border-brand-gold/10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-brand-navy-light/70 dark:text-brand-grey/70">
                    {kpi.label}
                  </span>
                  <Icon size={20} className={kpi.accent} />
                </div>
                <div className="mt-3 text-3xl font-bold text-brand-navy dark:text-white">
                  {isLoading ? "—" : kpi.value}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 카테고리 분포 */}
          <section className="bg-white dark:bg-[#32221A] rounded-2xl p-6 shadow-sm border border-brand-gold/10">
            <div className="flex items-center gap-2 mb-5">
              <BarChart3 size={18} className="text-brand-gold" />
              <h3 className="font-bold text-brand-navy dark:text-white">
                카테고리별 앨범 분포
              </h3>
            </div>
            {isLoading ? (
              <p className="text-sm text-brand-navy-light/50">불러오는 중...</p>
            ) : categoryCounts.counts.length === 0 ? (
              <p className="text-sm text-brand-navy-light/50">앨범이 없습니다.</p>
            ) : (
              <div className="space-y-3">
                {categoryCounts.counts.map((c) => (
                  <div key={c.code}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-brand-navy dark:text-brand-grey">
                        {c.label}
                      </span>
                      <span className="text-brand-navy-light/70 dark:text-brand-grey/70 font-semibold">
                        {c.count}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-brand-grey/20 dark:bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-gold transition-all"
                        style={{
                          width: `${(c.count / categoryCounts.max) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Gemini Notebook 현황 요약 섹션 */}
          <section className="bg-white dark:bg-[#32221A] rounded-2xl p-5 sm:p-6 shadow-sm border border-brand-gold/15 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-gold/10 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-bold text-brand-gold uppercase tracking-wider">
                    AI Knowledge Status
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300">
                    총 6개 노트북
                  </span>
                </div>
                <h3 className="text-lg font-bold text-brand-navy dark:text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-brand-gold" />
                  Gemini Notebook 현황 요약
                </h3>
              </div>
              
              <Link
                href="/admin/notebooks"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-gold hover:text-brand-navy dark:hover:text-white transition-colors"
              >
                <span>Gemini Notebook 관리 페이지로 이동</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 대시보드 하이라이트 요약 뷰 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 가장 최근 업데이트 박스 */}
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 block mb-1">
                    마지막 데이터 업데이트 날짜
                  </span>
                  <div className="text-2xl font-black text-brand-navy dark:text-white font-mono">
                    2026.07.22
                  </div>
                  <p className="text-xs text-brand-navy-light/75 dark:text-brand-grey/75 mt-1">
                    최신 학습: <span className="font-semibold text-brand-gold">조직신학</span> (학습 문서 39개)
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-amber-500/20 text-[11px] text-amber-800 dark:text-amber-200 font-medium">
                  구글 드라이브 통합 아카이브 연동 중
                </div>
              </div>

              {/* 등록된 Gemini Notebook 요약 리스트 */}
              <div className="md:col-span-2 p-4 rounded-xl bg-brand-beige/40 dark:bg-[#1C120D]/35 border border-brand-gold/15 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-brand-navy dark:text-white block mb-2">
                    운영 중인 Gemini Notebook 목록 ({GEMINI_NOTEBOOKS_DATA.length}개)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {GEMINI_NOTEBOOKS_DATA.map((nb) => (
                      <span
                        key={nb.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-[#2A1B12] border border-brand-gold/20 text-xs font-semibold text-brand-navy dark:text-brand-grey shadow-2xs"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>{nb.title}</span>
                        <span className="text-[10px] text-brand-gold font-mono">({nb.lastUpdated})</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-brand-gold/10 flex items-center justify-between text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
                  <span>학습 자료 원본 구글 드라이브 아카이브 연동</span>
                  <Link
                    href="/admin/notebooks"
                    className="text-brand-gold hover:underline font-bold text-[11px]"
                  >
                    관리 페이지에서 드라이브 링크 & 개별 바로가기 확인 →
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 최근 앨범 */}
          <section className="bg-white dark:bg-[#32221A] rounded-2xl p-6 shadow-sm border border-brand-gold/10">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-brand-gold" />
                <h3 className="font-bold text-brand-navy dark:text-white">
                  최근 추가된 앨범
                </h3>
              </div>
              <Link
                href="/admin/albums"
                className="text-xs font-semibold text-brand-gold hover:underline flex items-center gap-1"
              >
                전체보기 <ArrowRight size={12} />
              </Link>
            </div>
            {isLoading ? (
              <p className="text-sm text-brand-navy-light/50">불러오는 중...</p>
            ) : recentAlbums.length === 0 ? (
              <p className="text-sm text-brand-navy-light/50">앨범이 없습니다.</p>
            ) : (
              <ul className="divide-y divide-brand-gold/10">
                {recentAlbums.map((album) => (
                  <li key={album.id}>
                    <Link
                      href={`/admin/albums/${album.id}`}
                      className="flex items-center gap-3 py-3 group"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-brand-grey/20 shrink-0 flex items-center justify-center">
                        {album.thumbnail ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={album.thumbnail}
                            alt={album.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon
                            size={18}
                            className="text-brand-navy-light/30"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-brand-navy dark:text-white truncate group-hover:text-brand-gold transition-colors">
                          {album.title}
                        </p>
                        <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
                          {categoryLabel(album.categoryCode)} · {album.date}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          STATUS_BADGE_CLASS[album.status] ?? ""
                        }`}
                      >
                        {statusLabel(album.status)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* 빠른 작업 */}
        <section className="space-y-4">
          <h3 className="font-bold text-brand-navy dark:text-white mb-1">
            빠른 작업
          </h3>
          
          <div className="bg-white dark:bg-[#32221A] rounded-2xl p-5 shadow-sm border border-brand-gold/10">
            <div className="flex items-center justify-between mb-4 border-b border-brand-gold/10 pb-3">
              <div>
                <h4 className="font-bold text-brand-navy dark:text-white flex items-center gap-2">
                  <Images size={18} className="text-brand-gold" />
                  앨범 관리 기능
                </h4>
                <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 mt-0.5">
                  앨범 페이지로 이동하지 않고 대시보드에서 빠르게 앨범을 추가할 수 있습니다.
                </p>
              </div>
              <Link
                href="/admin/albums"
                className="text-xs font-semibold text-brand-gold hover:underline flex items-center gap-1 shrink-0"
              >
                앨범 관리로 이동 <ArrowRight size={12} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 자동 추가 (크롤링) */}
              <button
                onClick={handleCrawl}
                disabled={isCrawling}
                className="text-left cursor-pointer flex items-center gap-4 bg-brand-beige/30 dark:bg-black/20 rounded-xl p-4 border border-brand-gold/10 hover:border-brand-gold/30 hover:bg-brand-beige/50 dark:hover:bg-black/30 transition-all group disabled:opacity-70 disabled:cursor-wait"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                  {isCrawling ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <DownloadCloud size={20} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-brand-navy dark:text-white">
                    {isCrawling ? "수집 중..." : "자동 추가"}
                  </p>
                  <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 mt-0.5">
                    {isCrawling
                      ? "네이버 카페에서 앨범을 가져오는 중입니다."
                      : "네이버 카페 최신 앨범을 자동 수집·최적화·등록합니다."}
                  </p>
                </div>
                {!isCrawling && (
                  <ArrowRight
                    size={16}
                    className="text-brand-navy-light/40 group-hover:text-brand-gold transition-colors shrink-0"
                  />
                )}
              </button>

              {/* 수동 앨범 추가 */}
              <Link
                href="/admin/albums?new=1"
                className="flex items-center gap-4 bg-brand-beige/30 dark:bg-black/20 rounded-xl p-4 border border-brand-gold/10 hover:border-brand-gold/30 hover:bg-brand-beige/50 dark:hover:bg-black/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                  <Plus size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-brand-navy dark:text-white">
                    수동 앨범 추가
                  </p>
                  <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 mt-0.5">
                    직접 새 앨범을 만들고 사진을 올립니다.
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="text-brand-navy-light/40 group-hover:text-brand-gold transition-colors shrink-0"
                />
              </Link>
            </div>
          </div>
        </section>
      </section>

      {/* 3. 홈페이지 운영 인프라 섹션 (가장 하단) */}
      <section className="bg-white dark:bg-[#32221A] rounded-2xl p-5 sm:p-6 shadow-sm border border-brand-gold/10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
          <div>
            <p className="text-xs font-semibold text-brand-gold">
              홈페이지 운영 인프라
            </p>
            <h3 className="mt-1 text-lg font-bold text-brand-navy dark:text-white">
              한눈에 보는 현재 기술 구성
            </h3>
          </div>
          <p className="text-xs sm:text-right text-brand-navy-light/60 dark:text-brand-grey/60">
            각 서비스가 맡는 역할과 플랜/티어 상태를 간단히 정리했습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {infrastructureItems.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.label}
                className={`rounded-xl border bg-brand-beige/40 dark:bg-[#1C120D]/35 p-4 ${item.surface}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconSurface}`}
                    >
                      <Icon size={20} className={item.accent} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-brand-navy-light/60 dark:text-brand-grey/60">
                        {item.label}
                      </p>
                      <h4 className="font-bold text-brand-navy dark:text-white truncate">
                        {item.name}
                      </h4>
                    </div>
                  </div>
                  <span
                    className="shrink-0 rounded-full border border-brand-gold/20 bg-white/60 px-2.5 py-1 text-[11px] font-semibold text-brand-navy-light dark:border-brand-gold/20 dark:bg-white/5 dark:text-brand-grey"
                  >
                    {item.badge}
                  </span>
                </div>

                <p className="mt-4 text-xs font-semibold text-brand-navy-light/60 dark:text-brand-grey/60">
                  {item.provider}
                </p>
                <p className="mt-1 text-sm leading-6 text-brand-navy dark:text-brand-grey">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
