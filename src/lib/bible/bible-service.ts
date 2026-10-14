import path from 'path';
import fs from 'fs';

export interface BibleVerseResult {
  bookNameKorean: string;
  bookNameEnglish: string;
  chapter: number;
  verses: Array<{
    verseNumber: number;
    text: string;
  }>;
  formattedReference: string;
  combinedText: string;
}

// 66권 매핑 테이블 (한국어 풀네임, 한글 약어들 -> JSON book 식별자)
interface BookMeta {
  english: string;
  korean: string;
  abbrevs: string[];
}

const BOOKS: BookMeta[] = [
  // 구약 39권
  { english: 'Genesis', korean: '창세기', abbrevs: ['창', '창세'] },
  { english: 'Exodus', korean: '출애굽기', abbrevs: ['출', '출애'] },
  { english: 'Leviticus', korean: '레위기', abbrevs: ['레', '레위'] },
  { english: 'Numbers', korean: '민수기', abbrevs: ['민', '민수'] },
  { english: 'Deuteronomy', korean: '신명기', abbrevs: ['신', '신명'] },
  { english: 'Joshua', korean: '여호수아', abbrevs: ['수', '여호'] },
  { english: 'Judges', korean: '사사기', abbrevs: ['삿', '사사'] },
  { english: 'Ruth', korean: '룻기', abbrevs: ['룻'] },
  { english: '1Samuel', korean: '사무엘상', abbrevs: ['삼상', '1사무', '1삼'] },
  { english: '2Samuel', korean: '사무엘하', abbrevs: ['삼하', '2사무', '2삼'] },
  { english: '1Kings', korean: '열왕기상', abbrevs: ['왕상', '1열왕', '1왕'] },
  { english: '2Kings', korean: '열왕기하', abbrevs: ['왕하', '2열왕', '2왕'] },
  { english: '1Chronicles', korean: '역대상', abbrevs: ['대상', '1역대', '1대'] },
  { english: '2Chronicles', korean: '역대하', abbrevs: ['대하', '2역대', '2대'] },
  { english: 'Ezra', korean: '에스라', abbrevs: ['스', '에스라'] },
  { english: 'Nehemiah', korean: '느헤미야', abbrevs: ['느', '느헤'] },
  { english: 'Esther', korean: '에스더', abbrevs: ['에', '에스더'] },
  { english: 'Job', korean: '욥기', abbrevs: ['욥'] },
  { english: 'Psalms', korean: '시편', abbrevs: ['시', '시편'] },
  { english: 'Proverbs', korean: '잠언', abbrevs: ['잠', '잠언'] },
  { english: 'Ecclesiastes', korean: '전도서', abbrevs: ['전', '전도'] },
  { english: 'SongofSolomon', korean: '아가', abbrevs: ['아', '아가'] },
  { english: 'Isaiah', korean: '이사야', abbrevs: ['사', '이사'] },
  { english: 'Jeremiah', korean: '예레미야', abbrevs: ['렘', '예레'] },
  { english: 'Lamentations', korean: '예레미야애가', abbrevs: ['애', '애가'] },
  { english: 'Ezekiel', korean: '에스겔', abbrevs: ['겔', '에스겔'] },
  { english: 'Daniel', korean: '다니엘', abbrevs: ['단', '다니'] },
  { english: 'Hosea', korean: '호세아', abbrevs: ['호', '호세'] },
  { english: 'Joel', korean: '요엘', abbrevs: ['욜', '요엘'] },
  { english: 'Amos', korean: '아모스', abbrevs: ['암', '아모'] },
  { english: 'Obadiah', korean: '오바댜', abbrevs: ['옵', '오바'] },
  { english: 'Jonah', korean: '요나', abbrevs: ['욘', '요나'] },
  { english: 'Micah', korean: '미가', abbrevs: ['미'] },
  { english: 'Nahum', korean: '나훔', abbrevs: ['나', '나훔'] },
  { english: 'Habakkuk', korean: '하박국', abbrevs: ['합', '하박'] },
  { english: 'Zephaniah', korean: '스바냐', abbrevs: ['습', '스바'] },
  { english: 'Haggai', korean: '학개', abbrevs: ['학', '학개'] },
  { english: 'Zechariah', korean: '스가랴', abbrevs: ['슥', '스가'] },
  { english: 'Malachi', korean: '말라기', abbrevs: ['말', '말라'] },

  // 신약 27권
  { english: 'Matthew', korean: '마태복음', abbrevs: ['마', '마태'] },
  { english: 'Mark', korean: '마가복음', abbrevs: ['막', '마가'] },
  { english: 'Luke', korean: '누가복음', abbrevs: ['눅', '누가'] },
  { english: 'John', korean: '요한복음', abbrevs: ['요', '요한'] },
  { english: 'Acts', korean: '사도행전', abbrevs: ['행', '사도'] },
  { english: 'Romans', korean: '로마서', abbrevs: ['롬', '로마'] },
  { english: '1Corinthians', korean: '고린도전서', abbrevs: ['고전', '1고린', '1고'] },
  { english: '2Corinthians', korean: '고린도후서', abbrevs: ['고후', '2고린', '2고'] },
  { english: 'Galatians', korean: '갈라디아서', abbrevs: ['갈', '갈라'] },
  { english: 'Ephesians', korean: '에베소서', abbrevs: ['엡', '에베'] },
  { english: 'Philippians', korean: '빌립보서', abbrevs: ['빌', '빌립'] },
  { english: 'Colossians', korean: '골로새서', abbrevs: ['골', '골로'] },
  { english: '1Thessalonians', korean: '데살로니가전서', abbrevs: ['살전', '1데살', '1살'] },
  { english: '2Thessalonians', korean: '데살로니가후서', abbrevs: ['살후', '2데살', '2살'] },
  { english: '1Timothy', korean: '디모데전서', abbrevs: ['딤전', '1디모', '1딤'] },
  { english: '2Timothy', korean: '디모데후서', abbrevs: ['딤후', '2디모', '2딤'] },
  { english: 'Titus', korean: '디도서', abbrevs: ['딛', '디도'] },
  { english: 'Philemon', korean: '빌레몬서', abbrevs: ['몬', '빌레'] },
  { english: 'Hebrews', korean: '히브리서', abbrevs: ['히', '히브'] },
  { english: 'James', korean: '야고보서', abbrevs: ['약', '야고'] },
  { english: '1Peter', korean: '베드로전서', abbrevs: ['벧전', '1베드', '1벧'] },
  { english: '2Peter', korean: '베드로후서', abbrevs: ['벧후', '2베드', '2벧'] },
  { english: '1John', korean: '요한일서', abbrevs: ['요일', '1요한', '요1'] },
  { english: '2John', korean: '요한이서', abbrevs: ['요이', '2요한', '요2'] },
  { english: '3John', korean: '요한삼서', abbrevs: ['요삼', '3요한', '요3'] },
  { english: 'Jude', korean: '유다서', abbrevs: ['유', '유다'] },
  { english: 'Revelation', korean: '요한계시록', abbrevs: ['계', '계시'] },
];

