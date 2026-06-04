import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-grey dark:bg-brand-navy-light text-brand-navy-light/70 dark:text-brand-grey/70 py-16 px-6 md:px-12 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Left Column: Brand and Slogan */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 text-brand-navy dark:text-brand-grey font-extrabold text-lg tracking-wider">
            HANMAUM REFORMED
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold"></span>
          </Link>
          <p className="text-sm text-brand-navy-light/80 dark:text-brand-grey/70 leading-relaxed max-w-sm">
            대한예수교장로회(대신) 분당한마음개혁교회입니다.<br />
            성경을 바르게 배우고, 성경의 원리대로 건강한 공예배를 드리는 개혁 공동체입니다.
          </p>
        </div>

        {/* Center Column: Quick Links */}
        <div className="flex flex-col gap-4">
          <h3 className="text-brand-navy dark:text-brand-grey text-sm font-semibold tracking-wider uppercase">바로가기</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <Link href="/about" className="hover:text-brand-gold dark:hover:text-brand-gold text-brand-navy-light dark:text-brand-grey/80 transition-colors">교회 소개</Link>
            <Link href="/pastor" className="hover:text-brand-gold dark:hover:text-brand-gold text-brand-navy-light dark:text-brand-grey/80 transition-colors">목사님 소개</Link>
            <Link href="/services" className="hover:text-brand-gold dark:hover:text-brand-gold text-brand-navy-light dark:text-brand-grey/80 transition-colors">예배 안내</Link>
            <Link href="/contact" className="hover:text-brand-gold dark:hover:text-brand-gold text-brand-navy-light dark:text-brand-grey/80 transition-colors">찾아오시는 길</Link>
            <a href="https://cafe.naver.com/hmchurch" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold dark:hover:text-brand-gold text-brand-navy-light dark:text-brand-grey/80 transition-colors col-span-2">네이버 카페 바로가기</a>
            <a href="https://www.youtube.com/@hanmaumch" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold dark:hover:text-brand-gold text-brand-navy-light dark:text-brand-grey/80 transition-colors col-span-2">유튜브 채널 바로가기</a>
          </div>
        </div>

        {/* Right Column: Contact Info */}
        <div className="flex flex-col gap-4">
          <h3 className="text-brand-navy dark:text-brand-grey text-sm font-semibold tracking-wider uppercase">교회 안내</h3>
          <div className="flex flex-col gap-2 text-sm text-brand-navy-light dark:text-brand-grey/80">
            <p>
              <strong className="text-brand-navy dark:text-brand-grey">주소:</strong> 경기도 성남시 분당구 (상세위치는 카페 문의)
            </p>
            <p>
              <strong className="text-brand-navy dark:text-brand-grey">네이버 카페:</strong> cafe.naver.com/hmchurch
            </p>
            <p>
              <strong className="text-brand-navy dark:text-brand-grey">유튜브:</strong> @hanmaumch
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-brand-gold/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-brand-navy-light/60 dark:text-brand-grey/50">
        <p>© {currentYear} 분당한마음개혁교회. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/about" className="hover:text-brand-gold transition-colors">개인정보처리방침</Link>
          <Link href="/about" className="hover:text-brand-gold transition-colors">이용약관</Link>
        </div>
      </div>
    </footer>
  );
}
