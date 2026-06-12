"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BOOK_ITEMS } from "@/data/pastorBooks";

export default function BooksSection() {
  return (
    <section id="books" className="py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12] border-t border-brand-gold/10 scroll-mt-28">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                className="bg-brand-grey/30 dark:bg-[#4A3527] rounded-3xl border border-brand-gold/10 p-6 shadow-sm hover:shadow-md transition-all duration-300 flex h-full flex-col sm:flex-row gap-6 items-center group hover:border-brand-gold/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
              >
                {/* Book Cover Image */}
                <div className="w-32 h-44 rounded-lg shadow-md relative overflow-hidden flex-shrink-0 select-none group-hover:scale-105 transition-transform duration-300 bg-brand-grey dark:bg-[#32221A] border border-brand-gold/10">
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/5 dark:bg-white/5 pointer-events-none" />
                </div>

                {/* Book Details */}
                <div className="flex flex-col justify-between h-full w-full">
                  <div>
                    <span className="text-[10px] text-brand-gold font-semibold tracking-wider">{book.category}</span>
                    <h3 className="text-base font-bold text-brand-navy dark:text-brand-grey mt-1 mb-2 group-hover:text-brand-gold transition-colors line-clamp-2">
                      {book.title}
                    </h3>
                    <p className="text-brand-navy-light/80 dark:text-brand-grey/70 text-xs leading-relaxed line-clamp-4 font-light">
                      {book.description}
                    </p>
                  </div>
                  <span className="mt-5 text-xs font-bold text-brand-gold group-hover:text-brand-navy dark:group-hover:text-white transition-colors duration-300">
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
