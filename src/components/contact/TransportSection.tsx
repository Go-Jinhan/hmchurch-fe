"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Bus, Building2, MapPin, Train, Footprints } from "lucide-react";
import SectionFade from "@/components/common/SectionFade";

type ParkingGuideImage = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  caption?: string;
};

const INTERNAL_PARKING_IMAGES: ParkingGuideImage[] = [
  {
    src: "/images/contact/parking_internal_route.jpg",
    alt: "지하 주차장 뒷길로 가는 길 안내",
    title: "지하 주차장 뒷길 진입 안내",
    width: 1448,
    height: 1086,
  },
  {
    src: "/images/contact/parking_internal_entrance.jpg",
    alt: "건물 내 지하 주차장 입구",
    title: "지하 주차장 입구",
    width: 1086,
    height: 1448,
  },
];

const EXTERNAL_PARKING_IMAGE: ParkingGuideImage = {
  src: "/images/contact/parking_external.png",
  alt: "건물 외 주차 가능 지역 안내도",
  title: "건물 외 주차 가능 지역 안내도",
  width: 2556,
  height: 1179,
  caption: "출처: 카카오 맵",
};

export default function TransportSection() {
  const [isParkingOpen, setIsParkingOpen] = useState(false);
  const [isTransportOpen, setIsTransportOpen] = useState(false);
  const [parkingTab, setParkingTab] = useState<"internal" | "external">("internal");
  const [selectedParkingImage, setSelectedParkingImage] =
    useState<ParkingGuideImage | null>(null);

  return (
    <section className="relative pt-24 pb-56 md:pb-72 px-6 md:px-12 bg-white dark:bg-[#2A1B12]">
      <SectionFade light="255 255 255" dark="42 27 18" position="top" />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Details</span>
          <h2 className="text-3xl font-bold text-brand-navy dark:text-white mt-2">주차장 · 대중교통 안내</h2>
          <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
        </motion.div>

        <div className="flex flex-col gap-6 max-w-4xl mx-auto">
          {/* 1. Parking Accordion */}
          <div data-glass className="relative rounded-3xl overflow-hidden bg-white dark:bg-transparent border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/10 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] transition-all duration-300 hover:border-brand-gold/55">
            <button
              onClick={() => setIsParkingOpen(!isParkingOpen)}
              className="w-full flex items-center justify-between p-6 md:p-8 text-left cursor-pointer transition-colors bg-[#F1E5D5] hover:bg-[#EAD0B9] dark:bg-[#4A3527] dark:hover:bg-[#3F2C20]"
              aria-expanded={isParkingOpen}
            >
              <div className="flex items-center gap-4">
                <span data-glass className="relative bg-gradient-to-br from-white/80 via-white/45 to-white/20 dark:from-white/18 dark:via-white/8 dark:to-white/[0.03] backdrop-blur-md border border-white/60 dark:border-white/15 ring-1 ring-inset ring-white/45 dark:ring-white/10 rounded-2xl shadow-[0_4px_12px_rgba(88,63,47,0.16)] shrink-0 flex items-center justify-center w-12 h-12 md:w-14 md:h-14">
                  <Car className="w-6 h-6 md:w-7 md:h-7 text-brand-gold" />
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
                  <div className="p-6 md:p-8 border-t border-brand-gold/10 dark:border-white/8 bg-white dark:bg-transparent flex flex-col gap-8">
                    {/* Parking Tab Buttons */}
                    <div className="flex gap-2 sm:gap-4 border-b border-brand-gold/10 pb-4">
                      <button
                        onClick={() => setParkingTab("internal")}
                        className={`flex-1 py-2.5 px-2 sm:py-3 sm:px-4 rounded-xl text-[10px] min-[375px]:text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center justify-center gap-1 sm:gap-2 ${
                          parkingTab === "internal"
                            ? "bg-brand-gold text-white dark:text-[#2A1B12] shadow-sm"
                            : "bg-brand-grey/30 hover:bg-brand-grey/50 text-brand-navy-light dark:bg-[#4A3527]/30 dark:hover:bg-[#4A3527]/50 dark:text-brand-grey"
                        }`}
                      >
                        <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                        <span>건물 내 지하 주차장 안내</span>
                      </button>
                      <button
                        onClick={() => setParkingTab("external")}
                        className={`flex-1 py-2.5 px-2 sm:py-3 sm:px-4 rounded-xl text-[10px] min-[375px]:text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center justify-center gap-1 sm:gap-2 ${
                          parkingTab === "external"
                            ? "bg-brand-gold text-white dark:text-[#2A1B12] shadow-sm"
                            : "bg-brand-grey/30 hover:bg-brand-grey/50 text-brand-navy-light dark:bg-[#4A3527]/30 dark:hover:bg-[#4A3527]/50 dark:text-brand-grey"
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                        <span>건물 외 주차 가능 지역 안내</span>
                      </button>
                    </div>

                    {/* Active Tab Content */}
                    {parkingTab === "internal" ? (
                      <div className="flex flex-col gap-6 animate-fade-in">
                        {/* Internal Parking Images */}
                        <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
                          {INTERNAL_PARKING_IMAGES.map((image) => (
                            <button
                              key={image.src}
                              type="button"
                              onClick={() => setSelectedParkingImage(image)}
                              className="group overflow-hidden rounded-2xl border border-brand-gold/35 bg-brand-beige/60 text-left shadow-sm transition-all duration-300 hover:border-brand-gold/55 dark:bg-[#3F2C20]/40 cursor-zoom-in"
                              aria-label={`${image.title} 확대 보기`}
                            >
                              <div className="relative aspect-[4/3] w-full overflow-hidden bg-white/65 dark:bg-black/20">
                                <Image
                                  src={image.src}
                                  alt={image.alt}
                                  fill
                                  sizes="(max-width: 640px) 100vw, 384px"
                                  className="object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
                                  <span className="rounded-full bg-black/65 px-3 py-1.5 text-[10px] font-medium tracking-wide text-white shadow-md sm:text-xs">
                                    클릭 시 확대
                                  </span>
                                </div>
                              </div>
                              <div className="px-4 py-3">
                                <p className="text-sm font-bold text-brand-navy dark:text-brand-grey">
                                  {image.title}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>

                        {/* Internal Parking Description */}
                        <div className="p-5 bg-brand-grey/25 dark:bg-[#241710]/85 rounded-2xl border border-brand-gold/5 dark:border-brand-gold/15 flex flex-col gap-2">
                          <h4 className="font-bold text-brand-navy dark:text-white text-base md:text-lg flex items-center gap-2">
                            <span className="w-1.5 h-4 bg-brand-gold rounded-full inline-block"></span>
                            건물 내 지하 주차장 안내
                          </h4>
                          <ul className="list-none pl-0 space-y-2.5 text-xs md:text-sm font-normal text-brand-navy-light/85 dark:text-brand-grey/95">
                            <li className="flex items-start gap-2">
                              <span className="shrink-0 text-sm text-brand-gold font-bold">•</span>
                              <span>건물 옆문 뒤쪽 골목으로 돌아가면 지하 주차장 입구인 <strong className="font-medium text-brand-gold">차량용 엘리베이터(카리프트)</strong>가 나옵니다.</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="shrink-0 text-sm text-brand-gold font-bold">•</span>
                              <span>승용차는 지하에 카리프트로 내려가시면 12대 정도 주차 가능합니다.</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="shrink-0 text-sm text-brand-gold font-bold">※</span>
                              <span>카리프트 사용 시 내리지 마시고 입구에 정차하면 자동으로 문이 열립니다.</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="shrink-0 text-sm text-brand-gold font-bold">※</span>
                              <span>차량용 엘리베이터(카리프트)를 이용하실 때는 안전을 위해 시동을 끄고 차량이 완전히 멈춘 것을 확인한 후 이동해 주시길 부탁드립니다.</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="shrink-0 text-sm text-brand-gold font-bold">※</span>
                              <span><strong className="font-medium text-brand-gold">이용 가능 차량 안내</strong>: 카리프트의 규격 및 중량 제원에 따라 대형 SUV 등의 일부 차종은 지하 진입이 제한될 수 있으니 방문 전 확인을 부탁드립니다.</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-6 animate-fade-in">
                        {/* External Parking Image */}
                        <div 
                          onClick={() => setSelectedParkingImage(EXTERNAL_PARKING_IMAGE)}
                          className="relative w-full overflow-hidden rounded-2xl border border-brand-gold/35 shadow-sm bg-brand-grey/20 dark:bg-[#3F2C20]/20 flex justify-center cursor-zoom-in group"
                        >
                          <Image 
                            src={EXTERNAL_PARKING_IMAGE.src} 
                            alt={EXTERNAL_PARKING_IMAGE.alt}
                            width={EXTERNAL_PARKING_IMAGE.width}
                            height={EXTERNAL_PARKING_IMAGE.height}
                            sizes="(max-width: 896px) 100vw, 896px"
                            className="w-full h-auto object-cover max-h-[500px] transition-transform duration-300 group-hover:scale-[1.015]" 
                          />
                          <span className="absolute bottom-2 right-3 text-[10px] text-black/60 font-light select-none">
                            {EXTERNAL_PARKING_IMAGE.caption}
                          </span>
                          {/* Zoom indicator on hover */}
                          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                            <span className="bg-black/65 text-white text-[10px] sm:text-xs px-3 py-1.5 rounded-full font-medium tracking-wide flex items-center gap-1 shadow-md">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                              </svg>
                              클릭 시 확대
                            </span>
                          </div>
                        </div>

                        {/* External Parking Description */}
                        <div className="p-5 bg-brand-grey/25 dark:bg-[#241710]/85 rounded-2xl border border-brand-gold/5 dark:border-brand-gold/15 flex flex-col gap-2">
                          <h4 className="font-bold text-brand-navy dark:text-white text-base md:text-lg flex items-center gap-2">
                            <span className="w-1.5 h-4 bg-brand-gold rounded-full inline-block"></span>
                            건물 외 주차 가능 지역 안내
                          </h4>
                          <ul className="list-none pl-0 space-y-2 text-xs md:text-sm font-normal text-brand-navy-light/85 dark:text-brand-grey/95">
                            <li className="flex items-start gap-2">
                              <span className="shrink-0 text-sm text-brand-gold font-bold">•</span>
                              <span>건물 지하 주차장이 만차이거나 혼잡할 경우 인근 주차 구역을 이용하실 수 있습니다.</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="shrink-0 text-sm text-brand-gold font-bold">•</span>
                              <span>주차 가능구역 안내: 안내도 내 <strong className="font-medium text-brand-gold">빨간 실선</strong>으로 표시된 곳이 주차 가능한 구역입니다. (단, <strong className="font-medium text-red-500 dark:text-red-400">X 표시</strong>가 된 곳은 빌라 입구이므로 차량을 세우지 마세요.)</span>
                            </li>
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
          <div data-glass className="relative rounded-3xl overflow-hidden bg-white dark:bg-transparent border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/10 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] transition-all duration-300 hover:border-brand-gold/55">
            <button
              onClick={() => setIsTransportOpen(!isTransportOpen)}
              className="w-full flex items-center justify-between p-6 md:p-8 text-left cursor-pointer transition-colors bg-[#F1E5D5] hover:bg-[#EAD0B9] dark:bg-[#4A3527] dark:hover:bg-[#3F2C20]"
              aria-expanded={isTransportOpen}
            >
              <div className="flex items-center gap-4">
                <span data-glass className="relative bg-gradient-to-br from-white/80 via-white/45 to-white/20 dark:from-white/18 dark:via-white/8 dark:to-white/[0.03] backdrop-blur-md border border-white/60 dark:border-white/15 ring-1 ring-inset ring-white/45 dark:ring-white/10 rounded-2xl shadow-[0_4px_12px_rgba(88,63,47,0.16)] shrink-0 flex items-center justify-center w-12 h-12 md:w-14 md:h-14">
                  <Bus className="w-6 h-6 md:w-7 md:h-7 text-brand-gold" />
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
                  <div className="p-6 md:p-8 border-t border-brand-gold/10 dark:border-white/8 bg-white dark:bg-transparent flex flex-col gap-6 text-sm md:text-base text-brand-navy-light dark:text-brand-grey leading-relaxed font-normal">
                    <p className="mb-2">
                      분당한마음개혁교회는 지하철 및 버스를 이용해 편리하게 오실 수 있습니다.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Subway Info */}
                      <div className="flex flex-col gap-3 p-5 bg-brand-grey/25 dark:bg-[#241710]/85 rounded-2xl border border-brand-gold/5 dark:border-brand-gold/15">
                        <h4 className="font-bold text-[#3B78E7] dark:text-brand-gold text-base md:text-lg flex items-center gap-2">
                          <span className="inline-flex items-center justify-center shrink-0 rounded-lg p-1 bg-gradient-to-br from-white/80 via-white/45 to-white/20 dark:from-white/18 dark:via-white/8 dark:to-white/[0.03] border border-white/60 dark:border-white/12 ring-1 ring-inset ring-white/40 dark:ring-white/8 shadow-[0_2px_6px_rgba(88,63,47,0.14)]"><Train className="w-5 h-5" /></span>
                          지하철 이용 시 (야탑역 하차)
                        </h4>
                        <div className="flex flex-col gap-3 pl-1 text-xs md:text-sm text-brand-navy-light/85 dark:text-brand-grey/95 leading-relaxed font-normal">
                          <span className="font-semibold text-brand-navy dark:text-white block text-sm md:text-base">수인분당선 야탑역에서 하차하여 오실 수 있습니다.</span>
                          
                          <div className="flex flex-col gap-1.5 bg-white/40 dark:bg-black/45 dark:border dark:border-white/8 p-4 rounded-xl">
                            <span className="font-semibold text-brand-navy dark:text-white flex items-center gap-1.5 text-xs md:text-sm">
                              <span className="inline-flex items-center justify-center shrink-0 rounded-md p-1 bg-gradient-to-br from-white/80 via-white/45 to-white/20 dark:from-white/18 dark:via-white/8 dark:to-white/[0.03] border border-white/60 dark:border-white/12 ring-1 ring-inset ring-white/40 dark:ring-white/8 shadow-[0_2px_5px_rgba(88,63,47,0.12)] text-brand-gold"><Footprints className="w-4 h-4" /></span>
                              1. 도보로 이동 시 (약 10분 소요)
                            </span>
                            <p className="pl-5 text-[11px] md:text-[13px] text-brand-navy-light/90 dark:text-brand-grey/95">
                              야탑역 4번 출구에서 야탑로를 따라 약 600m 직진 후, 성남금융고교 사거리에서 우회전하여 조금만 걸어오시면 됩니다.
                            </p>
                          </div>

                          <div className="flex flex-col gap-1.5 bg-white/40 dark:bg-black/45 dark:border dark:border-white/8 p-4 rounded-xl">
                            <span className="font-semibold text-brand-navy dark:text-white flex items-center gap-1.5 text-xs md:text-sm">
                              <span className="inline-flex items-center justify-center shrink-0 rounded-md p-1 bg-gradient-to-br from-white/80 via-white/45 to-white/20 dark:from-white/18 dark:via-white/8 dark:to-white/[0.03] border border-white/60 dark:border-white/12 ring-1 ring-inset ring-white/40 dark:ring-white/8 shadow-[0_2px_5px_rgba(88,63,47,0.12)] text-brand-gold"><Bus className="w-4 h-4" /></span>
                              2. 버스로 환승 시 (약 5분 소요)
                            </span>
                            <p className="pl-5 text-[11px] md:text-[13px] text-brand-navy-light/90 dark:text-brand-grey/95">
                              야탑역 3번 또는 4번 출구 앞 정류장에서 버스로 환승하여 오시는 길은 우측의 <strong className="font-medium text-brand-gold">‘야탑역에서 버스로 교회 오시는 길’</strong> 가이드를 참고해 주세요.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Bus Info */}
                      <div className="flex flex-col gap-3 p-5 bg-brand-grey/25 dark:bg-[#241710]/85 rounded-2xl border border-brand-gold/5 dark:border-brand-gold/15">
                        <h4 className="font-bold text-[#00B956] dark:text-brand-gold text-base md:text-lg flex items-center gap-2">
                          <span className="inline-flex items-center justify-center shrink-0 rounded-lg p-1 bg-gradient-to-br from-white/80 via-white/45 to-white/20 dark:from-white/18 dark:via-white/8 dark:to-white/[0.03] border border-white/60 dark:border-white/12 ring-1 ring-inset ring-white/40 dark:ring-white/8 shadow-[0_2px_6px_rgba(88,63,47,0.14)]"><Bus className="w-5 h-5" /></span>
                          야탑역에서 버스로 교회 오시는 길
                        </h4>
                        <div className="flex flex-col gap-3 pl-1 text-xs md:text-sm text-brand-navy-light/85 dark:text-brand-grey/95 leading-relaxed font-normal">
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
                              정류장에서 내려 길 건너편을 보시면 바로 맞은편 건물 5층에 교회가 보입니다. (도보 1분 소요)
                            </li>
                          </ol>
                          <div className="text-[11px] md:text-[13px] text-brand-navy-light/70 dark:text-brand-grey/75 border-t border-brand-gold/10 pt-2">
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

      {/* Image Zoom Modal */}
      <AnimatePresence>
        {selectedParkingImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedParkingImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              data-glass="modal"
              className="relative w-fit max-w-[95vw] max-h-[90vh] flex items-center justify-center p-2 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/20 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedParkingImage.src}
                alt={`${selectedParkingImage.alt} 확대`}
                width={selectedParkingImage.width}
                height={selectedParkingImage.height}
                sizes="100vw"
                onClick={() => setSelectedParkingImage(null)}
                className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl cursor-zoom-out"
              />
              <button
                onClick={() => setSelectedParkingImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-brand-gold transition-colors p-2 cursor-pointer flex items-center gap-1 text-sm font-semibold"
              >
                <span>닫기</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
