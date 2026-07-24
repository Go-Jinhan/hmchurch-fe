"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { Info, Compass } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";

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
  const { status } = useAuth();
  const [imageClickCount, setImageClickCount] = useState(0);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const shouldOpenAdmin = imageClickCount >= 3;

  useEffect(() => {
    if (!shouldOpenAdmin || status === "loading") return;

    router.push(
      status === "authenticated" ? "/admin" : "/login?next=/admin",
    );
  }, [router, shouldOpenAdmin, status]);

  const handleImageClick = () => {
    setImageClickCount((count) => Math.min(count + 1, 3));
  };

  return (
    <section id="profile" className="pt-64 pb-56 md:pt-80 md:pb-64 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20] scroll-mt-28">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-16 items-start">

        {/* Photo Placeholder card with profile info */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          data-glass className="relative w-full rounded-3xl overflow-hidden bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/35 dark:border-white/12 ring-1 ring-inset ring-brand-gold/20 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] lg:sticky lg:top-32"
        >
          <div className="aspect-square w-full relative overflow-hidden border-b border-brand-gold/10 bg-white dark:bg-[#32221A]">
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-gradient-to-br from-brand-beige/70 via-white/55 to-brand-gold/20 dark:from-[#3A281D] dark:via-[#4A3527] dark:to-brand-gold/10 transition-opacity duration-500 ${
                isImageLoaded ? "opacity-0" : "opacity-100 animate-pulse"
              }`}
            />
            {/* 은은한 웜톤 보정을 위한 백그라운드 효과 */}
            <div className="absolute inset-0 bg-brand-beige/10 dark:bg-brand-navy-light/5 pointer-events-none z-10" />

            <Image
              src="/images/pastor-profile.png"
              alt="신원균 담임목사"
              fill
              sizes="(max-width: 1024px) 100vw, 400px"
              className={`object-cover object-center filter sepia-[15%] contrast-[102%] brightness-[98%] dark:brightness-[90%] dark:contrast-[98%] cursor-pointer transition-[opacity,transform,filter] duration-700 ${
                isImageLoaded ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-[1.03] blur-[3px]"
              }`}
              priority
              onClick={handleImageClick}
              onLoad={() => setIsImageLoaded(true)}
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
          <h2 className="text-[19px] min-[390px]:text-xl md:text-3xl font-bold text-brand-navy dark:text-brand-grey leading-snug md:leading-tight">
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
            data-glass className="mt-12 p-8 md:p-10 rounded-2xl relative bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/35 dark:border-white/12 ring-1 ring-inset ring-brand-gold/20 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)]"
          >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-gold rounded-l-2xl"></div>
            <h3 className="text-lg md:text-xl font-bold text-brand-navy dark:text-brand-gold mb-5 flex items-center gap-2">
              <div
                className="flex items-center cursor-default select-none"
                aria-label="목회 방향 아이콘"
              >
                <Compass className="w-5 h-5 text-brand-gold" />
              </div>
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
  );
}
