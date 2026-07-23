"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/common/PageHeader";
import ProfileSection from "@/components/pastor/ProfileSection";
import IntroVideoSection from "@/components/pastor/IntroVideoSection";
import BooksSection from "@/components/pastor/BooksSection";
import SermonsSection from "@/components/pastor/SermonsSection";
import NotebookLMSection from "@/components/pastor/NotebookLMSection";
import DetailedProfileModal from "@/components/pastor/DetailedProfileModal";

export default function PastorPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 모달 오픈 시 배경 스크롤 방지
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28 relative">
      {/* 1. Header Banner */}
      <PageHeader
        label="Pastor Profile"
        title="목사님 소개"
        subtitle="바른 개혁 신학과 주님의 사랑으로 교회를 돌보시는 담임목사님을 소개합니다."
        subtitleClassName="text-brand-navy-light/80 dark:text-[#583F2F] font-light text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed"
      />

      {/* 2. Message and Photo */}
      <ProfileSection onOpenModal={() => setIsModalOpen(true)} />

      {/* 3. Introduction Video */}
      <IntroVideoSection />

      {/* 4. Publications Section */}
      <BooksSection />

      {/* 5. Sermons Section (주요 저서 다음) */}
      <SermonsSection />

      {/* 6. Gemini Notebook AI Assistant Section */}
      <NotebookLMSection />

      {/* Detailed Profile Modal */}
      <DetailedProfileModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
