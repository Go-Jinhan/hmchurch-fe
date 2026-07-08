"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Loader2,
  LogOut,
  Mail,
  Phone,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import UserAvatar from "@/components/auth/UserAvatar";
import {
  ACCOUNT_STATUS_LABELS,
  CHURCH_POSITION_LABELS,
  USER_GENDER_LABELS,
  isRegisteredProfileStatus,
  type ChurchPosition,
} from "@/lib/authApi";


const MEMBER_STATUS_STYLES: Record<ChurchPosition, string> = {
  SAINT:
    "border-brand-navy-light/15 bg-brand-navy-light/5 text-brand-navy-light dark:border-brand-grey/15 dark:bg-white/5 dark:text-brand-grey",
  NEWCOMER:
    "border-brand-green/20 bg-brand-green/10 text-brand-green dark:text-brand-green-light",
  REGISTERED_MEMBER:
    "border-brand-gold/25 bg-brand-gold/15 text-brand-gold dark:text-brand-gold-dark",
  DEACON:
    "border-brand-gold/25 bg-brand-gold/15 text-brand-gold dark:text-brand-gold-dark",
  ELDER:
    "border-brand-gold/25 bg-brand-gold/15 text-brand-gold dark:text-brand-gold-dark",
  PASTOR:
    "border-brand-gold/25 bg-brand-gold/15 text-brand-gold dark:text-brand-gold-dark",
  SENIOR_PASTOR:
    "border-brand-gold/25 bg-brand-gold/15 text-brand-gold dark:text-brand-gold-dark",
};

function formatJoinDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function formatShortDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export default function MyPage() {
  const { user, status, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login?next=/mypage");
    }
  }, [status, router]);

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  if (status !== "authenticated" || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-beige dark:bg-[#2A1B12]">
        <Loader2 className="h-8 w-8 animate-spin text-brand-gold" />
      </div>
    );
  }

  const displayName = user.nickname || user.name || "회원";
  const realName = user.name || "-";
  const genderLabel = user.gender ? USER_GENDER_LABELS[user.gender] : "-";
  const birthYearLabel = user.birthYear ? `${user.birthYear}년` : "-";
  const joinedAt = formatJoinDate(user.createdAt);
  const updatedAt = formatShortDate(user.updatedAt);
  const registeredProfile = isRegisteredProfileStatus(user.churchPosition);
  const membershipDescription = registeredProfile
    ? "교회 등록 상태가 확인된 계정입니다."
    : "관리자 확인 전까지 일반 성도 상태로 표시됩니다.";

  return (
    <main className="min-h-screen bg-[#F2E8D8] px-5 pb-20 pt-28 text-brand-navy dark:bg-[#241711] dark:text-brand-grey sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <section className="overflow-hidden rounded-[1.75rem] border border-brand-gold/15 bg-white shadow-sm dark:bg-[#32221A]">
          <div className="border-b border-brand-gold/10 bg-[#F9F4EA] px-6 py-5 dark:bg-[#3A281E] sm:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">
                  My Page
                </p>
                <h1 className="mt-2 text-2xl font-extrabold text-brand-navy dark:text-white sm:text-3xl">
                  내 계정
                </h1>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href="/mypage/edit"
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand-gold/25 bg-white px-4 text-sm font-bold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold dark:bg-[#2A1B12] dark:text-brand-grey"
                >
                  <Settings size={16} />
                  정보 수정
                </Link>
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand-gold/25 bg-white px-4 text-sm font-bold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold dark:bg-[#2A1B12] dark:text-brand-grey"
                  >
                    <ShieldCheck size={16} />
                    관리자
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-500/15 bg-red-500/5 px-4 text-sm font-bold text-red-700 transition hover:border-red-500/35 hover:bg-red-500/10 dark:text-red-300"
                >
                  <LogOut size={16} />
                  로그아웃
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-center">
                <div className="relative shrink-0">
                  <UserAvatar user={user} size={112} />
                  {registeredProfile && (
                    <span className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-brand-gold text-white shadow-sm dark:border-[#32221A] dark:text-[#2A1B12]">
                      <CheckCircle2 size={18} />
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate text-2xl font-extrabold text-brand-navy dark:text-white sm:text-3xl">
                      {displayName}
                    </h2>
                      <StatusBadge
                      label={CHURCH_POSITION_LABELS[user.churchPosition]}
                      className={MEMBER_STATUS_STYLES[user.churchPosition]}
                    />
                    {user.role === "ADMIN" && (
                      <StatusBadge
                        label="관리자"
                        className="border-brand-green/20 bg-brand-green/10 text-brand-green dark:text-brand-green-light"
                      />
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-brand-navy-light/75 dark:text-brand-grey/75">
                    {membershipDescription}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <SummaryTile
                      label="계정 상태"
                      value={ACCOUNT_STATUS_LABELS[user.accountStatus]}
                      icon={ShieldCheck}
                    />
                    <SummaryTile
                      label="가입일"
                      value={joinedAt}
                      icon={CalendarDays}
                    />
                    <SummaryTile
                      label="최근 갱신"
                      value={updatedAt}
                      icon={Clock3}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <InfoItem
                  icon={UserRound}
                  label="이름"
                  value={realName}
                  trailingValue={genderLabel}
                />
                <InfoItem icon={CalendarDays} label="출생연도" value={birthYearLabel} />
                <InfoItem icon={Mail} label="이메일" value={user.email || "-"} />
                <InfoItem icon={Phone} label="전화번호" value={user.phone || "-"} />
                <InfoItem
                  icon={Sparkles}
                  label="등록교인 여부"
                  value={
                    user.churchPosition === "REGISTERED_MEMBER"
                      ? CHURCH_POSITION_LABELS.REGISTERED_MEMBER
                      : user.churchMemberClaim
                        ? "확인 중"
                        : "미해당"
                  }
                />
              </div>


              {user.accountStatus !== "ACTIVE" && (
                <section className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm leading-6 text-red-700 dark:text-red-200">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
                    <p>
                      {user.accountStatusReason ||
                        "계정 상태 확인이 필요합니다. 관리자에게 문의해 주세요."}
                    </p>
                  </div>
                </section>
              )}
          </div>
        </section>
      </div>
    </main>
  );
}

function StatusBadge({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  return (
    <span
      className={`inline-flex h-7 items-center rounded-full border px-3 text-xs font-extrabold ${className}`}
    >
      {label}
    </span>
  );
}

function SummaryTile({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-brand-gold/10 bg-[#FCFAF6] p-4 dark:bg-[#2A1B12]/45">
      <div className="flex items-center gap-2 text-brand-gold">
        <Icon size={15} />
        <p className="text-xs font-bold">{label}</p>
      </div>
      <p className="mt-2 truncate text-sm font-extrabold text-brand-navy dark:text-white">
        {value}
      </p>
    </div>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
  trailingValue,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  trailingValue?: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-brand-gold/10 bg-[#FCFAF6] px-4 py-3.5 dark:bg-[#2A1B12]/45">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gold/10 text-brand-gold">
        <Icon size={18} />
      </span>
      <div className="flex min-w-0 flex-1 items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-brand-navy-light/60 dark:text-brand-grey/60">
            {label}
          </p>
          <p className="truncate text-sm font-bold text-brand-navy dark:text-white">
            {value}
          </p>
        </div>
        {trailingValue && (
          <span className="shrink-0 rounded-full border border-brand-gold/20 bg-brand-gold/10 px-2.5 py-1 text-xs font-extrabold text-brand-gold">
            {trailingValue}
          </span>
        )}
      </div>
    </div>
  );
}
