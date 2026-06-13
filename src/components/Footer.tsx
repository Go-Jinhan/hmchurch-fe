"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CHURCH_ADDRESS,
  CHURCH_LOT_ADDRESS,
  CHURCH_LINKS,
  PASTOR_PHONE,
} from "@/data/churchLinks";
import ChannelIcon from "@/components/ChannelIcon";

const FOOTER_SITEMAP = [
  {
    title: "홈",
    href: "/",
    links: [
      { name: "신앙 고백 문서", href: "/#confession" },
      { name: "믿음의 선조들", href: "/#lineage" },
    ]
  },
  {
    title: "교회 소개",
    href: "/about",
    links: [
      { name: "인사말", href: "/about" },
      { name: "교회 비전", href: "/about#vision" },
      { name: "온라인 채널", href: "/about#online-channels" },
    ]
  },
  {
    title: "목사님 소개",
    href: "/pastor",
    links: [
      { name: "프로필", href: "/pastor" },
      { name: "주요 저서", href: "/pastor" },
      { name: "설교 및 강의", href: "/pastor" },
    ]
  },
  {
    title: "예배 안내",
    href: "/services",
    links: [
      { name: "예배 시간표", href: "/services#schedule" },
      { name: "예배 특징", href: "/services#worship-features" },
      { name: "교회 학교", href: "/services#curriculum" },
      { name: "새가족 안내", href: "/services#newcomer" },
    ]
  },
  {
    title: "오시는 길",
    href: "/contact",
    links: [
      { name: "오시는 길", href: "/contact#location" },
      { name: "교통 안내", href: "/contact#transport" },
    ]
  }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [isAddressCopied, setIsAddressCopied] = useState(false);
  const [isNameCopied, setIsNameCopied] = useState(false);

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
    <footer className="bg-brand-grey dark:bg-[#3F2C20] text-brand-navy-light/70 dark:text-brand-grey/90 py-10 px-6 md:px-12 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-8 justify-between">
        {/* Left Column: Brand and Slogan */}
        <div className="flex items-start gap-3 lg:max-w-xs xl:max-w-sm shrink-0">
          <Link href="/" className="shrink-0 mt-0.5">
            <img
              src="/images/church-logo-img.png"
              alt="분당한마음개혁교회 로고"
              className="h-8 w-auto object-contain dark:brightness-95"
            />
          </Link>
          <div className="flex flex-col gap-1">
            <Link href="/" className="text-brand-navy dark:text-brand-grey font-extrabold text-base tracking-wider hover:opacity-80 transition-opacity sm:whitespace-nowrap">
              HANMAUM REFORMED CHURCH
            </Link>
            <p className="text-xs text-brand-navy-light dark:text-brand-grey/90 leading-relaxed sm:whitespace-nowrap">
              대한예수교장로회(대신) 분당한마음개혁교회
            </p>
          </div>
        </div>

        {/* Right Column: Sitemap (5 columns) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10 w-full lg:ml-auto">
          {FOOTER_SITEMAP.map((section) => (
            <div key={section.title} className="flex flex-col gap-3.5">
              <Link href={section.href} className="font-bold text-brand-navy dark:text-brand-grey text-sm hover:opacity-80 transition-opacity">
                {section.title}
              </Link>
              <div className="flex flex-col gap-2.5 text-xs md:text-sm font-medium text-brand-navy-light/80 dark:text-brand-grey/70">
                {section.links.map((link) => (
                  <Link key={link.name} href={link.href} className="hover:text-brand-navy dark:hover:text-white transition-colors">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-brand-gold/15 flex flex-col xl:flex-row xl:items-center justify-between gap-6 text-xs text-brand-navy-light/80 dark:text-brand-grey/50">
        <p className="whitespace-nowrap order-last xl:order-first">© {currentYear} 분당한마음개혁교회. All rights reserved.</p>

        {/* Address, Contact & Online Channels */}
        <div className="flex flex-col xl:flex-row xl:items-center gap-4 xl:gap-6 order-first xl:order-last">
          {/* 주소 및 연락처 가로 정렬 */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-brand-navy-light dark:text-brand-grey">
            <div className="flex items-center gap-1.5 flex-wrap md:flex-nowrap">
              <span className="font-bold text-brand-navy dark:text-brand-grey whitespace-nowrap">주소:</span>
              <button
                type="button"
                onClick={copyAddress}
                className="cursor-pointer text-left text-brand-navy-light/85 dark:text-brand-grey/65 hover:text-black dark:hover:text-white transition-colors"
                aria-label="교회 주소 복사"
              >
                <span>{CHURCH_ADDRESS}</span>
                <span className="inline-block text-xs opacity-75 ml-1 font-light">
                  <span className="hidden sm:inline">({CHURCH_LOT_ADDRESS})</span> · {isAddressCopied ? "복사됨" : "복사"}
                </span>
              </button>
            </div>
            
            <span className="hidden lg:inline text-brand-gold/30">|</span>

            <div className="flex items-center gap-1.5">
              <span className="font-bold text-brand-navy dark:text-brand-grey">연락처:</span>
              <a
                href={PASTOR_PHONE.href}
                className="text-brand-navy-light/85 dark:text-brand-grey/65 hover:text-black dark:hover:text-white transition-colors"
              >
                {PASTOR_PHONE.label}
              </a>
              <button
                type="button"
                onClick={copyPastorName}
                className="cursor-pointer text-xs font-semibold text-brand-navy-light/70 hover:text-white dark:text-brand-grey/45 transition-colors"
                aria-label="목사님 성함 복사"
              >
                (신원균 목사님)
              </button>
              {isNameCopied && (
                <span className="text-xs font-semibold text-brand-gold ml-1">
                  복사됨
                </span>
              )}
            </div>
          </div>

          <span className="hidden xl:inline text-brand-gold/30">|</span>

          {/* 온라인 채널 */}
          <div className="flex items-center gap-x-3 text-xs">
            <span className="font-bold text-brand-navy dark:text-brand-grey mr-1 whitespace-nowrap">온라인 채널:</span>
            <div className="flex items-center gap-2.5">
              <a
                href={CHURCH_LINKS.naverCafe.href}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-75 dark:opacity-60 hover:opacity-100 hover:scale-110 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
                title="네이버 카페 바로가기"
              >
                <ChannelIcon name="naverCafe" className="h-6 w-6 rounded-[6px]" />
              </a>
              <a
                href={CHURCH_LINKS.youtube.href}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-75 dark:opacity-60 hover:opacity-100 hover:scale-110 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
                title="공식 유튜브 바로가기"
              >
                <ChannelIcon name="youtube" className="h-6 w-6 rounded-[6px]" />
              </a>
              <a
                href={CHURCH_LINKS.naverBand.href}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-75 dark:opacity-60 hover:opacity-100 hover:scale-110 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
                title="네이버 밴드 바로가기"
              >
                <ChannelIcon name="naverBand" className="h-6 w-6 rounded-[6px]" />
              </a>
              <a
                href={CHURCH_LINKS.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-75 dark:opacity-60 hover:opacity-100 hover:scale-110 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
                title="인스타그램 바로가기"
              >
                <ChannelIcon name="instagram" className="h-6 w-6 rounded-[6px]" />
              </a>
              <a
                href={CHURCH_LINKS.facebook.href}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-75 dark:opacity-60 hover:opacity-100 hover:scale-110 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
                title="페이스북 바로가기"
              >
                <ChannelIcon name="facebook" className="h-6 w-6 rounded-[6px]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
