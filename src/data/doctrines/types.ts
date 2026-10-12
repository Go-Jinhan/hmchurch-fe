export type DoctrineCategory = 'creed' | 'confession' | 'catechism';

export interface ProofText {
  verse: string;
  text?: string;
}

export interface BaseDoctrineMeta {
  slug: string;
  title: string;
  englishTitle?: string;
  category: DoctrineCategory;
  year: string;
  shortDescription: string;
  historicalContext?: string;
  themeColor?: string; // 카드 배지 색상 등
}

// 1. 고대 신경 (Creed)
export interface CreedSection {
  subtitle?: string;
  content: string;
}

export interface CreedDocument extends BaseDoctrineMeta {
  category: 'creed';
  content: string;
  sections?: CreedSection[];
  latinText?: string;
  englishText?: string;
}

// 2. 신앙고백서 (Confession)
export interface ConfessionArticle {
  articleNumber: number;
  articleTitle?: string;
  content: string;
  proofTexts?: ProofText[];
}

export interface ConfessionChapter {
  chapterNumber: number;
  chapterTitle: string;
  articles: ConfessionArticle[];
}

export interface ConfessionDocument extends BaseDoctrineMeta {
  category: 'confession';
  totalChapters: number;
  chapters: ConfessionChapter[];
}

// 3. 교리문답 (Catechism)
export interface CatechismItem {
  number: number;
  question: string;
  answer: string;
  proofTexts?: ProofText[];
  pastorLectureUrl?: string; // 신원균 목사님 강해 링크 (카페/유튜브)
  keywords?: string[];
}

export interface CatechismGroup {
  groupIndex: number;
  groupTitle: string; // 예: "제 1 주일", "제 1부: 서론"
  groupDescription?: string;
  itemRange?: string; // 예: "1문 ~ 2문"
  items: CatechismItem[];
}

export interface CatechismDocument extends BaseDoctrineMeta {
  category: 'catechism';
  totalItems: number;
  groupingType: 'lord-day' | 'topic'; // 주일별 vs 주제별
  groups: CatechismGroup[];
}

export type AnyDoctrineDocument = CreedDocument | ConfessionDocument | CatechismDocument;
