"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  Phone,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import AlertModal from "@/components/common/AlertModal";
import {
  USER_GENDER_LABELS,
  changePassword,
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
    <main className="min-h-screen bg-[#F2E8D8] px-5 pb-20 pt-28 text-brand-navy dark:bg-[#241711] dark:text-brand-grey sm:px-6 lg:px-8">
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
            닉네임과 전화번호를 변경하거나 비밀번호를 재설정할 수 있습니다.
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

        <PasswordForm />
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
  const [nickname, setNickname] = useState(initialNickname);
  const [phone, setPhone] = useState(initialPhone);
  const [gender, setGender] = useState<UserGender | "">(initialGender || "");
  const [birthYear, setBirthYear] = useState(
    initialBirthYear ? String(initialBirthYear) : "",
  );
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [modal, setModal] = useState<{ title: string; message: string } | null>(
    null,
  );

  const dirty =
    nickname !== initialNickname ||
    phone !== initialPhone ||
    gender !== (initialGender || "") ||
    birthYear !== (initialBirthYear ? String(initialBirthYear) : "");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    if (!NICKNAME_PATTERN.test(nickname)) {
      setError("닉네임은 2~30자의 한글/영문/숫자/_ 만 사용할 수 있습니다.");
      return;
    }
    if (!PHONE_PATTERN.test(phone)) {
      setError("전화번호 형식을 확인해주세요. (예: 010-1234-5678)");
      return;
    }
    if (birthYear) {
      const parsedBirthYear = Number(birthYear);
      if (
        !Number.isInteger(parsedBirthYear) ||
        parsedBirthYear < MIN_BIRTH_YEAR ||
        parsedBirthYear > CURRENT_YEAR
      ) {
        setError(`출생연도는 ${MIN_BIRTH_YEAR}년부터 ${CURRENT_YEAR}년 사이여야 합니다.`);
        return;
      }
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
        message: "프로필 정보가 변경되었습니다.",
      });
    } catch (e) {
      setModal({
        title: "저장 실패",
        message:
          e instanceof Error ? e.message : "프로필 변경에 실패했습니다.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <FormCard
      icon={UserRound}
      title="프로필 정보"
      description="다른 성도에게 보이는 닉네임과 연락처입니다."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FieldLabel label="닉네임" icon={<UserRound size={16} />}>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            minLength={2}
            maxLength={30}
            required
            className={inputClass}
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

        <FieldLabel label="성별" icon={<UserRound size={16} />}>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value as UserGender | "")}
            className={inputClass}
          >
            <option value="">선택 안 함</option>
            <option value="MALE">{USER_GENDER_LABELS.MALE}</option>
            <option value="FEMALE">{USER_GENDER_LABELS.FEMALE}</option>
          </select>
        </FieldLabel>

        <FieldLabel label="출생연도" icon={<CalendarDays size={16} />}>
          <input
            type="number"
            value={birthYear}
            onChange={(e) => setBirthYear(e.target.value)}
            min={MIN_BIRTH_YEAR}
            max={CURRENT_YEAR}
            inputMode="numeric"
            placeholder="예: 1990"
            className={inputClass}
          />
        </FieldLabel>

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting || !dirty}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-gold px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#c2a348] disabled:cursor-not-allowed disabled:opacity-50 dark:text-brand-navy"
        >
          {submitting && <Loader2 size={16} className="animate-spin" />}
          {submitting ? "저장 중" : "프로필 저장"}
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

function PasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [modal, setModal] = useState<{ title: string; message: string } | null>(
    null,
  );

  const reset = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      setError(`새 비밀번호는 ${MIN_PASSWORD_LENGTH}자 이상이어야 합니다.`);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("새 비밀번호가 일치하지 않습니다.");
      return;
    }
    if (newPassword === currentPassword) {
      setError("새 비밀번호는 현재 비밀번호와 달라야 합니다.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await changePassword({ currentPassword, newPassword });
      reset();
      setModal({
        title: "변경 완료",
        message: "비밀번호가 변경되었습니다.",
      });
    } catch (e) {
      setModal({
        title: "변경 실패",
        message:
          e instanceof Error ? e.message : "비밀번호 변경에 실패했습니다.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <FormCard
      icon={KeyRound}
      title="비밀번호 변경"
      description="안전을 위해 주기적으로 변경해 주세요."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FieldLabel label="현재 비밀번호" icon={<Lock size={16} />}>
          <input
            type={show ? "text" : "password"}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            autoComplete="current-password"
            required
            className={`${inputClass} pr-11`}
          />
          <PasswordToggle show={show} onToggle={() => setShow((p) => !p)} />
        </FieldLabel>

        <FieldLabel label="새 비밀번호" icon={<Lock size={16} />}>
          <input
            type={show ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            autoComplete="new-password"
            minLength={MIN_PASSWORD_LENGTH}
            required
            className={inputClass}
          />
        </FieldLabel>

        <FieldLabel label="새 비밀번호 확인" icon={<Lock size={16} />}>
          <input
            type={show ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            minLength={MIN_PASSWORD_LENGTH}
            required
            className={inputClass}
          />
        </FieldLabel>

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-gold px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#c2a348] disabled:cursor-not-allowed disabled:opacity-50 dark:text-brand-navy"
        >
          {submitting && <Loader2 size={16} className="animate-spin" />}
          {submitting ? "변경 중" : "비밀번호 변경"}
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
  "w-full rounded-xl border border-brand-gold/20 bg-white py-3 pl-10 pr-4 text-brand-navy outline-none transition focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/15 dark:bg-black/20 dark:text-white";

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
    <section className="rounded-3xl border border-brand-gold/15 bg-white p-6 shadow-sm dark:bg-[#32221A] sm:p-7">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gold/10 text-brand-gold">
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

function PasswordToggle({
  show,
  onToggle,
}: {
  show: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-brand-navy-light/50 transition-colors hover:text-brand-gold dark:text-brand-grey/50"
      aria-label={show ? "비밀번호 숨기기" : "비밀번호 표시"}
      aria-pressed={show}
    >
      {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );
}
