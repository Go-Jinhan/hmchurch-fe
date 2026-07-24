"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { getApiUrl } from "@/lib/api";
import type { Album } from "@/lib/albums";
import SectionFade from "@/components/common/SectionFade";

// Data is now fetched dynamically from the backend API

const CATEGORIES = ["전체", "음식나눔/친교", "수련회", "예배/교리공부", "등록식", "성찬식", "교회 소식"];

const CATEGORY_MAP: Record<string, string> = {
  FOOD_SHARING: "음식나눔",
  FELLOWSHIP: "친교",
  RETREAT: "수련회",
  WORSHIP: "예배",
  REGISTRATION: "등록식",
  COMMUNION: "성찬식",
  DOCTRINE_STUDY: "교리공부",
  CHURCH_NEWS: "교회 소식",
  EVENT: "교회 소식", // Map any old EVENT data to CHURCH_NEWS
};

const GRID_SKELETON_COUNT = 6;
const PRIORITY_THUMBNAIL_COUNT = 6;

function preloadImage(src?: string) {
  if (typeof window === "undefined" || !src) return;

  const img = new window.Image();
  img.decoding = "async";
  img.src = src;
}

interface FadeInImageProps {
  src: string;
  alt: string;
  sizes: string;
  className: string;
  priority?: boolean;
  skeletonClassName?: string;
}

function FadeInImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
  skeletonClassName = "",
}: FadeInImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-black/90 flex items-center justify-center text-white/25 select-none z-[1] ${skeletonClassName}`}
        >
          <svg
            className="w-6 h-6 md:w-8 md:h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 9a2 2 0 012-2h3l2-2h4l2 2h3a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
            />
            <circle cx="12" cy="13" r="3" />
          </svg>
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        className={`${className} ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        onLoad={() => setIsLoaded(true)}
      />
    </>
  );
}

type FellowshipGalleryProps = {
  initialAlbums?: Album[];
};

