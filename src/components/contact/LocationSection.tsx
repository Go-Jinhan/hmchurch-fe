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

export default function LocationSection() {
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
                    className="cursor-pointer text-xs font-semibold text-brand-gold hover:text-brand-gold-dark dark:hover:text-white transition-colors"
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
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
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
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-brand-gold">
                Directions Guide
              </span>
              <h3 className="text-2xl font-extrabold text-brand-navy dark:text-brand-grey">
                교회 오시는 길 <span className="inline-block">상세 안내</span>
              </h3>
              <p className="mx-auto max-w-sm text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/90">
                네이버 카페에 정리된 상세 안내글에서 교회 위치와 방문 안내를 확인하실 수 있습니다.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-brand-gold/15 bg-brand-beige/45 shadow-sm dark:bg-[#2A1B12] h-[320px] md:h-[390px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!4v1780955452948!6m8!1m7!1sxaEJtwQvx7d7ABLZ09uBEQ!2m2!1d37.40715371619061!2d127.1454510508209!3f9.785748440643307!4f18.54267006373638!5f0.4000000000000002"
                title="분당한마음개혁교회 주변 거리뷰"
                className="absolute left-0 w-full border-0"
                style={{
                  top: "-50px",
                  height: "calc(100% + 85px)",
                }}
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
  );
}