// 빠른 약어 검색 맵
const ABBREV_MAP = new Map<string, BookMeta>();
for (const b of BOOKS) {
  ABBREV_MAP.set(b.korean, b);
  ABBREV_MAP.set(b.english.toLowerCase(), b);
  for (const ab of b.abbrevs) {
    ABBREV_MAP.set(ab, b);
  }
}

// 메모리 캐시 (JSON 전체는 최초 1회만 로드)
let cachedProofVerses: Record<string, { formattedReference: string; combinedText: string }> | null = null;
let cachedBibleData: any = null;

function loadProofVerses(): Record<string, { formattedReference: string; combinedText: string }> {
  if (cachedProofVerses) return cachedProofVerses;
  try {
    const jsonPath = path.join(process.cwd(), 'src/data/bible/doctrine_proof_verses.json');
    if (fs.existsSync(jsonPath)) {
      const raw = fs.readFileSync(jsonPath, 'utf-8');
      cachedProofVerses = JSON.parse(raw);
      return cachedProofVerses!;
    }
  } catch (err) {
    console.error('Failed to load doctrine_proof_verses.json', err);
  }
  return {};
}

function loadBibleData() {
  if (cachedBibleData) return cachedBibleData;

  const jsonPath = path.join(process.cwd(), 'src/data/bible/bible_1961_krv.json');
  if (!fs.existsSync(jsonPath)) {
    return null;
  }

  const raw = fs.readFileSync(jsonPath, 'utf-8');
  cachedBibleData = JSON.parse(raw);
  return cachedBibleData;
}

