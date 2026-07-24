"use client";

import { notFound } from "next/navigation";

export default function SignUpPage() {
  notFound();
  return null;
}

/*
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import { checkNickname, signUp } from "@/lib/authApi";
import { useAuth } from "@/components/auth/AuthProvider";
import AlertModal from "@/components/common/AlertModal";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^01[016789]-?\d{3,4}-?\d{4}$/;
const NICKNAME_PATTERN = /^[가-힣A-Za-z0-9_]{2,30}$/;
const PRIVACY_CONSENT_VERSION = "2026-06-19";
const ACCURACY_CONSENT_VERSION = "2026-06-19";
const AGE_CONSENT_VERSION = "2026-06-19";

type NicknameStatus = "idle" | "checking" | "available" | "unavailable";
type FieldKey =
  | "nickname"
  | "name"
  | "phone"
  | "email"
  | "password"
  | "passwordConfirm"
  | "privacyConsent"
  | "accuracyConsent"
  | "ageConsent";

export function OriginalSignUpPage() {
  const router = useRouter();
  const { status } = useAuth();

  // 이미 로그인된 상태면 회원가입 페이지 접근을 막고 홈으로 이동시킨다.
  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/");
    }
  }, [status, router]);

  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [churchMemberClaim, setChurchMemberClaim] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [accuracyConsent, setAccuracyConsent] = useState(false);
  const [ageConsent, setAgeConsent] = useState(false);
  const [nicknameStatus, setNicknameStatus] = useState<NicknameStatus>("idle");
  const [checkedNickname, setCheckedNickname] = useState("");
  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({
    nickname: false,
    name: false,
    phone: false,
    email: false,
    password: false,
    passwordConfirm: false,
    privacyConsent: false,
    accuracyConsent: false,
    ageConsent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [modalTitle, setModalTitle] = useState("회원가입 실패");
  const [modalMessage, setModalMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const trimmedNickname = nickname.trim();
  const trimmedName = name.trim();
  const trimmedPhone = phone.trim();
  const trimmedEmail = email.trim();

  const fieldErrors = useMemo(
    () => ({
      nickname: validateNickname(trimmedNickname),
      name: validateName(trimmedName),
      phone: validatePhone(trimmedPhone),
      email: validateEmail(trimmedEmail),
      password: validatePassword(password),
      passwordConfirm: validatePasswordConfirm(password, passwordConfirm),
      privacyConsent: validatePrivacyConsent(privacyConsent),
      accuracyConsent: validateAccuracyConsent(accuracyConsent),
      ageConsent: validateAgeConsent(ageConsent),
    }),
    [
      accuracyConsent,
      ageConsent,
      password,
      passwordConfirm,
      privacyConsent,
      trimmedEmail,
      trimmedName,
      trimmedNickname,
      trimmedPhone,
    ],
  );

  const shouldShowError = (key: FieldKey) => submitted || touched[key];
  const visibleError = (key: FieldKey) =>
    shouldShowError(key) ? fieldErrors[key] : "";
  const nicknameCheckRequired =
    !fieldErrors.nickname &&
    (nicknameStatus !== "available" || checkedNickname !== trimmedNickname);

  const nicknameMessage =
    visibleError("nickname") ||
    (nicknameStatus === "checking"
      ? "닉네임 중복을 확인하고 있습니다."
      : nicknameStatus === "available"
        ? checkedNickname === trimmedNickname
          ? "사용할 수 있는 닉네임입니다."
          : "닉네임이 변경되었습니다. 중복 확인을 다시 해주세요."
        : nicknameStatus === "unavailable"
          ? "이미 사용 중인 닉네임입니다."
          : submitted && nicknameCheckRequired
            ? "닉네임 중복 확인을 해주세요."
            : "");

  const nicknameInvalid =
    Boolean(visibleError("nickname")) ||
    nicknameStatus === "unavailable" ||
    (submitted && nicknameCheckRequired);
  const passwordMessage =
    visibleError("password") ||
    (!fieldErrors.password && password
      ? "비밀번호는 암호화되어 저장합니다."
      : "");
  const passwordConfirmMessage =
    visibleError("passwordConfirm") ||
    (!fieldErrors.passwordConfirm && passwordConfirm
      ? "비밀번호가 확인되었습니다."
      : "");

  const markTouched = (key: FieldKey) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value.replace(/[^\d-]/g, ""));
  };

  const handleNicknameChange = (value: string) => {
    setNickname(value);
    setNicknameStatus("idle");
    setCheckedNickname("");
  };

  const handleNicknameCheck = async () => {
    markTouched("nickname");
    if (fieldErrors.nickname || nicknameStatus === "checking") return;

    setNicknameStatus("checking");
    setCheckedNickname("");
    try {
      const result = await checkNickname(trimmedNickname);
      if (result.available) {
        setCheckedNickname(trimmedNickname);
        setNicknameStatus("available");
      } else {
        setNicknameStatus("unavailable");
      }
    } catch (e) {
      setNicknameStatus("idle");
      setModalTitle("오류");
      setModalMessage(e instanceof Error ? e.message : "닉네임 확인에 실패했습니다.");
    }
  };

  const canSubmit =
    Object.values(fieldErrors).every((message) => !message) &&
    nicknameStatus === "available" &&
    checkedNickname === trimmedNickname;

  const focusFirstInvalid = () => {
    const nicknameError =
      fieldErrors.nickname ||
      (nicknameStatus === "unavailable"
        ? "이미 사용 중인 닉네임입니다."
        : nicknameCheckRequired
          ? "닉네임 중복 확인을 해주세요."
          : "");

    const issues: { id: string; message: string }[] = [
      { id: "signup-nickname", message: nicknameError },
      { id: "signup-name", message: fieldErrors.name },
      { id: "signup-phone", message: fieldErrors.phone },
      { id: "signup-email", message: fieldErrors.email },
      { id: "signup-password", message: fieldErrors.password },
      { id: "signup-password-confirm", message: fieldErrors.passwordConfirm },
      { id: "signup-privacy", message: fieldErrors.privacyConsent },
      { id: "signup-accuracy", message: fieldErrors.accuracyConsent },
      { id: "signup-age", message: fieldErrors.ageConsent },
    ];

    const first = issues.find((issue) => issue.message);
    if (!first) return;

    const el = document.getElementById(first.id);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    setSubmitted(true);

    if (!canSubmit) {
      focusFirstInvalid();
      return;
    }

    setSubmitting(true);
    try {
      await signUp({
        nickname: trimmedNickname,
        name: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail,
        password,
        churchMemberClaim,
        privacyConsent,
        privacyConsentVersion: PRIVACY_CONSENT_VERSION,
        accuracyConsent,
        accuracyConsentVersion: ACCURACY_CONSENT_VERSION,
      });
      router.replace("/signup/complete");
    } catch (e) {
      setModalTitle("회원가입 실패");
      setModalMessage(
        e instanceof Error ? e.message : "회원가입에 실패했습니다.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (status === "authenticated") {
    return (
      <div className="min-h-screen bg-brand-beige pt-28 dark:bg-[#2A1B12] sm:pt-36" />
    );
  }

  return (
    <div className="min-h-screen bg-brand-beige px-4 pt-28 pb-16 dark:bg-[#2A1B12] sm:px-6 sm:pt-36 sm:pb-20">
      <div
        data-glass
        className="relative mx-auto w-full max-w-lg rounded-2xl border border-brand-gold/35 bg-[#F1E4D3] p-5 shadow-[0_2px_12px_rgba(88,63,47,0.08)] ring-1 ring-inset ring-brand-gold/20 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:bg-[#32221A]/70 dark:ring-white/8 sm:p-7"
      >
        <div className="mb-6 sm:mb-7">
          <span className="text-[11px] font-bold uppercase tracking-widest text-brand-gold sm:text-xs">
            Member Signup
          </span>
          <h1 className="mt-2 text-xl font-bold text-brand-navy dark:text-white sm:text-2xl">
            회원가입
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Field
            label="닉네임"
            icon={<UserRound size={16} />}
            required
            message={nicknameMessage}
            invalid={nicknameInvalid}
            success={nicknameStatus === "available"}
          >
            <input
              id="signup-nickname"
              type="text"
              value={nickname}
              onChange={(e) => handleNicknameChange(e.target.value)}
              onBlur={() => markTouched("nickname")}
              autoComplete="nickname"
              required
              minLength={2}
              maxLength={30}
              className={`${inputClass(nicknameInvalid)} auth-input-with-action`}
            />
            <button
              type="button"
              onClick={handleNicknameCheck}
              disabled={Boolean(fieldErrors.nickname) || nicknameStatus === "checking"}
              data-glass="glow"
              className="absolute right-2 top-1/2 flex h-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-white/35 bg-brand-gold/88 px-3 text-xs font-bold text-white ring-1 ring-inset ring-white/25 backdrop-blur-md transition hover:bg-[#c2a348] disabled:cursor-not-allowed disabled:opacity-50 dark:text-brand-navy"
            >
              {nicknameStatus === "checking" ? "확인 중" : "중복 확인"}
            </button>
          </Field>

          <Field
            label="이름 (본명을 적어주세요)"
            icon={<BadgeCheck size={16} />}
            required
            message={visibleError("name")}
            invalid={Boolean(visibleError("name"))}
          >
            <input
              id="signup-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => markTouched("name")}
              autoComplete="name"
              required
              minLength={2}
              maxLength={50}
              className={inputClass(Boolean(visibleError("name")))}
            />
          </Field>

          <Field
            label="전화번호"
            icon={<Phone size={16} />}
            required
            message={visibleError("phone")}
            invalid={Boolean(visibleError("phone"))}
          >
            <input
              id="signup-phone"
              type="tel"
              value={phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              onBlur={() => markTouched("phone")}
              autoComplete="tel"
              inputMode="numeric"
              required
              placeholder="010-0000-0000"
              className={inputClass(Boolean(visibleError("phone")))}
            />
          </Field>

          <Field
            label="이메일"
            icon={<Mail size={16} />}
            required
            message={visibleError("email")}
            invalid={Boolean(visibleError("email"))}
          >
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => markTouched("email")}
              autoComplete="email"
              required
              className={inputClass(Boolean(visibleError("email")))}
            />
          </Field>

          <Field
            label="비밀번호"
            icon={<Lock size={16} />}
            required
            message={passwordMessage}
            invalid={Boolean(visibleError("password"))}
            success={!fieldErrors.password && Boolean(password)}
          >
            <PasswordInput
              id="signup-password"
              value={password}
              visible={showPassword}
              invalid={Boolean(visibleError("password"))}
              onChange={setPassword}
              onBlur={() => markTouched("password")}
              onToggle={() => setShowPassword((prev) => !prev)}
            />
          </Field>

          <Field
            label="비밀번호 확인"
            icon={<Lock size={16} />}
            required
            message={passwordConfirmMessage}
            invalid={Boolean(visibleError("passwordConfirm"))}
            success={!fieldErrors.passwordConfirm && Boolean(passwordConfirm)}
          >
            <PasswordInput
              id="signup-password-confirm"
              value={passwordConfirm}
              visible={showPasswordConfirm}
              invalid={Boolean(visibleError("passwordConfirm"))}
              onChange={setPasswordConfirm}
              onBlur={() => markTouched("passwordConfirm")}
              onToggle={() => setShowPasswordConfirm((prev) => !prev)}
            />
          </Field>

          <fieldset
            data-glass
            className="relative rounded-xl border border-brand-gold/35 bg-white/40 p-4 ring-1 ring-inset ring-brand-gold/20 backdrop-blur-md dark:border-white/12 dark:bg-black/25 dark:ring-white/8"
          >
            <legend className="px-1 text-sm font-semibold text-brand-navy dark:text-brand-grey">
              한마음개혁교회 등록 교인 여부
            </legend>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <MemberOption
                label="예"
                selected={churchMemberClaim}
                onSelect={() => setChurchMemberClaim(true)}
              />
              <MemberOption
                label="아니오"
                selected={!churchMemberClaim}
                onSelect={() => setChurchMemberClaim(false)}
              />
            </div>
          </fieldset>

          <ConsentBox
            id="signup-age"
            checked={ageConsent}
            invalid={Boolean(visibleError("ageConsent"))}
            title="만 14세 이상 확인"
            description="본 서비스는 만 14세 미만 아동의 회원가입을 제한하고 있습니다. 본인은 만 14세 이상입니다."
            error={visibleError("ageConsent")}
            onChange={setAgeConsent}
            onBlur={() => markTouched("ageConsent")}
          />

          <div
            className={`rounded-xl border p-4 transition ${
              visibleError("privacyConsent")
                ? "border-red-500 bg-red-50 dark:bg-red-950/20"
                : "border-brand-gold/20 bg-brand-beige/30 dark:bg-black/20"
            }`}
          >
            <label className="flex cursor-pointer items-start gap-3">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                  privacyConsent
                    ? "border-brand-gold bg-brand-gold text-white dark:text-brand-navy"
                    : visibleError("privacyConsent")
                      ? "border-red-500 bg-white"
                      : "border-brand-gold/40 bg-white dark:bg-black/20"
                }`}
              >
                <input
                  id="signup-privacy"
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  onBlur={() => markTouched("privacyConsent")}
                  className="sr-only"
                />
                {privacyConsent && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-brand-navy dark:text-brand-grey">
                  개인정보 수집 및 이용 동의{" "}
                  <span className="text-red-600">*</span>
                </span>
                <span className="mt-2 block text-xs font-medium leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/75">
                  수집 항목: 닉네임, 이름, 전화번호, 이메일, 등록교인 여부
                  표시값. 이용 목적: 회원 식별, 로그인, 문의 및 새가족 등록
                  기능 제공, 관리자 확인. 보유 기간: 회원 탈퇴 또는 수집 목적
                  달성 시까지. 동의를 거부할 수 있으나 회원가입은 제한됩니다.
                </span>
                <Link
                  href="/privacy"
                  className="mt-2 inline-block text-xs font-bold text-brand-gold hover:underline"
                >
                  개인정보처리방침 보기
                </Link>
              </span>
            </label>
            {visibleError("privacyConsent") && (
              <p className="mt-2 text-xs font-semibold text-red-600">
                {visibleError("privacyConsent")}
              </p>
            )}
          </div>

          <ConsentBox
            id="signup-accuracy"
            checked={accuracyConsent}
            invalid={Boolean(visibleError("accuracyConsent"))}
            title="입력 정보 정확성 확인 동의"
            description="회원가입 시 입력한 정보가 사실과 다르거나 허위 정보로 확인될 경우 가입이 취소되거나 계정 이용이 제한될 수 있음에 동의합니다."
            error={visibleError("accuracyConsent")}
            onChange={setAccuracyConsent}
            onBlur={() => markTouched("accuracyConsent")}
          />

          <button
            type="submit"
            disabled={submitting}
            data-glass="glow"
            className="relative flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/35 bg-brand-gold/88 px-4 py-3 text-sm font-bold text-white shadow-[0_2px_8px_rgba(88,63,47,0.18)] ring-1 ring-inset ring-white/25 backdrop-blur-md transition hover:bg-[#c2a348] disabled:cursor-not-allowed disabled:opacity-60 dark:text-brand-navy"
          >
            {submitting && <Loader2 size={16} className="animate-spin" />}
            {submitting ? "가입 중" : "가입하기"}
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between text-sm">
          <Link
            href="/login"
            className="font-semibold text-brand-gold hover:underline"
          >
            로그인
          </Link>
          <Link
            href="/"
            className="text-brand-navy-light hover:text-brand-gold dark:text-brand-grey/80"
          >
            홈으로
          </Link>
        </div>
      </div>

      <AlertModal
        isOpen={Boolean(modalMessage)}
        onClose={() => setModalMessage("")}
        title={modalTitle}
        message={modalMessage}
      />
    </div>
  );
}

function Field({
  label,
  icon,
  children,
  required = false,
  message,
  invalid,
  success = false,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  required?: boolean;
  message?: string;
  invalid?: boolean;
  success?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy dark:text-brand-grey">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </span>
      <span className="relative block">
        <span
          className={`absolute left-3 top-1/2 -translate-y-1/2 ${
            invalid ? "text-red-500" : "text-brand-gold"
          }`}
        >
          {icon}
        </span>
        {children}
      </span>
      {message && (
        <span
          className={`mt-1.5 block text-xs font-semibold ${
            invalid
              ? "text-red-600"
              : success
                ? "text-brand-green dark:text-brand-green-light"
                : "text-brand-navy-light/70 dark:text-brand-grey/70"
          }`}
        >
          {message}
        </span>
      )}
    </label>
  );
}

function MemberOption({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <label
      data-glass
      className={`relative flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-bold transition ${
        selected
          ? "border-white/35 bg-brand-gold/88 text-white ring-1 ring-inset ring-white/25 backdrop-blur-md dark:text-brand-navy"
          : "border-brand-gold/35 bg-white/45 text-brand-navy ring-1 ring-inset ring-brand-gold/20 backdrop-blur-md hover:border-brand-gold/50 dark:border-white/12 dark:bg-black/25 dark:text-brand-grey dark:ring-white/8"
      }`}
    >
      <input
        type="radio"
        name="churchMemberClaim"
        checked={selected}
        onChange={onSelect}
        className="sr-only"
      />
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
          selected ? "border-current bg-white/20" : "border-brand-gold/30"
        }`}
      >
        {selected && <Check size={14} strokeWidth={3} />}
      </span>
      {label}
    </label>
  );
}

function ConsentBox({
  id,
  checked,
  invalid,
  title,
  description,
  error,
  onChange,
  onBlur,
}: {
  id?: string;
  checked: boolean;
  invalid: boolean;
  title: string;
  description: string;
  error?: string;
  onChange: (checked: boolean) => void;
  onBlur: () => void;
}) {
  return (
    <div
      data-glass
      className={`relative rounded-xl border p-4 ring-1 ring-inset backdrop-blur-md transition ${
        invalid
          ? "border-red-500/60 bg-red-500/10 ring-white/25 dark:bg-red-950/25"
          : "border-brand-gold/35 bg-white/40 ring-brand-gold/20 dark:border-white/12 dark:bg-black/25 dark:ring-white/8"
      }`}
    >
      <label className="flex cursor-pointer items-start gap-3">
        <span
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
            checked
              ? "border-brand-gold bg-brand-gold text-white dark:text-brand-navy"
              : invalid
                ? "border-red-500 bg-white"
                : "border-brand-gold/40 bg-white dark:bg-black/20"
          }`}
        >
          <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            onBlur={onBlur}
            className="sr-only"
          />
          {checked && <Check size={14} strokeWidth={3} />}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-bold text-brand-navy dark:text-brand-grey">
            {title} <span className="text-red-600">*</span>
          </span>
          <span className="mt-2 block text-xs font-medium leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/75">
            {description}
          </span>
        </span>
      </label>
      {error && <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
    </div>
  );
}

function PasswordInput({
  id,
  value,
  visible,
  invalid,
  onChange,
  onBlur,
  onToggle,
}: {
  id?: string;
  value: string;
  visible: boolean;
  invalid: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
  onToggle: () => void;
}) {
  const Icon = visible ? EyeOff : Eye;

  return (
    <>
      <input
        id={id}
        type={visible ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        autoComplete="new-password"
        required
        minLength={10}
        className={`${inputClass(invalid)} auth-input-password`}
      />
      <button
        type="button"
        onClick={onToggle}
        data-glass="glow"
        className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-brand-navy-light/70 transition hover:bg-brand-gold/10 hover:text-brand-gold dark:text-brand-grey/70"
        aria-label={visible ? "비밀번호 숨기기" : "비밀번호 보기"}
      >
        <Icon size={17} />
      </button>
    </>
  );
}

function inputClass(invalid: boolean) {
  return invalid ? "auth-input auth-input-error" : "auth-input";
}

function validateNickname(value: string) {
  if (!value) return "닉네임을 입력해주세요.";
  if (!NICKNAME_PATTERN.test(value)) {
    return "닉네임은 한글, 영문, 숫자, 밑줄(_)만 사용해 2~30자로 입력해주세요.";
  }
  return "";
}

function validateName(value: string) {
  if (!value) return "이름을 입력해주세요.";
  if (value.length < 2 || value.length > 50) {
    return "이름은 2~50자로 입력해주세요.";
  }
  return "";
}

function validatePhone(value: string) {
  if (!value) return "전화번호를 입력해주세요.";
  if (!PHONE_PATTERN.test(value)) {
    return "올바른 전화번호 형식이 아닙니다. (예시: 010-1234-5678)";
  }
  return "";
}

function validateEmail(value: string) {
  if (!value) return "이메일을 입력해주세요.";
  if (/\s/.test(value)) return "이메일에는 공백을 사용할 수 없습니다.";
  if (value.length > 254) return "이메일은 254자 이하로 입력해주세요.";
  if (!value.includes("@")) return "이메일에는 @가 포함되어야 합니다.";
  const [localPart, domainPart, ...rest] = value.split("@");
  if (!localPart) return "@ 앞에 이메일 아이디를 입력해주세요.";
  if (!domainPart || rest.length > 0) {
    return "@ 뒤에 도메인을 올바르게 입력해주세요.";
  }
  if (!domainPart.includes(".")) {
    return "도메인에는 점(.)이 포함되어야 합니다. 예: example.com";
  }
  if (!EMAIL_PATTERN.test(value)) {
    return "이메일 형식을 다시 확인해주세요. 예: name@example.com";
  }
  return "";
}

function validatePassword(value: string) {
  if (!value) return "비밀번호를 입력해주세요.";
  if (value.length < 10) return "비밀번호는 10자 이상이어야 합니다.";
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) {
    return "비밀번호는 영문과 숫자를 모두 포함해야 합니다.";
  }
  return "";
}

function validatePasswordConfirm(password: string, passwordConfirm: string) {
  if (!passwordConfirm) return "비밀번호 확인을 입력해주세요.";
  if (password !== passwordConfirm) {
    return "비밀번호와 비밀번호 확인이 일치하지 않습니다.";
  }
  return "";
}

function validatePrivacyConsent(value: boolean) {
  return value ? "" : "개인정보 수집 및 이용에 동의해주세요.";
}

function validateAccuracyConsent(value: boolean) {
  return value
    ? ""
    : "허위 정보 입력 시 가입이 취소될 수 있음에 동의해주세요.";
}

function validateAgeConsent(value: boolean) {
  return value ? "" : "만 14세 이상인지 확인해 주세요.";
}
*/


