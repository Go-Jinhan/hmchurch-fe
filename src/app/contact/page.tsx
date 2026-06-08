"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CHURCH_ADDRESS,
  CHURCH_LOT_ADDRESS,
  PASTOR_PHONE,
} from "@/data/churchLinks";

function MapPlatformIcon({ platform }: { platform: "kakao" | "naver" | "google" }) {
  if (platform === "kakao") {
    return (
      <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 24 24">
        <path
          d="M12 3.25a7 7 0 0 0-7 7c0 5.25 7 11.75 7 11.75s7-6.5 7-11.75a7 7 0 0 0-7-7Z"
          fill="#006CFF"
        />
        <circle cx="12" cy="10.25" r="2.35" fill="#FFD43B" />
      </svg>
    );
  }

  if (platform === "naver") {
    return (
      <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 24 24">
        <path
          d="M12 1.5a8 8 0 0 0-8 8c0 5.9 8 13 8 13s8-7.1 8-13a8 8 0 0 0-8-8Z"
          fill="#03C75A"
        />
        <circle cx="12" cy="9.5" r="6.1" fill="#2DB7F5" />
        <path
          d="M8.65 6.45h2.05l2.65 4.05V6.45h2v6.1H13.3l-2.65-4.02v4.02h-2v-6.1Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 24 24">
      <path
        d="M12 2.5a7.25 7.25 0 0 0-7.25 7.25C4.75 15.2 12 21.5 12 21.5s7.25-6.3 7.25-11.75A7.25 7.25 0 0 0 12 2.5Z"
        fill="#EA4335"
      />
      <path d="M12 2.5a7.25 7.25 0 0 1 6.32 3.7L12 10.2V2.5Z" fill="#4285F4" />
      <path d="m12 10.2 6.32-4a7.2 7.2 0 0 1 .93 3.55c0 1.2-.35 2.5-.9 3.75L12 10.2Z" fill="#34A853" />
      <path d="m12 10.2 6.35 3.3C16.3 17.95 12 21.5 12 21.5V10.2Z" fill="#FBBC04" />
      <circle cx="12" cy="9.75" r="2.65" fill="#FFFFFF" />
      <circle cx="12" cy="9.75" r="1.35" fill="#4285F4" />
    </svg>
  );
}

export default function ContactPage() {
  const [isAddressCopied, setIsAddressCopied] = useState(false);
  const [isNameCopied, setIsNameCopied] = useState(false);
  const searchKeyword = CHURCH_ADDRESS;
  const googleMapSearchKeyword = "경기도 성남시 분당구 야탑로 243";
  
  // KakaoMap, NaverMap, GoogleMap search URL using the church address
  const kakaoMapUrl = `https://map.kakao.com/?q=${encodeURIComponent(searchKeyword)}`;
  const naverMapUrl = `https://map.naver.com/v5/search/${encodeURIComponent(searchKeyword)}`;
  const googleMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(googleMapSearchKeyword)}`;
  const cafeDirectionsUrl =
    "https://cafe.naver.com/f-e/cafes/20136214/articles/49368?menuid=53&referrerAllArticles=false";

  const copyAddress = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(CHURCH_ADDRESS);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = CHURCH_ADDRESS;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setIsAddressCopied(true);
    window.setTimeout(() => setIsAddressCopied(false), 1800);
  };

  const copyPastorName = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText("신원균 목사님");
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = "신원균 목사님";
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setIsNameCopied(true);
    window.setTimeout(() => setIsNameCopied(false), 1800);
  };

  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28">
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
            Location
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-brand-navy dark:text-[#2C1D13]"
          >
            찾아오시는 길
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-brand-navy-light/80 dark:text-[#583F2F] font-light text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed"
          >
            분당한마음개혁교회로 오시는 교통편 및 지도 정보를 안내해 드립니다.
          </motion.p>
        </div>
      </section>

      {/* 2. Map Link and Contact Info */}
      <section className="py-24 px-6 md:px-12 bg-brand-beige dark:bg-[#3F2C20]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Coordinates & Map Direct Access */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              <span className="text-brand-gold text-sm font-semibold tracking-wider">Address & Contact</span>
              <h2 className="text-3xl font-bold text-brand-navy dark:text-brand-grey leading-tight">
                교회 연락 및 주소
              </h2>
              <div className="h-1 w-12 bg-brand-gold"></div>
            </div>

            <div className="flex flex-col gap-6 text-brand-navy-light/80 dark:text-brand-grey/80 text-sm leading-relaxed">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-grey dark:bg-[#4A3527] text-brand-gold rounded-xl">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-brand-navy dark:text-brand-grey text-base">교회 위치</h4>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="font-light">{CHURCH_ADDRESS}</p>
                    <button
                      type="button"
                      onClick={copyAddress}
                      className="text-xs font-semibold text-brand-gold hover:text-brand-gold-dark dark:hover:text-white transition-colors"
                      aria-label="교회 주소 복사"
                    >
                      {isAddressCopied ? "복사됨" : "주소 복사"}
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-brand-navy-light/85 dark:text-brand-grey/85">
                    ({CHURCH_LOT_ADDRESS})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-grey dark:bg-[#4A3527] text-brand-gold rounded-xl">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-brand-navy dark:text-brand-grey text-base">
                    연락처
                  </h4>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="font-normal">
                      연락처:{" "}
                      <a
                        href={PASTOR_PHONE.href}
                        className="hover:text-brand-gold transition-colors font-medium"
                      >
                        {PASTOR_PHONE.label}
                      </a>
                    </p>
                    <button
                      type="button"
                      onClick={copyPastorName}
                      className="cursor-pointer text-xs font-semibold text-brand-gold hover:text-brand-gold-dark dark:hover:text-white transition-colors"
                      aria-label="목사님 성함 복사"
                    >
                      (신원균 목사님)
                    </button>
                    {isNameCopied && (
                      <span className="text-xs font-semibold text-brand-gold">
                        이름 복사됨
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Map Redirection Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a
                href={kakaoMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-3 bg-[#FFD43B] hover:bg-[#F4C928] text-[#2C1D13] font-semibold rounded-2xl border border-[#D9B400] shadow-[0_3px_10px_rgba(120,91,0,0.14)] transition-all text-sm"
              >
                <MapPlatformIcon platform="kakao" />
                카카오맵 길찾기
              </a>
              <a
                href={naverMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-3 bg-[#00B956] hover:bg-[#00A84E] text-white font-semibold rounded-2xl border border-[#009B48] shadow-[0_3px_10px_rgba(0,98,45,0.18)] transition-all text-sm"
              >
                <MapPlatformIcon platform="naver" />
                네이버 지도 길찾기
              </a>
              <a
                href={googleMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-3 bg-[#3B78E7] hover:bg-[#326ACF] text-white font-semibold rounded-2xl border border-[#2D62C4] shadow-[0_3px_10px_rgba(26,79,170,0.2)] transition-all text-sm dark:bg-[#3B78E7] dark:hover:bg-[#4A86ED]"
              >
                <MapPlatformIcon platform="google" />
                구글 지도 길찾기
              </a>
            </div>
          </motion.div>

          {/* Right Column: Directions Guide */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full bg-white dark:bg-[#4A3527] rounded-3xl overflow-hidden border border-brand-gold/15 shadow-md relative group hover:border-brand-gold/30 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(158,111,72,0.16),transparent_32%),radial-gradient(circle_at_80%_70%,rgba(3,199,90,0.16),transparent_34%)]" />
            <div className="relative z-10 flex flex-col gap-6 p-6 md:p-8 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#03C75A]/10 text-[#03C75A] shadow-inner transition-transform duration-300 group-hover:scale-105">
                <svg aria-hidden="true" className="h-10 w-10" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 4.5h7.5A3.5 3.5 0 0 1 18 8v4a3.5 3.5 0 0 1-3.5 3.5H11l-4 3v-3A3.5 3.5 0 0 1 3.5 12V8A3.5 3.5 0 0 1 7 4.5Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M8 8.25h6.5M8 11h5M8 13.75h3.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-gold">
                  Directions Guide
                </span>
                <h3 className="text-2xl font-extrabold text-brand-navy dark:text-brand-grey">
                  교회 오시는 길 상세 안내
                </h3>
                <p className="mx-auto max-w-sm text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90">
                  네이버 카페에 정리된 상세 안내글에서 교회 위치와 방문 안내를 확인하실 수 있습니다.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-brand-gold/15 bg-brand-beige/45 shadow-sm dark:bg-[#2A1B12]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!4v1780955452948!6m8!1m7!1sxaEJtwQvx7d7ABLZ09uBEQ!2m2!1d37.40715371619061!2d127.1454510508209!3f9.785748440643307!4f18.54267006373638!5f0.4000000000000002"
                  title="분당한마음개혁교회 주변 거리뷰"
                  className="h-[320px] w-full border-0 md:h-[390px]"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={cafeDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#03C75A] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#00A84E] transition-colors"
              >
                네이버 카페 안내글 보기
              </a>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. Transport Details */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Transport</span>
            <h2 className="text-3xl font-bold text-brand-navy dark:text-white mt-2">교통수단 및 예배 참석 안내</h2>
            <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Public Transport */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-brand-grey/30 dark:bg-[#4A3527] p-8 rounded-3xl border border-brand-gold/10 shadow-sm flex flex-col gap-4 hover:border-brand-gold/30 hover:shadow-md transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey flex items-center gap-2">
                <span className="p-2 bg-white dark:bg-[#2A1B12] text-brand-gold rounded-xl shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </span>
                대중교통 이용 안내
              </h3>
              <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed font-normal">
                분당한마음개혁교회는 성남 분당구 지하철(수인분당선/신분당선) 및 버스 노선들을 통해 편리하게 접근하실 수 있습니다.<br />
                구체적인 정거장 위치와 하차 안내는 <strong>교회 네이버 카페</strong>를 통해 제공되는 안내문을 참고해 주시기 바랍니다.
              </p>
            </motion.div>

            {/* Visit Guide */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-brand-grey/30 dark:bg-[#4A3527] p-8 rounded-3xl border border-brand-gold/10 shadow-sm flex flex-col gap-4 hover:border-brand-gold/30 hover:shadow-md transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey flex items-center gap-2">
                <span className="p-2 bg-white dark:bg-[#2A1B12] text-brand-gold rounded-xl shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </span>
                첫 방문 및 예배 참석 안내
              </h3>
              <p className="text-brand-navy-light dark:text-brand-grey/90 text-sm leading-relaxed font-normal">
                온라인으로 함께하시는 해외 및 원거리 거주 성도님들을 위해 예배 유튜브 라이브 생중계 및 카페 소식을 실시간으로 제공합니다. 처음 방문 시 위 주소와 지도 경로를 확인 후 참석해 주시기 바랍니다.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
