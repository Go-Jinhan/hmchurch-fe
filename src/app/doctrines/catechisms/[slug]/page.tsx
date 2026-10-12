import { notFound } from 'next/navigation';
import { getCatechismBySlug, catechismsMap } from '@/data/doctrines';
import CatechismViewer from '@/components/doctrines/CatechismViewer';
import { Metadata } from 'next';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return Object.keys(catechismsMap).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = getCatechismBySlug(slug);

  if (!doc) {
    return {
      title: '문서를 찾을 수 없습니다 | 분당한마음개혁교회',
    };
  }

  return {
    title: `${doc.title} | 교리 학습 | 분당한마음개혁교회`,
    description: doc.shortDescription,
  };
}

export default async function CatechismPage({ params }: Props) {
  const { slug } = await params;
  const doc = getCatechismBySlug(slug);

  if (!doc) {
    notFound();
  }

  return <CatechismViewer document={doc} />;
}
