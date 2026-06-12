"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Info, X, PlayCircle, Compass } from "lucide-react";
import { ALL_BOOKS, BOOK_ITEMS } from "@/data/pastorBooks";

type ProfileTab = "career" | "books" | "theses";

const PLAYLISTS = [
  { title: "주일 오전설교 말씀", id: "PLF06YeqU21uiNlujh7f3ItA37w2v93rS7", vid: "wrLz5_eSr14", cat: "주일예배", desc: "매주 선포되는 주일 오전 예배 설교 모음입니다. 오직 성경을 중심으로 참된 복음을 전합니다." },
  { title: "주일 오후설교 풀영상", id: "PLF06YeqU21uiGNRdk2mOPgdml8PsdZpWz", vid: "7_1-09KwBTY", cat: "주일예배", desc: "오후 예배 시간에 함께 나누는 깊이 있는 말씀 강해와 은혜의 시간입니다." },
  { title: "주일 오전예배 풀영상", id: "PLF06YeqU21ujKLsYYL93AzEb9WTXXWGI5", vid: "KGILo52KUSE", cat: "주일예배", desc: "예배의 모든 순서가 포함된 주일 오전 예배 실황 풀영상입니다." },
  { title: "웨스트민스터 신앙고백서", id: "PLF06YeqU21ugkBktPybqP8gGjIncwpyYS", vid: "fJaFHQ0agqw", cat: "교리강해", desc: "개혁주의 신앙의 표준 문서인 웨스트민스터 신앙고백서 교리 강해입니다." },
  { title: "하이델베르크 교리문답", id: "PLF06YeqU21uikZabs_4q8gSJHeYc7VC0I", vid: "-yc8oIoRRk8", cat: "교리강해", desc: "우리의 유일한 위로가 되시는 예수 그리스도를 배우는 하이델베르크 요리문답 강해입니다." },
  { title: "제네바 교리문답", id: "PLF06YeqU21uhGWi5y9ZC2nba5nCSUUB32", vid: "oQ3KyobKAbs", cat: "교리강해", desc: "칼빈이 작성한 제네바 교리문답을 통해 참된 신앙의 원리를 배우는 시간입니다." },
  { title: "도르트신조", id: "PLF06YeqU21ujFubTgLXmy-AUEWm1E1cTb", vid: "VGMn7_h4Uks", cat: "교리강해", desc: "구원의 은혜와 칼빈주의 5대 교리를 확립하는 도르트 신조 심층 강해입니다." },
  { title: "소요리문답", id: "PLF06YeqU21uiVmemT6_IWv2eNuhXTzdEr", vid: "sEnEP4GqJhU", cat: "교리강해", desc: "신앙의 뼈대를 튼튼히 세우는 웨스트민스터 소요리문답 해설입니다." },
  { title: "기독교 7대교리", id: "PLF06YeqU21ujGV5om8VTG_9ult4yyGJav", vid: "Bt5ozdJeagE", cat: "교리강해", desc: "기독교인이 반드시 알아야 할 7가지 핵심 교리를 알기 쉽게 정리한 강좌입니다." },
  { title: "기독교강요 상권", id: "PLF06YeqU21ujKoX2e_Wpfre_QnLlDwCfo", vid: "mhLicePCL18", cat: "특별강좌", desc: "칼빈의 기독교 강요 제1권, 창조주 하나님에 대한 지식을 다룹니다." },
  { title: "기독교 강요 (중)권", id: "PLF06YeqU21ujdThG2aq3RzCTxinek5Fti", vid: "RgXIhVH81KA", cat: "특별강좌", desc: "기독교 강요 제2권과 3권, 구속주 그리스도와 성령의 은혜를 깊이 묵상합니다." },
  { title: "기독교 강요 (하)권", id: "PLF06YeqU21ug8sAeLlAZqCDoO4I7qGM0G", vid: "xGyPXvyt8xE", cat: "특별강좌", desc: "기독교 강요 제4권, 교회와 성례에 대한 참된 이해를 돕는 강좌입니다." },
  { title: "기독교강요 하권", id: "PLF06YeqU21ugln-cDpGh0yvpvioruj98E", vid: "iszfRLUqUG8", cat: "특별강좌", desc: "교회의 본질과 성례, 국가 통치에 대한 기독교 강요의 가르침을 나눕니다." },
  { title: "구약성경 강해", id: "PLF06YeqU21ugaxWUVkeaHBhsl62jh9xUt", vid: "uQ2CO24vWGM", cat: "성경강해", desc: "구약 성경의 역사와 예언을 구속사적 관점에서 조명하는 연속 강해입니다." },
  { title: "수요성경 구약강해", id: "PLF06YeqU21ugAAfZlXvGUQMwF693gx7M9", vid: "K21Dzw8Ayfo", cat: "성경강해", desc: "수요 예배 시간에 진행되는 구약 성경 각 권의 심도 있는 강해 말씀입니다." },
  { title: "신약성경 읽기", id: "PLF06YeqU21uhlHLVNKnlDciFgsnWx_mAR", vid: "ewhMN85MQT4", cat: "성경강해", desc: "신약 성경을 차례대로 읽으며 예수 그리스도의 생애와 서신서의 교훈을 나눕니다." },
  { title: "개혁신앙특강", id: "PLF06YeqU21uh9zRbD23AGX4T6OF2wiEif", vid: "FAQwfSXfkD8", cat: "특별세미나", desc: "바른 신학과 신앙을 정립하기 위해 마련된 개혁파 신학 특별 세미나입니다." },
  { title: "개혁신앙 Q&A", id: "PLF06YeqU21ugsHst5_x6tNr9LwFqOy1R1", vid: "ZrAdvJhG-28", cat: "특별세미나", desc: "신앙 생활 중 마주하는 다양한 질문들에 대해 성경적이고 개혁파적인 해답을 제시합니다." },
  { title: "웨스트민스터 신학회", id: "PLF06YeqU21ugkBNM5HTz2ntDwpOOUTM7v", vid: "ItDzPPCeHG4", cat: "학술세미나", desc: "웨스트민스터 신학회에서 발표된 깊이 있는 학술 논문과 신학 세미나 영상입니다." },
  { title: "새신자 성경공부", id: "PLF06YeqU21uirvvsv9k0eG-yJJEOC8fGf", vid: "UGXeA6NyUVA", cat: "기초양육", desc: "교회에 처음 오신 분들을 위해 기독교 신앙의 기초와 교리를 안내하는 과정입니다." },
];

