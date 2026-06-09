import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOOK_ITEMS, getPastorBook, type PastorBook } from "@/data/pastorBooks";
import BookDetailClient from "./BookDetailClient";

type BookPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BOOK_ITEMS.map((book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getPastorBook(slug);

  if (!book) {
    return {
      title: "저서 상세 | 한마음개혁교회",
    };
  }

  return {
    title: `${book.title} | 목사님 주요 저서`,
    description: book.description,
  };
}

export default async function PastorBookDetailPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = getPastorBook(slug);

  if (!book) {
    notFound();
  }

  const N = BOOK_ITEMS.length;
  const currentIndex = BOOK_ITEMS.findIndex((item) => item.slug === book.slug);
  
  const relatedBooks: PastorBook[] = [];
  const offsets = [-1, 1, 2, -2, 3, -3, 4, -4];
  
  for (const offset of offsets) {
    if (relatedBooks.length >= 3) break;
    const targetIndex = (currentIndex + offset + N) % N;
    const candidate = BOOK_ITEMS[targetIndex];
    if (
      candidate &&
      candidate.slug !== book.slug &&
      !relatedBooks.some((r) => r.slug === candidate.slug)
    ) {
      relatedBooks.push(candidate);
    }
  }

  return <BookDetailClient book={book} relatedBooks={relatedBooks} />;
}
