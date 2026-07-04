"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Search, ShieldCheck, UserRound } from "lucide-react";
import {
  ACCOUNT_STATUS_LABELS,
  CHURCH_POSITION_LABELS,
  AccountStatus,
  ChurchPosition,
  PROFILE_AVATAR_IMAGES,
  isRegisteredProfileStatus,
} from "@/lib/authApi";
import {
  AdminUser,
  listUsers,
  updateUserAccountStatus,
  updateUserChurchMemberStatus,
  updateUserChurchPosition,
} from "@/lib/adminApi";

const STATUS_OPTIONS: ChurchPosition[] = [
  "NEWCOMER",
  "SAINT",
  "REGISTERED_MEMBER",
  "PASTOR",
  "SENIOR_PASTOR",
];
const ACCOUNT_STATUS_OPTIONS: AccountStatus[] = [
  "ACTIVE",
  "REJECTED",
  "SUSPENDED",
  "REMOVED",
];

const ACCOUNT_STATUS_BADGE_CLASS: Record<AccountStatus, string> = {
  ACTIVE: "bg-brand-green/10 text-brand-green dark:text-brand-green-light",
  REJECTED: "bg-red-500/10 text-red-600 dark:text-red-300",
  SUSPENDED: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-300",
  REMOVED: "bg-brand-navy-light/10 text-brand-navy-light dark:text-brand-grey",
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [churchStatusFilter, setChurchStatusFilter] = useState<
    ChurchPosition | "ALL"
  >("ALL");
  const [accountStatusFilter, setAccountStatusFilter] = useState<
    AccountStatus | "ALL"
  >("ALL");
  const [savingUserId, setSavingUserId] = useState<string | null>(null);

  const fetchUsers = () => {
    setIsLoading(true);
    setError(null);
    listUsers()
      .then(setUsers)
      .catch((e) => setError(e?.message ?? "사용자를 불러오지 못했습니다."))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    void Promise.resolve().then(fetchUsers);
  }, []);

  const filteredUsers = useMemo(() => {
    const trimmedQuery = query.trim().toLowerCase();
    return users.filter((user) => {
      const matchesQuery =
        !trimmedQuery ||
        [user.nickname, user.name, user.phone, user.email]
          .filter(Boolean)
          .some((value) => value!.toLowerCase().includes(trimmedQuery));
      const matchesStatus =
        churchStatusFilter === "ALL" ||
        user.churchPosition === churchStatusFilter;
      const matchesAccountStatus =
        accountStatusFilter === "ALL" ||
        user.accountStatus === accountStatusFilter;
      return matchesQuery && matchesStatus && matchesAccountStatus;
    });
  }, [accountStatusFilter, churchStatusFilter, query, users]);

  const handleStatusChange = async (
    user: AdminUser,
    churchMemberStatus: boolean,
  ) => {
    if (savingUserId || user.churchMemberStatus === churchMemberStatus) return;

    setSavingUserId(user.id);
    try {
      const updated = await updateUserChurchMemberStatus(
        user.id,
        churchMemberStatus,
      );
      setUsers((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item)),
      );
    } catch (e) {
      alert(e instanceof Error ? e.message : "정식교인 상태 변경에 실패했습니다.");
    } finally {
      setSavingUserId(null);
    }
  };

  const handlePositionChange = async (
    user: AdminUser,
    churchPosition: ChurchPosition,
  ) => {
    if (savingUserId || user.churchPosition === churchPosition) return;

    setSavingUserId(user.id);
    try {
      const updated = await updateUserChurchPosition(
        user.id,
        churchPosition,
      );
      setUsers((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item)),
      );
    } catch (e) {
      alert(e instanceof Error ? e.message : "교인 직분 변경에 실패했습니다.");
    } finally {
      setSavingUserId(null);
    }
  };

  const handleAccountStatusChange = async (
    user: AdminUser,
    accountStatus: AccountStatus,
  ) => {
    if (savingUserId || user.accountStatus === accountStatus) return;

    setSavingUserId(user.id);
    try {
      const updated = await updateUserAccountStatus(user.id, {
        accountStatus,
        suspendedUntil:
          accountStatus === "SUSPENDED" ? defaultSuspendedUntil() : null,
      });
      setUsers((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item)),
      );
    } catch (e) {
      alert(e instanceof Error ? e.message : "계정 상태 변경에 실패했습니다.");
    } finally {
      setSavingUserId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy dark:text-brand-grey">
            사용자 관리
          </h2>
          <p className="mt-1 text-sm text-brand-navy-light/70 dark:text-brand-grey/70">
            {isLoading
              ? "불러오는 중..."
              : `총 ${users.length}명 · ${filteredUsers.length}명 표시`}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-brand-gold/10 bg-white p-4 shadow-sm dark:bg-[#32221A] lg:flex-row">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy-light/40"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="닉네임, 이름, 전화번호, 이메일 검색"
            className="w-full rounded-xl border border-brand-gold/20 bg-brand-beige/40 py-2 pl-9 pr-4 text-sm text-brand-navy focus:border-brand-gold focus:outline-none dark:bg-black/30 dark:text-white"
          />
        </div>
        <select
          value={churchStatusFilter}
          onChange={(e) =>
            setChurchStatusFilter(e.target.value as ChurchPosition | "ALL")
          }
          className="rounded-xl border border-brand-gold/20 bg-brand-beige/40 px-3 py-2 text-sm text-brand-navy focus:border-brand-gold focus:outline-none dark:bg-black/30 dark:text-white"
        >
          <option value="ALL">전체 교인 상태</option>
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {CHURCH_POSITION_LABELS[status]}
            </option>
          ))}
        </select>
        <select
          value={accountStatusFilter}
          onChange={(e) =>
            setAccountStatusFilter(e.target.value as AccountStatus | "ALL")
          }
          className="rounded-xl border border-brand-gold/20 bg-brand-beige/40 px-3 py-2 text-sm text-brand-navy focus:border-brand-gold focus:outline-none dark:bg-black/30 dark:text-white"
        >
          <option value="ALL">전체 계정 상태</option>
          {ACCOUNT_STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {ACCOUNT_STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-600 dark:text-red-300">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-brand-gold" />
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-brand-gold/30 bg-white/50 py-16 text-center text-brand-navy-light/50 dark:bg-[#32221A]/50">
          조건에 맞는 사용자가 없습니다.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredUsers.map((user) => {
            const registered = isRegisteredProfileStatus(
              user.churchPosition,
            );
            return (
              <article
                key={user.id}
                className="flex flex-col gap-4 rounded-2xl border border-brand-gold/10 bg-white p-4 shadow-sm dark:bg-[#32221A] lg:flex-row lg:items-center"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div
                    className={`h-14 w-14 shrink-0 ${
                      registered ? "registered-avatar-ring" : ""
                    }`}
                  >
                    <div className="h-full w-full overflow-hidden rounded-full border border-brand-gold/20 bg-brand-grey/30 dark:bg-black/20">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={PROFILE_AVATAR_IMAGES[user.profileAvatar]}
                        alt="프로필 아바타"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-base font-bold text-brand-navy dark:text-white">
                        {user.nickname || user.name || "이름 없음"}
                      </h3>
                      <span className="rounded-full bg-brand-gold/10 px-2 py-0.5 text-xs font-bold text-brand-gold">
                        {CHURCH_POSITION_LABELS[user.churchPosition]}
                      </span>
                      {user.churchMemberStatus ? (
                        <span className="rounded-full bg-brand-green/10 px-2 py-0.5 text-xs font-bold text-brand-green dark:text-brand-green-light">
                          정식교인
                        </span>
                      ) : (
                        <span className="rounded-full bg-brand-navy-light/10 px-2 py-0.5 text-xs font-bold text-brand-navy-light dark:text-brand-grey">
                          미인증
                        </span>
                      )}
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                          ACCOUNT_STATUS_BADGE_CLASS[user.accountStatus]
                        }`}
                      >
                        {ACCOUNT_STATUS_LABELS[user.accountStatus]}
                      </span>
                      {user.role === "ADMIN" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-green/10 px-2 py-0.5 text-xs font-bold text-brand-green dark:text-brand-green-light">
                          <ShieldCheck size={12} />
                          관리자
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-brand-navy-light/70 dark:text-brand-grey/70">
                      <span>이름 {user.name || "-"}</span>
                      <span>전화 {user.phone || "-"}</span>
                      <span>이메일 {user.email || "-"}</span>
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-navy-light/70 dark:text-brand-grey/70">
                      <CheckCircle2 size={13} className="text-brand-gold" />
                      가입 시 등록교인 체크: {user.churchMemberClaim ? "예" : "아니오"}
                    </div>
                    {user.accountStatus === "SUSPENDED" &&
                      user.suspendedUntil && (
                        <p className="mt-1 text-xs font-semibold text-yellow-700 dark:text-yellow-300">
                          정지 종료: {formatDateTime(user.suspendedUntil)}
                        </p>
                      )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 lg:w-64">
                  <div className="flex items-center gap-2">
                    <UserRound size={16} className="text-brand-gold" />
                    <select
                      value={user.churchPosition}
                      disabled={savingUserId === user.id}
                      onChange={(e) =>
                        void handlePositionChange(
                          user,
                          e.target.value as ChurchPosition,
                        )
                      }
                      className="w-full cursor-pointer rounded-xl border border-brand-gold/20 bg-brand-beige/40 px-3 py-2 text-sm font-semibold text-brand-navy focus:border-brand-gold focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:bg-black/30 dark:text-white"
                    >
                      {STATUS_OPTIONS.map((position) => (
                        <option key={position} value={position}>
                          {CHURCH_POSITION_LABELS[position]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-2 px-1">
                    <input
                      type="checkbox"
                      id={`cert-${user.id}`}
                      checked={user.churchMemberStatus}
                      disabled={savingUserId === user.id}
                      onChange={(e) =>
                        void handleStatusChange(user, e.target.checked)
                      }
                      className="h-4 w-4 cursor-pointer rounded border-brand-gold/20 text-brand-gold focus:ring-brand-gold"
                    />
                    <label
                      htmlFor={`cert-${user.id}`}
                      className="text-xs font-semibold text-brand-navy-light/75 dark:text-brand-grey/75 cursor-pointer select-none"
                    >
                      정식교인 승인 완료
                    </label>
                  </div>
                  <select
                    value={user.accountStatus}
                    disabled={savingUserId === user.id}
                    onChange={(e) =>
                      void handleAccountStatusChange(
                        user,
                        e.target.value as AccountStatus,
                      )
                    }
                    className="w-full cursor-pointer rounded-xl border border-brand-gold/20 bg-brand-beige/40 px-3 py-2 text-sm font-semibold text-brand-navy focus:border-brand-gold focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:bg-black/30 dark:text-white"
                  >
                    {ACCOUNT_STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {ACCOUNT_STATUS_LABELS[status]}
                      </option>
                    ))}
                  </select>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function defaultSuspendedUntil() {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  return date.toISOString();
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}
