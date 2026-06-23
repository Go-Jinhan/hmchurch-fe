"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useIsMobile from "@/hooks/useIsMobile";

export default function TransportSection() {
  const isMobile = useIsMobile();
  const [isParkingOpen, setIsParkingOpen] = useState(false);
  const [isTransportOpen, setIsTransportOpen] = useState(false);
  const [parkingTab, setParkingTab] = useState<"internal" | "external">("internal");

  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Details</span>
          <h2 className="text-3xl font-bold text-brand-navy dark:text-white mt-2">상세 찾아오시는 길</h2>
          <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
        </motion.div>

        <div className="flex flex-col gap-6 max-w-4xl mx-auto">
          {/* 1. Parking Accordion */}
          <div className="border border-brand-gold/15 dark:border-brand-gold/10 rounded-3xl overflow-hidden bg-brand-grey/10 dark:bg-[#3F2C20]/40 shadow-sm transition-all duration-300 hover:border-brand-gold/35">
            <button
              onClick={() => setIsParkingOpen(!isParkingOpen)}
              className="w-full flex items-center justify-between p-6 md:p-8 text-left cursor-pointer transition-colors hover:bg-brand-grey/25 dark:hover:bg-[#4A3527]/50"
              aria-expanded={isParkingOpen}
            >
              <div className="flex items-center gap-4">
                <span className="bg-white dark:bg-[#2A1B12] rounded-2xl shadow-sm shrink-0 text-2xl md:text-3xl flex items-center justify-center w-12 h-12 md:w-14 md:h-14">
                  🚗
                </span>
                <span className="text-xl md:text-2xl font-bold text-brand-navy dark:text-brand-grey">
                  주차장 위치 및 이용 안내
                </span>
              </div>
              <motion.span
                animate={{ rotate: isParkingOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-brand-gold shrink-0 ml-4"
              >
                <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isParkingOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="p-6 md:p-8 border-t border-brand-gold/10 bg-white/60 dark:bg-[#3F2C20]/20 flex flex-col gap-8">
                    {/* Parking Tab Buttons */}
                    <div className="flex gap-4 border-b border-brand-gold/10 pb-4">
                      <button
                        onClick={() => setParkingTab("internal")}
                        className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer text-center ${
                          parkingTab === "internal"
                            ? "bg-brand-gold text-white dark:text-[#2A1B12] shadow-sm"
                            : "bg-brand-grey/30 hover:bg-brand-grey/50 text-brand-navy-light dark:bg-[#4A3527]/30 dark:hover:bg-[#4A3527]/50 dark:text-brand-grey"
                        }`}
                      >
                        🏢 건물 내 지하 주차장 안내
                      </button>
                      <button
                        onClick={() => setParkingTab("external")}
                        className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer text-center ${
                          parkingTab === "external"
                            ? "bg-brand-gold text-white dark:text-[#2A1B12] shadow-sm"
                            : "bg-brand-grey/30 hover:bg-brand-grey/50 text-brand-navy-light dark:bg-[#4A3527]/30 dark:hover:bg-[#4A3527]/50 dark:text-brand-grey"
                        }`}
                      >
                        🚗 건물 외 주차 가능 지역 안내
                      </button>
                    </div>

                    {/* Active Tab Content */}
                    {parkingTab === "internal" ? (
                      <div className="flex flex-col gap-6 animate-fade-in">
                        {/* Internal Parking Images */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="flex flex-col gap-3">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-grey dark:bg-[#3F2C20] shadow-sm">
                              <img
                                src="/images/contact/parking_1.jpg"
                                alt="상가 지하주차장 입구"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="text-xs font-semibold text-brand-navy dark:text-brand-grey text-center">
                              1. 건물 지하주차장 입구
                            </span>
                          </div>
                          <div className="flex flex-col gap-3">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-grey dark:bg-[#3F2C20] shadow-sm">
                              <img
                                src="/images/contact/parking_2.jpg"
                                alt="지하 주차장 내부"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="text-xs font-semibold text-brand-navy dark:text-brand-grey text-center">
                              2. B1 ~ B4 지하 주차장
                            </span>
                          </div>
                        </div>

                        {/* Internal Parking Description */}
                        <div className="p-5 bg-brand-grey/25 dark:bg-[#4A3527]/40 rounded-2xl border border-brand-gold/5 flex flex-col gap-2">
                          <h4 className="font-bold text-brand-navy dark:text-white text-base flex items-center gap-2">
                            <span className="w-1.5 h-4 bg-brand-gold rounded-full inline-block"></span>
                            건물 내 지하 주차장 안내
                          </h4>
                          <ul className="list-disc list-inside space-y-1.5 pl-1 text-xs font-light text-brand-navy-light/80 dark:text-brand-grey/80">
                            <li>건물 뒤편 골목으로 진입하시면 지하 주차장으로 연결되는 <strong className="font-medium text-brand-gold">차량용 엘리베이터</strong>가 있습니다. (지하 주차장은 이 엘리베이터를 통해서만 진입이 가능합니다.)</li>
                            <li>차량용 엘리베이터를 이용하실 때는 안전을 위해 시동을 끄고 차량이 완전히 멈춘 것을 확인한 후 이동해 주시길 부탁드립니다.</li>
                            <li>예배 참석 성도 및 방문객에게는 <strong className="font-medium text-brand-gold">무료 주차 지원</strong>이 가능하오니, 출차 전 5층 안내 데스크에서 차량 할인 등록을 꼭 진행해 주세요.</li>
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-6 animate-fade-in">
                        {/* External Parking Images */}
                        <div className="max-w-md mx-auto w-full flex flex-col gap-3">
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-grey dark:bg-[#3F2C20] shadow-sm">
                            <img
                              src="/images/contact/parking_3.jpg"
                              alt="인근 야탑 공영주차장"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="text-xs font-semibold text-brand-navy dark:text-brand-grey text-center">
                            3. 인근 야탑 공영주차장
                          </span>
                        </div>

                        {/* External Parking Description */}
                        <div className="p-5 bg-brand-grey/25 dark:bg-[#4A3527]/40 rounded-2xl border border-brand-gold/5 flex flex-col gap-2">
                          <h4 className="font-bold text-brand-navy dark:text-white text-base flex items-center gap-2">
                            <span className="w-1.5 h-4 bg-brand-gold rounded-full inline-block"></span>
                            건물 외 주차 가능 지역 안내
                          </h4>
                          <ul className="list-disc list-inside space-y-1.5 pl-1 text-xs font-light text-brand-navy-light/80 dark:text-brand-grey/80">
                            <li>건물 지하 주차장이 만차이거나 혼잡할 경우 인근 주차 구역을 이용하실 수 있습니다.</li>
                            <li><strong className="font-medium text-brand-gold">야탑 제1공영주차장</strong>: 교회 건물에서 도보 약 3분 거리에 위치하여 넓고 여유로운 주차 공간이 완비되어 있습니다.</li>
                            <li>공영주차장 외 인근 이면도로 및 공용 주차 라인 이용 시 차량 통행에 방해가 되지 않도록 주의해 주세요.</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 2. Public Transport Accordion */}
          <div className="border border-brand-gold/15 dark:border-brand-gold/10 rounded-3xl overflow-hidden bg-brand-grey/10 dark:bg-[#3F2C20]/40 shadow-sm transition-all duration-300 hover:border-brand-gold/35">
            <button
              onClick={() => setIsTransportOpen(!isTransportOpen)}
              className="w-full flex items-center justify-between p-6 md:p-8 text-left cursor-pointer transition-colors hover:bg-brand-grey/25 dark:hover:bg-[#4A3527]/50"
              aria-expanded={isTransportOpen}
            >
              <div className="flex items-center gap-4">
                <span className="bg-white dark:bg-[#2A1B12] rounded-2xl shadow-sm shrink-0 text-2xl md:text-3xl flex items-center justify-center w-12 h-12 md:w-14 md:h-14">
                  🚌
                </span>
                <span className="text-xl md:text-2xl font-bold text-brand-navy dark:text-brand-grey">
                  대중교통 이용 안내
                </span>
              </div>
              <motion.span
                animate={{ rotate: isTransportOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-brand-gold shrink-0 ml-4"
              >
                <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isTransportOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="p-6 md:p-8 border-t border-brand-gold/10 bg-white/60 dark:bg-[#3F2C20]/20 flex flex-col gap-6 text-sm text-brand-navy-light dark:text-brand-grey/90 leading-relaxed font-normal">
                    <p className="mb-2">
                      분당한마음개혁교회는 지하철 및 버스를 이용해 편리하게 오실 수 있습니다.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Subway Info */}
                      <div className="flex flex-col gap-3 p-5 bg-brand-grey/25 dark:bg-[#4A3527]/40 rounded-2xl border border-brand-gold/5">
                        <h4 className="font-bold text-[#3B78E7] dark:text-brand-gold text-base flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          지하철 이용 시 (야탑역 하차)
                        </h4>
                        <div className="flex flex-col gap-3 pl-1 text-xs text-brand-navy-light/80 dark:text-brand-grey/80 leading-relaxed font-light">
                          <span className="font-semibold text-brand-navy dark:text-white block text-sm">수인분당선 야탑역에서 하차하여 오실 수 있습니다.</span>
                          
                          <div className="flex flex-col gap-1.5 bg-white/40 dark:bg-black/20 p-4 rounded-xl">
                            <span className="font-semibold text-brand-navy dark:text-white flex items-center gap-1.5 text-xs">
                              🚶‍♂️ 1. 도보로 이동 시 (약 10분 소요)
                            </span>
                            <p className="pl-5 text-[11px] text-brand-navy-light/90 dark:text-brand-grey/90">
                              야탑역 4번 출구에서 야탑로를 따라 약 600m 직진 후, 성남금융고교 사거리에서 우회전하여 조금만 걸어오시면 됩니다.
                            </p>
                          </div>

                          <div className="flex flex-col gap-1.5 bg-white/40 dark:bg-black/20 p-4 rounded-xl">
                            <span className="font-semibold text-brand-navy dark:text-white flex items-center gap-1.5 text-xs">
                              🚌 2. 버스로 환승 시 (약 5분 소요)
                            </span>
                            <p className="pl-5 text-[11px] text-brand-navy-light/90 dark:text-brand-grey/90">
                              야탑역 3번 또는 4번 출구 앞 정류장에서 버스로 환승하여 오시는 길은 우측의 <strong className="font-medium text-brand-gold">‘야탑역에서 버스로 교회 오시는 길’</strong> 가이드를 참고해 주세요.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Bus Info */}
                      <div className="flex flex-col gap-3 p-5 bg-brand-grey/25 dark:bg-[#4A3527]/40 rounded-2xl border border-brand-gold/5">
                        <h4 className="font-bold text-[#00B956] dark:text-brand-gold text-base flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          야탑역에서 버스로 교회 오시는 길
                        </h4>
                        <div className="flex flex-col gap-3 pl-1 text-xs text-brand-navy-light/80 dark:text-brand-grey/80 leading-relaxed font-light">
                          <ol className="list-decimal list-inside space-y-2.5">
                            <li>
                              <span className="font-medium text-brand-navy dark:text-white">야탑역 3번 또는 4번 출구</span> 앞 버스 정류장으로 이동합니다.
                            </li>
                            <li>
                              일반 버스 <strong className="font-semibold text-brand-gold">8번, 8-1번, 50번, 57번, 222번</strong> 중 먼저 오는 버스에 탑승합니다.
                            </li>
                            <li>
                              <span className="font-medium text-brand-navy dark:text-white">‘상탑초등학교·성남시한마음복지관’</span> 정류장에서 하차합니다. (약 5~7분 소요)
                            </li>
                            <li>
                              정류장에서 내려 길 건너편을 보시면 <strong className="font-semibold text-brand-gold">사거리를 끼고 있는 상가 건물</strong>이 있습니다. 해당 건물(야탑로 243) <strong className="font-semibold text-brand-gold">5층</strong>으로 올라오시면 됩니다. (도보 1분 소요)
                            </li>
                          </ol>
                          <div className="text-[11px] text-brand-navy-light/60 dark:text-brand-grey/60 border-t border-brand-gold/10 pt-2">
                            * 기타 성남금융고등학교 정류장(200, 250, 340, 382번)이나 야탑역/종합버스터미널 정류장에서 내려서 도보로 걸어오실 수도 있습니다.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
