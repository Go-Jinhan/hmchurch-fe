"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AlbumImage {
  url: string;
  caption?: string;
}

interface Album {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  thumbnail: string;
  images: AlbumImage[];
}

const FELLOWSHIP_ALBUMS: Album[] = [
  {
    id: "retreat-2025",
    title: "2025 전교인 여름 수련회",
    description: "말씀과 기도로 하나 되며 주님의 풍성한 은혜를 누린 은혜의 시간입니다.",
    date: "2025.08.14 - 08.16",
    category: "수련회",
    thumbnail: "/images/albums/mock/retreat.png",
    images: [
      { url: "/images/albums/mock/retreat.png", caption: "수련회 첫날 단체 사진" },
      { url: "/images/albums/mock/retreat.png", caption: "뜨겁게 찬양하고 기도하는 저녁 집회" },
      { url: "/images/albums/mock/retreat.png", caption: "푸른 자연 속에서 진행된 조별 포스트 게임" },
      { url: "/images/albums/mock/retreat.png", caption: "캠프파이어와 함께 나눈 진솔한 간증 시간" },
      { url: "/images/albums/mock/retreat.png", caption: "성도들 간의 따뜻한 친교의 밤" },
    ],
  },
  {
    id: "meals-2026",
    title: "주일 공동 식사와 성도의 교제",
    description: "예배 후에 정성껏 마련된 음식을 나누며 그리스도 안에서 기쁨을 나눕니다.",
    date: "2026.05.24",
    category: "음식나눔",
    thumbnail: "/images/albums/mock/meals.png",
    images: [
      { url: "/images/albums/mock/meals.png", caption: "정갈하게 준비된 주일 공동 식사" },
      { url: "/images/albums/mock/meals.png", caption: "각 가정에서 기쁨으로 준비한 다과 시간" },
      { url: "/images/albums/mock/meals.png", caption: "함께 둘러앉아 웃음꽃을 피우는 식탁 교제" },
      { url: "/images/albums/mock/meals.png", caption: "성도 간의 정다운 대화와 친교" },
    ],
  },
  {
    id: "communion-2026",
    title: "성령 강림 주일 거룩한 성찬식",
    description: "주께서 명하신 성례를 통해 예수 그리스도의 죽으심과 연합을 깊이 묵상합니다.",
    date: "2026.05.31",
    category: "성찬식",
    thumbnail: "/images/albums/mock/communion.png",
    images: [
      { url: "/images/albums/mock/communion.png", caption: "정돈된 성찬상과 거룩한 떡과 잔" },
      { url: "/images/albums/mock/communion.png", caption: "경건한 마음으로 성찬에 참여하는 성도들" },
      { url: "/images/albums/mock/communion.png", caption: "한 빵과 한 잔을 나누며 경험하는 공동체의 연합" },
    ],
  },
  {
    id: "bbq-2026",
    title: "봄맞이 야외 삼겹살 파티",
    description: "쾌청한 봄날, 자연 속에 어우러져 함께 고기를 구우며 친목을 도모했습니다.",
    date: "2026.04.18",
    category: "친교",
    thumbnail: "/images/albums/mock/bbq.png",
    images: [
      { url: "/images/albums/mock/bbq.png", caption: "숯불 향이 가득한 즐거운 삼겹살 파티" },
      { url: "/images/albums/mock/bbq.png", caption: "맛있는 고기를 구워 대접하는 헌신적인 손길들" },
      { url: "/images/albums/mock/bbq.png", caption: "자연 속에서 아이들과 함께 즐거운 한때" },
    ],
  },
  {
    id: "welcome-2026",
    title: "2026 상반기 새가족 등록식",
    description: "분당한마음개혁교회의 한 식구가 되신 성도님들을 온 성도가 축복하며 환영합니다.",
    date: "2026.03.29",
    category: "등록식",
    thumbnail: "/images/albums/mock/welcome.png",
    images: [
      { url: "/images/albums/mock/welcome.png", caption: "새가족 소개 및 환영식" },
      { url: "/images/albums/mock/welcome.png", caption: "담임목사님과 새가족분들의 기념 촬영" },
      { url: "/images/albums/mock/welcome.png", caption: "교인들의 환영 축복송 시간" },
    ],
  },
  {
    id: "easter-2026",
    title: "2026 부활절 감사 예배",
    description: "사망 권세 이기시고 부활하신 우리 주 예수 그리스도의 부활을 찬양하고 고백합니다.",
    date: "2026.04.05",
    category: "예배",
    thumbnail: "/images/albums/mock/communion.png",
    images: [
      { url: "/images/albums/mock/communion.png", caption: "부활절 아침 밝아오는 성단 꽃꽂이" },
      { url: "/images/albums/mock/communion.png", caption: "부활절 특별 찬송을 부르는 연합 찬양대" },
      { url: "/images/albums/mock/communion.png", caption: "성령의 임재 속 기쁘게 드리는 부활절 공예배" },
    ],
  },
  {
    id: "picnic-2025",
    title: "2025 전교인 가을 야외 소풍",
    description: "아름답게 물든 단풍 아래 온 성도가 레크리에이션을 즐기며 우애를 다졌습니다.",
    date: "2025.10.18",
    category: "친교",
    thumbnail: "/images/albums/mock/bbq.png",
    images: [
      { url: "/images/albums/mock/bbq.png", caption: "가을 단풍이 어우러진 소풍 장소 전경" },
      { url: "/images/albums/mock/bbq.png", caption: "청백전으로 펼쳐진 신나는 전교인 릴레이 게임" },
      { url: "/images/albums/mock/bbq.png", caption: "조별로 돗자리에 앉아 도란도란 나누는 보물찾기 소감" },
    ],
  },
  {
    id: "children-2026",
    title: "어린이 주일 야외 숲속 놀이터",
    description: "교회의 미래인 우리 아이들이 자연 속에서 맘껏 뛰어놀며 자라나도록 환송합니다.",
    date: "2026.05.03",
    category: "행사",
    thumbnail: "/images/albums/mock/welcome.png",
    images: [
      { url: "/images/albums/mock/welcome.png", caption: "푸른 잔디밭에서 보물찾기 놀이 중인 아이들" },
      { url: "/images/albums/mock/welcome.png", caption: "선생님들과 함께 성경 구절 외우기 게임" },
      { url: "/images/albums/mock/welcome.png", caption: "모든 어린이들에게 선물 증정식" },
    ],
  },
  {
    id: "thanksgiving-2025",
    title: "맥추감사주일 전교인 찬양제",
    description: "한 해의 전반기 동안 지켜주시고 돌보아 주신 하나님의 은혜에 전교인이 한목소리로 보답합니다.",
    date: "2025.07.06",
    category: "예배",
    thumbnail: "/images/albums/mock/retreat.png",
    images: [
      { url: "/images/albums/mock/retreat.png", caption: "각 부서별로 마음을 다해 부르는 감사 찬양" },
      { url: "/images/albums/mock/retreat.png", caption: "찬양 소리에 화답하며 박수치는 성도들" },
    ],
  },
  {
    id: "biblestudy-2025",
    title: "웨스트민스터 신앙고백서 성경 공부 종강",
    description: "12주 과정의 기초 교리 공부를 완수한 성도님들을 응원하며, 수료증을 증정했습니다.",
    date: "2025.11.29",
    category: "교리공부",
    thumbnail: "/images/albums/mock/welcome.png",
    images: [
      { url: "/images/albums/mock/welcome.png", caption: "마지막 수업 강의 현장 및 나눔" },
      { url: "/images/albums/mock/welcome.png", caption: "수료증 전달 및 기념 사진" },
    ],
  },
  {
    id: "yut-2026",
    title: "설날 맞이 전교인 윷놀이 한마당",
    description: "우리 민족 고유의 명절 설날을 맞이하여 교구별로 흥겨운 윷놀이와 교제를 나누었습니다.",
    date: "2026.02.15",
    category: "친교",
    thumbnail: "/images/albums/mock/meals.png",
    images: [
      { url: "/images/albums/mock/meals.png", caption: "커다란 윷을 던지며 환호하는 성도들" },
      { url: "/images/albums/mock/meals.png", caption: "준비된 설 명절 떡국을 나누며 덕담하는 시간" },
    ],
  },
  {
    id: "christmas-2025",
    title: "성탄 축하 찬양 칸타타 및 발표회",
    description: "우리 구주 예수 그리스도의 나심을 축하하며 유치부부터 장년부까지 풍성하게 축복했습니다.",
    date: "2025.12.25",
    category: "예배",
    thumbnail: "/images/albums/mock/retreat.png",
    images: [
      { url: "/images/albums/mock/retreat.png", caption: "유치부 아이들의 깜찍한 성탄 율동" },
      { url: "/images/albums/mock/retreat.png", caption: "성탄절 촛불 예배와 칸타타 연주" },
      { url: "/images/albums/mock/retreat.png", caption: "은혜와 기쁨이 가득했던 성탄 이브 찬양제" },
    ],
  },
];

