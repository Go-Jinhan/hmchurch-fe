import { notFound } from 'next/navigation';
import { getCreedBySlug, creedsMap } from '@/data/doctrines';
import CreedViewer from '@/components/doctrines/CreedViewer';
import { Metadata } from 'next';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return Object.keys(creedsMap).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = getCreedBySlug(slug);

  if (!doc) {
    return {
      title: '신경을 찾을 수 없습니다 | 분당한마음개혁교회',
    };
  }

  return {
    title: `${doc.title} | 고대 신경 | 분당한마음개혁교회`,
    description: doc.shortDescription,
  };
}

export default async function CreedPage({ params }: Props) {
  const { slug } = await params;
  const doc = getCreedBySlug(slug);

  if (!doc) {
    notFound();
  }

  return <CreedViewer document={doc} />;
}
