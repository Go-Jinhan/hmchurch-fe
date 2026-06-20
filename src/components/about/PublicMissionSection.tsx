"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  BookOpen,
  Building2,
  ChevronRight,
  GraduationCap,
  Landmark,
  Minus,
  Plus,
  Scale,
  Target,
  Video,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

type MissionTone = "gold" | "green" | "burgundy" | "navy";

type Mission = {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  icon: LucideIcon;
  tone: MissionTone;
  meta: {
    label: string;
    value: string;
  }[];
  highlights: string[];
  details: {
    title: string;
    body: string;
    tags?: string[];
    href?: string;
  }[];
};

const TONE_CLASS: Record<MissionTone, string> = {
  gold: "border-brand-gold/35 bg-brand-gold/10 text-brand-gold dark:bg-brand-gold/15",
  green: "border-brand-green/25 bg-brand-green/10 text-brand-green dark:bg-brand-green/15",
  burgundy: "border-brand-burgundy/25 bg-brand-burgundy/10 text-brand-burgundy dark:bg-brand-burgundy/15",
  navy: "border-brand-navy/10 bg-brand-navy/5 text-brand-navy dark:border-brand-gold/15 dark:bg-white/5 dark:text-brand-gold",
};

const MISSIONS: Mission[] = [
  {
    id: "self-support",
    title: "교회 자립과 성장",
    eyebrow: "Foundation",
    summary:
      "개교회 성장에 머물지 않고 장로교회 전체를 섬길 수 있도록 예배 공간, 조직, 재정, 법률 역량을 함께 세워갑니다.",
    icon: Building2,
    tone: "gold",
    meta: [
      { label: "기한", value: "2030년 건물 매입 목표" },
      { label: "공동체 규모", value: "등록 교인 100-200명 이상" },
      { label: "교회 정치", value: "장로·안수집사 임직" },
      { label: "필요 역량", value: "법률·재정 성도 양성" },
    ],
    highlights: [
      "월세 부담을 줄이고 다음 세대가 안정적으로 예배할 공간을 준비합니다.",
      "번역, 신학교, 대안학교 같은 공교회적 사역을 감당할 재정 기반을 마련합니다.",
      "교회와 목회자를 보호할 기독교인 법률 전문가와 재정 성도를 세워가기를 기도합니다.",
    ],
    details: [
      {
        title: "2030년까지 교회 건물 매입",
        body:
          "장기적인 월세 지출을 줄이고 다음 세대가 안정적으로 예배할 수 있는 공간을 확보하기 위한 우선 목표입니다.",
        tags: ["공간", "재정 안정", "다음 세대"],
      },
      {
        title: "등록 교인 100-200명 이상",
        body:
          "기초 운영비를 감당하는 수준을 넘어, 성경 주석 번역과 교육 기관 설립을 실제로 감당할 수 있는 공동체 규모를 지향합니다.",
        tags: ["자립", "공교회 사역", "공동체"],
      },
      {
        title: "법률 지원 체계",
        body:
          "공적 현안에 대해 교회가 책임 있게 목소리를 낼 때 필요한 법률 자문과 변론의 울타리를 마련하고자 합니다.",
        tags: ["변호사", "법률 자문", "공적 대응"],
      },
      {
        title: "조직교회 구성",
        body:
          "성경적인 장로교 정치가 구현되도록 장로와 안수집사 임직을 준비하며, 대의적으로 다스려지는 교회를 세워갑니다.",
        tags: ["장로교 정치", "장로", "안수집사"],
      },
      {
        title: "재정 성도 양성",
        body:
          "제8계명에 기초한 성경적 재정 원리와 경제 공부를 통해, 큰 재정을 하나님 나라와 공교회적 사명에 바르게 사용할 성도를 양성합니다.",
        tags: ["제8계명", "경제 특강", "청지기직"],
      },
    ],
  },
  {
    id: "bible-translation",
    title: "성경 주석 번역 사업",
    eyebrow: "Bible Notes",
    summary:
      "제네바, 잉글랜드, 네덜란드 주석 성경을 한국 교회에 소개하여 개혁주의 성경 해석의 토대를 넓힙니다.",
    icon: BookOpen,
    tone: "green",
    meta: [
      { label: "예상 예산", value: "출판 포함 약 10억 원" },
      { label: "시대", value: "종교개혁·웨스트민스터·도르트 총회" },
      { label: "전문 분야", value: "구약·신약·조직신학 협업" },
      { label: "목표", value: "천 권 단위 출판·보급" },
    ],
    highlights: [
      "혼합주의적 신학에 흔들리지 않도록 개혁주의 주석 성경을 번역합니다.",
      "단순 번역을 넘어 신학자들의 검토와 장기적인 출판 계획이 필요한 사역입니다.",
      "제네바 주석 성경을 시작으로 웨스트민스터와 도르트의 유산까지 확장합니다.",
    ],
    details: [
      {
        title: "제네바 주석 성경 번역",
        body:
          "존 낙스와 동료들이 영어권으로 번역하고 신학적 각주를 붙인 성경입니다. 종교개혁자들과 영국 장로교 전통에 중요한 토대가 되었습니다.",
        tags: ["스위스", "존 낙스", "종교개혁"],
      },
      {
        title: "잉글랜드 주석 성경 번역",
        body:
          "웨스트민스터 총회에 참여한 신학자들이 킹제임스 성경을 바탕으로 주석을 단 방대한 주석 성경입니다.",
        tags: ["웨스트민스터", "17세기", "장로교"],
      },
      {
        title: "네덜란드 주석 성경 번역",
        body:
          "도르트 총회의 개혁주의 신앙을 배경으로 만들어진 주석 성경으로, 유럽 개혁교회의 성경 해석 전통을 소개하는 장기 목표입니다.",
        tags: ["도르트 총회", "네덜란드", "개혁교회"],
      },
    ],
  },
  {
    id: "theology-books",
    title: "신학 서적 번역 사업",
    eyebrow: "Theology Texts",
    summary:
      "폴라누스, 튜레틴, 핫지, 워필드 등 장로교 조직신학의 핵심 저작을 번역해 한국 교회의 교과서를 회복합니다.",
    icon: Landmark,
    tone: "burgundy",
    meta: [
      { label: "예산 기준", value: "책 한 권당 약 1억 원" },
      { label: "시대", value: "16-19세기 개혁주의·프린스턴" },
      { label: "핵심 인물", value: "폴라누스·튜레틴·핫지·워필드" },
      { label: "출판 목표", value: "각 권 천 권 단위" },
    ],
    highlights: [
      "칼빈 이후 장로교 조직신학의 흐름을 한국어 교재로 정리합니다.",
      "목회자와 신학생이 바른 교과서로 공부할 수 있도록 번역과 출판을 추진합니다.",
      "미번역 또는 부분 번역에 머문 핵심 저작을 장기적으로 보급합니다.",
    ],
    details: [
      {
        title: "아만두스 폴라누스",
        body:
          "칼빈의 신학을 이어 장로교 조직신학의 뼈대를 발전시킨 인물로, 후대 프린스턴 신학에도 중요한 기초가 되었습니다.",
        tags: ["Amandus Polanus", "16-17세기", "조직신학"],
      },
      {
        title: "프란시스 튜레틴",
        body:
          "개혁주의 조직신학을 집대성한 학자로, 프린스턴 신학교에서 오랫동안 교과서처럼 사용된 중요한 저작을 남겼습니다.",
        tags: ["Francis Turretin", "17세기", "개혁파 정통주의"],
      },
      {
        title: "찰스 핫지",
        body:
          "프린스턴 신학교의 조직신학 교수로서 장로교 조직신학을 집대성한 인물입니다. 미번역된 조직신학 2, 3권 번역을 중요한 과제로 봅니다.",
        tags: ["Charles Hodge", "19세기", "프린스턴"],
      },
      {
        title: "B.B. 워필드와 17세기 개혁주의 신학자들",
        body:
          "워필드, 베자, 낙스, 불링거 등 복음과 교회 정치, 종교개혁의 핵심 유산을 남긴 저작들을 한국 교회에 소개합니다.",
        tags: ["B.B. Warfield", "Beza", "Knox", "Bullinger"],
      },
    ],
  },
  {
    id: "schools",
    title: "목회자·신학자 육성과 학교 설립",
    eyebrow: "Formation",
    summary:
      "바른 장로교 신학을 계승할 목회자와 신학자를 길러내고, 성경적 세계관을 가진 다음 세대 교육 기관을 세웁니다.",
    icon: GraduationCap,
    tone: "navy",
    meta: [
      { label: "신학교 예산", value: "매년 약 3억 원 목표" },
      { label: "교수진", value: "최소 5명, 연 1억 5천만 원" },
      { label: "신학생", value: "5-10명, 연 1억 5천만 원" },
      { label: "대안학교", value: "교사 3-5명, 학생 10-20명" },
    ],
    highlights: [
      "웨스트민스터 신앙고백과 개혁주의 신학을 깊이 가르칠 작지만 강한 신학교를 준비합니다.",
      "전문 신학자를 발굴해 해외 유학과 생활비까지 지원하는 장기 계획을 품고 있습니다.",
      "자녀들에게 교리문답과 자유민주주의 국가관을 함께 가르치는 대안학교 설립을 지향합니다.",
    ],
    details: [
      {
        title: "신학교 설립",
        body:
          "제네바 성경, 잉글랜드 주석, 칼빈 주석, 웨스트민스터 표준문서를 바탕으로 장로교 신학의 정수를 가르치는 교수진을 세웁니다.",
        tags: ["교수 5명", "신학생 5-10명", "연 3억 원"],
      },
      {
        title: "신학생과 전문 신학자 지원",
        body:
          "목회자 후보생이 생계 걱정 없이 공부하도록 생활비와 장학금을 지원하고, 조직신학·역사신학·구약학·신약학 전문 학자를 길러냅니다.",
        tags: ["월 200만 원 수준", "해외 유학", "전문 신학자"],
      },
      {
        title: "대안학교 설립",
        body:
          "철저한 교리문답 교육과 함께 건국 이념, 한미동맹, 자유시장 경제 등 성경적 세계관에 기초한 다음 세대 교육을 준비합니다.",
        tags: ["교리문답", "다음 세대", "자유민주주의"],
      },
    ],
  },
  {
    id: "video-archive",
    title: "유튜브 영상 자료 구축",
    eyebrow: "Media Archive",
    summary:
      "종이책 중심의 시대를 넘어 다음 세대가 언제 어디서나 개혁주의 설교와 교리 강의를 접하도록 영상 아카이브를 구축합니다.",
    icon: Video,
    tone: "green",
    meta: [
      { label: "축적 기간", value: "10여 년 이상" },
      { label: "핵심 콘텐츠", value: "신·구약 강해, 교리, 신조" },
      { label: "매체", value: "유튜브 재생목록" },
      { label: "목표", value: "개혁주의 신학 데이터베이스" },
    ],
    highlights: [
      "신구약 성경 강해와 주요 교리 강의를 영상 자료로 정리합니다.",
      "칼빈의 기독교 강요, 웨스트민스터 표준문서, 도르트 신조 등의 강의를 축적합니다.",
      "무너져가는 한국 장로교회의 신학 유산을 후대에 남기는 영적 투자로 봅니다.",
    ],
    details: [
      {
        title: "칼빈의 기독교 강요",
        body:
          "기독교 강요 상·중 강의 자료가 구축되어 있으며, 하권까지 이어지는 장기 아카이브로 정리합니다.",
        tags: ["칼빈", "기독교 강요", "교리"],
      },
      {
        title: "웨스트민스터와 개혁주의 신조",
        body:
          "웨스트민스터 신앙고백서, 도르트 신조, 제네바 교리문답, 소요리문답 등 개혁주의 신앙의 핵심 문서를 영상으로 배웁니다.",
        tags: ["웨스트민스터", "도르트", "제네바"],
        href: "https://www.youtube.com/watch?v=GUSDWvmkyWQ&list=PLF06YeqU21ugkBktPybqP8gGjIncwpyYS&index=134",
      },
      {
        title: "조직신학과 7대 교리",
        body:
          "조석만 박사 조직신학, 기독교 7대 교리 등 성도가 반복해서 확인할 수 있는 교리 교육 자료를 함께 정리합니다.",
        tags: ["조직신학", "7대 교리", "교리 교육"],
        href: "https://www.youtube.com/watch?v=ItDzPPCeHG4&list=PLF06YeqU21ugkBNM5HTz2ntDwpOOUTM7v",
      },
    ],
  },
];