const SERMON_CATEGORIES = ["전체", "주일예배", "교리강해", "성경강해", "특별강좌", "특별세미나", "학술세미나", "기초양육"];

const PROFILE_TABS: { id: ProfileTab; label: string }[] = [
  { id: "career", label: "상세 이력 및 경력" },
  { id: "books", label: "전체 저서 목록" },
  { id: "theses", label: "학술 논문 목록" },
];

const BIO_ITEMS = {
  education: [
    { main: "1989년 안양대학교 관광경영학과", sub: "(학사)", isInline: true },
    { main: "1998년 안양대학교 신학대학원 조직신학", sub: "(석사 / 지도교수: 김영규, 김성봉)" },
    { main: "2005년 대한신학대학원 신학과 조직신학", sub: "(Th.M. / 지도교수: 조석만, 김향주, 이종전)" },
    { main: "2010년 칼빈대학교 대학원 조직신학", sub: "(Ph.D. / 지도교수: 박일민, 김의환, 김석환, 박혜근)" },
  ],
  career: [
    "분당한마음개혁교회 담임목사",
    "대신총회신학연구원 조직신학 책임교수",
    "대한신학대학원대학교 조직신학 교수",
    "대한예수교장로회(대신) 총회신학위원회 위원",
    "웨스트민스터 표준문서 교단공역본 번역위원장",
    "웨스트민스터 신학회 회장",
    "한국성경신학신학회 서기",
    "개혁파신학연구소 학술위원",
  ],
};

const DETAILED_CAREER = [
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
];

