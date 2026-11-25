"use client";

// 믿음의 선조들 섹션 (부모 컨테이너).
//  - 헤더 / 연표·갤러리 토글 / 갤러리 뷰 / 상세 모달 등 데스크탑·모바일 공용 UI를 담당
//  - 연표 본문은 화면 폭(1250px)을 기준으로 DesktopTimeline / MobileTimeline 으로 분기
//  - 두 연표는 물리적으로 분리된 파일이라 한쪽 수정이 다른 쪽에 영향을 주지 않는다.

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { toBlob } from "html-to-image";
import { THEOLOGICAL_LINEAGE, type TheologicalLineagePerson } from "./lineageData";
import DesktopTimeline from "./DesktopTimeline";
import MobileTimeline from "./MobileTimeline";

const getJosa = (word: string, josa: '은/는' | '을/를') => {
  if (!word) return '';
  const lastChar = word.charCodeAt(word.length - 1);
  if (lastChar < 0xac00 || lastChar > 0xd7a3) return josa.split('/')[0];
  const hasJongseong = (lastChar - 0xac00) % 28 > 0;
  
  if (josa === '은/는') return hasJongseong ? '은' : '는';
  if (josa === '을/를') return hasJongseong ? '을' : '를';
  return '';
};

export default function TheologicalLineageSection() {
  const [windowWidth, setWindowWidth] = useState(1280);

  const [viewMode, setViewMode] = useState<"timeline" | "gallery">("timeline");
  const galleryCaptureRef = useRef<HTMLDivElement>(null);
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [selectedPersonIndex, setSelectedPersonIndex] = useState<number | null>(null);
  const [copiedProfile, setCopiedProfile] = useState<boolean>(false);

  const handleCopyProfileText = async (person: TheologicalLineagePerson) => {
    const textToCopy = `[신학자 프로필]
이름: ${person.name} (${person.eng})
생애: A.D. ${person.birthYear} - A.D. ${person.deathYear}
분류: ${person.stream}
출생 지역: ${person.birthPlace}
주 활동지: ${person.activityPlace}
신학적 유산: ${person.influence}
계보 및 연결: ${person.relation}
신학적 조명: ${person.name}${getJosa(person.name, '은/는')} 장로교 개혁주의 신학의 흐름 위에서 ${person.influence}${getJosa(person.influence, '을/를')} 정초하여 후대에 지대한 공헌을 하였으며, ${person.relation}의 밀접한 신학적 계보를 잇고 있습니다.
주요 저서: ${person.keyWorks}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedProfile(true);
      setTimeout(() => setCopiedProfile(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const handleCopyImage = async () => {
    if (!galleryCaptureRef.current) return;
    setCopyStatus("loading");

    try {
      const copyPromise = (async () => {
        const blob = await toBlob(galleryCaptureRef.current!, {
          backgroundColor: document.documentElement.classList.contains("dark") ? "#38261B" : "#fbf9f4",
          style: {
            borderRadius: "0px",
          },
          quality: 0.98,
          cacheBust: true,
        });
        if (!blob) throw new Error("Blob generation failed");
        return blob;
      })();

      await navigator.clipboard.write([
        new ClipboardItem({
          "image/png": copyPromise
        })
      ]);

      setCopyStatus("success");
      setTimeout(() => setCopyStatus("idle"), 2500);
    } catch (error) {
      console.error("이미지 복사 중 에러 발생:", error);
      setCopyStatus("error");
      setTimeout(() => setCopyStatus("idle"), 2000);
    }
  };

  useEffect(() => {
    const updateWidth = () => {
      const width = window.innerWidth;
      setWindowWidth(width);
      if (width < 768) {
        setViewMode("timeline");
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // 모바일/크롬/사파리 스크롤 체이닝 및 바디 락 완벽 제어
  useEffect(() => {
    if (selectedPersonIndex !== null) {
      const scrollY = window.scrollY || window.pageYOffset;
      const originalPosition = document.body.style.position;
      const originalTop = document.body.style.top;
      const originalWidth = document.body.style.width;
      const originalOverflow = document.body.style.overflow;

      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";

      // iOS 사파리 0px 바운스 락 방지: 미세하게 1px 오프셋을 두어 제스처 연결 보장
      const timer = setTimeout(() => {
        if (modalScrollRef.current && modalScrollRef.current.scrollTop === 0) {
          modalScrollRef.current.scrollTop = 1;
        }
      }, 50);

      return () => {
        clearTimeout(timer);
        document.body.style.position = originalPosition;
        document.body.style.top = originalTop;
        document.body.style.width = originalWidth;
        document.body.style.overflow = originalOverflow;
        window.scrollTo(0, scrollY);
      };
    }
  }, [selectedPersonIndex]);

  const isDesktop = windowWidth >= 1250;

  return (
    <section className="overflow-hidden bg-brand-beige px-6 pt-24 pb-64 dark:bg-[#38261B] md:px-12 md:pb-72">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center relative"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">Theological Lineage</span>
          <div className="relative mt-2 flex flex-col items-center justify-center gap-4 md:flex-row md:justify-center">
            <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey">믿음의 선조들</h2>
            <div className="hidden md:flex md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 items-center gap-3 z-10">
              {viewMode === "gallery" && (
                <button
                  onClick={handleCopyImage}
                  disabled={copyStatus === "loading"}
                  data-glass
                  className="relative inline-flex items-center gap-1.5 rounded-full border border-brand-gold/55 bg-brand-gold/12 px-4 py-2 text-xs font-bold text-brand-gold shadow-[0_2px_8px_rgba(88,63,47,0.10)] ring-1 ring-inset ring-white/30 backdrop-blur-md transition-all duration-300 hover:bg-brand-gold/85 hover:text-white cursor-pointer disabled:opacity-50 dark:border-white/12 dark:ring-white/8"
                >
                  {copyStatus === "loading" ? (
                    <>
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-brand-gold border-t-transparent animate-spin" />
                      복사 중...
                    </>
                  ) : copyStatus === "success" ? (
                    <>
                      <svg className="w-3.5 h-3.5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                      복사 완료!
                    </>
                  ) : copyStatus === "error" ? (
                    <>
                      <svg className="w-3.5 h-3.5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      실패
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                      이미지 복사
                    </>
                  )}
                </button>
              )}
              <button
                onClick={() => setViewMode(viewMode === "timeline" ? "gallery" : "timeline")}
                data-glass
                className="relative inline-flex items-center gap-2 rounded-full border border-brand-gold/55 bg-brand-gold/12 px-5 py-2 text-xs font-bold text-brand-gold shadow-[0_2px_8px_rgba(88,63,47,0.10)] ring-1 ring-inset ring-white/30 backdrop-blur-md transition-all duration-300 hover:bg-brand-gold/85 hover:text-white dark:border-white/12 dark:bg-brand-navy-light/25 dark:ring-white/8 cursor-pointer"
              >
                {viewMode === "timeline" ? (
                  <>
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    갤러리 보기
                  </>
                ) : (
                  <>
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16M12 7H6M12 12h6M12 17H6" />
                    </svg>
                    연표 보기
                  </>
                )}
              </button>
            </div>
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-brand-navy-light dark:text-brand-grey/90 md:text-sm">
            초대교회 교부 어거스틴부터 현대에 이르기까지, 바른 진리를 사수하며 장로교 개혁주의 신학의 뼈대를 세워온 <br className="hidden md:inline" />
            믿음의 거장들의 발자취를 따라갑니다.
          </p>
          <div className="mx-auto mt-4 h-1 w-8 bg-brand-gold" />
        </motion.div>

        <div style={{ display: viewMode === "timeline" ? "block" : "none" }}>
          {isDesktop ? (
            <DesktopTimeline copiedProfile={copiedProfile} handleCopyProfileText={handleCopyProfileText} />
          ) : (
            <MobileTimeline onPersonClick={(index) => setSelectedPersonIndex(index)} />
          )}
        </div>
      </div>

      <div className="hidden md:block" style={{ display: viewMode === "gallery" ? "block" : "none" }}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-6xl"
        >
          <div
            ref={galleryCaptureRef}
            className="bg-[#F5F2EB] dark:bg-[#2A1B12] p-8 sm:p-12 rounded-[28px] border-[16px] border-[#38261B] dark:border-[#1F1712] shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-colors duration-300 relative outline outline-2 outline-brand-gold/45 -outline-offset-[16px]"
          >
            <div className="mb-10 text-center select-none pointer-events-none">
              <span className="font-serif text-[10px] font-bold tracking-[0.4em] text-brand-gold/90 uppercase block">THEOLOGICAL LINEAGE OF REFORMED TRADITION</span>
              <h3 className="font-serif text-2xl font-black text-brand-navy dark:text-brand-grey mt-2 tracking-widest">믿음의 선조들 계보</h3>
              <div className="mx-auto mt-3 h-[1.5px] w-24 bg-brand-gold/45" />
            </div>
            <div className="flex flex-wrap justify-center gap-5">
              {THEOLOGICAL_LINEAGE.map((person, index) => {
                return (
                  <div
                    key={person.name}
                    onClick={() => setSelectedPersonIndex(index)}
                    data-glass="glow"
                    className="group relative overflow-hidden rounded-3xl border border-brand-gold/35 bg-white shadow-sm dark:bg-[#2C1D13] dark:border-brand-gold/15 flex flex-col transition-all duration-300 hover:border-brand-gold/55 hover:shadow-md cursor-pointer w-full sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)] shrink-0"
                  >
                    {/* 이미지 */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1F1712]">
                      <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                        {person.portrait && (
                          <Image
                            src={person.portrait}
                            alt={`${person.name} 초상`}
                            fill
                            priority={index < 4}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
                            className="object-cover object-top"
                          />
                        )}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0502]/40 via-transparent to-transparent opacity-60" />
                    </div>

                    {/* 정보 */}
                    <div className="p-5 sm:p-4 flex flex-col justify-between flex-grow bg-white dark:bg-[#2C1D13] rounded-b-2xl border-t border-brand-gold/10">
                      <div className="flex flex-col gap-1.5 sm:gap-1">
                        <span className="text-base sm:text-sm font-mono tracking-wider text-brand-gold font-extrabold">
                          A.D. {person.period}
                        </span>
                        <div className="flex items-center justify-between gap-1.5 mt-1 sm:mt-0.5">
                          <h4 className="text-2xl sm:text-lg font-extrabold text-brand-navy dark:text-brand-grey group-hover:text-brand-gold transition-colors duration-200 truncate">
                            {person.name}
                          </h4>
                          <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-gold/10 border border-brand-gold/55 px-3 py-1 sm:px-2.5 sm:py-1 text-sm sm:text-xs font-bold text-brand-gold tracking-wider dark:bg-[#4A3527] dark:text-[#E5D5C5] dark:border-brand-gold/55">
                            {person.stream}
                          </span>
                        </div>
                        <p className="text-sm sm:text-xs text-brand-navy-light/75 dark:text-[#DBCAB9] font-bold truncate mt-0.5 tracking-wide">
                          {person.eng}
                        </p>
                        <ul className="mt-3.5 sm:mt-2.5 flex flex-col gap-2 sm:gap-1.5 text-sm sm:text-xs font-medium text-brand-navy-light/70 dark:text-[#DBCAB9]/80 pl-0.5">
                          <li className="truncate flex items-center gap-2 sm:gap-1.5"><span className="w-1.5 h-1.5 sm:w-1 sm:h-1 rounded-full bg-brand-gold/60 shrink-0"></span><span>출생: {person.birthPlace}</span></li>
                          <li className="truncate flex items-center gap-2 sm:gap-1.5"><span className="w-1.5 h-1.5 sm:w-1 sm:h-1 rounded-full bg-brand-gold/60 shrink-0"></span><span>활동: {person.activityPlace}</span></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* 신학자 상세 프로필 모달 */}
      <AnimatePresence>
        {selectedPersonIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 pointer-events-auto">
            {/* 백드롭 오버레이 (클릭 시 닫힘) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPersonIndex(null)}
              className="absolute inset-0 bg-[#0c0502]/60 backdrop-blur-sm cursor-pointer"
            />

            {/* 모달 창 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              data-glass="modal"
              className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl border border-white/45 ring-1 ring-inset ring-white/25 bg-white/90 backdrop-blur-2xl backdrop-saturate-150 shadow-2xl dark:border-white/12 dark:bg-[#4A3527]/90 dark:ring-white/8 dark:shadow-black/60 flex flex-col max-h-[90vh] pointer-events-auto"
            >
              {/* 모달 우측 상단 액션 버튼 */}
              <div className="absolute right-4 top-4 z-20 flex gap-2">
                <button
                  onClick={() => setSelectedPersonIndex(null)}
                  data-glass
                  className="relative flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-brand-gold/85 border border-white/25 ring-1 ring-inset ring-white/15 cursor-pointer shadow-sm backdrop-blur-md"
                >
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* 모달 내용 */}
              {(() => {
                const person = THEOLOGICAL_LINEAGE[selectedPersonIndex];
                return (
                  <div
                    ref={modalScrollRef}
                    className="grid grid-cols-1 md:grid-cols-[320px_1fr] overflow-y-auto flex-1 min-h-0 custom-scrollbar overscroll-contain touch-pan-y pb-6 md:pb-0"
                  >
                    {/* 이미지 영역 */}
                    <div className="relative h-96 sm:h-[480px] md:h-auto min-h-[350px] md:min-h-[350px] overflow-hidden rounded-t-3xl md:rounded-tr-none md:rounded-l-3xl bg-[#1F1712] shrink-0">
                      {person.portrait && (
                        <Image
                          src={person.portrait}
                          alt={`${person.name} 초상`}
                          fill
                          sizes="(max-width: 768px) 100vw, 320px"
                          className="object-cover object-top rounded-t-3xl md:rounded-tr-none md:rounded-l-3xl"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:from-black/30" />
                    </div>

                    {/* 정보 영역 */}
                    <div className="p-6 md:p-10 flex flex-col justify-between dark:text-brand-grey text-brand-navy relative">
                      <div className="flex flex-col gap-6">
                        <div className="relative">
                          {/* 태그 및 프로필 복사 버튼 배치 (양 끝 정렬) */}
                          <div className="flex items-center justify-between w-full gap-3 flex-wrap">
                            <span
                              data-glass
                              className="relative rounded-full bg-brand-gold/15 border border-brand-gold/55 ring-1 ring-inset ring-white/30 backdrop-blur-md px-4 py-2 text-xs font-bold text-brand-gold tracking-wider dark:border-white/12 dark:ring-white/8"
                            >
                              {person.stream}
                            </span>
                            <button
                              onClick={() => handleCopyProfileText(person)}
                              data-glass
                              className="relative flex items-center gap-1 rounded-full bg-brand-gold/12 border border-brand-gold/55 ring-1 ring-inset ring-white/30 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-brand-gold transition-colors hover:bg-brand-gold/85 hover:text-white cursor-pointer shadow-[0_2px_6px_rgba(88,63,47,0.10)] dark:border-white/12 dark:ring-white/8"
                            >
                              {copiedProfile ? (
                                <>
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                  </svg>
                                  <span>복사됨</span>
                                </>
                              ) : (
                                <>
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                                  </svg>
                                  <span>프로필 복사</span>
                                </>
                              )}
                            </button>
                          </div>
                          
                          <h3 className="text-3xl md:text-4xl font-extrabold mt-4 text-brand-navy dark:text-brand-grey">
                            {person.name}
                          </h3>
                          <p className="text-sm md:text-base text-brand-navy-light/70 dark:text-brand-grey/65 font-medium tracking-wide mt-1">
                            {person.eng}
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-brand-gold font-mono tracking-wide mt-2">
                            A.D. {person.birthYear} - A.D. {person.deathYear}
                          </p>
                        </div>

                        <div className="space-y-5 pt-5 border-t border-brand-gold/15">
                          {/* 지역 정보 */}
                          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-brand-gold/20 bg-brand-navy-light/5 dark:bg-white/5 p-4">
                            <div>
                              <span className="text-xs font-black text-brand-gold uppercase tracking-widest block">출생 지역 | BIRTH</span>
                              <p className="text-base font-semibold leading-relaxed text-brand-navy dark:text-brand-grey mt-1">
                                {person.birthPlace}
                              </p>
                            </div>
                            <div>
                              <span className="text-xs font-black text-brand-gold uppercase tracking-widest block">주 활동지 | ACTIVITY</span>
                              <p className="text-base font-semibold leading-relaxed text-brand-navy dark:text-brand-grey mt-1">
                                {person.activityPlace}
                              </p>
                            </div>
                          </div>

                          {/* 신학적 영향과 유산 */}
                          <div className="rounded-2xl border border-brand-gold/20 bg-brand-navy-light/5 dark:bg-white/5 p-4">
                            <span className="text-xs font-black text-brand-gold uppercase tracking-widest block">신학적 유산 | INFLUENCE</span>
                            <p className="text-lg font-bold leading-relaxed text-brand-navy dark:text-brand-grey mt-1 break-keep">
                              {person.influence}
                            </p>
                          </div>

                          {/* 계보 및 계승 관계 */}
                          <div className="rounded-2xl border border-brand-gold/20 bg-brand-navy-light/5 dark:bg-white/5 p-4">
                            <span className="text-xs font-black text-brand-gold uppercase tracking-widest block">계보 및 연결 | RELATION</span>
                            <p className="text-base leading-relaxed text-brand-navy-light/90 dark:text-brand-grey/80 mt-1 break-keep">
                              {person.relation}
                            </p>
                          </div>

                          {/* Theological Focus (연표 호버 상세 문구) */}
                          <div data-glass className="relative bg-brand-beige/45 dark:bg-brand-navy-light/25 border border-white/50 border-l-4 border-l-brand-gold/60 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:border-l-brand-gold/60 dark:ring-white/8 p-5 rounded-2xl mt-5">
                            <span className="text-xs font-black text-brand-gold uppercase tracking-widest block">신학적 조명 | THEOLOGICAL FOCUS</span>
                            <p className="text-base leading-relaxed text-brand-navy-light/95 dark:text-brand-grey/90 font-medium mt-2 break-keep">
                              {person.name}{getJosa(person.name, '은/는')} 장로교 개혁주의 신학의 흐름 위에서 <strong>{person.influence}</strong>{getJosa(person.influence, '을/를')} 정초하여 후대에 지대한 공헌을 하였으며, <strong>{person.relation}</strong>의 밀접한 신학적 계보를 잇고 있습니다.
                            </p>
                          </div>

                          {/* Books (주요 저서) */}
                          <div data-glass className="relative bg-brand-beige/45 dark:bg-brand-navy-light/25 border border-white/50 border-l-4 border-l-brand-gold/60 ring-1 ring-inset ring-white/30 backdrop-blur-md dark:border-white/12 dark:border-l-brand-gold/60 dark:ring-white/8 p-5 rounded-2xl mt-4">
                            <span className="text-xs font-black text-brand-gold uppercase tracking-widest block">주요 저서 | BOOKS</span>
                            <div className="mt-2.5 flex items-start gap-1.5">
                              <span className="mt-0.5 text-sm text-brand-gold">📖</span>
                              <p className="text-base leading-relaxed text-brand-navy-light/95 dark:text-brand-grey/90 font-bold break-keep">
                                {person.keyWorks}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