const FOUNDATION_STATS = [
  { icon: Target, label: "2030", value: "교회 건물 매입 목표" },
  { icon: WalletCards, label: "10억 원", value: "주석 성경 번역·출판 예상" },
  { icon: Scale, label: "연 3억 원", value: "신학교 운영 기도 목표" },
  { icon: BadgeCheck, label: "5대 사명", value: "자립·번역·교육·영상" },
];

export default function PublicMissionSection() {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set([MISSIONS[0].id]));

  const toggle = (id: string) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });

  return (
    <section id="public-mission" className="scroll-mt-28 bg-white px-6 py-24 dark:bg-[#2A1B12] md:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
              Public Church Mission
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-brand-navy dark:text-brand-grey md:text-4xl">
              공교회적 사명과<br className="hidden sm:block" /> 장기 비전
            </h2>
            <div className="mt-5 h-1 w-12 bg-brand-gold" />
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90 md:text-base">
            <p>
              분당한마음개혁교회는 개교회의 부흥만이 아니라, 교단과 한국 장로교회 전체를
              살리는 공교회적 사명을 감당하고자 합니다.
            </p>
            <p className="font-semibold text-brand-navy dark:text-brand-grey">
              다섯 갈래의 사명을 하나의 여정으로 이어 정리했습니다. 각 단계를 펼치면
              목표·예산·시대·관련 인물·세부 과제까지 확인할 수 있습니다.
            </p>
          </div>
        </motion.div>

        {/* Foundation stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-brand-gold/20 bg-brand-gold/20 sm:grid-cols-4"
        >
          {FOUNDATION_STATS.map((stat) => {
            const StatIcon = stat.icon;

            return (
              <div
                key={stat.label}
                className="flex flex-col gap-3 bg-white p-6 dark:bg-[#2A1B12]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-beige/60 text-brand-gold dark:bg-white/5">
                  <StatIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <strong className="text-2xl font-bold leading-none text-brand-navy dark:text-brand-grey">
                  {stat.label}
                </strong>
                <span className="text-xs leading-relaxed text-brand-navy-light dark:text-brand-grey/85">
                  {stat.value}
                </span>
              </div>
            );
          })}
        </motion.div>

        {/* Mission journey timeline */}
        <ol className="relative mt-16 space-y-6">
          {MISSIONS.map((mission, index) => {
            const MissionIcon = mission.icon;
            const open = openIds.has(mission.id);
            const isLast = index === MISSIONS.length - 1;
            const order = String(index + 1).padStart(2, "0");

            return (
              <motion.li
                key={mission.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative sm:pl-24"
              >
                {/* Timeline connector */}
                {!isLast ? (
                  <span
                    className="absolute left-[35px] top-16 hidden w-px bg-gradient-to-b from-brand-gold/40 to-brand-gold/0 sm:block"
                    style={{ bottom: "-1.5rem" }}
                    aria-hidden="true"
                  />
                ) : null}

                {/* Timeline node */}
                <span
                  className={`absolute left-0 top-2 hidden h-[72px] w-[72px] flex-col items-center justify-center rounded-2xl border bg-white text-center shadow-sm dark:bg-[#2A1B12] sm:flex ${
                    open ? "border-brand-gold/45" : "border-brand-gold/15"
                  }`}
                  aria-hidden="true"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-gold">
                    Step
                  </span>
                  <span className="text-2xl font-bold leading-none text-brand-navy dark:text-brand-grey">
                    {order}
                  </span>
                </span>

                {/* Mission card */}
                <div
                  className={`overflow-hidden rounded-3xl border bg-brand-beige/40 transition-colors duration-300 dark:bg-[#3F2C20] ${
                    open
                      ? "border-brand-gold/40 shadow-md"
                      : "border-brand-gold/12 shadow-sm"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(mission.id)}
                    aria-expanded={open}
                    aria-controls={`mission-detail-${mission.id}`}
                    className="flex w-full items-start gap-4 px-6 py-6 text-left sm:px-8"
                  >
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${TONE_CLASS[mission.tone]}`}>
                      <MissionIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
                        <span className="sm:hidden">{order} · </span>
                        {mission.eyebrow}
                      </span>
                      <span className="mt-1 block text-xl font-bold leading-snug text-brand-navy dark:text-brand-grey md:text-2xl">
                        {mission.title}
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90">
                        {mission.summary}
                      </span>
                    </span>
                    <span
                      className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        open
                          ? "border-brand-gold/40 bg-brand-gold/15 text-brand-gold"
                          : "border-brand-gold/20 text-brand-navy-light dark:text-brand-grey/80"
                      }`}
                    >
                      {open ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {/* Always-visible meta + highlights */}
                  <div className="border-t border-brand-gold/12 px-6 py-6 sm:px-8">
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {mission.meta.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-2xl bg-white/70 px-4 py-3 dark:bg-white/5"
                        >
                          <dt className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
                            {item.label}
                          </dt>
                          <dd className="mt-1 text-sm font-semibold leading-snug text-brand-navy dark:text-brand-grey">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 space-y-3">
                      {mission.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="flex gap-3 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90"
                        >
                          <BadgeCheck
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-green dark:text-brand-gold"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Expandable detailed tasks */}
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        id={`mission-detail-${mission.id}`}
                        key="detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-brand-gold/12 px-6 py-7 sm:px-8">
                          <h4 className="text-sm font-bold text-brand-navy dark:text-brand-grey">
                            세부 과제
                          </h4>
                          <div className="mt-4 grid gap-4 md:grid-cols-2">
                            {mission.details.map((detail) => (
                              <article
                                key={detail.title}
                                className="rounded-2xl border border-brand-gold/10 bg-white/70 p-5 shadow-sm dark:bg-[#3F2C20]"
                              >
                                <h5 className="text-base font-bold text-brand-navy dark:text-brand-grey">
                                  {detail.title}
                                </h5>
                                <p className="mt-3 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90">
                                  {detail.body}
                                </p>
                                {detail.tags ? (
                                  <div className="mt-4 flex flex-wrap gap-2">
                                    {detail.tags.map((tag) => (
                                      <span
                                        key={tag}
                                        className="rounded-full border border-brand-gold/15 bg-brand-beige/55 px-3 py-1 text-[11px] font-medium text-brand-navy-light dark:bg-white/5 dark:text-brand-grey/90"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                ) : null}
                                {detail.href ? (
                                  <a
                                    href={detail.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold transition-colors hover:text-brand-gold-dark"
                                  >
                                    참고 영상 보기
                                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                                  </a>
                                ) : null}
                              </article>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
