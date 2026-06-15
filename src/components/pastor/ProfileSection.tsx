"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Info, Compass, Lock, KeyRound } from "lucide-react";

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

type ProfileSectionProps = {
  /** 상세 이력 모달 열기 */
  onOpenModal: () => void;
};

export default function ProfileSection({ onOpenModal }: ProfileSectionProps) {
  const router = useRouter();
  const [compassClicks, setCompassClicks] = useState(0);
  const lastClickTimeRef = useRef<number>(0);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // 나침반 아이콘 클릭 핸들러 (500ms 이내 연속 클릭 체크)
  const handleCompassClick = () => {
    const now = Date.now();
    if (now - lastClickTimeRef.current > 500) {
      setCompassClicks(1);
    } else {
      setCompassClicks((prev) => {
        const newCount = prev + 1;
        if (newCount === 3) {
          setShowPasswordModal(true);
          return 0; // 초기화
        }
        return newCount;
      });
    }
    lastClickTimeRef.current = now;
  };

  // 모달 닫기 시 입력값 초기화
  useEffect(() => {
    if (!showPasswordModal) {
      setPassword("");
      setPasswordError("");
    }
  }, [showPasswordModal]);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "1234") {
      router.push("/admin");
    } else {
      setPasswordError("비밀번호가 일치하지 않습니다.");
      setPassword("");
    }
  };

  return (
    <section id="profile" className="py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20] scroll-mt-28">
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
              <button
                onClick={onOpenModal}
                className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-gold/25 hover:border-brand-gold dark:border-brand-gold/15 dark:hover:border-brand-gold bg-brand-gold/5 dark:bg-brand-gold/5 hover:bg-brand-gold/10 dark:hover:bg-brand-gold/10 text-brand-gold dark:text-[#EAD0B9] dark:hover:text-white transition-all duration-300 text-xs font-bold tracking-wider shadow-sm hover:shadow"
                aria-label="상세 이력 보기"
              >
                <Info size={13} className="shrink-0" />
                <span>상세 이력 보기</span>
              </button>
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
            className="mt-12 p-8 md:p-10 bg-white/60 dark:bg-black/30 rounded-2xl border border-brand-gold/20 relative shadow-sm"
          >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-gold rounded-l-2xl"></div>
            <h3 className="text-lg md:text-xl font-bold text-brand-navy dark:text-brand-gold mb-5 flex items-center gap-2">
              <button
                onClick={handleCompassClick}
                className="focus:outline-none flex items-center cursor-default select-none transition-transform active:scale-90"
                aria-label="목회 방향 아이콘"
              >
                <Compass className="w-5 h-5 text-brand-gold" />
              </button>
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

      {/* Secret Admin Access Modal */}
      <AnimatePresence>
        {showPasswordModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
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

              <form onSubmit={handlePasswordSubmit}>
                <div className="mb-4">
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/70" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="비밀번호 입력"
                      className="w-full pl-10 pr-4 py-3 bg-brand-beige/30 dark:bg-black/20 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50 transition-all text-brand-navy dark:text-white"
                      autoFocus
                    />
                  </div>
                  {passwordError && (
                    <p className="text-red-500 text-xs mt-2 ml-1 animate-pulse">
                      {passwordError}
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
                    className="flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-gold hover:bg-[#c2a348] transition-colors shadow-lg shadow-brand-gold/20"
                  >
                    확인
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
