"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BOOK_ITEMS } from "@/data/pastorBooks";
import SectionFade from "@/components/common/SectionFade";

export default function BooksSection() {
  return (
    <section id="books" className="relative pt-24 pb-52 md:pb-64 px-6 md:px-12 bg-white dark:bg-[#2A1B12] scroll-mt-28">
      <SectionFade light="255 255 255" dark="42 27 18" position="top" />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Books</span>
          <h2 className="text-3xl font-bold text-brand-navy dark:text-white mt-2">목사님 주요 저서</h2>
          <div className="h-1 w-8 bg-brand-gold mx-auto mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {BOOK_ITEMS.map((book, index) => (
            <motion.div
              key={book.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="h-full"
            >
              <Link
                href={`/pastor/books/${book.slug}`}
                data-glass className="relative rounded-2xl md:rounded-3xl bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/35 dark:border-white/12 ring-1 ring-inset ring-brand-gold/20 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] p-3 md:p-6 hover:shadow-md transition-all duration-300 flex h-full flex-col md:flex-row gap-3 md:gap-6 items-center group hover:border-brand-gold/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
              >
                {/* Book Cover Image */}
                <div className="w-full max-w-[92px] aspect-[8/11] md:w-32 md:h-44 md:max-w-none md:aspect-auto rounded-lg shadow-md relative overflow-hidden flex-shrink-0 select-none group-hover:scale-105 transition-transform duration-300 bg-brand-grey dark:bg-[#32221A] border border-brand-gold/10">
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    sizes="(max-width: 768px) 92px, 128px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/5 dark:bg-white/5 pointer-events-none" />
                </div>

                {/* Book Details */}
                <div className="flex flex-col justify-between h-full w-full text-center md:text-left">
                  <div>
                    <span className="text-[9px] md:text-[10px] text-brand-gold font-semibold tracking-wider">{book.category}</span>
                    <h3 className="text-[13px] md:text-base font-bold text-brand-navy dark:text-brand-grey mt-1 md:mb-2 group-hover:text-brand-gold transition-colors line-clamp-2 leading-snug">
                      {book.title}
                    </h3>
                    <p className="hidden md:line-clamp-4 text-brand-navy-light/80 dark:text-brand-grey/70 text-xs leading-relaxed font-light">
                      {book.description}
                    </p>
                  </div>
                  <span className="mt-3 md:mt-5 text-[11px] md:text-xs font-bold text-brand-gold group-hover:text-brand-navy dark:group-hover:text-white transition-colors duration-300">
                    자세히 보기
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
