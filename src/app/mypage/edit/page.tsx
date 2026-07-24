"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Loader2,
  Phone,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import AlertModal from "@/components/common/AlertModal";
import {
  USER_GENDER_LABELS,
  updateProfile,
  type UserGender,
} from "@/lib/authApi";

const PHONE_PATTERN = /^01[016789]-?\d{3,4}-?\d{4}$/;
const NICKNAME_PATTERN = /^[가-힣A-Za-z0-9_]{2,30}$/;
const MIN_PASSWORD_LENGTH = 8;
const MIN_BIRTH_YEAR = 1900;
const CURRENT_YEAR = new Date().getFullYear();

export default function MyPageEdit() {
  const { user, status, refresh } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login?next=/mypage/edit");
    }
  }, [status, router]);

  if (status !== "authenticated" || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F2E8D8] dark:bg-[#241711]">
        <Loader2 className="h-8 w-8 animate-spin text-brand-gold" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F2E8D8] px-5 pb-28 pt-40 text-brand-navy dark:bg-[#241711] dark:text-brand-grey sm:px-6 sm:pt-44 lg:px-8">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <div>
          <Link
            href="/mypage"
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-brand-navy-light/70 transition hover:text-brand-gold dark:text-brand-grey/70"
          >
            <ArrowLeft size={16} />
            마이페이지로
          </Link>
          <h1 className="mt-3 text-2xl font-extrabold text-brand-navy dark:text-white sm:text-3xl">
            계정 정보 수정
          </h1>
          <p className="mt-2 text-sm text-brand-navy-light/70 dark:text-brand-grey/65">
            전화번호를 변경할 수 있습니다. 그 외 정보는 조회만 가능합니다.
          </p>
          {!user.phone && (
            <p className="mt-1 text-sm font-medium text-brand-gold">
              전화번호가 없는 계정입니다. 여기서 번호를 추가하면 이후 일반 로그인 정보와 함께 사용할 수 있습니다.
            </p>
          )}
        </div>

        <ProfileForm
          initialNickname={user.nickname || ""}
          initialPhone={user.phone || ""}
          initialGender={user.gender}
          initialBirthYear={user.birthYear}
          onUpdated={refresh}
        />
      </div>
    </main>
  );
}

function ProfileForm({
  initialNickname,
  initialPhone,
  initialGender,
  initialBirthYear,
  onUpdated,
}: {
  initialNickname: string;
  initialPhone: string;
  initialGender: UserGender | null;
  initialBirthYear: number | null;
  onUpdated: () => Promise<void>;
}) {
  const [nickname] = useState(initialNickname);
  const [phone, setPhone] = useState(initialPhone);
  const [gender] = useState<UserGender | "">(initialGender || "");
  const [birthYear] = useState(
    initialBirthYear ? String(initialBirthYear) : "",
  );
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [modal, setModal] = useState<{ title: string; message: string } | null>(
    null,
  );

  const dirty = phone !== initialPhone;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    if (!PHONE_PATTERN.test(phone)) {
      setError("전화번호 형식을 확인해주세요. (예: 010-1234-5678)");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await updateProfile({
        nickname,
        phone,
        gender: gender || null,
        birthYear: birthYear ? Number(birthYear) : null,
      });
      await onUpdated();
      setModal({
        title: "저장 완료",
        message: "전화번호가 성공적으로 변경되었습니다.",
      });
    } catch (e) {
      setModal({
        title: "저장 실패",
        message:
          e instanceof Error ? e.message : "전화번호 변경에 실패했습니다.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <FormCard
      icon={UserRound}
      title="프로필 정보"
      description="전화번호를 수정할 수 있습니다. 그 외의 정보는 변경할 수 없습니다."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FieldLabel label="닉네임 (변경 불가)" icon={<UserRound size={16} />}>
          <input
            type="text"
            value={nickname}
            readOnly
            className={`${inputClass} bg-brand-grey/15 opacity-65 cursor-not-allowed`}
          />
        </FieldLabel>

        <FieldLabel label="전화번호" icon={<Phone size={16} />}>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="010-1234-5678"
            required
            className={inputClass}
          />
        </FieldLabel>

        <FieldLabel label="성별 (변경 불가)" icon={<UserRound size={16} />}>
          <select
            value={gender}
            disabled
            className={`${inputClass} bg-brand-grey/15 opacity-65 cursor-not-allowed appearance-none`}
          >
            <option value="">선택 안 함</option>
            <option value="MALE">{USER_GENDER_LABELS.MALE}</option>
            <option value="FEMALE">{USER_GENDER_LABELS.FEMALE}</option>
          </select>
        </FieldLabel>

        <FieldLabel label="출생연도 (변경 불가)" icon={<CalendarDays size={16} />}>
          <input
            type="number"
            value={birthYear}
            readOnly
            className={`${inputClass} bg-brand-grey/15 opacity-65 cursor-not-allowed`}
          />
        </FieldLabel>

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting || !dirty}
          data-glass
          className="relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/35 bg-brand-gold/88 px-5 py-3 text-sm font-bold text-white shadow-[0_2px_8px_rgba(88,63,47,0.18)] ring-1 ring-inset ring-white/25 backdrop-blur-md transition hover:bg-[#c2a348] disabled:cursor-not-allowed disabled:opacity-50 dark:text-brand-navy"
        >
          {submitting && <Loader2 size={16} className="animate-spin" />}
          {submitting ? "저장 중" : "전화번호 저장"}
        </button>
      </form>

      <AlertModal
        isOpen={Boolean(modal)}
        onClose={() => setModal(null)}
        title={modal?.title}
        message={modal?.message || ""}
      />
    </FormCard>
  );
}

const inputClass =
  "w-full rounded-xl border border-brand-gold/55 bg-white/45 py-3 pl-10 pr-4 text-brand-navy outline-none backdrop-blur-md transition focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/35 dark:border-white/12 dark:bg-black/25 dark:text-white";

function FormCard({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section
      data-glass
      className="relative rounded-3xl border border-brand-gold/55 bg-[#F1E4D3] p-6 shadow-[0_2px_12px_rgba(88,63,47,0.08)] ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#32221A]/70 dark:ring-white/8 sm:p-7"
    >
      <div className="mb-5 flex items-center gap-3">
        <span
          data-glass
          className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/50 bg-brand-gold/12 text-brand-gold ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8"
        >
          <Icon size={20} />
        </span>
        <div>
          <h2 className="text-base font-extrabold text-brand-navy dark:text-white">
            {title}
          </h2>
          <p className="mt-0.5 text-sm text-brand-navy-light/65 dark:text-brand-grey/65">
            {description}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}

function FieldLabel({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy dark:text-brand-grey">
        {label}
      </span>
      <span className="relative block">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold">
          {icon}
        </span>
        {children}
      </span>
    </label>
  );
}
