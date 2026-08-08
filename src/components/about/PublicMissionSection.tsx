"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Building2,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Landmark,
  Pin,
  Video,
} from "lucide-react";
import MissionDetailModal from "./MissionDetailModal";
import type { MissionCategory } from "./MissionDetailModal";
import SectionFade from "@/components/common/SectionFade";

/* ───────────────────────────────────────────
   데이터: 원본 텍스트를 기반으로 보강된 버전
   ─────────────────────────────────────────── */

const MISSION_CATEGORIES: MissionCategory[] = [
  /* ── 01. 교회 자립과 성장 ── */
  {
    id: "self-support",
    title: "교회 자립과 성장",
    eyebrow: "Mission Category 01",
    summary:
      "공교회적 사명을 감당하기 위한 기초 체력입니다. 예배 공간, 공동체 규모, 법률·재정 역량, 장로교 정치 구조를 함께 세워갑니다.",
    detailSummary: [
      "오늘날 참된 진리가 위협받고 교회를 향한 세상의 핍박이 거세지는 위기 속에서 교회가 영적, 물리적, 경제적으로 든든히 자립하는 것은 선택이 아닌 필수입니다.",
      "이는 무너져가는 장로교 신학을 다시 세우고, 거대한 번역 사업을 완수하며, 반기독교적인 악법들로부터 교회를 지켜내는 '공교회적 사명'을 온전히 감당하기 위한 필수적인 동력입니다.",
    ],
    icon: Building2,
    tone: "gold",
    goals: [
      {
        title: "2030년까지 교회 건물 매입",
        summary:
          "재정적 압박을 줄이고 다음 세대가 안정적으로 예배할 수 있는 공간을 확보합니다.",
        details: [
          "교회가 계속 월세를 부담하게 되면 향후 막대한 재정이 소모되므로, 재정적 압박을 줄이고 다음 세대가 안정적으로 예배할 수 있는 공간을 확보하기 위해 2030년까지 상가 건물을 매입하는 것을 우선적 목표로 합니다.",
        ],
        meta: [
          { label: "기한", value: "2030년" },
          { label: "분야", value: "예배 공간·재정 안정" },
          { label: "목적", value: "다음 세대 예배 터전" },
        ],
        tags: ["건물 매입", "자립", "다음 세대"],
      },
      {
        title: "등록 교인 100~200명 이상",
        summary:
          "약 10억 원 규모의 번역 사업, 신학교 설립 등 공교회적 사역들을 감당할 공동체 규모를 지향합니다.",
        details: [
          "교회 운영비 등 기초적인 재정 자립을 이룰 수 있는 최소 인원인 100명을 넘어 200명 이상의 규모로 성장하기를 기도합니다.",
          "이는 단순한 개교회의 양적 부흥 욕망이 아니라 약 10억 원 규모의 성경 주석 번역 사업, 신학교 및 대안학교 설립 등 무너져가는 한국 장로교회와 대한민국을 살리기 위한 거대한 공교회적 사역들을 온전히 감당하기 위함입니다.",
        ],
        meta: [
          { label: "규모", value: "100~200명 이상" },
          { label: "성격", value: "개교회 성장보다 사명 수행" },
          { label: "연결 사역", value: "번역·신학교·대안학교" },
        ],
        tags: ["재정 자립", "공동체", "공교회 사역"],
      },
      {
        title: "변호사 성도 확보",
        summary:
          "교회를 핍박하는 악법에 저항하고, 명예훼손·고발로부터 교회와 목회자를 보호할 법적 울타리를 세웁니다.",
        details: [
          "교회를 핍박하는 악법에 저항하고 목소리를 내야 할 때, 명예훼손이나 고발 등으로부터 교회와 목회자를 보호해 줄 수 있는 기독교인 변호사의 무료 변론과 법적 지원이 절실히 요구됩니다.",
          "인터넷이나 SNS 등에서 바른 목소리를 내는 목회자를 명예훼손이나 모욕죄 고발로부터 적극적으로 방어해 줄 수 있는 기독교 우파 변호사의 무료 변론과 법적 울타리가 시급히 필요합니다.",
        ],
        bulletList: {
          heading: "교회를 위협하는 주요 악법들",
          items: [
            "포괄적 차별금지법",
            "방송통신법 개정안 (정보통신망법 개정안)",
            "종교법인 해산법 (민법 일부개정법률안)",
            "모자보건법 개정안",
            "학생인권조례 등",
          ],
        },
        meta: [
          { label: "필요 역량", value: "기독교인 변호사" },
          { label: "지원 방식", value: "무료 변론·법률 자문" },
          { label: "관련 현안", value: "차별금지법·종교법인·학생인권조례 등" },
        ],
        tags: ["법률 지원", "공적 대응", "교회 보호"],
      },
      {
        title: "조직교회 구성 (장로·안수집사 임직)",
        summary:
          "성경적 장로교 교회 정치를 온전히 구현하도록 장로와 안수집사 임직을 준비합니다.",
        details: [
          "성경적인 장로교 교회 정치를 온전히 구현하기 위하여, 교회를 대의적으로 다스릴 장로와 안수집사 임직이 이루어지도록 간절히 기도하며 흔들림 없이 자립하는 조직교회를 세워가고자 합니다.",
        ],
        meta: [
          { label: "교회 정치", value: "장로교 정치" },
          { label: "직분", value: "장로·안수집사" },
          { label: "목표", value: "흔들림 없는 조직교회" },
        ],
        tags: ["장로", "안수집사", "조직교회"],
      },
      {
        title: "재정 성도 양성",
        summary:
          "제8계명에 입각한 성경적 재정 원리를 가르치며, 공교회적 사명을 위해 큰 재정을 바르게 사용할 성도를 세웁니다.",
        details: [
          "교회의 굵직한 번역 사업과 신학교 설립 등을 위해서는 성도 개인의 부를 넘어 공교회적 목적에 헌신할 수 있는 100억 이상의 자산을 가진 큰 사업가(재정 성도) 10명이 세워지기를 30년 전부터 간절히 기도해 오고 있습니다.",
          "이를 위해 목회자가 직접 제8계명에 입각한 성경적 재정 원리를 가르치며, 주기적인 경제 특강과 스터디 팀 운영을 통해 성도들에게 부동산 및 주식 투자와 경제 공부를 끊임없이 훈련시킵니다.",
          "큰 재정을 관리하려면 그에 맞는 그릇이 준비되어야 합니다. 사치스러운 소비 습관을 철저히 통제하고 십일조와 특별 선교 헌금 등 공교회적 사역과 하나님 나라를 위해 헌금을 하고, 가정과 이웃을 돌보는 데 돈을 짜임새 있게 사용하는 훈련이 필요합니다.",
        ],
        meta: [
          { label: "기도 목표", value: "100억 이상 자산가 10명" },
          { label: "교육 기준", value: "제8계명에 입각한 재정 원리" },
          { label: "훈련", value: "경제 특강·스터디·헌금 훈련" },
        ],
        tags: ["제8계명", "청지기직", "경제 공부"],
      },
    ],
  },

  /* ── 02. 성경 번역 사업 ── */
  {
    id: "bible-translation",
    title: "성경 번역 사업",
    eyebrow: "Mission Category 02",
    summary:
      "종교개혁과 개혁파 정통주의의 주석 성경을 번역해, 성도들이 개혁주의 성경 해석으로 무장하도록 돕는 사역입니다.",
    detailSummary: [
      "웨스트민스터 총회 학자들이 남긴 『잉글랜드 주석 성경』, 종교개혁의 산물인 『제네바 주석 성경』, 그리고 도르트 총회에서 만들어진 『네덜란드 주석 성경』은 우리 성도들이 혼합주의적인 신학에 흔들리지 않도록 지켜주는 훌륭한 무기입니다.",
      "이 세 가지 주석 성경은 성도들이 칼빈주의적이며 개혁주의적인 성경 해석으로 철저히 무장할 수 있도록 돕는 필수적인 교과서 역할을 합니다.",
      "이 거대한 프로젝트는 단순한 번역 작업이 아니라, 구약학자, 신약학자, 조직신학자 등 여러 전문가들이 힘을 합쳐 오랜 시간 매달려야 하는 중요한 공교회적 사역입니다.",
      "이를 온전히 번역하여 한국 교회에 보급하기 위해 천 권 단위의 출판을 하려면 약 10억 원이라는 큰 규모의 예산이 필요할 것으로 예상하고 있습니다.",
    ],
    icon: BookOpen,
    tone: "green",
    goals: [
      {
        title: "잉글랜드 주석 성경 번역 (웨스트민스터)",
        summary:
          "웨스트민스터 총회 학자들이 킹제임스 성경에 주석을 단 방대한 신학 해설서입니다.",
        details: [
          "웨스트민스터 신앙고백서를 작성한 총회에 참석했던 당대 최고의 신학자들이 킹제임스 성경을 바탕으로 주석을 단 성경으로, 이른바 '잉글랜드 주석 성경'으로 불립니다.",
          "제네바 주석 성경보다 훨씬 방대한 분량의 해설이 담겨 있으며, 종교개혁과 웨스트민스터 학자들의 깊이 있는 신학적 정수가 모두 녹아들어 있습니다.",
        ],
        meta: [
          { label: "지역", value: "잉글랜드" },
          { label: "관련 회의", value: "웨스트민스터 총회" },
          { label: "특징", value: "방대한 신학 해설" },
        ],
        tags: ["웨스트민스터", "17세기", "장로교"],
      },
      {
        title: "제네바 주석 성경 번역 (스위스)",
        summary:
          "존 낙스와 동료들이 영어권으로 번역한, 종교개혁자들의 신앙의 토대가 된 성경입니다.",
        details: [
          "칼빈의 제자인 존 낙스와 그의 동료들이 영어권으로 번역하고 하단에 짧고 명확한 신학적 각주(관주)를 달아놓은 성경입니다.",
          "종교개혁자들이 킹제임스 성경보다 훨씬 더 소중하게 사용했으며, 훗날 웨스트민스터 총회를 이룬 기라성 같은 영국의 신학자들을 길러낸 신앙의 든든한 토대가 되어준 성경입니다.",
        ],
        meta: [
          { label: "지역", value: "스위스·영어권" },
          { label: "관련 인물", value: "존 낙스와 동료들" },
          { label: "시대", value: "종교개혁" },
        ],
        tags: ["제네바", "존 낙스", "종교개혁"],
      },
      {
        title: "네덜란드 주석 성경 번역 (도르트 총회)",
        summary:
          "도르트 총회 학자들이 만든 개혁주의 성경 해석의 완벽한 교과서입니다.",
        details: [
          "장로교의 기준이 웨스트민스터라면, 유럽 개혁교회(네덜란드 등)의 신앙을 견고하게 지탱하는 또 다른 핵심 기둥이 바로 도르트 신조입니다. 이 도르트 총회에서 학자들이 심혈을 기울여 만든 네덜란드 주석 성경은 개혁주의 성경 해석의 완벽한 교과서 중 하나입니다.",
          "잉글랜드와 제네바 주석 성경에 이어, 교회의 재정적 여유와 역량이 확보되는 대로 이 도르트 주석 성경까지 한국 교회에 소개하는 것이 궁극적인 목표입니다.",
        ],
        meta: [
          { label: "지역", value: "네덜란드" },
          { label: "관련 회의", value: "도르트 총회" },
          { label: "목표", value: "개혁교회 해석 전통 소개" },
        ],
        tags: ["도르트", "개혁교회", "장기 목표"],
      },
    ],
  },

  /* ── 03. 신학 서적 번역 사업 ── */
  {
    id: "theology-books",
    title: "신학 서적 번역 사업",
    eyebrow: "Mission Category 03",
    summary:
      "칼빈 이후 장로교 조직신학의 흐름을 세운 핵심 저작들을 번역해, 한국 장로교회가 바른 교과서로 공부하도록 돕습니다.",
    detailSummary: [
      "장로교 조직신학은 칼빈의 『기독교 강요』를 기초로 하여 아만두스 폴라누스가 발전시켰고, 프란시스 튜레틴이 이를 완성했으며, 이를 바탕으로 미국 장로교회의 찰스 핫지가 집대성했습니다.",
      "이들의 저서는 한국 장로교 목회자들이 바른 신학을 공부하기 위해 반드시 읽어야 할 필수 교과서이자 장로교 신학의 핵심 근간입니다.",
      "수많은 목회자들이 바른 교과서 없이 공부해야 하는 이 안타까운 현실을 타개하기 위해, 우리 교회의 손으로 직접 이 소중한 교과서들을 모두 번역해 한국 교회에 보급하겠다는 강력한 사명감이 있습니다.",
      "찰스 핫지의 『조직신학 미번역본(2, 3권)』과 폴라누스, 튜레틴 등의 신학 책들을 한국어로 번역하여 각각 천 권 단위로 출판 및 보급하는 것을 목표로 하고 있습니다.",
    ],
    icon: Landmark,
    tone: "burgundy",
    goals: [
      {
        title: "아만두스 폴라누스 조직신학 책 번역",
        summary:
          "칼빈의 신학을 이어 장로교 조직신학의 뼈대를 발전시킨 인물의 미번역 저작입니다.",
        details: [
          "칼빈의 수제자인 테오도르 베자(Beza)는 훌륭한 학자였으나 별도의 조직신학 책을 집필하지 않았습니다. 이에 칼빈의 신학을 온전히 이어받아 장로교 조직신학을 더욱 발전시키고 완성한 인물이 바로 폴라누스입니다.",
          "그의 저서는 훗날 찰스 핫지가 자신의 신학을 전개하는 데 기초로 삼았을 만큼 중요한 핵심 뼈대입니다.",
          "그럼에도 한국 장로교회에는 아직 번역되지 않은 부끄러운 현실이기에, 이를 번역하여 한국 교회의 신학적 기초를 튼튼히 하고자 합니다.",
        ],
        meta: [
          { label: "관련 인물", value: "Amandus Polanus" },
          { label: "시대", value: "16~17세기" },
          { label: "분야", value: "조직신학" },
        ],
        tags: ["폴라누스", "조직신학", "미번역"],
      },
      {
        title: "프란시스 튜레틴 조직신학 책 번역",
        summary:
          "프린스턴 신학교에서 40~50년간 교과서로 사용된 개혁주의 조직신학의 집대성 저작입니다.",
        details: [
          "폴라누스의 신학을 바탕으로 개혁주의 조직신학을 더욱 집대성한 위대한 신학자입니다.",
          "미국 프린스턴 신학교의 찰스 핫지가 무려 40~50년 동안 자신의 교과서처럼 학생들에게 가르쳤던 책이 바로 튜레틴의 조직신학이었습니다.",
          "이토록 장로교의 근간이 되는 중요한 교과서임에도 불구하고, 한국에는 오래전 1권만 번역되었을 뿐 전체가 온전히 번역되지 않았습니다.",
        ],
        meta: [
          { label: "관련 인물", value: "Francis Turretin" },
          { label: "시대", value: "17세기" },
          { label: "전통", value: "개혁파 정통주의" },
          { label: "한국 번역", value: "1권만 번역됨" },
        ],
        tags: ["튜레틴", "프린스턴", "개혁파 정통주의"],
      },
      {
        title: "찰스 핫지 조직신학 책 번역",
        summary:
          "장로교 신학의 아버지 — 총 3권 중 2·3권이 미번역인 탄식스러운 현실을 타개합니다.",
        details: [
          "미국 북장로교회의 프린스턴 신학교 조직신학 교수로서, 폴라누스와 튜레틴의 유산을 바탕으로 오늘날 장로교 조직신학을 완성한 '장로교 신학의 아버지'와 같은 인물입니다.",
          "140년의 역사를 가진 한국 장로교회가 찰스 핫지의 조직신학조차 판매 부진과 출판사 재정 문제로 총 3권 중 1권만 번역하고 2, 3권은 출판하지 못한 것은 대단히 탄식스러운 일입니다.",
        ],
        meta: [
          { label: "관련 인물", value: "Charles Hodge" },
          { label: "시대", value: "19세기" },
          { label: "과제", value: "조직신학 2·3권 미번역" },
        ],
        tags: ["핫지", "프린스턴", "장로교 조직신학"],
      },
      {
        title: "B.B. 워필드 신학전집 책 번역",
        summary:
          "\"올바른 장로교 정치가 복음을 잘 보존한다\" — 복음과 교회 정치의 관계를 밝힌 학자입니다.",
        details: [
          "훌륭한 후대 칼빈주의 신학자로, \"올바른 장로교 정치가 복음을 잘 보존한다\"며 복음과 교회 정치의 관계를 '복음과 그릇'의 관계로 훌륭하게 비유한 학자입니다.",
        ],
        meta: [
          { label: "관련 인물", value: "B.B. Warfield" },
          { label: "시대", value: "19~20세기" },
          { label: "주제", value: "복음과 장로교 정치" },
        ],
        tags: ["워필드", "프린스턴", "교회 정치"],
      },
      {
        title: "17세기 개혁주의 신학자 책 번역 (베자·낙스·불링거 등)",
        summary:
          "종교개혁의 뼈대를 세운 위대한 선조들의 저작을 번역해 신학의 역사적 토대를 회복합니다.",
        details: [
          "이들은 종교개혁의 뼈대를 세운 위대한 선조들입니다. 베자는 칼빈의 수제자로서 그의 사역을 계승했으며, 존 낙스는 스코틀랜드와 영국의 장로교를 세우고 기라성 같은 웨스트민스터 학자들을 길러낸 젖줄인 '제네바 주석 성경'의 영어권 번역을 주도했습니다.",
        ],
        meta: [
          { label: "관련 인물", value: "베자·낙스·불링거 등" },
          { label: "시대", value: "종교개혁·17세기" },
        ],
        tags: ["베자", "존 낙스", "불링거"],
      },
    ],
  },

  /* ── 04. 목회자·신학자 육성 및 신학교와 방과 후 학교·교리학교 설립 ── */
  {
    id: "schools",
    title: "목회자·신학자 육성 및 신학교와 방과 후 학교·교리학교 설립",
    eyebrow: "Mission Category 04",
    summary:
      "바른 장로교 신학을 계승할 목회자와 신학자를 길러내고, 성경적 세계관을 가진 다음 세대 교육 기관을 세우는 비전입니다.",
    detailSummary: [
      "오늘날 한국 교회는 정통 장로교 신학의 근간인 『웨스트민스터 신앙고백서』마저 필수 교육에서 제외될 만큼 심각한 신학적 변질과 위기를 겪고 있습니다.",
      "동시에 우리의 자녀들이 자라나는 공교육 현장은 좌파 사회주의, 반미주의, 동성애 옹호 등 반기독교적이고 편향된 이념으로 심각하게 오염되어, 더 이상 자녀들의 영혼과 가치관을 마음 놓고 맡길 수 없는 절체절명의 위기에 처해 있습니다.",
      "오직 바른 신앙으로 장로교 신학의 뼈대를 계승할 훌륭한 목회자와 신학자를 우리 손으로 발굴하고 또한, 철저한 성경적 교리 교육을 바탕으로 올바른 우파적 역사관과 자유민주주의 국가관을 갖춘 다음 세대 리더들을 길러내기 위한 '신학교'와 '방과 후 학교·교리학교'를 설립할 것입니다.",
    ],
    icon: GraduationCap,
    tone: "navy",
    goals: [
      {
        title: "신학교 설립",
        summary:
          "장로교의 정수를 가르치는 작지만 강한 신학교 — 교수 5명, 신학생 5~10명 규모.",
        details: [
          "목회자들이 기독교 강요를 한 번도 제대로 읽지 않고 목사 안수를 받으며, 자유주의 신학자들이 보수 교단 신학교에 들어와 가르치는 등 정통 장로교 신학이 심각하게 무너져 내린 절망적인 현실입니다.",
          "이에 바른 장로교 신학을 사랑하는 교수진을 구성하여, 제네바 성경, 잉글랜드 주석, 칼빈의 주석 등을 바탕으로 장로교의 정수를 온전히 가르치는 작지만 강한 신학교를 세우고자 합니다.",
        ],
        subSections: [
          {
            icon: "👨‍🏫",
            title: "교수진 지원 (연 1억 5천만 원)",
            content:
              "바른 신학을 가르칠 훌륭한 교수님 최소 5명을 모시고, 이분들이 안정적으로 후학을 양성할 수 있도록 각 교수님께 월 200~300만 원(1인당 연 약 3천만 원)의 정당한 사례비를 지원합니다.",
          },
          {
            icon: "🧑‍🎓",
            title: "신학생 지원 (연 1억 5천만 원, 유학 포함 약 10억 원)",
            content:
              "무너진 장로교회를 다시 세울 훌륭한 목회자 후보생 5~10명을 선발하여, 아르바이트나 생계 걱정 없이 신학 공부에만 전념할 수 있도록 월 200만 원 수준의 장학금과 생활비를 전적으로 지원합니다. 조직신학, 역사신학, 구약학, 신약학을 전공할 최소 4명의 훌륭한 '전문 신학자'를 발굴하여 해외 유학을 보내고 생활비를 전적으로 지원하여 학자로 키워내기 위해 헌신합니다.",
          },
        ],
        meta: [
          { label: "교수진", value: "최소 5명" },
          { label: "신학생", value: "5~10명" },
          { label: "운영 예산", value: "매년 약 3억 원" },
          { label: "유학 포함", value: "약 10억 원 예상" },
        ],
        tags: ["신학교", "교수 지원", "신학생 지원"],
      },
      {
        title: "'방과 후 학교' 또는 '교리학교' 설립",
        summary:
          "철저한 교리문답 교육과 우파적 국가관·역사관을 가르치는 '방과 후 학교' 또는 '교리학교'를 분기별 파트타임으로 운영합니다.",
        details: [
          "오늘날의 공교육은 좌파 사회주의, 반미주의, 동성애 옹호 등 반기독교적이고 편향된 윤리관으로 물들어 있어 자녀들을 맡기기 어려운 위기에 처해 있습니다. 따라서 자녀들에게 철저한 교리문답 교육과 더불어 이승만 대통령의 건국 이념, 한미동맹의 가치, 자유 시장 경제 등 올바른 우파적 국가관과 역사관을 가르치기 위해 교육 사업이 필수적입니다.",
          "이 분야에서 오랫동안 일해 온 이지성 작가님의 조언에 따라 '방과 후 학교'나 '교리학교' 형태로 교육 사업 진행합니다. 학교에서 채워 주지 못하는 부분을 교회에서 분기별 파트타임으로 운영해 우파 역사와 교리 교육을 보충해 주는 방향으로 계획해 봅니다.",
          "기독교 우파 대안 학교 설립의 현실적 어려움이라고 할 수 있는 비용 문제와 정부의 압박을 신경 쓰지 않아도 되고, 교회 안에 실력 있고 훌륭한 성도들도 교사로 참여할 수 있기에 인력 수급도 훨씬 수월할 것으로 보입니다.",
        ],
        meta: [
          { label: "형태", value: "방과 후 학교·교리학교" },
          { label: "운영", value: "분기별 파트타임" },
          { label: "교육", value: "교리문답·우파 역사관·국가관" },
        ],
        tags: ["방과 후 학교", "교리학교", "교리문답"],
      },
    ],
  },

  /* ── 05. 유튜브 영상 자료 구축 ── */
  {
    id: "video-archive",
    title: "유튜브 영상 자료 구축",
    eyebrow: "Mission Category 05",
    summary:
      "영상 중심의 시대에도 개혁주의 진리를 배울 수 있도록 설교와 교리 강의를 장기 아카이브로 정리하는 사역입니다.",
    detailSummary: [
      "종이책의 시대가 저물고 정보의 흐름이 영상으로 급변한 오늘날, 시대적 변화 속에서도 자료가 없어 개혁주의 진리를 배우지 못하는 안타까운 일이 없도록 설교 영상 자료를 구축합니다.",
      "우리 교회는 다음 세대가 언제 어디서나 진리의 말씀을 접하고 바른 신학의 뼈대를 세울 수 있도록, 지난 10여 년간 목회자의 뼈를 깎는 헌신을 통해 '거대한 개혁주의 신학 영상 데이터베이스'를 구축해 오고 있습니다.",
      "이는 단순한 설교 기록을 넘어, 무너져가는 한국 장로교회의 귀중한 신학 유산을 후대에 온전히 물려주기 위한 우리 교회의 가장 위대한 영적 투자입니다.",
    ],
    icon: Video,
    tone: "green",
    goals: [
      {
        title: "신·구약 성경 강해 설교 전체",
        summary:
          "다음 세대가 언제 어디서나 성경 본문을 배우도록 강해 설교를 체계적으로 축적합니다.",
        details: [
          "다음 세대가 언제 어디서나 성경 본문을 배우도록 신약과 구약 강해 설교 자료를 체계적으로 축적합니다.",
        ],
        checklist: [
          { label: "신약 성경", done: false },
          { label: "구약 성경", done: false },
        ],
        meta: [
          { label: "범위", value: "신약·구약 전체" },
          { label: "매체", value: "유튜브 영상" },
          { label: "목표", value: "성경 강해 데이터베이스" },
        ],
        tags: ["신약", "구약", "강해설교"],
      },
      {
        title: "칼빈의 기독교 강요 전체",
        summary:
          "기독교 강요 상·중·하 강의를 통해 개혁주의 교리의 큰 뼈대를 반복해서 배울 수 있도록 정리합니다.",
        details: [
          "기독교 강요 상·중·하 강의를 통해 개혁주의 교리의 큰 뼈대를 반복해서 배울 수 있도록 정리합니다.",
        ],
        checklist: [
          { label: "기독교 강요 (상)", done: true },
          { label: "기독교 강요 (중)", done: true },
          { label: "기독교 강요 (하)", done: false },
        ],
        meta: [
          { label: "관련 인물", value: "존 칼빈" },
          { label: "콘텐츠", value: "기독교 강요 상·중·하" },
          { label: "상태", value: "상·중 구축, 하 진행 목표" },
        ],
        tags: ["칼빈", "기독교 강요", "교리"],
      },
      {
        title: "웨스트민스터 신앙고백서와 개혁주의 신조들 전체",
        summary:
          "웨스트민스터, 도르트, 제네바 교리문답 등 개혁주의 핵심 문서를 영상으로 배웁니다.",
        details: [
          "웨스트민스터 신앙고백서, 도르트 신조, 제네바 교리문답, 소요리문답 등 개혁주의 신앙의 핵심 문서를 영상으로 배웁니다.",
        ],
        checklist: [
          { label: "기독교 7대 교리", done: true },
          { label: "웨스트민스터 신앙고백서", done: true, href: "https://www.youtube.com/watch?v=GUSDWvmkyWQ&list=PLF06YeqU21ugkBktPybqP8gGjIncwpyYS&index=134" },
          { label: "도르트 신조", done: false },
          {
            label: "조석만 박사 조직신학",
            done: true,
            href: "https://www.youtube.com/watch?v=ItDzPPCeHG4&list=PLF06YeqU21ugkBNM5HTz2ntDwpOOUTM7v",
          },
          {
            label: "제네바 교리문답",
            done: true,
            href: "https://www.youtube.com/watch?v=_n6rXOyh7f8&list=PLF06YeqU21uhGWi5y9ZC2nba5nCSUUB32&index=126",
          },
          {
            label: "웨스트민스터 소요리문답",
            done: true,
            href: "https://www.youtube.com/watch?v=KoS6LiBHrz8&list=PLF06YeqU21uiVmemT6_IWv2eNuhXTzdEr&index=20",
          },
        ],
        meta: [
          { label: "문서", value: "웨스트민스터·도르트·제네바" },
          { label: "자료", value: "조석만 조직신학·7대 교리 포함" },
          { label: "축적 기간", value: "10여 년 이상" },
        ],
        tags: ["웨스트민스터", "도르트", "제네바 교리문답"],

      },
    ],
  },
];

