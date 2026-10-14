import { CreedDocument, CatechismDocument, ConfessionDocument, BaseDoctrineMeta, AnyDoctrineDocument } from './types';
import { apostlesCreed } from './creeds/apostles';
import { niceneCreed } from './creeds/nicene';
import { athanasianCreed } from './creeds/athanasian';
import { chalcedonianCreed } from './creeds/chalcedon';

import { korean12Articles } from './confessions/korean-12';
import { westminsterConfession } from './confessions/westminster-confession';
import { scotsConfession } from './confessions/scots';
import { frenchConfession } from './confessions/french';
import { belgicConfession } from './confessions/belgic';
import { dortCanons } from './confessions/dort';
import { secondHelveticConfession } from './confessions/second-helvetic';
import { swissConsensusFormula } from './confessions/swiss-consensus';

import { westminsterShorterCatechism } from './catechisms/westminster-shorter';
import { westminsterLargerCatechism } from './catechisms/westminster-larger';
import { heidelbergCatechism } from './catechisms/heidelberg';
import { genevaCatechism } from './catechisms/geneva';

export * from './types';
export { apostlesCreed } from './creeds/apostles';
export { niceneCreed } from './creeds/nicene';
export { athanasianCreed } from './creeds/athanasian';
export { chalcedonianCreed } from './creeds/chalcedon';

export { korean12Articles } from './confessions/korean-12';
export { westminsterConfession } from './confessions/westminster-confession';
export { scotsConfession } from './confessions/scots';
export { frenchConfession } from './confessions/french';
export { belgicConfession } from './confessions/belgic';
export { dortCanons } from './confessions/dort';
export { secondHelveticConfession } from './confessions/second-helvetic';
export { swissConsensusFormula } from './confessions/swiss-consensus';

export { westminsterShorterCatechism } from './catechisms/westminster-shorter';
export { westminsterLargerCatechism } from './catechisms/westminster-larger';
export { heidelbergCatechism } from './catechisms/heidelberg';
export { genevaCatechism } from './catechisms/geneva';

// 전체 교리 메타데이터 목록 (메인 허브용)
export const allDoctrinesList: BaseDoctrineMeta[] = [
  // 1. 고대 4대 보편 신경 (Creeds)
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
  {
    slug: chalcedonianCreed.slug,
    title: chalcedonianCreed.title,
    englishTitle: chalcedonianCreed.englishTitle,
    category: 'creed',
    year: chalcedonianCreed.year,
    shortDescription: chalcedonianCreed.shortDescription,
    historicalContext: chalcedonianCreed.historicalContext,
    themeColor: 'teal',
  },
  {
    slug: athanasianCreed.slug,
    title: athanasianCreed.title,
    englishTitle: athanasianCreed.englishTitle,
    category: 'creed',
    year: athanasianCreed.year,
    shortDescription: athanasianCreed.shortDescription,
    historicalContext: athanasianCreed.historicalContext,
    themeColor: 'purple',
  },

  // 2. 개혁주의 신앙고백서 (Confessions)
  {
    slug: korean12Articles.slug,
    title: korean12Articles.title,
    englishTitle: korean12Articles.englishTitle,
    category: 'confession',
    year: korean12Articles.year,
    shortDescription: korean12Articles.shortDescription,
    historicalContext: korean12Articles.historicalContext,
    themeColor: 'blue',
  },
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
  {
    slug: scotsConfession.slug,
    title: scotsConfession.title,
    englishTitle: scotsConfession.englishTitle,
    category: 'confession',
    year: scotsConfession.year,
    shortDescription: scotsConfession.shortDescription,
    historicalContext: scotsConfession.historicalContext,
    themeColor: 'indigo',
  },
  {
    slug: frenchConfession.slug,
    title: frenchConfession.title,
    englishTitle: frenchConfession.englishTitle,
    category: 'confession',
    year: frenchConfession.year,
    shortDescription: frenchConfession.shortDescription,
    historicalContext: frenchConfession.historicalContext,
    themeColor: 'emerald',
  },
  {
    slug: belgicConfession.slug,
    title: belgicConfession.title,
    englishTitle: belgicConfession.englishTitle,
    category: 'confession',
    year: belgicConfession.year,
    shortDescription: belgicConfession.shortDescription,
    historicalContext: belgicConfession.historicalContext,
    themeColor: 'amber',
  },
  {
    slug: dortCanons.slug,
    title: dortCanons.title,
    englishTitle: dortCanons.englishTitle,
    category: 'confession',
    year: dortCanons.year,
    shortDescription: dortCanons.shortDescription,
    historicalContext: dortCanons.historicalContext,
    themeColor: 'rose',
  },
  {
    slug: secondHelveticConfession.slug,
    title: secondHelveticConfession.title,
    englishTitle: secondHelveticConfession.englishTitle,
    category: 'confession',
    year: secondHelveticConfession.year,
    shortDescription: secondHelveticConfession.shortDescription,
    historicalContext: secondHelveticConfession.historicalContext,
    themeColor: 'cyan',
  },
  {
    slug: swissConsensusFormula.slug,
    title: swissConsensusFormula.title,
    englishTitle: swissConsensusFormula.englishTitle,
    category: 'confession',
    year: swissConsensusFormula.year,
    shortDescription: swissConsensusFormula.shortDescription,
    historicalContext: swissConsensusFormula.historicalContext,
    themeColor: 'purple',
  },

  // 3. 개혁주의 교리문답서 (Catechisms)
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
    slug: westminsterLargerCatechism.slug,
    title: westminsterLargerCatechism.title,
    englishTitle: westminsterLargerCatechism.englishTitle,
    category: 'catechism',
    year: westminsterLargerCatechism.year,
    shortDescription: westminsterLargerCatechism.shortDescription,
    historicalContext: westminsterLargerCatechism.historicalContext,
    themeColor: 'slate',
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
  {
    slug: genevaCatechism.slug,
    title: genevaCatechism.title,
    englishTitle: genevaCatechism.englishTitle,
    category: 'catechism',
    year: genevaCatechism.year,
    shortDescription: genevaCatechism.shortDescription,
    historicalContext: genevaCatechism.historicalContext,
    themeColor: 'emerald',
  },
];

export const confessionsMap: Record<string, ConfessionDocument> = {
  'korean-12': korean12Articles,
  'westminster-confession': westminsterConfession,
  scots: scotsConfession,
  french: frenchConfession,
  belgic: belgicConfession,
  dort: dortCanons,
  'second-helvetic': secondHelveticConfession,
  'swiss-consensus': swissConsensusFormula,
};

export const catechismsMap: Record<string, CatechismDocument> = {
  'westminster-shorter': westminsterShorterCatechism,
  'westminster-larger': westminsterLargerCatechism,
  heidelberg: heidelbergCatechism,
  geneva: genevaCatechism,
};

export const creedsMap: Record<string, CreedDocument> = {
  apostles: apostlesCreed,
  nicene: niceneCreed,
  chalcedon: chalcedonianCreed,
  athanasian: athanasianCreed,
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
