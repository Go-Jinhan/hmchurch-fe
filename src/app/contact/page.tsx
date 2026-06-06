"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  const address = "경기도 성남시 분당구 (상세 위치는 네이버 카페에 문의해 주세요)";
  const searchKeyword = "분당한마음개혁교회";
  const phone = "공식 카페를 통해 문의해 주세요";
  
  // KakaoMap, NaverMap, GoogleMap search URL using church name
  const kakaoMapUrl = `https://map.kakao.com/?q=${encodeURIComponent(searchKeyword)}`;
  const naverMapUrl = `https://map.naver.com/v5/search/${encodeURIComponent(searchKeyword)}`;
  const googleMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchKeyword)}`;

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
                  <p className="mt-1 font-light">{address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-grey dark:bg-[#4A3527] text-brand-gold rounded-xl">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-brand-navy dark:text-brand-grey text-base">연락처</h4>
                  <p className="mt-1 font-light">{phone}</p>
                </div>
              </div>
            </div>

            {/* Quick Map Redirection Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a
                href={kakaoMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#fee500] hover:bg-[#e6cf00] text-black font-medium rounded-2xl shadow-sm transition-colors text-sm"
              >
                카카오맵 길찾기
              </a>
              <a
                href={naverMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#03cf5d] hover:bg-[#02b350] text-white font-medium rounded-2xl shadow-sm transition-colors text-sm"
              >
                네이버 지도 길찾기
              </a>
              <a
                href={googleMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-navy-light hover:bg-brand-navy text-brand-beige font-medium rounded-2xl shadow-sm transition-colors text-sm dark:bg-brand-gold dark:hover:bg-brand-gold-dark"
              >
                구글 지도 길찾기
              </a>
            </div>
          </motion.div>

          {/* Right Column: Visual Map Area */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full h-[350px] lg:h-[450px] bg-white dark:bg-[#4A3527] rounded-3xl overflow-hidden border border-brand-gold/10 shadow-md flex items-center justify-center relative group hover:border-brand-gold/30 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/10 via-brand-navy/5 to-brand-gold/10" />
            <div className="relative z-10 text-center flex flex-col items-center gap-4 p-6">
              <div className="p-4 bg-brand-grey dark:bg-[#2A1B12] rounded-full shadow-md text-brand-gold group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-brand-navy dark:text-brand-grey">모바일 스마트 지도 연동</h3>
              <p className="text-xs text-brand-navy-light/80 dark:text-brand-grey/70 max-w-sm leading-relaxed">
                클릭 시 네이버, 카카오, 구글 지도로 이동하여 실시간 내비게이션 및 길찾기를 이용하실 수 있습니다.
              </p>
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
              <p className="text-brand-navy-light/80 dark:text-brand-grey/70 text-xs md:text-sm leading-relaxed font-light">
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
              <p className="text-brand-navy-light/80 dark:text-brand-grey/70 text-xs md:text-sm leading-relaxed font-light">
                온라인으로 함께하시는 해외 및 원거리 거주 성도님들을 위해 예배 유튜브 라이브 생중계 및 카페 소식을 실시간으로 제공합니다. 처음 방문 시 오프라인 상세 위치를 반드시 사전에 확인 후 참석해 주시기 바랍니다.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
