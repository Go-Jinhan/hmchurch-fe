"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { PastorBook } from "@/data/pastorBooks";

type BookDetailClientProps = {
  book: PastorBook;
  relatedBooks: PastorBook[];
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function BookDetailClient({ book, relatedBooks }: BookDetailClientProps) {
  const [isImageOpen, setIsImageOpen] = useState(false);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({
    transformOrigin: "center",
    transform: "scale(1)",
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(1.3)",
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: "center",
      transform: "scale(1)",
    });
  };
  return (
    <motion.div
      className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28"
      initial="hidden"
      animate="show"
      variants={stagger}
    >
      <motion.section
        variants={fadeUp}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative overflow-hidden border-b border-brand-gold/15 bg-brand-grey dark:bg-[#DBCAB9] px-6 py-16 md:px-12"
      >
        <motion.div
          className="absolute inset-0 opacity-15 dark:opacity-20 bg-[radial-gradient(var(--brand-gold)_1px,transparent_1px)] dark:bg-[radial-gradient(#7A5333_1px,transparent_1px)] [background-size:20px_20px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.18 }}
          transition={{ duration: 0.9 }}
        />
        <motion.div
          className="relative z-10 mx-auto flex max-w-7xl flex-col gap-5"
          variants={stagger}
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.5, ease: "easeOut" }}>
            <Link
              href="/pastor#books"
              data-glass
              className="relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-brand-gold/40 bg-white/80 dark:bg-[#4A3527]/80 backdrop-blur-md text-xs font-bold uppercase tracking-widest text-brand-gold dark:text-brand-gold transition-all hover:bg-white dark:hover:bg-[#4A3527] shadow-sm overflow-hidden"
            >
              ← 목사님 주요 저서
            </Link>
          </motion.div>
          <motion.div className="max-w-3xl" variants={stagger}>
            <motion.span
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-xs font-bold uppercase tracking-widest text-brand-gold dark:text-[#7A5333]"
            >
              Book Detail
            </motion.span>
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="mt-3 text-3xl min-[390px]:text-4xl font-bold leading-tight tracking-tight text-brand-navy dark:text-[#2C1D13] md:text-5xl"
            >
              {book.title}
            </motion.h1>
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="mt-5 max-w-2xl text-sm font-normal leading-relaxed text-brand-navy-light dark:text-[#583F2F] md:text-base"
            >
              {book.description}
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.section>

      <section className="bg-brand-beige px-6 py-20 dark:bg-[#3F2C20] md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[420px_1fr] lg:items-start">
          <motion.aside
            className="lg:sticky lg:top-32"
            variants={{
              hidden: { opacity: 0, x: -28, scale: 0.96 },
              show: { opacity: 1, x: 0, scale: 1 },
            }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
          >
            <div data-glass className="relative rounded-3xl border-2 border-brand-gold/40 bg-white/85 dark:bg-[#4A3527]/85 backdrop-blur-xl p-5 shadow-lg overflow-hidden">
              <motion.div
                className="relative mx-auto aspect-[3/4.25] w-full max-w-[340px] overflow-hidden rounded-2xl border border-brand-gold/40 bg-brand-grey shadow-md dark:bg-[#32221A] cursor-zoom-in group/image"
                initial={{ opacity: 0, y: 18, rotate: -1.5, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                onClick={() => setIsImageOpen(true)}
              >
                <Image
                  src={book.image}
                  alt={`${book.title} 표지`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 340px"
                  className="object-cover transition-transform duration-300 group-hover/image:scale-[1.03]"
                  priority
                />
                <div className="absolute inset-0 bg-black/5 dark:bg-white/5 transition-colors group-hover/image:bg-black/0" />
              </motion.div>

              <motion.div
                className="mt-6 grid grid-cols-2 gap-3 text-sm"
                variants={stagger}
                initial="hidden"
                animate="show"
              >
                <BookInfo label="저자" value="신원균 목사" />
                <BookInfo label="출판사" value={book.publisher} />
                <BookInfo label="분류" value={book.category} />
                <BookInfo label="출간" value={book.year} />
                {"isbn" in book && book.isbn && <BookInfo label="ISBN" value={book.isbn} />}
                {"pages" in book && book.pages && <BookInfo label="쪽수" value={book.pages} />}
              </motion.div>
            </div>
          </motion.aside>

          <motion.div className="flex flex-col gap-8" variants={stagger}>
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              data-glass
              className="relative rounded-3xl border-2 border-brand-gold/40 bg-white/85 dark:bg-[#4A3527]/85 backdrop-blur-xl p-8 shadow-sm md:p-10 overflow-hidden"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                About This Book
              </span>
              <h2 className="mt-3 text-2xl font-bold text-brand-navy dark:text-brand-grey">
                책 소개
              </h2>
              <motion.div
                className="mt-4 h-1 w-10 bg-brand-gold"
                initial={{ scaleX: 0, transformOrigin: "left" }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, ease: "easeOut", delay: 0.55 }}
              />
              <p className="mt-6 text-sm leading-8 text-brand-navy-light dark:text-brand-grey/85 md:text-base">
                {book.detail}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <DetailPanel title="추천 독자" items={book.readers} />
              <DetailPanel title="활용 방법" items={book.usage} />
            </div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              data-glass
              className="relative rounded-3xl border-2 border-brand-gold/40 bg-white/85 dark:bg-[#4A3527]/85 backdrop-blur-xl p-8 shadow-sm md:p-10 overflow-hidden"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                Keywords
              </span>
              <h2 className="mt-3 text-2xl font-bold text-brand-navy dark:text-brand-grey">
                핵심 주제
              </h2>
              <motion.div className="mt-6 flex flex-wrap gap-2" variants={stagger}>
                {book.topics.map((topic) => (
                  <motion.span
                    key={topic}
                    variants={{
                      hidden: { opacity: 0, y: 10, scale: 0.95 },
                      show: { opacity: 1, y: 0, scale: 1 },
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    data-glass
                    className="relative rounded-full border border-brand-gold/55 bg-brand-grey/40 dark:bg-[#32221A]/80 backdrop-blur-md px-4 py-2 text-xs font-bold text-brand-navy-light dark:text-brand-grey overflow-hidden"
                  >
                    {topic}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              data-glass
              className="relative rounded-3xl border-2 border-brand-gold/40 bg-brand-grey/70 dark:bg-[#20140D]/85 backdrop-blur-xl p-8 shadow-sm md:p-10 overflow-hidden"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                Purchase
              </span>
              <h2 className="mt-3 text-2xl font-bold text-brand-navy dark:text-white">
                구매 링크
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-brand-navy-light/80 dark:text-white/75">
                판매처별 재고와 가격은 달라질 수 있습니다. 확인된 상품 페이지는 직접 링크로, 확인이 어려운 경우에는 ISBN 또는 도서명 검색으로 연결됩니다.
              </p>
              <motion.div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap" variants={stagger}>
                {book.purchaseLinks.map((link) => (
                  <motion.a
                    key={link.href}
                    variants={fadeUp}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    data-glass
                    className="relative inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold py-2.5 pl-3 pr-5 text-sm font-bold text-white transition-all hover:bg-brand-gold-dark dark:bg-[#7A5333] hover:dark:bg-[#9E6F48] border border-white/35 backdrop-blur-md shadow-md overflow-hidden"
                  >
                    <PlatformIcon label={link.label} />
                    {link.label}
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <motion.section
        className="bg-white px-6 py-20 dark:bg-[#2A1B12] md:px-12"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
            variants={fadeUp}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                More Books
              </span>
              <h2 className="mt-2 text-2xl font-bold text-brand-navy dark:text-brand-grey">
                함께 보면 좋은 저서
              </h2>
            </div>
            <Link
              href="/pastor#books"
              className="text-sm font-bold text-brand-gold transition-colors hover:text-brand-gold-dark"
            >
              전체 주요 저서 보기
            </Link>
          </motion.div>

          <motion.div className="grid grid-cols-1 gap-6 md:grid-cols-3" variants={stagger}>
            {relatedBooks.map((item) => (
              <motion.div
                key={item.slug}
                variants={fadeUp}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="h-full"
              >
                <Link
                  href={`/pastor/books/${item.slug}`}
                  data-glass
                  className="group block h-full rounded-2xl border-2 border-brand-gold/40 bg-white/80 dark:bg-[#4A3527]/80 backdrop-blur-md p-5 transition-all duration-300 hover:border-brand-gold/70 hover:shadow-lg overflow-hidden"
                >
                  <div className="flex h-full gap-4">
                    <div className="relative h-28 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-brand-gold/35 bg-brand-grey shadow-sm dark:bg-[#32221A]">
                      <Image
                        src={item.image}
                        alt={`${item.title} 표지`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                        {item.category}
                      </span>
                      <h3 className="mt-1 line-clamp-2 text-sm font-bold text-brand-navy transition-colors group-hover:text-brand-gold dark:text-brand-grey">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-brand-navy-light/75 dark:text-brand-grey/70">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <AnimatePresence>
        {isImageOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsImageOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-h-[90vh] max-w-[90vw] overflow-hidden rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsImageOpen(false)}
                data-glass="glow"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors cursor-pointer"
                aria-label="닫기"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div
                className="relative aspect-[3/4.25] w-[90vw] max-w-[500px] md:w-auto md:h-[82vh] max-h-[90vh] overflow-hidden cursor-crosshair select-none"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div
                  className="w-full h-full relative transition-transform duration-200 ease-out"
                  style={zoomStyle}
                >
                  <Image
                    src={book.image}
                    alt={`${book.title} 표지 원본`}
                    fill
                    sizes="(max-width: 768px) 90vw, 500px"
                    className="object-contain pointer-events-none rounded-xl"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function BookInfo({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.45, ease: "easeOut" }}
      data-glass
      className="relative rounded-2xl border border-brand-gold/30 bg-brand-grey/40 dark:bg-[#32221A]/80 backdrop-blur-md p-4 overflow-hidden"
    >
      <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-gold">
        {label}
      </span>
      <span className="mt-1 block text-xs md:text-sm font-bold text-brand-navy dark:text-brand-grey break-all">
        {value}
      </span>
    </motion.div>
  );
}

function PlatformIcon({ label }: { label: string }) {
  const normalized = label.toLowerCase();
  const platform = normalized.includes("부크크")
    ? { src: "/images/bookstores/bookk.png", alt: "부크크" }
    : normalized.includes("yes24")
      ? { src: "/images/bookstores/yes24.png", alt: "YES24" }
      : normalized.includes("알라딘")
        ? { src: "/images/bookstores/aladin.png", alt: "알라딘" }
        : normalized.includes("갓피플")
          ? { src: "/images/bookstores/godpeople.png", alt: "갓피플몰" }
          : normalized.includes("교보")
            ? { src: "/images/bookstores/kyobo.png", alt: "교보문고" }
            : normalized.includes("라이프북")
              ? { src: "/images/bookstores/lifebook.png", alt: "라이프북" }
              : null;

  if (platform) {
    return (
      <span className="relative h-6 w-6 flex-shrink-0 overflow-hidden rounded-full" aria-hidden="true">
        <Image
          src={platform.src}
          alt=""
          fill
          sizes="24px"
          className="object-cover"
        />
      </span>
    );
  }

  return (
    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/95 text-[11px] font-black text-brand-gold shadow-sm" aria-hidden="true">
      {label.slice(0, 1)}
    </span>
  );
}

function DetailPanel({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.6, ease: "easeOut" }}
      data-glass
      className="relative rounded-3xl border-2 border-brand-gold/40 bg-white/85 dark:bg-[#4A3527]/85 backdrop-blur-xl p-8 shadow-sm overflow-hidden"
    >
      <h2 className="text-xl font-bold text-brand-navy dark:text-brand-grey">
        {title}
      </h2>
      <motion.ul className="mt-5 space-y-4" variants={stagger}>
        {items.map((item) => (
          <motion.li
            key={item}
            variants={fadeUp}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex gap-3 text-sm leading-relaxed text-brand-navy-light dark:text-brand-grey/85"
          >
            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-gold" />
            <span>{item}</span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}