/**
 * 성경 구절 문자열(예: "롬 11:36", "시 73:25-28", "창 1:26, 27", "창 3장")을 조회하여
 * 개역한글 성경 본문 텍스트를 반환합니다.
 * 1차로 경량화된 교리 증명 구절 사전(278KB)에서 O(1)로 즉시 조회합니다.
 */
export function lookupBibleVerse(rawVerse: string): BibleVerseResult | null {
  if (!rawVerse) return null;
  const trimmed = rawVerse.trim();

  // 1. 사전 추출된 교리 증명 구절 맵에서 초고속 O(1) 조회
  const proofMap = loadProofVerses();
  if (proofMap[trimmed]) {
    const entry = proofMap[trimmed];
    return {
      bookNameKorean: entry.formattedReference.split(' ')[0] || '',
      bookNameEnglish: '',
      chapter: 0,
      verses: [],
      formattedReference: entry.formattedReference,
      combinedText: entry.combinedText,
    };
  }

  // 2. 키 정규화(공백 1개로 통일) 후 재시도
  const normalizedKey = trimmed.replace(/\s+/g, ' ');
  if (proofMap[normalizedKey]) {
    const entry = proofMap[normalizedKey];
    return {
      bookNameKorean: entry.formattedReference.split(' ')[0] || '',
      bookNameEnglish: '',
      chapter: 0,
      verses: [],
      formattedReference: entry.formattedReference,
      combinedText: entry.combinedText,
    };
  }

  // 3. Fallback: 맵에 없는 경우 원본 성경 데이터가 존재하면 파싱하여 조회
  const match = trimmed.match(
    /^([가-힣0-9a-zA-Z\s]+?)\s*(\d+)(?:\s*(?:장|편))?(?:\s*[:,\s]\s*([\d\s,\-]+)(?:절)?)?$/
  );

  if (!match) return null;

  const bookKey = match[1].trim();
  const chapterNum = parseInt(match[2], 10);
  const verseRangeStr = match[3] ? match[3].trim() : '';

  const bookMeta = ABBREV_MAP.get(bookKey);
  if (!bookMeta) return null;

  const bibleData = loadBibleData();
  if (!bibleData) return null;

  const bookEntry = bibleData.find(
    (b: any) => b.book.toLowerCase() === bookMeta.english.toLowerCase()
  );
  if (!bookEntry) return null;

  const chapterEntry = bookEntry.chapters.find((c: any) => c.chapter === chapterNum);
  if (!chapterEntry) return null;

  // 2. 원하는 절 목록 추출
  const targetVerses: number[] = [];

  if (!verseRangeStr) {
    // 장 전체인 경우 첫 5절 반환 (너무 길지 않게)
    const limit = Math.min(chapterEntry.verses.length, 5);
    for (let i = 1; i <= limit; i++) {
      targetVerses.push(i);
    }
  } else {
    // 예: "25-28", "36", "12, 19", "15, 27-29"
    const parts = verseRangeStr.split(',').map((p) => p.trim());
    for (const part of parts) {
      if (part.includes('-')) {
        const [startStr, endStr] = part.split('-').map((s) => s.trim());
        const start = parseInt(startStr, 10);
        const end = parseInt(endStr, 10);
        if (!isNaN(start) && !isNaN(end) && start <= end) {
          for (let v = start; v <= end; v++) {
            targetVerses.push(v);
          }
        }
      } else {
        const v = parseInt(part, 10);
        if (!isNaN(v)) {
          targetVerses.push(v);
        }
      }
    }
  }

  const matchedVerses = (chapterEntry.verses as any[])
    .filter((v: any) => targetVerses.includes(v.verse))
    .map((v: any) => ({
      verseNumber: v.verse,
      text: v.text.trim(),
    }));

  if (matchedVerses.length === 0) return null;

  const combinedText = matchedVerses
    .map((v: any) => (matchedVerses.length > 1 ? `${v.verseNumber}. ${v.text}` : v.text))
    .join('\n');

  return {
    bookNameKorean: bookMeta.korean,
    bookNameEnglish: bookMeta.english,
    chapter: chapterNum,
    verses: matchedVerses,
    formattedReference: `${bookMeta.korean} ${chapterNum}장 ${verseRangeStr ? verseRangeStr + '절' : ''}`.trim(),
    combinedText,
  };
}
