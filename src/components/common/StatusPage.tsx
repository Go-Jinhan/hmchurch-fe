"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Home,
  LogIn,
  MapPin,
  RotateCcw,
  UserPlus,
  BookOpen,
  Sparkles,
  Bug,
} from "lucide-react";

type StatusIconName =
  | "arrow-right"
  | "calendar"
  | "home"
  | "login"
  | "map-pin"
  | "retry"
  | "user-plus"
  | "book-open"
  | "sparkles"
  | "bug";

type StatusAction = {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: StatusIconName;
};

const ICONS = {
  "arrow-right": ArrowRight,
  calendar: CalendarDays,
  home: Home,
  login: LogIn,
  "map-pin": MapPin,
  retry: RotateCcw,
  "user-plus": UserPlus,
  "book-open": BookOpen,
  sparkles: Sparkles,
  bug: Bug,
} as const;

type StatusPageProps = {
  status: string;
  eyebrow: string;
  title: string;
  description: React.ReactNode;
  imageCaption: string;
  primaryAction: StatusAction;
  secondaryAction?: StatusAction;
  extraAction?: StatusAction;
  quickLinks?: StatusAction[];
  bottomContent?: React.ReactNode;
};

const DEFAULT_QUICK_LINKS: StatusAction[] = [
  {
    label: "홈으로 돌아가기",
    href: "/",
    icon: "home",
  },
  {
    label: "예배 안내",
    href: "/services",
    icon: "calendar",
  },
  {
    label: "찾아오시는 길",
    href: "/contact",
    icon: "map-pin",
  },
];

function StatusButton({
  action,
  variant,
}: {
  action: StatusAction;
  variant: "primary" | "secondary";
}) {
  const Icon = ICONS[action.icon ?? "arrow-right"];
  const className =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-gold/20 transition hover:bg-brand-gold-dark dark:text-[#2C1D13]"
      : "inline-flex items-center justify-center gap-2 rounded-full border border-brand-gold/55 bg-white/55 px-6 py-3 text-sm font-bold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold dark:bg-[#3F2C20]/55 dark:text-brand-grey";

  const children = (
    <>
      {action.label}
      <Icon className="h-4 w-4" aria-hidden="true" />
    </>
  );

  if (action.href) {
    return (
      <Link href={action.href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={action.onClick} className={className}>
      {children}
    </button>
  );
}

export default function StatusPage({
  status,
  eyebrow,
  title,
  description,
  imageCaption,
  primaryAction,
  secondaryAction,
  extraAction,
  quickLinks = DEFAULT_QUICK_LINKS,
  bottomContent,
}: StatusPageProps) {
  return (
    <section className="relative isolate flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-brand-beige px-6 py-32 dark:bg-[#2A1B12] md:px-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(var(--brand-gold)_1px,transparent_1px)] opacity-15 [background-size:22px_22px] dark:opacity-10" />
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-brand-grey/70 to-transparent dark:from-[#3F2C20]/80" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div data-glass className="order-2 relative overflow-hidden rounded-[2rem] bg-[#F1E4D3] p-6 shadow-2xl shadow-brand-navy/10 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 dark:bg-[#3F2C20]/75 dark:shadow-black/20 sm:p-8 lg:order-1">
          <div data-glass className="absolute right-6 top-6 rounded-full bg-white/40 px-3 py-1 text-xs font-bold tracking-[0.24em] text-brand-gold border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 dark:bg-white/[0.06]">
            {status}
          </div>

          <div className="mt-12 aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-brand-grey dark:bg-[#302016]">
            <Image
              src="/images/hmchurch-img.jpg"
              alt="분당한마음개혁교회 예배당"
              width={960}
              height={720}
              priority
              className="h-full w-full object-cover object-center opacity-90"
            />
          </div>

          <div className="mt-6 border-t border-brand-gold/15 pt-6">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-gold">
              Hanmaum Reformed Church
            </p>
            <p className="mt-2 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/80">
              {imageCaption}
            </p>
          </div>
        </div>

        <div className="contents lg:order-2 lg:block lg:max-w-3xl">
          <div className="order-1 lg:order-none">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand-gold">
              {eyebrow}
            </p>
            <h1 className="mt-4 text-2xl md:text-4xl font-extrabold leading-tight tracking-tight text-brand-navy dark:text-brand-grey md:text-6xl">
              {title}
            </h1>
          </div>

          <div className="order-3 lg:order-none">
            <div className="max-w-2xl text-base leading-8 text-brand-navy-light dark:text-brand-grey/80 md:text-lg lg:mt-6 space-y-3">
              {description}
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <StatusButton action={primaryAction} variant="primary" />
              {secondaryAction && (
                <StatusButton action={secondaryAction} variant="secondary" />
              )}
              {extraAction && (
                <StatusButton action={extraAction} variant="secondary" />
              )}
            </div>

            {bottomContent ? (
              <div className="mt-10">{bottomContent}</div>
            ) : quickLinks && quickLinks.length > 0 ? (
              <div className="mt-12 grid gap-4 md:grid-cols-3">
                {quickLinks.map((item) => {
                  const Icon = ICONS[item.icon ?? "arrow-right"];

                  return (
                    <Link
                      key={`${item.href}-${item.label}`}
                      href={item.href ?? "/"}
                      data-glass
                      className="group relative rounded-2xl bg-white/45 p-5 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 transition hover:-translate-y-1 hover:border-brand-gold/50 hover:bg-white/70 hover:shadow-lg hover:shadow-brand-navy/5 dark:bg-[#3F2C20]/55 dark:hover:bg-[#4A3527]/70"
                    >
                      <span
                        data-glass
                        className="relative flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/12 text-brand-gold border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 transition group-hover:bg-brand-gold group-hover:text-white"
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h2 className="mt-4 text-base font-bold text-brand-navy dark:text-brand-grey">
                        {item.label}
                      </h2>
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
