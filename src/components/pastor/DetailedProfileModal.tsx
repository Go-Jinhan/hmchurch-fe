"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Info, X, Lock, KeyRound } from "lucide-react";
import { ALL_BOOKS } from "@/data/pastorBooks";

type ProfileTab = "career" | "books" | "theses";

const PROFILE_TABS: { id: ProfileTab; label: string }[] = [
  { id: "career", label: "상세 이력 및 경력" },
  { id: "books", label: "전체 저서 목록" },
  { id: "theses", label: "학술 논문 목록" },
];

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

type DetailedProfileModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function DetailedProfileModal({ isOpen, onClose }: DetailedProfileModalProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>("career");

  const router = useRouter();
  const [secretClicks, setSecretClicks] = useState(0);
  const lastClickTimeRef = useRef<number>(0);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const handleSecretIconClick = () => {
    const now = Date.now();
    if (now - lastClickTimeRef.current > 500) {
      setSecretClicks(1);
    } else {
      setSecretClicks((prev) => {
        const newCount = prev + 1;
        if (newCount === 3) {
          setShowPasswordModal(true);
          return 0;
        }
        return newCount;
      });
    }
    lastClickTimeRef.current = now;
  };

  useEffect(() => {
    if (!showPasswordModal) {
      setUsername("");
      setPassword("");
      setAuthError("");
    }
  }, [showPasswordModal]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8282";
      const res = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        setAuthError("아이디 또는 비밀번호가 일치하지 않습니다.");
        setPassword("");
        return;
      }

      const data = await res.json();
      if (data.access_token) {
        // 토큰을 로컬스토리지에 저장하고 어드민으로 이동
        localStorage.setItem("hm_admin_token", data.access_token);
        router.push("/admin");
      }
    } catch (error) {
      setAuthError("서버와의 통신에 실패했습니다.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-brand-beige dark:bg-[#20140D] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-brand-gold/20"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-brand-gold/10 bg-white/50 dark:bg-brand-navy-light/20">
              <h2 className="text-xl font-bold text-brand-navy dark:text-white flex items-center gap-2">
                <button 
                  onClick={handleSecretIconClick}
                  className="focus:outline-none flex items-center cursor-default"
                  aria-label="상세 이력 정보"
                >
                  <Info className="text-brand-gold" size={20} />
                </button>
                상세 이력 및 학술 활동
              </h2>
              <button
                onClick={onClose}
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

      {/* Secret Admin Access Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white dark:bg-[#32221A] rounded-2xl shadow-2xl p-8 max-w-sm w-full border border-brand-gold/20"
          >
            <div className="flex flex-col items-center mb-6">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="text-xl font-bold text-brand-navy dark:text-brand-beige">Admin Access</h3>
              <p className="text-sm text-brand-navy-light/70 dark:text-brand-grey/70 mt-1">
                관리자 페이지에 접속합니다.
              </p>
            </div>

            <form onSubmit={handleAuthSubmit}>
              <div className="mb-4 space-y-3">
                <div className="relative">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="아이디 입력"
                    className="w-full px-4 py-3 bg-white dark:bg-black/20 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50 transition-all text-black dark:text-white"
                    autoFocus
                  />
                </div>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/70" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="비밀번호 입력"
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-black/20 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50 transition-all text-black dark:text-white"
                  />
                </div>
                {authError && (
                  <p className="text-red-500 text-xs mt-2 ml-1 animate-pulse">
                    {authError}
                  </p>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-brand-navy/60 dark:text-brand-grey bg-brand-navy/5 dark:bg-white/5 hover:bg-brand-navy/10 dark:hover:bg-white/10 transition-colors"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm font-bold text-brand-navy bg-brand-gold hover:bg-[#c2a348] transition-colors shadow-lg shadow-brand-gold/20"
                >
                  로그인
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
