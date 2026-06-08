"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CHURCH_ADDRESS,
  CHURCH_LOT_ADDRESS,
  CHURCH_LINKS,
  PASTOR_PHONE,
} from "@/data/churchLinks";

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
    <footer className="bg-brand-grey dark:bg-[#3F2C20] text-brand-navy-light/70 dark:text-brand-grey/90 py-16 px-6 md:px-12 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Left Column: Brand and Slogan */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 text-brand-navy dark:text-brand-grey font-extrabold text-lg tracking-wider">
            HANMAUM REFORMED
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold"></span>
          </Link>
          <p className="text-sm text-brand-navy-light dark:text-brand-grey/90 leading-relaxed max-w-sm">
            대한예수교장로회(대신) 분당한마음개혁교회입니다.<br />
            성경을 바르게 배우고, 성경의 원리대로 건강한 공예배를 드리는 개혁 공동체입니다.
          </p>
        </div>

        {/* Center Column: Quick Links */}
        <div className="flex flex-col gap-4">
          <h3 className="text-brand-navy dark:text-brand-grey text-sm font-semibold tracking-wider uppercase">바로가기</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <Link href="/about" className="hover:text-brand-gold dark:hover:text-brand-gold text-brand-navy-light dark:text-brand-grey transition-colors">교회 소개</Link>
            <Link href="/pastor" className="hover:text-brand-gold dark:hover:text-brand-gold text-brand-navy-light dark:text-brand-grey transition-colors">목사님 소개</Link>
            <Link href="/services" className="hover:text-brand-gold dark:hover:text-brand-gold text-brand-navy-light dark:text-brand-grey transition-colors">예배 안내</Link>
            <Link href="/contact" className="hover:text-brand-gold dark:hover:text-brand-gold text-brand-navy-light dark:text-brand-grey transition-colors">찾아오시는 길</Link>
          </div>
        </div>

        {/* Right Column: Contact Info */}
        <div className="flex flex-col gap-4">
          <h3 className="text-brand-navy dark:text-brand-grey text-sm font-semibold tracking-wider uppercase">교회 안내</h3>
          <div className="flex flex-col gap-4 text-sm">
            {/* 주소 */}
            <div className="flex flex-col gap-1.5 items-start">
              <span className="text-brand-navy dark:text-brand-grey font-bold">주소:</span>
              <button
                type="button"
                onClick={copyAddress}
                className="cursor-pointer text-left text-brand-navy-light/65 dark:text-brand-grey/65 hover:text-brand-navy dark:hover:text-white transition-colors"
                aria-label="교회 주소 복사"
              >
                {CHURCH_ADDRESS}
                <span className="block text-xs opacity-75 mt-0.5 font-light">
                  ({CHURCH_LOT_ADDRESS}) · {isAddressCopied ? "복사됨" : "클릭하여 복사"}
                </span>
              </button>
            </div>

            {/* 연락처 */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
              <span className="text-brand-navy dark:text-brand-grey font-bold">연락처:</span>
              <a
                href={PASTOR_PHONE.href}
                className="text-brand-navy-light/65 dark:text-brand-grey/65 hover:text-brand-navy dark:hover:text-white transition-colors"
              >
                {PASTOR_PHONE.label}
              </a>
              <button
                type="button"
                onClick={copyPastorName}
                className="cursor-pointer text-xs font-semibold text-brand-navy-light/45 hover:text-brand-navy dark:text-brand-grey/45 dark:hover:text-white transition-colors"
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

            {/* 네이버 카페 */}
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-brand-navy dark:text-brand-grey font-bold">네이버 카페:</span>
              <a
                href={CHURCH_LINKS.naverCafe.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-navy-light/65 dark:text-brand-grey/65 hover:text-brand-navy dark:hover:text-white transition-colors"
              >
                {CHURCH_LINKS.naverCafe.value}
              </a>
            </p>

            {/* 유튜브 */}
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-brand-navy dark:text-brand-grey font-bold">유튜브:</span>
              <a
                href={CHURCH_LINKS.youtube.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-navy-light/65 dark:text-brand-grey/65 hover:text-brand-navy dark:hover:text-white transition-colors"
              >
                {CHURCH_LINKS.youtube.value}
              </a>
            </p>

            {/* 네이버 밴드 */}
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-brand-navy dark:text-brand-grey font-bold">네이버 밴드:</span>
              <a
                href={CHURCH_LINKS.naverBand.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-navy-light/65 dark:text-brand-grey/65 hover:text-brand-navy dark:hover:text-white transition-colors"
              >
                {CHURCH_LINKS.naverBand.value}
              </a>
            </p>

            {/* 페이스북 */}
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-brand-navy dark:text-brand-grey font-bold">페이스북:</span>
              <a
                href={CHURCH_LINKS.facebook.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-navy-light/65 dark:text-brand-grey/65 hover:text-brand-navy dark:hover:text-white transition-colors"
              >
                {CHURCH_LINKS.facebook.value}
              </a>
            </p>

            {/* 인스타그램 */}
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-brand-navy dark:text-brand-grey font-bold">인스타그램:</span>
              <a
                href={CHURCH_LINKS.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-navy-light/65 dark:text-brand-grey/65 hover:text-brand-navy dark:hover:text-white transition-colors"
              >
                {CHURCH_LINKS.instagram.value}
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t-2 border-brand-gold/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-brand-navy-light/80 dark:text-brand-grey/50">
        <p>© {currentYear} 분당한마음개혁교회. All rights reserved.</p>
      </div>
    </footer>
  );
}
