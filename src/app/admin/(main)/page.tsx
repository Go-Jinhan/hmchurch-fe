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
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [isCrawling, setIsCrawling] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usersError, setUsersError] = useState<string | null>(null);
  const [crawlMessage, setCrawlMessage] = useState<string | null>(null);

  const fetchAlbums = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await listAlbums();
      setAlbums(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "알 수 없는 오류";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    setIsLoadingUsers(true);
    setUsersError(null);
    try {
      const data = await listUsers();
      setUsers(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "알 수 없는 오류";
      setUsersError(message);
    } finally {
      setIsLoadingUsers(false);
    }
  };

  /* eslint-disable react-hooks/set-state-in-effect -- 마운트 시 목록을 불러오는 표준 fetch-on-mount 패턴 */
  useEffect(() => {
    fetchAlbums();
    fetchUsers();
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const handleCrawl = async () => {
    if (
      !confirm(
        "네이버 카페 '교회소식' 카테고리에서 앨범을 수동으로 수집합니다.\n진행하시겠습니까?"
      )
    ) {
      return;
    }
    setIsCrawling(true);
    setCrawlMessage(null);
    try {
      const result = await crawlAlbums();
      setCrawlMessage(
        `카페 앨범 수집 완료: 추가 ${result.added}개, 스킵 ${result.skipped}개 (총 ${result.totalFound}개 발견)`
      );
      await fetchAlbums();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "크롤링 실패";
      alert(`수집 오류: ${message}`);
    } finally {
      setIsCrawling(false);
    }
  };

  const stats = useMemo(() => {
    const total = albums.length;
    const published = albums.filter((a) => a.status === "PUBLISHED").length;
    const draft = albums.filter((a) => a.status === "DRAFT").length;
    const photos = albums.reduce((acc, a) => acc + (a.images?.length || 0), 0);

    return { total, published, draft, photos };
  }, [albums]);

  const userStats = useMemo(() => {
    const total = users.length;
    const active = users.filter((u) => u.accountStatus === "ACTIVE").length;
    const registered = users.filter((u) => u.churchMemberStatus).length;
    const newCount = users.filter((u) => {
      const created = new Date(u.createdAt);
      const now = new Date();
      const diffDays = (now.getTime() - created.getTime()) / (1000 * 3600 * 24);
      return diffDays <= 30;
    }).length;

    return { total, active, registered, newCount };
  }, [users]);

  const categoryCounts = useMemo(() => {
    const countsMap = new Map<string, number>();

    albums.forEach((a) => {
      if (a.categoryCode) {
        countsMap.set(a.categoryCode, (countsMap.get(a.categoryCode) || 0) + 1);
      }
      if (a.category) {
        countsMap.set(a.category, (countsMap.get(a.category) || 0) + 1);
      }
    });

    const counts = ALBUM_CATEGORIES.map((c) => {
      const cnt = (countsMap.get(c.code) || 0) + (countsMap.get(c.label) || 0);
      return {
        code: c.code,
        label: c.label,
        count: cnt,
      };
    }).filter((c) => c.count > 0);

    const max = Math.max(...counts.map((c) => c.count), 1);
    return { counts, max };
  }, [albums]);

  const recentAlbums = useMemo(() => {
    return [...albums].slice(0, 5);
  }, [albums]);

  const recentUsers = useMemo(() => {
    return [...users]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }, [users]);

  const albumKpis = [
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
      icon: CheckCircle2,
      accent: "text-blue-500",
    },
    {
      label: "최근 30일 신규",
      value: userStats.newCount,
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
      name: "Supabase Storage",
      provider: "이미지 파일 저장소",
      description: "교회 앨범에 업로드된 사진 저장 공간",
      badge: "무료 티어",
      icon: Cloud,
      accent: "text-indigo-600 dark:text-indigo-300",
      surface: "border-indigo-300 dark:border-indigo-800/70",
      iconSurface: "bg-indigo-100 dark:bg-indigo-900/40",
    },
  ];

  return (
    <div className="space-y-8">
      {/* 대시보드 헤더 Banner */}
      <header>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-navy dark:text-white">
          대시보드
        </h1>
        <p className="text-sm text-brand-navy-light/70 dark:text-brand-grey/70 mt-1">
          한마음개혁교회 홈페이지 콘텐츠 및 사용자 현황을 한눈에 확인하세요.
        </p>
      </header>

      {/* 1. 사용자 및 교인 현황 섹션 (상단 핵심 가시성 박스) */}
      <section data-glass className="relative overflow-hidden rounded-3xl border-2 border-brand-gold/40 dark:border-brand-gold/55 bg-gradient-to-br from-white/80 via-[#FAF7F2]/75 to-amber-50/30 dark:from-[#38261B]/85 dark:via-[#2F1F16]/85 dark:to-[#261811]/85 backdrop-blur-xl backdrop-saturate-150 p-6 sm:p-7 shadow-md space-y-6">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-gold via-amber-400 to-brand-gold-dark" />

        <div className="border-b border-brand-gold/55 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-brand-gold/20 text-brand-gold dark:text-brand-gold mb-1.5">
              <Users size={13} />
              <span>CORE STATS</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-brand-navy dark:text-white flex items-center gap-2">
              사용자 및 교인 현황
            </h3>
            <p className="text-xs text-brand-navy-light/75 dark:text-brand-grey/80 mt-0.5 font-medium">
              홈페이지 전체 가입 유저 현황 및 최근 신규 가입자를 집중 관리합니다.
            </p>
          </div>
          
          <Link
            href="/admin/users"
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-gold hover:underline self-start sm:self-center"
          >
            <span>전체 회원 관리</span>
            <ArrowRight size={13} />
          </Link>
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
                data-glass className="bg-[#F1E4D3] dark:bg-[#1E130D]/60 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-5 shadow-xs border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-sm font-medium text-brand-navy-light/70 dark:text-brand-grey/70">
                    {kpi.label}
                  </span>
                  <Icon size={20} className={kpi.accent} />
                </div>
                <div className="mt-3 text-3xl font-black text-brand-navy dark:text-white">
                  {isLoadingUsers ? "—" : kpi.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* 최근 가입 사용자 리스트 */}
        <div data-glass className="bg-[#F1E4D3] dark:bg-[#1E130D]/60 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-6 shadow-xs border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
            <h4 className="font-bold text-brand-navy dark:text-white flex items-center gap-2">
              <CalendarDays size={18} className="text-brand-gold shrink-0" />
              최근 가입 사용자
            </h4>
            <Link
              href="/admin/users"
              className="text-xs font-semibold text-brand-gold hover:underline flex items-center gap-1 self-start sm:self-auto"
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
              <table className="w-full min-w-[500px] text-left border-collapse text-sm whitespace-nowrap">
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

      {/* 2. 앨범 현황 섹션 */}
      <section className="space-y-5">
        <div className="border-b border-brand-gold/10 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-brand-navy dark:text-brand-gold flex items-center gap-2">
              <Images size={20} className="shrink-0" />
              앨범 현황
            </h3>
            <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 mt-0.5">
              등록된 사진 앨범 및 카테고리별 현황을 분석합니다.
            </p>
          </div>
          <Link
            href="/admin/albums"
            className="text-xs font-semibold text-brand-gold hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            앨범 관리로 이동 <ArrowRight size={12} />
          </Link>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300 rounded-2xl px-5 py-4 text-sm">
            앨범 데이터를 불러오지 못했습니다: {error}
          </div>
        )}

        {/* 앨범 KPI 카드 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {albumKpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                data-glass className="bg-[#F1E4D3] dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-5 shadow-sm border border-brand-gold/35"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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

        {/* 카테고리 분포 + 최근 앨범 그리드 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 카테고리 분포 */}
          <section data-glass className="bg-[#F1E4D3] dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-6 shadow-sm border border-brand-gold/35">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <BarChart3 size={18} className="text-brand-gold" />
                <h3 className="font-bold text-brand-navy dark:text-white">
                  카테고리별 앨범 분포
                </h3>
              </div>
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

          {/* 최근 앨범 */}
          <section data-glass className="bg-[#F1E4D3] dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-6 shadow-sm border border-brand-gold/35">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-brand-gold shrink-0" />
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
                  <li
                    key={album.id}
                    className="py-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-brand-navy dark:text-white truncate">
                        {album.title}
                      </p>
                      <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60">
                        {categoryLabel(album.category)} • {album.date || "날짜 미정"}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-bold shrink-0 ${
                        STATUS_BADGE_CLASS[album.status] || ""
                      }`}
                    >
                      {statusLabel(album.status)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* 빠른 작업 및 수동 작업 */}
        <section className="space-y-4 pt-2">
          <div data-glass className="bg-[#F1E4D3] dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-5 shadow-sm border border-brand-gold/35">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-brand-gold/10 pb-3">
              <div>
                <h4 className="font-bold text-brand-navy dark:text-white flex items-center gap-2">
                  <Images size={18} className="text-brand-gold" />
                  앨범 관리 기능
                </h4>
                <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 mt-0.5">
                  새 앨범을 직접 등록하거나 네이버 카페 앨범을 최신 상태로 수집합니다.
                </p>
              </div>
            </div>

            {crawlMessage && (
              <div className="mb-4 bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-300 rounded-xl px-4 py-2.5 text-xs font-semibold">
                {crawlMessage}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/admin/albums/new"
                className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-gold hover:bg-brand-gold-dark text-white dark:text-[#2C1D13] font-bold text-xs sm:text-sm transition-all shadow-sm"
              >
                <Plus size={16} />
                새 앨범 작성
              </Link>
              <button
                onClick={handleCrawl}
                disabled={isCrawling}
                className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-brand-gold/55 bg-brand-beige/50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 text-brand-navy dark:text-brand-grey font-semibold text-xs sm:text-sm transition-all disabled:opacity-50"
              >
                {isCrawling ? (
                  <Loader2 size={16} className="animate-spin text-brand-gold" />
                ) : (
                  <DownloadCloud size={16} className="text-brand-gold" />
                )}
                <span>{isCrawling ? "카페 수집 중..." : "카페 앨범 수동 수집"}</span>
              </button>
            </div>
          </div>
        </section>
      </section>

      {/* 3. Gemini Notebook 현황 요약 섹션 */}
      <section className="space-y-5">
        <div className="border-b border-brand-gold/10 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-brand-navy dark:text-brand-gold flex items-center gap-2">
              <BookOpen size={20} className="shrink-0" />
              Gemini Notebook 현황 요약
            </h3>
            <p className="text-xs text-brand-navy-light/60 dark:text-brand-grey/60 mt-0.5">
              AI 서재 학습 데이터 및 6개 노트북 운용 상태를 확인합니다.
            </p>
          </div>
          <Link
            href="/admin/notebooks"
            className="text-xs font-semibold text-brand-gold hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            Gemini Notebook 관리로 이동 <ArrowRight size={12} />
          </Link>
        </div>

        {/* 대시보드 하이라이트 요약 뷰 (독립 카드 그리드) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 가장 최근 업데이트 박스 */}
          <div data-glass className="bg-[#F1E4D3] dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-5 shadow-sm border border-brand-gold/35 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-brand-gold uppercase tracking-wider block mb-1">
                마지막 데이터 업데이트 날짜
              </span>
              <div className="text-3xl font-black text-brand-navy dark:text-white font-mono">
                2026.07.22
              </div>
              <p className="text-xs text-brand-navy-light/75 dark:text-brand-grey/75 mt-2 leading-relaxed">
                최신 학습: <span className="font-semibold text-brand-gold">조직신학</span> (학습 문서 39개)
              </p>
            </div>
            <div className="mt-4 pt-2.5 border-t border-brand-gold/10 text-[11px] text-brand-navy-light/60 dark:text-brand-grey/60 font-medium">
              구글 드라이브 통합 아카이브 연동 중
            </div>
          </div>

          {/* 등록된 Gemini Notebook 요약 리스트 */}
          <div data-glass className="md:col-span-2 bg-[#F1E4D3] dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-5 shadow-sm border border-brand-gold/35 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-brand-navy dark:text-white block mb-3">
                운영 중인 Gemini Notebook 목록 ({GEMINI_NOTEBOOKS_DATA.length}개)
              </span>
              <div className="flex flex-wrap gap-2">
                {GEMINI_NOTEBOOKS_DATA.map((nb) => (
                  <span
                    key={nb.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-beige/40 dark:bg-[#1C120D]/40 border border-brand-gold/40 text-xs font-semibold text-brand-navy dark:text-brand-grey shadow-2xs"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{nb.title}</span>
                    <span className="text-[10px] text-brand-gold font-mono font-bold">({nb.lastUpdated})</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-brand-gold/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-brand-navy-light/70 dark:text-brand-grey/70">
              <span>학습 자료 원본 구글 드라이브 아카이브 연동</span>
              <Link
                href="/admin/notebooks"
                className="text-brand-gold hover:underline font-bold text-[11px] self-start sm:self-auto"
              >
                관리 페이지에서 드라이브 링크 & 개별 바로가기 확인 →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 홈페이지 운영 인프라 섹션 */}
      <section data-glass className="bg-[#F1E4D3] dark:bg-[#32221A]/80 backdrop-blur-xl backdrop-saturate-150 rounded-2xl p-5 sm:p-6 shadow-sm border border-brand-gold/35">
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

        <div className="grid grid-cols-2 xl:grid-cols-3 gap-2 sm:gap-4">
          {infrastructureItems.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.label}
                className={`rounded-xl border bg-brand-beige/40 dark:bg-[#1C120D]/35 p-4 ${item.surface}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconSurface}`}
                    >
                      <Icon size={20} className={item.accent} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-brand-navy-light/60 dark:text-brand-grey/60">
                        {item.label}
                      </p>
                      <h4 className="text-sm font-bold text-brand-navy dark:text-white truncate">
                        {item.name}
                      </h4>
                    </div>
                  </div>
                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-brand-navy dark:text-brand-grey shrink-0">
                    {item.badge}
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/5 space-y-1">
                  <p className="text-xs font-mono text-brand-gold truncate">
                    {item.provider}
                  </p>
                  <p className="text-xs text-brand-navy-light/70 dark:text-brand-grey/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
