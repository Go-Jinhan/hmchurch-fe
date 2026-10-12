import { CreedDocument, CatechismDocument, ConfessionDocument, BaseDoctrineMeta, AnyDoctrineDocument } from './types';
import { apostlesCreed } from './creeds/apostles';
import { niceneCreed } from './creeds/nicene';
import { westminsterShorterCatechism } from './catechisms/westminster-shorter';
import { heidelbergCatechism } from './catechisms/heidelberg';
import { westminsterConfession } from './confessions/westminster-confession';

export * from './types';
export { apostlesCreed } from './creeds/apostles';
export { niceneCreed } from './creeds/nicene';
export { westminsterShorterCatechism } from './catechisms/westminster-shorter';
export { heidelbergCatechism } from './catechisms/heidelberg';
export { westminsterConfession } from './confessions/westminster-confession';

// 전체 교리 메타데이터 목록 (메인 허브용)
export const allDoctrinesList: BaseDoctrineMeta[] = [
  // 1. 신앙고백서 (Confessions)
  {
    slug: westminsterConfession.slug,
    title: westminsterConfession.title,
    englishTitle: westminsterConfession.englishTitle,
    category: 'confession',
    year: westminsterConfession.year,
    shortDescription: westminsterConfession.shortDescription,
    historicalContext: westminsterConfession.historicalContext,
    themeColor: 'burgundy',
  },
  // 2. 교리문답 (Catechisms)
  {
    slug: westminsterShorterCatechism.slug,
    title: westminsterShorterCatechism.title,
    englishTitle: westminsterShorterCatechism.englishTitle,
    category: 'catechism',
    year: westminsterShorterCatechism.year,
    shortDescription: westminsterShorterCatechism.shortDescription,
    historicalContext: westminsterShorterCatechism.historicalContext,
    themeColor: 'blue',
  },
  {
    slug: heidelbergCatechism.slug,
    title: heidelbergCatechism.title,
    englishTitle: heidelbergCatechism.englishTitle,
    category: 'catechism',
    year: heidelbergCatechism.year,
    shortDescription: heidelbergCatechism.shortDescription,
    historicalContext: heidelbergCatechism.historicalContext,
    themeColor: 'amber',
  },
  // 3. 고대 신경 (Creeds)
  {
    slug: apostlesCreed.slug,
    title: apostlesCreed.title,
    englishTitle: apostlesCreed.englishTitle,
    category: 'creed',
    year: apostlesCreed.year,
    shortDescription: apostlesCreed.shortDescription,
    historicalContext: apostlesCreed.historicalContext,
    themeColor: 'emerald',
  },
  {
    slug: niceneCreed.slug,
    title: niceneCreed.title,
    englishTitle: niceneCreed.englishTitle,
    category: 'creed',
    year: niceneCreed.year,
    shortDescription: niceneCreed.shortDescription,
    historicalContext: niceneCreed.historicalContext,
    themeColor: 'indigo',
  },
];

export const confessionsMap: Record<string, ConfessionDocument> = {
  'westminster-confession': westminsterConfession,
};

export const catechismsMap: Record<string, CatechismDocument> = {
  'westminster-shorter': westminsterShorterCatechism,
  heidelberg: heidelbergCatechism,
};

export const creedsMap: Record<string, CreedDocument> = {
  apostles: apostlesCreed,
  nicene: niceneCreed,
};

export function getConfessionBySlug(slug: string): ConfessionDocument | undefined {
  return confessionsMap[slug];
}

export function getCatechismBySlug(slug: string): CatechismDocument | undefined {
  return catechismsMap[slug];
}

export function getCreedBySlug(slug: string): CreedDocument | undefined {
  return creedsMap[slug];
}

export function getDoctrineBySlug(slug: string): AnyDoctrineDocument | undefined {
  return confessionsMap[slug] || catechismsMap[slug] || creedsMap[slug];
}
