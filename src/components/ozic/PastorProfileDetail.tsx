"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, ScrollText } from "lucide-react";
import { ALL_BOOKS } from "@/data/pastorBooks";

export const DETAILED_CAREER = [
  "1998년 초이리교회(예장/대신) 교육전도사",
  "1999년 한마음교회 담임목사 하남시 첫 개척, 2005년 성남시 이전",
  "2000년 대신교단 경동노회 목사 안수식",
  "1996년 ~ 2023년 한국성경신앙신학회(고 조석만) 서기",
  "1996년 ~ 2008년 개혁주의 성경연구소(김영규) 정회원",
  "1997년 ~ 2000년 대한신학대학원대학교 조직신학회(김향주) 간사",
  "2003년 ~ 2004년 대한신학교, 대한신학연구원 교수 (조직신학, 히브리어, 헬라어)",
  "2004년 대한신학대학원대학교 교수 (히브리어)",
  "2005년 합동총회신학교 교수 (교리사, 요나서)",
  "2003년 ~ 2010년 한마음 성경원어, 영어강의 (신학생 대상)",
  "2003년 ~ 2010년 한마음사립문고 관장",
  "2010년 ~ 2022년 개혁신학회(김의환), 한국성경신학회(이승구), 개혁주의설교연구원(서창원) 정회원",
  "2010년 ~ 2017년 개혁신학포럼(김향주) 회계, 학술위원",
  "2011년 Canada Christian College (한국지부) 교수 (헬라어, 조직신학)",
  "2012년 ~ 2013년 WCC반대본부 신학자문위원, 조직신학분과",
  "2016년 대신교단 경동노회 재정부장",
  "2017년 대신교단 경동노회 회의록 서기, 교육부 부서기",
  "2018년 대신교단 경동노회 교육부장",
  "2012년 ~ 2023년 대신교단 경동노회 기소·신학위 부서기",
  "2015년 ~ 2022년 대신교단 미래목회연구소 학술위원 (조직신학 분과)",
  "2015년 ~ 2018년 대신총회 신학위원회 상임위원 (조직신학 분과)",
  "2015년 ~ 2018년 대신총회 웨스트민스터 표준문서 교단공역본 번역위원장",
  "2016년 ~ 개혁파신학연구소(이종전) 학술위원",
  "2015년 ~ 2018년 제주국제연합신학교 교수 (조직신학, 신조학)",
  "2017년 ~ 2022년 창원영남신학교 교수 (조직신학)",
  "2017년 ~ 2023년 대신총회신학연구원 조직신학 책임교수",
  "2018년 ~ 웨스트민스터 신학회 회장",
  "2023년 ~ 대한신학대학원대학교 조직신학 겸임교수",
  "2025-2026년 대신교단 경동노회 노회장",
];

export const THESES = [
  "“칼빈이 제시한 율법의 3용법이 개혁주의 신앙고백서에 끼친 영향 고찰”, 안양대학교",
  "“스코틀랜드 제2치리서가 웨스트민스터 정치형식(조례)에 끼친 영향”, 대한신학대학원대학교",
  "“스코틀랜드 신앙고백서와 웨스트민스터 신앙고백서의 교회론적 구조와 언약신학적 특징 연구”, 칼빈대학교",
  "“개혁교회를 위한 신조연구”(2011), 개혁신학포럼",
  "“개혁주의 성경해석원리와 칼빈의 성경해석원리 비교 연구”(2012), 개혁신학포럼",
  "“John Knox 여성치리권에 대한 첫 번째 나팔 번역 소개”(2012), 개혁신학포럼",
  "“WCC와 개혁주의 교리의 차이점”(2013), WCC반대운동본부 신학위원회",
  "“개혁파 교회의 성경적 헌금원리” (십일조 헌금 분석)(2014), 청교도연구소",
  "“개혁교회의 시편찬송에 대한 연구”(2014), 청교도연구소",
  "“개혁교회가 고백하는 사도신조(신경)의 가치” (2014), 청교도연구소",
  "“신앙고백이 왜 중요한가?”(2015), 개혁신학포럼",
  "“소요리 문답의 잘못된 교육방법과 올바른 교육방법의 차이”(2016), 개혁주의신학연구소",
  "“웨스트민스터 신앙고백의 칭의론”(2016), 개혁신학포럼",
  "“웨스트민스터 신앙고백서의 국가관” (양심의 자유와 복종)(2017), 개혁주의신학연구소",
  "“대신총회 교회(헌)법이 제시하는 노회정치원리”(2017), 대신총회, 동노회",
  "“웨스트민스터 신앙고백서 1903년 수정판의 신학적 문제점”(2018), 대신개혁정론",
  "“조석만 목사와 루이스 벌콥(L. Berkhof)의 조직신학 서론 비교 1”(2019), 한국성경신앙신학회",
  "“어린이 세례와 성찬에 대한 개혁주의적 비판 연구”(2021), 대신총회 신학위원회",
  "“장로교적 개혁주의란 무엇인가?” (부제: 장로파와 회중파의 불연속성)(2022), 청목회",
];