/* ───────────────────────────────────────────
   톤 스타일
   ─────────────────────────────────────────── */

const TONE_CLASS: Record<MissionCategory["tone"], string> = {
  gold: "border-brand-gold/55 bg-brand-gold/10 text-brand-gold dark:border-brand-gold/55 dark:bg-brand-gold/15",
  green:
    "border-brand-green/45 bg-brand-green/10 text-brand-green dark:border-brand-green/30 dark:bg-brand-green/15",
  burgundy:
    "border-brand-burgundy/45 bg-brand-burgundy/10 text-brand-burgundy dark:border-brand-burgundy/30 dark:bg-brand-burgundy/15",
  navy: "border-brand-navy/30 bg-brand-navy/5 text-brand-navy dark:border-brand-gold/55 dark:bg-white/5 dark:text-brand-gold",
};

/* ───────────────────────────────────────────
   메인 컴포넌트
   ─────────────────────────────────────────── */

export default function PublicMissionSection() {
  const [activeId, setActiveId] = useState(MISSION_CATEGORIES[0].id);
  const [isExpanded, setIsExpanded] = useState(true);
  // 모달 상태
  const [modalGoalIndex, setModalGoalIndex] = useState<number | null>(null);

  const activeCategory = useMemo(
    () =>
      MISSION_CATEGORIES.find((category) => category.id === activeId) ??
      MISSION_CATEGORIES[0],
    [activeId],
  );
  const ActiveIcon = activeCategory.icon;

  return (
    <section
      id="vision"
      className="relative scroll-mt-28 bg-white px-6 pt-24 pb-48 dark:bg-[#2A1B12] md:px-12 md:pb-56"
    >
      <SectionFade light="255 255 255" dark="42 27 18" position="top" />
      <SectionFade light="255 255 255" dark="42 27 18" position="bottom" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
              Vision
            </span>
            <h3 className="mt-3 text-2xl font-bold leading-tight text-brand-navy dark:text-brand-grey md:text-3xl">
              공교회적 사명과 비전
            </h3>
            <div className="mt-5 h-1 w-10 bg-brand-gold" />
            <button
              type="button"
              onClick={() => setIsExpanded((current) => !current)}
              aria-expanded={isExpanded}
              aria-controls="public-mission-content"
              data-glass className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-white/50 dark:border-white/12 ring-1 ring-inset ring-white/30 dark:ring-white/8 bg-white/45 backdrop-blur-md px-4 py-2 text-xs font-semibold text-brand-navy shadow-sm transition-all duration-300 hover:border-brand-gold/45 hover:bg-white/65 dark:bg-white/[0.07] dark:text-brand-grey dark:hover:bg-white/[0.12]"
            >
              {isExpanded ? "접기" : "펼치기"}
              <ChevronDown
                className={`h-4 w-4 text-brand-gold transition-transform duration-300 ${
                  isExpanded ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90 md:text-base"
          >
            <p>
              개교회의 부흥만을 위한 것이 아닌, 교단과 한국 장로교회 전체를
              살리기 위해 헌신하는 &lsquo;공교회적 사명&rsquo;을 감당합니다.
            </p>
            <p className="mt-3 text-[13px] leading-relaxed opacity-85">
              성도 개개인이나 가족 단위로 교회의 굵직한 사역들을 하나씩 맡아서
              헌신하거나, 당장 교회가 작정하고 있는 사역들에 헌신하여 공교회적
              사명을 이루고자 하는 성도에게 주시는 하나님의 축복을 누리시길
              바랍니다.
            </p>
          </motion.div>
        </div>

        {isExpanded ? (
          <motion.div
            id="public-mission-content"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="mt-10"
          >
            <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
              {/* ── 좌측 카테고리 네비 ── */}
              <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-3">
                {MISSION_CATEGORIES.map((category) => {
                  const CategoryIcon = category.icon;
                  const selected = activeCategory.id === category.id;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveId(category.id)}
                      aria-pressed={selected}
                      data-glass
                      className={`group relative overflow-hidden flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center backdrop-blur-md transition-all duration-300 lg:flex-row lg:items-center lg:gap-4 lg:rounded-2xl lg:px-4 lg:py-4 lg:text-left ${
                        selected
                          ? "border-brand-gold/60 bg-[#F1E4D3] dark:bg-[#4A3527]/80 shadow-md"
                          : "border-white/50 dark:border-white/12 ring-1 ring-inset ring-white/30 dark:ring-white/8 bg-white/45 hover:border-brand-gold/45 hover:bg-white/65 dark:bg-white/[0.07] dark:hover:bg-white/[0.12]"
                      }`}
                    >
                      <span
                        data-glass
                        className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border backdrop-blur-md lg:h-12 lg:w-12 ${TONE_CLASS[category.tone]}`}
                      >
                        <CategoryIcon
                          className="h-3.5 w-3.5 lg:h-5 lg:w-5"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="min-w-0 lg:flex-1">
                        <span className="hidden text-[11px] font-semibold uppercase tracking-widest text-brand-gold lg:block">
                          {category.eyebrow}
                        </span>
                        <span className="block text-[11px] font-bold leading-tight text-brand-navy dark:text-brand-grey lg:mt-1 lg:text-sm lg:leading-snug">
                          {category.title}
                        </span>
                      </span>
                      <ChevronRight
                        className={`hidden h-4 w-4 shrink-0 text-brand-gold transition-transform duration-300 lg:block ${
                          selected
                            ? "translate-x-1"
                            : "group-hover:translate-x-1"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* ── 우측 콘텐츠 영역 ── */}
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                {/* 카테고리 헤더 */}
                <div className="flex items-start gap-4">
                  <span
                    data-glass
                    className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-md ${TONE_CLASS[activeCategory.tone]}`}
                  >
                    <ActiveIcon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
                      {activeCategory.eyebrow}
                    </span>
                    <h4 className="mt-1 text-2xl font-bold leading-tight text-brand-navy dark:text-brand-grey md:text-3xl">
                      {activeCategory.title}
                    </h4>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90 md:text-base">
                  {activeCategory.summary}
                </p>

                {/* ── Goal 카드 그리드: 간결한 카드 (클릭 → 모달) ── */}
                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  {activeCategory.goals.map((goal, index) => (
                    <article
                      key={goal.title}
                      onClick={() => setModalGoalIndex(index)}
                      data-glass className="group relative cursor-pointer rounded-2xl p-5 bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] transition-all duration-300 hover:border-brand-gold/55 hover:shadow-md hover:-translate-y-0.5"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setModalGoalIndex(index);
                        }
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold dark:bg-brand-gold/15">
                          <Pin className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-gold">
                            Goal {String(index + 1).padStart(2, "0")}
                          </span>
                          <h5 className="mt-1 text-base font-bold leading-snug text-brand-navy dark:text-brand-grey">
                            {goal.title}
                          </h5>
                        </div>
                        <ChevronRight
                          className="mt-1 h-4 w-4 shrink-0 text-brand-gold/40 transition-all duration-300 group-hover:text-brand-gold group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90 line-clamp-2">
                        {goal.summary}
                      </p>

                      {/* 태그 (최대 3개만 표시) */}
                      {goal.tags && goal.tags.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {goal.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-brand-gold/40 bg-white/60 px-2.5 py-0.5 text-[10px] font-medium text-brand-navy-light dark:bg-white/5 dark:text-brand-grey/90"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* 클릭 유도 힌트 */}
                      <p className="mt-3 text-[11px] font-medium text-brand-gold/50 transition-colors group-hover:text-brand-gold">
                        자세히 보기 →
                      </p>
                    </article>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </div>

      {/* ── 모달 ── */}
      <MissionDetailModal
        isOpen={modalGoalIndex !== null}
        onClose={() => setModalGoalIndex(null)}
        category={activeCategory}
        goalIndex={modalGoalIndex ?? 0}
      />
    </section>
  );
}