export default function FellowshipGallery({
  initialAlbums = [],
}: FellowshipGalleryProps) {
  const [albums, setAlbums] = useState<Album[]>(initialAlbums);
  const [isLoading, setIsLoading] = useState(initialAlbums.length === 0);
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [activeAlbum, setActiveAlbum] = useState<Album | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [sortByDate, setSortByDate] = useState<"desc" | "asc">("desc");

  useEffect(() => {
    if (initialAlbums.length > 0) {
      return;
    }

    const fetchAlbums = async () => {
      try {
        const res = await fetch(getApiUrl("/albums"));
        if (!res.ok) throw new Error("Failed to fetch albums");
        const data = await res.json();
        setAlbums(data);
      } catch (error) {
        console.warn("API Server connection failed. Fellowship gallery will keep current albums. Error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAlbums();
  }, [initialAlbums]);

  useEffect(() => {
    if (!albums.length) return;

    albums
      .slice(0, PRIORITY_THUMBNAIL_COUNT)
      .forEach((album) => preloadImage(album.thumbnail));
  }, [albums]);

  // Filter albums dynamically
  const filteredAlbums = albums.filter((album) => {
    if (selectedCategory === "전체") return true;
    
    const koreanCategory = CATEGORY_MAP[album.category] || album.category;

    if (selectedCategory === "음식나눔/친교") {
      return koreanCategory === "음식나눔" || koreanCategory === "친교";
    }
    if (selectedCategory === "예배/교리공부") {
      return koreanCategory === "예배" || koreanCategory === "교리공부";
    }
    return koreanCategory === selectedCategory;
  });

  // Sort filtered albums by date
  const sortedAlbums = [...filteredAlbums].sort((a, b) => {
    const dateA = a.date ? a.date.split(" ")[0] : "";
    const dateB = b.date ? b.date.split(" ")[0] : "";
    
    if (!dateA || !dateB) return 0; // 날짜가 없으면 원래 순서 유지 (백엔드 정렬 순서)

    return sortByDate === "desc"
      ? dateB.localeCompare(dateA)
      : dateA.localeCompare(dateB);
  });

  useEffect(() => {
    if (!activeAlbum?.images.length) return;

    const current = activeAlbum.images[currentImageIndex];
    const next = activeAlbum.images[(currentImageIndex + 1) % activeAlbum.images.length];
    const prev =
      activeAlbum.images[
        (currentImageIndex - 1 + activeAlbum.images.length) % activeAlbum.images.length
      ];

    preloadImage(current?.url);
    preloadImage(next?.url);
    preloadImage(prev?.url);
  }, [activeAlbum, currentImageIndex]);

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
    
    if (currentImageIndex + 1 >= activeAlbum.images.length) {
      const currentAlbumIndex = sortedAlbums.findIndex((a) => a.id === activeAlbum.id);
      if (currentAlbumIndex !== -1) {
        const nextAlbumIndex = (currentAlbumIndex + 1) % sortedAlbums.length;
        setActiveAlbum(sortedAlbums[nextAlbumIndex]);
        setCurrentImageIndex(0);
      } else {
        setCurrentImageIndex(0);
      }
    } else {
      setCurrentImageIndex((prev) => prev + 1);
    }
  }, [activeAlbum, currentImageIndex, sortedAlbums]);

  const showPrevImage = useCallback(() => {
    if (!activeAlbum) return;

    if (currentImageIndex <= 0) {
      const currentAlbumIndex = sortedAlbums.findIndex((a) => a.id === activeAlbum.id);
      if (currentAlbumIndex !== -1) {
        const prevAlbumIndex = (currentAlbumIndex - 1 + sortedAlbums.length) % sortedAlbums.length;
        const prevAlbum = sortedAlbums[prevAlbumIndex];
        setActiveAlbum(prevAlbum);
        setCurrentImageIndex(prevAlbum.images.length - 1);
      } else {
        setCurrentImageIndex(activeAlbum.images.length - 1);
      }
    } else {
      setCurrentImageIndex((prev) => prev - 1);
    }
  }, [activeAlbum, currentImageIndex, sortedAlbums]);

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
    <section id="fellowship" className="relative pt-24 pb-44 md:pb-56 px-6 md:px-12 bg-brand-grey/20 dark:bg-[#38261B] scroll-mt-28">
      <SectionFade light="230 213 188" dark="56 38 27" position="top" />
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
          className="flex flex-wrap justify-center gap-2 mb-12 max-w-xl md:max-w-none"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                data-glass="sm"
                className={`relative overflow-hidden cursor-pointer px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-brand-gold text-white dark:bg-brand-gold-dark dark:text-[#38261B] shadow-sm"
                    : "bg-white/45 backdrop-blur-md border border-white/50 ring-1 ring-inset ring-white/30 text-brand-navy-light hover:bg-white/70 dark:bg-white/10 dark:border-white/12 dark:ring-white/8 dark:text-brand-grey dark:hover:bg-white/[0.16]"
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
        <div data-glass className="relative w-full rounded-3xl bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] overflow-hidden">
          {/* Inner Scrollable Container (No layout animations during filtering) */}
          <div className="w-full max-h-[770px] overflow-y-auto px-6 md:px-8 scrollbar-thin scrollbar-thumb-brand-gold scrollbar-track-transparent">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full pt-8 pb-12 md:pt-10 md:pb-16">
              {isLoading
                ? Array.from({ length: GRID_SKELETON_COUNT }).map((_, index) => (
                    <div
                      key={`gallery-skeleton-${index}`}
                      className="overflow-hidden rounded-2xl border border-brand-gold/35 bg-black"
                    >
                      <div className="aspect-video w-full bg-black" />
                      <div className="space-y-3 p-5 bg-black">
                        <div className="h-3 w-24 rounded bg-white/10" />
                        <div className="h-5 w-4/5 rounded bg-white/10" />
                        <div className="h-4 w-28 rounded bg-white/10" />
                      </div>
                    </div>
                  ))
                : sortedAlbums.map((album, index) => (
                    <div
                      key={album.id}
                      className="group cursor-pointer flex flex-col bg-white dark:bg-[#4A3527] rounded-2xl overflow-hidden border border-brand-gold/40 dark:border-brand-gold/10 hover:border-brand-gold/55 shadow-sm hover:shadow-md transition-all duration-300"
                      onClick={() => openLightbox(album, 0)}
                    >
                      {/* Thumbnail Area */}
                      <div className="relative aspect-video w-full overflow-hidden bg-brand-grey/20">
                        <FadeInImage
                          src={album.thumbnail}
                          alt={album.title}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          priority={index < PRIORITY_THUMBNAIL_COUNT}
                          className="object-cover transform transition-transform duration-500 group-hover:scale-105"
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
                          {CATEGORY_MAP[album.category] || album.category}
                        </span>
                      </div>

                      {/* Info Area */}
                      <div className="p-5 flex-grow flex flex-col justify-between">
                        <div>
                          <span className="text-[11px] text-brand-gold font-mono tracking-widest block mb-2">
                            {album.date || "최근"}
                          </span>
                          <h3 className="text-sm md:text-lg font-bold text-brand-navy dark:text-brand-grey group-hover:text-brand-gold transition-colors duration-300 line-clamp-1 break-all">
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
              data-glass="modal"
              className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 backdrop-blur-2xl backdrop-saturate-150 p-4 md:p-8 overflow-hidden"
              onClick={closeLightbox}
            >
              {/* Top Bar */}
              <div
                className="flex items-center justify-between w-full text-white z-10 flex-shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex flex-col">
                  <span className="text-xs text-brand-gold font-semibold uppercase tracking-widest">
                    {CATEGORY_MAP[activeAlbum.category] || activeAlbum.category}
                  </span>
                  <h4 className="text-sm md:text-lg font-bold line-clamp-1 break-all">
                    {activeAlbum.title}
                  </h4>
                </div>

                {/* Counter & Close */}
                <div className="flex items-center gap-2 md:gap-4 flex-shrink-0 ml-4">
                  <span className="text-[11px] md:text-sm font-mono text-white/65 whitespace-nowrap">
                    {currentImageIndex + 1} / {activeAlbum.images.length}
                  </span>
                  <button
                    onClick={closeLightbox}
                    className="p-1.5 md:p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                    aria-label="닫기"
                  >
                    <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Main Image Slider Area */}
              <div className="relative flex-grow flex items-center justify-center my-4 select-none min-h-0">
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
                className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  if (clickX < rect.width / 2) {
                    showPrevImage();
                  } else {
                    showNextImage();
                  }
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeAlbum.id}-${currentImageIndex}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="relative flex items-center justify-center h-full w-full"
                  >
                    {activeAlbum.images[currentImageIndex] ? (
                      <FadeInImage
                        src={activeAlbum.images[currentImageIndex].url}
                        alt={activeAlbum.images[currentImageIndex].caption || activeAlbum.title}
                        sizes="100vw"
                        priority
                        className="object-contain"
                        skeletonClassName="bg-white/5"
                      />
                    ) : (
                      <div className="text-white text-sm">이미지를 불러오는 중...</div>
                    )}
                  </motion.div>
                </AnimatePresence>

                  {/* Mobile Touch Navigation Hints & Swipeable area */}
                  <div 
                    className="flex sm:hidden justify-center gap-8 mt-4 w-full"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={showPrevImage}
                      className="px-4 py-2 bg-white/10 text-white rounded-full text-xs font-semibold cursor-pointer"
                    >
                      이전
                    </button>
                    <button
                      onClick={showNextImage}
                      className="px-4 py-2 bg-white/10 text-white rounded-full text-xs font-semibold cursor-pointer"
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
                className="w-full flex justify-center py-2 overflow-x-auto z-10 select-none flex-shrink-0"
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
                        <FadeInImage
                          src={img.url}
                          alt=""
                          sizes="100px"
                          priority={Math.abs(idx - currentImageIndex) <= 1}
                          className="object-cover"
                          skeletonClassName="bg-white/10"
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
