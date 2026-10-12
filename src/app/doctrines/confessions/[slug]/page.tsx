import { notFound } from 'next/navigation';
import { getConfessionBySlug, confessionsMap } from '@/data/doctrines';
import ConfessionViewer from '@/components/doctrines/ConfessionViewer';
import { Metadata } from 'next';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return Object.keys(confessionsMap).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = getConfessionBySlug(slug);

  if (!doc) {
    return {
      title: '신앙고백서를 찾을 수 없습니다 | 분당한마음개혁교회',
    };
  }

  return {
    title: `${doc.title} | 개혁주의 신앙고백 | 분당한마음개혁교회`,
    description: doc.shortDescription,
  };
}

export default async function ConfessionPage({ params }: Props) {
  const { slug } = await params;
  const doc = getConfessionBySlug(slug);

  if (!doc) {
    notFound();
  }

  return <ConfessionViewer document={doc} />;
}