// Reordered categories based on request
const CATEGORIES = ["전체", "음식나눔/행사", "친교", "수련회", "예배/교리공부", "등록식", "성찬식"];

export default function FellowshipGallery() {
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [activeAlbum, setActiveAlbum] = useState<Album | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [sortByDate, setSortByDate] = useState<"desc" | "asc">("desc");

  // Filter albums dynamically: "음식나눔/행사" combines "음식나눔" and "행사"
  const filteredAlbums = FELLOWSHIP_ALBUMS.filter((album) => {
    if (selectedCategory === "전체") return true;
    if (selectedCategory === "음식나눔/행사") {
      return album.category === "음식나눔" || album.category === "행사";
    }
    if (selectedCategory === "예배/교리공부") {
      return album.category === "예배" || album.category === "교리공부";
    }
    return album.category === selectedCategory;
  });

  // Sort filtered albums by date
  const sortedAlbums = [...filteredAlbums].sort((a, b) => {
    const dateA = a.date.split(" ")[0];
    const dateB = b.date.split(" ")[0];
    return sortByDate === "desc"
      ? dateB.localeCompare(dateA)
      : dateA.localeCompare(dateB);
  });

  const openLightbox = (album: Album, index: number = 0) => {
    setActiveAlbum(album);
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveAlbum(null);
    setCurrentImageIndex(0);
  };

  const showNextImage = useCallback(() => {
    if (!activeAlbum) return;
    setCurrentImageIndex((prev) => (prev + 1) % activeAlbum.images.length);
  }, [activeAlbum]);

  const showPrevImage = useCallback(() => {
    if (!activeAlbum) return;
    setCurrentImageIndex(
      (prev) => (prev - 1 + activeAlbum.images.length) % activeAlbum.images.length
    );
  }, [activeAlbum]);

  // Handle keyboard events in lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeAlbum) return;
      if (e.key === "ArrowRight") {
        showNextImage();
      } else if (e.key === "ArrowLeft") {
        showPrevImage();
      } else if (e.key === "Escape") {
        closeLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeAlbum, showNextImage, showPrevImage]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (activeAlbum) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [activeAlbum]);

  return (
    <section id="fellowship" className="py-24 px-6 md:px-12 bg-brand-grey/20 dark:bg-[#38261B] border-t border-black/[0.02] dark:border-white/[0.04]">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mb-12"
        >
          <span className="text-xs text-brand-gold font-semibold uppercase tracking-widest">
            Church Life & Fellowship
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-navy dark:text-brand-grey mt-2">
            성도의 교제
          </h2>
          <div className="h-1 w-12 bg-brand-gold mx-auto mt-4"></div>
          <p className="text-brand-navy-light dark:text-brand-grey text-sm mt-4 leading-relaxed">
            분당한마음개혁교회 성도들이 주 안에서 은혜를 나누고,<br />
            기쁨과 슬픔을 함께하며 교제해 온 삶의 현장들을 공유합니다.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12 max-w-xl"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-brand-gold text-white dark:bg-brand-gold-dark dark:text-[#38261B] shadow-sm"
                    : "bg-white/60 text-brand-navy-light hover:bg-white dark:bg-[#4A3527]/50 dark:text-brand-grey dark:hover:bg-[#4A3527]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </motion.div>

        {/* Sort Options */}
        <div className="w-full flex justify-end mb-4 px-2">
          <button
            onClick={() => setSortByDate((prev) => (prev === "desc" ? "asc" : "desc"))}
            className="flex items-center gap-1.5 text-xs font-semibold text-brand-gold hover:text-brand-navy dark:hover:text-white transition-colors cursor-pointer select-none"
            title={sortByDate === "desc" ? "최신순 정렬됨 (클릭 시 오래된순 정렬)" : "오래된순 정렬됨 (클릭 시 최신순 정렬)"}
          >
            <span>{sortByDate === "desc" ? "최신순" : "오래된순"}</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {sortByDate === "desc" ? (
                <path d="M12 5v14M19 12l-7 7-7-7" />
              ) : (
                <path d="M12 19V5M5 12l7-7 7 7" />
              )}
            </svg>
          </button>
        </div>

        {/* Albums Grid Outer Wrapper (Handles border-radius masking & Inset shadow) */}
        <div className="w-full rounded-3xl bg-[#decfa6]/70 dark:bg-brand-navy/45 border-2 border-brand-gold/50 dark:border-brand-gold/30 shadow-[inset_0_6px_16px_rgba(0,0,0,0.12)] dark:shadow-[inset_0_8px_24px_rgba(0,0,0,0.5)] overflow-hidden">
          {/* Inner Scrollable Container (No layout animations during filtering) */}
          <div className="w-full max-h-[770px] overflow-y-auto px-6 md:px-8 scrollbar-thin scrollbar-thumb-brand-gold scrollbar-track-transparent">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full pt-8 pb-12 md:pt-10 md:pb-16">
              {sortedAlbums.map((album) => (
                <div
                  key={album.id}
                  className="group cursor-pointer flex flex-col bg-white dark:bg-[#4A3527] rounded-2xl overflow-hidden border border-brand-gold/15 dark:border-brand-gold/10 hover:border-brand-gold/30 shadow-sm hover:shadow-md transition-all duration-300"
                  onClick={() => openLightbox(album, 0)}
                >
                  {/* Thumbnail Area */}
                  <div className="relative aspect-video w-full overflow-hidden bg-brand-grey/20">
                    <img
                      src={album.thumbnail}
                      alt={album.title}
                      className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-brand-navy/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m4-3H6"
                          />
                        </svg>
                      </div>
                    </div>
                    {/* Photo Count badge */}
                    <span className="absolute top-4 right-4 px-2.5 py-1 bg-brand-navy/60 backdrop-blur-sm text-[10px] font-bold text-white rounded-full tracking-wider border border-white/10">
                      {album.images.length} PHOTOS
                    </span>
                    {/* Category badge */}
                    <span className="absolute bottom-4 left-4 px-2.5 py-1 bg-brand-gold/90 backdrop-blur-sm text-[10px] font-semibold text-white dark:text-brand-navy rounded-md tracking-wider">
                      {album.category}
                    </span>
                  </div>

                  {/* Info Area */}
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] text-brand-gold font-mono tracking-widest block mb-2">
                        {album.date}
                      </span>
                      <h3 className="text-lg font-bold text-brand-navy dark:text-brand-grey group-hover:text-brand-gold transition-colors duration-300 line-clamp-1">
                        {album.title}
                      </h3>
                    </div>
                    <span className="text-[11px] text-brand-gold font-medium inline-flex items-center gap-1 mt-4 group-hover:gap-2 transition-all duration-300">
                      사진 앨범 보기
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lightbox / Slideshow Modal */}
        <AnimatePresence>
          {activeAlbum && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 backdrop-blur-md p-4 md:p-8"
              onClick={closeLightbox}
            >
              {/* Top Bar */}
              <div
                className="flex items-center justify-between w-full text-white z-10"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex flex-col">
                  <span className="text-xs text-brand-gold font-semibold uppercase tracking-widest">
                    {activeAlbum.category}
                  </span>
                  <h4 className="text-base md:text-lg font-bold line-clamp-1">
                    {activeAlbum.title}
                  </h4>
                </div>

                {/* Counter & Close */}
                <div className="flex items-center gap-4">
                  <span className="text-xs md:text-sm font-mono text-white/65">
                    {currentImageIndex + 1} / {activeAlbum.images.length}
                  </span>
                  <button
                    onClick={closeLightbox}
                    className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                    aria-label="닫기"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Main Image Slider Area */}
              <div className="relative flex-grow flex items-center justify-center my-4 select-none">
                {/* Previous Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrevImage();
                  }}
                  className="absolute left-2 md:left-4 z-10 p-3 bg-black/40 hover:bg-black/60 text-white border border-white/10 hover:border-white/20 rounded-full transition-all cursor-pointer shadow-lg hidden sm:block"
                  aria-label="이전 사진"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {/* Main Image Container */}
                <div
                  className="relative max-w-full max-h-[70vh] md:max-h-[75vh] aspect-auto flex flex-col items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentImageIndex}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="relative flex items-center justify-center h-full w-full"
                    >
                      <img
                        src={activeAlbum.images[currentImageIndex].url}
                        alt={activeAlbum.images[currentImageIndex].caption || activeAlbum.title}
                        className="object-contain max-w-full max-h-[60vh] md:max-h-[65vh] rounded-lg shadow-2xl"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Mobile Touch Navigation Hints & Swipeable area */}
                  <div className="flex sm:hidden justify-center gap-8 mt-4 w-full">
                    <button
                      onClick={showPrevImage}
                      className="px-4 py-2 bg-white/10 text-white rounded-full text-xs font-semibold"
                    >
                      이전
                    </button>
                    <button
                      onClick={showNextImage}
                      className="px-4 py-2 bg-white/10 text-white rounded-full text-xs font-semibold"
                    >
                      다음
                    </button>
                  </div>


                </div>

                {/* Next Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    showNextImage();
                  }}
                  className="absolute right-2 md:right-4 z-10 p-3 bg-black/40 hover:bg-black/60 text-white border border-white/10 hover:border-white/20 rounded-full transition-all cursor-pointer shadow-lg hidden sm:block"
                  aria-label="다음 사진"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Bottom Thumbnail Selector */}
              <div
                className="w-full flex justify-center py-2 overflow-x-auto z-10 select-none"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex gap-2.5 px-4 max-w-full">
                  {activeAlbum.images.map((img, idx) => {
                    const isCurrent = idx === currentImageIndex;
                    return (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`relative w-14 h-10 md:w-18 md:h-12 rounded overflow-hidden flex-shrink-0 transition-all cursor-pointer border ${
                          isCurrent
                            ? "border-brand-gold scale-105 shadow-md shadow-brand-gold/30"
                            : "border-white/15 opacity-55 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={img.url}
                          alt=""
                          className="object-cover w-full h-full"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
