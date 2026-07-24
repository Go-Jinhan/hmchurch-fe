import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Home, MapPin } from "lucide-react";

const QUICK_LINKS = [
  {
    title: "홈으로 돌아가기",
    description: "교회의 소개와 신앙 고백, 주요 안내를 다시 확인합니다.",
    href: "/",
    icon: Home,
  },
  {
    title: "예배 안내",
    description: "주일 예배와 교리 교육 일정을 확인합니다.",
    href: "/services",
    icon: CalendarDays,
  },
  {
    title: "찾아오시는 길",
    description: "교회 위치와 교통 안내를 확인합니다.",
    href: "/contact",
    icon: MapPin,
  },
] as const;

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-brand-beige px-6 py-32 dark:bg-[#2A1B12] md:px-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(var(--brand-gold)_1px,transparent_1px)] opacity-15 [background-size:22px_22px] dark:opacity-10" />
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-brand-grey/70 to-transparent dark:from-[#3F2C20]/80" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div data-glass className="order-2 relative overflow-hidden rounded-[2rem] bg-[#F1E4D3] p-6 shadow-2xl shadow-brand-navy/10 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 dark:bg-[#3F2C20]/75 dark:shadow-black/20 sm:p-8 lg:order-1">
          <div data-glass className="absolute right-6 top-6 rounded-full bg-white/40 px-3 py-1 text-xs font-bold tracking-[0.24em] text-brand-gold border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 dark:bg-white/[0.06]">
            404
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
              요청하신 주소를 찾을 수 없습니다. 아래 안내를 통해 필요한 페이지로 이동해 주세요.
            </p>
          </div>
        </div>

        <div className="contents lg:order-2 lg:block lg:max-w-3xl">
          <div className="order-1 lg:order-none">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand-gold">
              Page Not Found
            </p>
            <h1 className="mt-4 text-2xl md:text-4xl font-extrabold leading-tight tracking-tight text-brand-navy dark:text-brand-grey md:text-6xl">
              찾으시는 페이지가
              <br />
              존재하지 않습니다.
            </h1>
          </div>

          <div className="order-3 lg:order-none">
            <p className="max-w-2xl text-base leading-8 text-brand-navy-light dark:text-brand-grey/80 md:text-lg lg:mt-6">
              주소가 변경되었거나 삭제된 페이지일 수 있습니다. 분당한마음개혁교회의 주요 안내 페이지에서 다시 시작해 주세요.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                data-glass className="relative inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-brand-gold/88 px-6 py-3 text-sm font-bold text-white ring-1 ring-inset ring-white/25 backdrop-blur-md shadow-lg shadow-brand-gold/20 transition hover:bg-brand-gold-dark dark:text-[#2C1D13]"
              >
                홈으로 이동
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                data-glass className="relative inline-flex items-center justify-center gap-2 rounded-full bg-white/45 px-6 py-3 text-sm font-bold text-brand-navy border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 transition hover:border-brand-gold/60 hover:text-brand-gold dark:bg-[#3F2C20]/55 dark:text-brand-grey"
              >
                교회 위치 보기
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-glass className="group relative rounded-2xl bg-white/45 p-5 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 transition hover:-translate-y-1 hover:border-brand-gold/50 hover:bg-white/70 hover:shadow-lg hover:shadow-brand-navy/5 dark:bg-[#3F2C20]/55 dark:hover:bg-[#4A3527]/70"
                >
                  <span data-glass className="relative flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/12 text-brand-gold border border-white/50 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:ring-white/8 transition group-hover:bg-brand-gold group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-base font-bold text-brand-navy dark:text-brand-grey">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-brand-navy-light dark:text-brand-grey/75">
                    {item.description}
                  </p>
                </Link>
              );
            })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