type Tab = "career" | "books" | "theses";

export default function PastorProfileDetail() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("career");

  return (
    <div className="my-3 w-full overflow-hidden rounded-xl border border-brand-gold/45 bg-brand-gold/[0.06] shadow-xs transition-all dark:border-brand-gold/30 dark:bg-brand-gold/[0.08]">
      {/* 더보기 토글 버튼 */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs sm:text-sm font-bold text-brand-gold-dark transition-colors hover:bg-brand-gold/15 dark:text-brand-gold"
      >
        <span className="flex items-center gap-1.5">
          <ScrollText className="h-4 w-4 shrink-0 text-brand-gold" />
          <span>신원균 목사님 상세 이력 · 저서({ALL_BOOKS.length}권) · 논문({THESES.length}편) 펼쳐보기</span>
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-brand-gold" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-brand-gold" />
        )}
      </button>

      {/* 펼침 내용 */}
      {isOpen && (
        <div className="border-t border-brand-gold/25 p-3 sm:p-4 text-xs sm:text-sm dark:border-brand-gold/20 bg-white/60 dark:bg-[#3A281C]/80">
          {/* 탭 헤더 */}
          <div className="mb-3 flex flex-wrap gap-1.5 border-b border-brand-gold/20 pb-2.5 dark:border-brand-gold/15">
            <button
              type="button"
              onClick={() => setActiveTab("career")}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                activeTab === "career"
                  ? "bg-brand-gold text-white dark:text-[#2C1D13]"
                  : "bg-brand-gold/10 text-brand-navy-light hover:bg-brand-gold/20 dark:text-brand-grey"
              }`}
            >
              상세 경력 ({DETAILED_CAREER.length}건)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("books")}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                activeTab === "books"
                  ? "bg-brand-gold text-white dark:text-[#2C1D13]"
                  : "bg-brand-gold/10 text-brand-navy-light hover:bg-brand-gold/20 dark:text-brand-grey"
              }`}
            >
              전체 저서 ({ALL_BOOKS.length}권)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("theses")}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                activeTab === "theses"
                  ? "bg-brand-gold text-white dark:text-[#2C1D13]"
                  : "bg-brand-gold/10 text-brand-navy-light hover:bg-brand-gold/20 dark:text-brand-grey"
              }`}
            >
              학술 논문 ({THESES.length}편)
            </button>
          </div>

          {/* 탭 본문 */}
          <div className="max-h-72 overflow-y-auto pr-1 space-y-1.5 leading-relaxed">
            {activeTab === "career" &&
              DETAILED_CAREER.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 py-0.5 text-brand-navy dark:text-brand-beige">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                  <span>{item}</span>
                </div>
              ))}

            {activeTab === "books" &&
              ALL_BOOKS.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 py-0.5 text-brand-navy dark:text-brand-beige">
                  <span className="shrink-0 font-bold text-brand-gold-dark dark:text-brand-gold font-mono">[{idx + 1}]</span>
                  <span>{item}</span>
                </div>
              ))}

            {activeTab === "theses" &&
              THESES.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 py-0.5 text-brand-navy dark:text-brand-beige">
                  <span className="shrink-0 font-bold text-brand-gold-dark dark:text-brand-gold font-mono">[{idx + 1}]</span>
                  <span>{item}</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