const THESES = [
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

export default function PastorPage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("career");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [sermonCategory, setSermonCategory] = useState("전체");

  // 모달 오픈 시 배경 스크롤 방지
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  // 상세 이력 보기 힌트 툴팁 자동 노출 (10초 대기 + 2.5초 노출 = 12.5초 주기)
  useEffect(() => {
    // 최초 진입 후 3초 뒤에 한 번 작동
    const initialTimer = setTimeout(() => {
      setShowHint(true);
      setTimeout(() => setShowHint(false), 2500);
    }, 3000);

    const interval = setInterval(() => {
      setShowHint(true);
      setTimeout(() => setShowHint(false), 2500);
    }, 12500);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28 relative">
      {/* 1. Header Banner */}
      <section className="py-20 px-6 md:px-12 bg-brand-grey dark:bg-[#DBCAB9] border-b border-brand-gold/15 dark:border-[#7A5333]/20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 dark:opacity-20 bg-[radial-gradient(var(--brand-gold)_1px,transparent_1px)] dark:bg-[radial-gradient(#7A5333_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-brand-gold dark:text-[#7A5333] text-xs font-bold tracking-widest uppercase"
          >
            Pastor Profile
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-brand-navy dark:text-[#2C1D13]"
          >
            목사님 소개
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-brand-navy-light/80 dark:text-[#583F2F] font-light text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed"
          >
            바른 개혁 신학과 주님의 사랑으로 교회를 돌보시는 담임목사님을 소개합니다.
          </motion.p>
        </div>
      </section>

      {/* 2. Message and Photo */}
      <section className="py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-16 items-start">
          
          {/* Photo Placeholder card with profile info */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full bg-white dark:bg-[#4A3527] rounded-3xl overflow-hidden border border-brand-gold/10 shadow-md lg:sticky lg:top-32"
          >
            <div className="aspect-square w-full relative overflow-hidden border-b border-brand-gold/10 bg-white dark:bg-[#32221A]">
              {/* 은은한 웜톤 보정을 위한 백그라운드 효과 */}
              <div className="absolute inset-0 bg-brand-beige/10 dark:bg-brand-navy-light/5 pointer-events-none z-10" />
              
              <Image
                src="/images/pastor-profile.png"
                alt="신원균 담임목사"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover object-center filter sepia-[15%] contrast-[102%] brightness-[98%] dark:brightness-[90%] dark:contrast-[98%]"
                priority
              />

              {/* 홈페이지 테마에 맞추어 이미지를 조화롭게 믹스해주는 오버레이 필터 */}
              <div className="absolute inset-0 bg-[#583F2F]/5 dark:bg-[#EAD0B9]/5 mix-blend-multiply pointer-events-none z-20" />
            </div>
            
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[21px] md:text-[25px] lg:text-xl font-bold text-brand-navy dark:text-brand-grey">신원균 담임목사</h3>
                <div 
                  className="relative flex items-center cursor-pointer"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <button 
                    onClick={() => {
                      setIsModalOpen(true);
                      setShowHint(false);
                    }}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-gold/25 hover:border-brand-gold dark:border-brand-gold/15 dark:hover:border-brand-gold bg-brand-gold/5 dark:bg-brand-gold/5 hover:bg-brand-gold/10 dark:hover:bg-brand-gold/10 text-brand-gold dark:text-[#EAD0B9] dark:hover:text-white transition-all duration-300 text-xs font-bold tracking-wider shadow-sm hover:shadow"
                    aria-label="상세 이력 보기"
                  >
                    <Info size={13} className="shrink-0" />
                    <span>상세 이력 보기</span>
                  </button>
                  <AnimatePresence>
                    {(isHovered || showHint) && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, x: "-50%" }}
                        animate={
                          showHint 
                            ? { 
                                opacity: 1, 
                                y: [10, -6, 2, -4, 0], // 통통 튀는 애니메이션
                                x: "-50%"
                              }
                            : { 
                                opacity: 1, 
                                y: 0, 
                                x: "-50%" 
                              }
                        }
                        exit={{ opacity: 0, y: 5, x: "-50%" }}
                        transition={
                          showHint
                            ? {
                                type: "tween",
                                duration: 2.2,
                                ease: "easeInOut"
                              }
                            : {
                                type: "spring",
                                stiffness: 100,
                                damping: 12
                              }
                        }
                        className="absolute left-1/2 bottom-full mb-2 px-2.5 py-1.5 bg-brand-navy dark:bg-black/90 text-white text-[11px] rounded shadow-lg whitespace-nowrap pointer-events-none z-10 font-medium tracking-wide"
                      >
                        상세 이력 보기
                        {/* 툴팁 꼬리 */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent border-t-brand-navy dark:border-t-black/90" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              
              <div className="flex flex-col gap-6 text-[15px] md:text-base lg:text-sm text-brand-navy dark:text-brand-beige leading-relaxed">
                <div>
                  <h4 className="text-brand-gold font-bold mb-2 tracking-wider text-base md:text-lg lg:text-base">학력</h4>
                  <ul className="list-disc list-inside space-y-3.5 pl-1 font-normal">
                    {BIO_ITEMS.education.map((edu, idx) => (
                      <li key={idx} className="leading-relaxed">
                        <span>{edu.main}</span>
                        {edu.sub && (
                          <span className={
                            edu.isInline
                              ? "inline text-[13px] md:text-[15px] lg:text-xs text-brand-navy-light/90 dark:text-white ml-2 leading-normal"
                              : "block md:inline lg:block text-[13px] md:text-[15px] lg:text-xs text-brand-navy-light/90 dark:text-white pl-5 md:pl-0 lg:pl-5 mt-0.5 md:mt-0 lg:mt-0.5 md:ml-2 leading-normal"
                          }>
                            {edu.sub}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-brand-gold font-bold mb-2 tracking-wider text-base md:text-lg lg:text-base">주요 경력</h4>
                  <ul className="list-disc list-inside space-y-2 pl-1 font-normal">
                    {BIO_ITEMS.career.map((car) => <li key={car}>{car}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Greet message details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full flex flex-col gap-6"
          >
            <span className="text-brand-gold text-sm font-semibold tracking-wider">Greeting</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey leading-tight">
              &ldquo;성경 중심의 정통 신앙 위에<br />바른 예배 공동체를 일구어 갑니다.&rdquo;
            </h2>
            <div className="h-1 w-12 bg-brand-gold"></div>
            
            <div className="text-brand-navy-light/80 dark:text-brand-grey/80 text-sm md:text-base leading-relaxed space-y-6 font-light">
              <p>
                사랑하는 교우 여러분, 그리고 분당한마음개혁교회 홈페이지를 방문해 주신 모든 예배자분들을 진심으로 환영합니다.
              </p>
              <p>
                우리 시대는 무수히 흘러가는 사조와 유행 속에서 절대적인 신앙의 기준을 찾기 힘든 시대를 지나고 있습니다. 이럴 때일수록 우리는 오직 하나님의 무오한 계시의 말씀인 &lsquo;성경&rsquo;으로 돌아가 신앙의 근간을 튼튼히 해야 합니다.
              </p>
              <p>
                분당한마음개혁교회는 정통 종교개혁자들의 정체성과 웨스트민스터 신앙고백 문서의 귀중한 가르침들을 온전히 보존하며, 바른 복음의 도리를 선포하고 가르치기 위해 정성을 다하고 있습니다.
              </p>
              <p>
                체계적인 교리교육을 바탕으로 이성주의와 신비주의에 흔들리지 않는 굳건한 성경적 삶을 세우며, 하나님의 뜻에 따르는 바르고 영광스러운 공예배를 함께 드리는 즐거움이 이곳에 있습니다.
              </p>
              <p>
                하나님의 은혜의 숲 안에서 함께 믿음을 배우고, 성숙해 나가는 아름다운 여정에 여러분을 동역자로 기쁘게 맞이하고자 합니다. 주님의 평화가 삶에 항상 깃드시길 기원합니다.
              </p>
            </div>
            
            <div className="mt-8 text-right">
              <p className="text-brand-navy-light/60 dark:text-brand-grey/60 text-xs">분당한마음개혁교회 담임목사</p>
              <p className="text-xl font-bold text-brand-navy dark:text-brand-grey mt-1">신원균 목사 드림</p>
            </div>

            {/* Pastoral Direction (목회 방향) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-12 p-8 md:p-10 bg-white/60 dark:bg-black/20 rounded-2xl border border-brand-gold/20 relative shadow-sm"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-gold rounded-l-2xl"></div>
              <h3 className="text-lg md:text-xl font-bold text-brand-navy dark:text-brand-gold mb-5 flex items-center gap-2">
                <Compass className="w-5 h-5 text-brand-gold" />
                목회 방향
              </h3>
              <div className="text-brand-navy-light/90 dark:text-brand-grey/90 text-[15px] md:text-base leading-relaxed md:leading-loose font-light space-y-4">
                <p>
                  분당한마음개혁교회는 하나님의 말씀을 바르게 가르치고, 성도들이 성경의 진리 위에서 신앙과 삶을 세워가도록 돕는 목회를 지향합니다.
                </p>
                <p>
                  목회자의 역할은 성도들이 말씀 앞에 서도록 섬기고 치리하고 권면하는 데 있습니다. 분당한마음개혁교회는 설교와 교리 교육과 공예배의 질서를 통해 성도들이 하나님을 바르게 알고, 바르게 예배하며, 바르게 살아가도록 힘쓰고 있습니다.
                </p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* 3. Publications Section */}
      <section id="books" className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12] border-t border-brand-gold/10 scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Books</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-white mt-2">목사님 주요 저서</h2>
            <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BOOK_ITEMS.map((book, index) => (
              <motion.div
                key={book.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
                className="h-full"
              >
                <Link
                  href={`/pastor/books/${book.slug}`}
                  className="bg-brand-grey/30 dark:bg-[#4A3527] rounded-3xl border border-brand-gold/10 p-6 shadow-sm hover:shadow-md transition-all duration-300 flex h-full flex-col sm:flex-row gap-6 items-center group hover:border-brand-gold/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                  {/* Book Cover Image */}
                  <div className="w-32 h-44 rounded-lg shadow-md relative overflow-hidden flex-shrink-0 select-none group-hover:scale-105 transition-transform duration-300 bg-brand-grey dark:bg-[#32221A] border border-brand-gold/10">
                    <Image
                      src={book.image}
                      alt={book.title}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/5 dark:bg-white/5 pointer-events-none" />
                  </div>

                  {/* Book Details */}
                  <div className="flex flex-col justify-between h-full w-full">
                    <div>
                      <span className="text-[10px] text-brand-gold font-semibold tracking-wider">{book.category}</span>
                      <h3 className="text-base font-bold text-brand-navy dark:text-brand-grey mt-1 mb-2 group-hover:text-brand-gold transition-colors line-clamp-2">
                        {book.title}
                      </h3>
                      <p className="text-brand-navy-light/80 dark:text-brand-grey/70 text-xs leading-relaxed line-clamp-4 font-light">
                        {book.description}
                      </p>
                    </div>
                    <span className="mt-5 text-xs font-bold text-brand-gold group-hover:text-brand-navy dark:group-hover:text-white transition-colors duration-300">
                      자세히 보기
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sermons Section (주요 저서 다음) */}
      <section className="py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#20140D] border-t border-brand-gold/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Sermons</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-white mt-2">목사님 설교 시리즈</h2>
            <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
            <p className="text-brand-navy-light/80 dark:text-brand-grey/80 text-sm md:text-base mt-4 font-light">
              바른 개혁 신학과 성경 중심의 핵심 메시지를 만나보세요.
            </p>
          </motion.div>

          {/* Category Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-10"
          >
            {SERMON_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSermonCategory(category)}
                className={`cursor-pointer px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                  sermonCategory === category
                    ? "bg-brand-gold text-white dark:text-[#38261B] shadow-sm"
                    : "bg-white/60 text-brand-navy-light hover:bg-white dark:bg-[#32221A] dark:text-brand-grey dark:hover:bg-[#4A3527]"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Playlists Grid Outer Wrapper (Handles border-radius masking & Inset shadow) */}
          <div className="w-full rounded-3xl bg-white/40 dark:bg-black/30 border border-brand-gold/20 shadow-[inset_0_4px_20px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_4px_20px_rgba(0,0,0,0.3)] overflow-hidden">
            {/* Inner Scrollable Container */}
            <div className="w-full max-h-[840px] overflow-y-auto px-6 md:px-8 custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 w-full pt-10 pb-16">
                {PLAYLISTS.filter(p => sermonCategory === "전체" || p.cat === sermonCategory).map((item, idx) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                    className="group h-full"
                  >
                    <a 
                      href={`https://www.youtube.com/playlist?list=${item.id}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex flex-col gap-4 bg-white dark:bg-[#32221A] p-4 rounded-3xl border border-brand-gold/10 hover:border-brand-gold/30 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full"
                    >
                      {/* Thumbnail Image */}
                      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-brand-grey dark:bg-[#20140D] flex-shrink-0 border border-brand-gold/5 shadow-sm">
                        <Image 
                          src={`https://img.youtube.com/vi/${item.vid}/hqdefault.jpg`} 
                          alt={item.title} 
                          fill 
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-102" 
                        />
                        <div className="absolute inset-0 bg-brand-navy/30 dark:bg-black/50 flex items-center justify-center group-hover:bg-brand-navy/20 dark:group-hover:bg-black/30 transition-colors z-10">
                          <PlayCircle className="w-12 h-12 text-brand-gold/90 group-hover:text-brand-gold group-hover:scale-110 transition-transform duration-300 drop-shadow-md" />
                        </div>
                      </div>
                      {/* Details */}
                      <div className="flex flex-col flex-grow justify-between px-0.5">
                        <div>
                          <h4 className="text-base md:text-[17px] font-bold text-brand-navy dark:text-brand-grey group-hover:text-brand-gold transition-colors leading-snug line-clamp-2">
                            <span className="inline-block align-middle mr-2 px-2 py-0.5 bg-brand-gold/15 dark:bg-[#EAD0B9]/15 border border-brand-gold/10 dark:border-[#EAD0B9]/30 text-brand-gold dark:text-[#EAD0B9] text-[10px] font-bold rounded tracking-wider">
                              {item.cat}
                            </span>
                            <span className="align-middle">{item.title}</span>
                          </h4>
                          <p className="mt-2 text-[13px] text-brand-navy-light/80 dark:text-brand-grey/70 line-clamp-2 leading-relaxed font-light">
                            {item.desc}
                          </p>
                        </div>
                        <span className="text-xs text-brand-navy-light/60 dark:text-brand-grey/50 mt-4 font-mono flex items-center gap-1 group-hover:text-brand-navy dark:group-hover:text-white transition-colors">
                          재생목록 보기 <span className="text-brand-gold">→</span>
                        </span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Profile Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
          >
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-brand-beige dark:bg-[#20140D] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-brand-gold/20"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-brand-gold/10 bg-white/50 dark:bg-black/20">
                <h2 className="text-xl font-bold text-brand-navy dark:text-white flex items-center gap-2">
                  <Info className="text-brand-gold" size={20} />
                  상세 이력 및 학술 활동
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-brand-navy-light/60 hover:text-brand-navy dark:text-brand-grey/60 dark:hover:text-white transition-colors rounded-full hover:bg-black/5 dark:hover:bg-white/5"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto p-6 md:p-10 custom-scrollbar">
                {/* Tab Headers */}
                <div className="flex flex-wrap justify-center border-b border-brand-gold/20 dark:border-brand-gold/10 mb-10 max-w-2xl mx-auto gap-2">
                  {PROFILE_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 md:px-6 py-3 text-xs md:text-sm font-bold tracking-wide transition-all relative ${
                        activeTab === tab.id
                          ? "text-brand-gold dark:text-brand-gold"
                          : "text-brand-navy-light/60 dark:text-brand-grey/50 hover:text-brand-navy dark:hover:text-brand-grey"
                      }`}
                    >
                      {tab.label}
                      {activeTab === tab.id && (
                        <motion.div
                          layoutId="modalTabUnderline"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white/50 dark:bg-[#32221A]/50 p-6 md:p-8 rounded-2xl border border-brand-gold/5"
                  >
                    {activeTab === "career" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                        {DETAILED_CAREER.map((item, idx) => (
                          <div key={idx} className="flex gap-3 items-start py-2 border-b border-brand-gold/5 dark:border-brand-gold/5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 flex-shrink-0" />
                            <span className="text-sm text-brand-navy dark:text-brand-beige leading-relaxed font-normal">{item}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === "books" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                        {ALL_BOOKS.map((item, idx) => (
                          <div key={idx} className="flex gap-3 items-start py-2 border-b border-brand-gold/5 dark:border-brand-gold/5">
                            <span className="text-xs text-brand-gold font-bold flex-shrink-0 mt-0.5 font-mono">[{idx + 1}]</span>
                            <span className="text-sm text-brand-navy dark:text-brand-beige leading-relaxed font-normal">{item}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === "theses" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                        {THESES.map((item, idx) => (
                          <div key={idx} className="flex gap-3 items-start py-2 border-b border-brand-gold/5 dark:border-brand-gold/5">
                            <span className="text-xs text-brand-gold font-bold flex-shrink-0 mt-0.5 font-mono">[{idx + 1}]</span>
                            <span className="text-sm text-brand-navy dark:text-brand-beige leading-relaxed font-normal">{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
