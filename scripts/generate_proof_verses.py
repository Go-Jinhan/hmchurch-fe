#!/usr/bin/env python3
import os
import re
import json

# 66권 매핑 정보
BOOKS_META = [
    # 구약 39권
    ("Genesis", "창세기", ["창", "창세"]),
    ("Exodus", "출애굽기", ["출", "출애"]),
    ("Leviticus", "레위기", ["레", "레위"]),
    ("Numbers", "민수기", ["민", "민수"]),
    ("Deuteronomy", "신명기", ["신", "신명"]),
    ("Joshua", "여호수아", ["수", "여호"]),
    ("Judges", "사사기", ["삿", "사사"]),
    ("Ruth", "룻기", ["룻"]),
    ("1Samuel", "사무엘상", ["삼상", "1사무", "1삼"]),
    ("2Samuel", "사무엘하", ["삼하", "2사무", "2삼"]),
    ("1Kings", "열왕기상", ["왕상", "1열왕", "1왕"]),
    ("2Kings", "열왕기하", ["왕하", "2열왕", "2왕"]),
    ("1Chronicles", "역대상", ["대상", "1역대", "1대"]),
    ("2Chronicles", "역대하", ["대하", "2역대", "2대"]),
    ("Ezra", "에스라", ["스", "에스라"]),
    ("Nehemiah", "느헤미야", ["느", "느헤"]),
    ("Esther", "에스더", ["에", "에스더"]),
    ("Job", "욥기", ["욥"]),
    ("Psalms", "시편", ["시", "시편"]),
    ("Proverbs", "잠언", ["잠", "잠언"]),
    ("Ecclesiastes", "전도서", ["전", "전도"]),
    ("SongofSolomon", "아가", ["아", "아가"]),
    ("Isaiah", "이사야", ["사", "이사"]),
    ("Jeremiah", "예레미야", ["렘", "예레"]),
    ("Lamentations", "예레미야애가", ["애", "애가"]),
    ("Ezekiel", "에스겔", ["겔", "에스겔"]),
    ("Daniel", "다니엘", ["단", "다니"]),
    ("Hosea", "호세아", ["호", "호세"]),
    ("Joel", "요엘", ["욜", "요엘"]),
    ("Amos", "아모스", ["암", "아모"]),
    ("Obadiah", "오바댜", ["옵", "오바"]),
    ("Jonah", "요나", ["욘", "요나"]),
    ("Micah", "미가", ["미"]),
    ("Nahum", "나훔", ["나", "나훔"]),
    ("Habakkuk", "하박국", ["합", "하박"]),
    ("Zephaniah", "스바냐", ["습", "스바"]),
    ("Haggai", "학개", ["학", "학개"]),
    ("Zechariah", "스가랴", ["슥", "스가"]),
    ("Malachi", "말라기", ["말", "말라"]),
    # 신약 27권
    ("Matthew", "마태복음", ["마", "마태"]),
    ("Mark", "마가복음", ["막", "마가"]),
    ("Luke", "누가복음", ["눅", "누가"]),
    ("John", "요한복음", ["요", "요한"]),
    ("Acts", "사도행전", ["행", "사도"]),
    ("Romans", "로마서", ["롬", "로마"]),
    ("1Corinthians", "고린도전서", ["고전", "1고린", "1고"]),
    ("2Corinthians", "고린도후서", ["고후", "2고린", "2고"]),
    ("Galatians", "갈라디아서", ["갈", "갈라"]),
    ("Ephesians", "에베소서", ["엡", "에베"]),
    ("Philippians", "빌립보서", ["빌", "빌립"]),
    ("Colossians", "골로새서", ["골", "골로"]),
    ("1Thessalonians", "데살로니가전서", ["살전", "1데살", "1살"]),
    ("2Thessalonians", "데살로니가후서", ["살후", "2데살", "2살"]),
    ("1Timothy", "디모데전서", ["딤전", "1디모", "1딤"]),
    ("2Timothy", "디모데후서", ["딤후", "2디모", "2딤"]),
    ("Titus", "디도서", ["딛", "디도"]),
    ("Philemon", "빌레몬서", ["몬", "빌레"]),
    ("Hebrews", "히브리서", ["히", "히브"]),
    ("James", "야고보서", ["약", "야고"]),
    ("1Peter", "베드로전서", ["벧전", "1베드", "1벧"]),
    ("2Peter", "베드로후서", ["벧후", "2베드", "2벧"]),
    ("1John", "요한일서", ["요일", "요1", "1요한", "1요"]),
    ("2John", "요한이서", ["요이", "요2", "2요한", "2요"]),
    ("3John", "요한삼서", ["요삼", "요3", "3요한", "3요"]),
    ("Jude", "유다서", ["유", "유다"]),
    ("Revelation", "요한계시록", ["계", "계시"]),
]

ABBREV_MAP = {}
for eng, kor, abbrevs in BOOKS_META:
    info = {"eng": eng, "kor": kor}
    ABBREV_MAP[kor.lower()] = info
    ABBREV_MAP[eng.lower()] = info
    for abb in abbrevs:
        ABBREV_MAP[abb.lower()] = info

def parse_single_verse(raw_verse: str, bible_data: list, current_book_hint: str = None):
    raw_verse = raw_verse.strip()
    if not raw_verse:
        return None

    # '등', '외' 제거
    raw_verse = re.sub(r'\s*(?:등|외)$', '', raw_verse).strip()

    # 정규식 패턴 1: 책이름 + 장/편 + (절)
    # 예: "롬 11:36", "시 73:25-28", "창 3장", "시 104편"
    m = re.match(r'^([가-힣0-9a-zA-Z\s]+?)\s*(\d+)(?:\s*(?:장|편))?(?:\s*[:,\s]\s*([\d\s,\-]+)(?:절)?)?$', raw_verse)
    
    book_key = ''
    chap_num = 0
    verse_str = ''

    if m:
        book_key = m.group(1).strip()
        chap_num = int(m.group(2))
        verse_str = m.group(3).strip() if m.group(3) else ''
    elif current_book_hint:
        # 책 이름 없이 장:절만 있는 경우 (예: "15:5,6")
        m2 = re.match(r'^(\d+)(?:\s*(?:장|편))?(?:\s*[:,\s]\s*([\d\s,\-]+)(?:절)?)?$', raw_verse)
        if m2:
            book_key = current_book_hint
            chap_num = int(m2.group(1))
            verse_str = m2.group(2).strip() if m2.group(2) else ''

    if not book_key or book_key.lower() not in ABBREV_MAP:
        return None

    meta = ABBREV_MAP[book_key.lower()]
    target_book = None
    for b in bible_data:
        if b['book'].lower() == meta['eng'].lower():
            target_book = b
            break
    if not target_book:
        return None

    target_chap = None
    for c in target_book['chapters']:
        if c['chapter'] == chap_num:
            target_chap = c
            break
    if not target_chap:
        return None

    # 구절 번호 리스트 추출
    target_verses = []
    if not verse_str:
        # 장 전체는 최대 5절
        limit = min(len(target_chap['verses']), 5)
        target_verses = list(range(1, limit + 1))
    else:
        parts = [p.strip() for p in verse_str.split(',') if p.strip()]
        for p in parts:
            if '-' in p:
                sub = p.split('-')
                if len(sub) == 2 and sub[0].strip().isdigit() and sub[1].strip().isdigit():
                    s, e = int(sub[0]), int(sub[1])
                    if s <= e:
                        target_verses.extend(range(s, e + 1))
            elif p.isdigit():
                target_verses.append(int(p))

    matched = [v for v in target_chap['verses'] if v['verse'] in target_verses]
    if not matched:
        return None

    if len(matched) == 1:
        combined = matched[0]['text'].strip()
    else:
        combined = "\n".join([f"{v['verse']}. {v['text'].strip()}" for v in matched])

    if verse_str:
        formatted = f"{meta['kor']} {chap_num}장 {verse_str}절"
    else:
        formatted = f"{meta['kor']} {chap_num}장"

    return {
        "formattedReference": formatted,
        "combinedText": combined
    }

def parse_and_lookup_verse(raw_verse: str, bible_data: list, current_book_hint: str = None):
    raw_verse = raw_verse.strip()
    if not raw_verse:
        return None

    # 1. 단일 파싱 시도
    res = parse_single_verse(raw_verse, bible_data, current_book_hint)
    if res:
        return res

    # 2. 책 내에서 여러 장이 섞여 있는 경우 (예: "롬 3:19, 23, 6:23", "사 7:14, 9:6")
    m_head = re.match(r'^([가-힣0-9a-zA-Z\s]+?)\s*(\d+.*)$', raw_verse)
    if m_head:
        bk = m_head.group(1).strip()
        rest = m_head.group(2).strip()
        if bk.lower() in ABBREV_MAP:
            # 쉼표 기준으로 장 번호가 새로 시작하는 부분을 찾음
            # 예: "3:19, 23, 6:23" -> ["3:19, 23", "6:23"]
            parts = re.split(r',\s*(?=\d+\s*:)', rest)
            if len(parts) > 1:
                sub_results = []
                for p in parts:
                    sub_res = parse_single_verse(f"{bk} {p.strip()}", bible_data)
                    if sub_res:
                        sub_results.append(sub_res)
                if sub_results:
                    combined_refs = ", ".join([sr["formattedReference"] for sr in sub_results])
                    combined_texts = "\n\n".join([f"[{sr['formattedReference']}]\n{sr['combinedText']}" for sr in sub_results])
                    return {
                        "formattedReference": combined_refs,
                        "combinedText": combined_texts
                    }

    return None

def collect_all_verses():
    base_dir = 'src/data/doctrines'
    raw_verses = set()

    for root, dirs, files in os.walk(base_dir):
        for f in files:
            if f.endswith('.ts'):
                p = os.path.join(root, f)
                with open(p, 'r', encoding='utf-8') as fp:
                    content = fp.read()
                    # 1. proofTexts verse
                    for m in re.finditer(r'\"verse\":\s*\"([^\"]+)\"', content):
                        val = m.group(1).strip()
                        raw_verses.add(val)
                        # 혹시 콤마/세미콜론으로 여러 개 묶여 있는 경우
                        for sub in re.split(r'[,;]\s*(?=[가-힣])', val):
                            if sub.strip():
                                raw_verses.add(sub.strip())

                    # 2. 본문 괄호 구절 (예: (창 1:1; 행 17:28))
                    for m in re.finditer(r'\(([가-힣0-9\s:,\-\.\;]+)\)', content):
                        inner = m.group(1)
                        # 책 이름 약어가 포함되어 있는지 확인
                        if any(b in inner for b in ['창', '출', '레', '민', '신', '수', '삿', '룻', '삼상', '삼하', '왕상', '왕하', '대상', '대하', '스', '느', '에', '욥', '시', '잠', '전', '아', '사', '렘', '애', '겔', '단', '호', '욜', '암', '옵', '욘', '미', '나', '합', '습', '학', '슥', '말', '마', '막', '눅', '요', '행', '롬', '고전', '고후', '갈', '엡', '빌', '골', '살전', '살후', '딤전', '딤후', '딛', '몬', '히', '약', '벧전', '벧후', '요일', '요이', '요삼', '유', '계']):
                            for sub in re.split(r'[;]\s*', inner):
                                s = sub.strip()
                                if s:
                                    raw_verses.add(s)

    return sorted(list(raw_verses))

def main():
    print("Loading full Bible dataset...")
    raw_bible_path = 'scripts/raw_bible/bible_1961_krv.json'
    if not os.path.exists(raw_bible_path):
        raw_bible_path = 'src/data/bible/bible_1961_krv.json'
    with open(raw_bible_path, 'r', encoding='utf-8') as f:
        bible_data = json.load(f)

    print("Collecting doctrine verses...")
    all_raw = collect_all_verses()
    print(f"Total raw candidates found: {len(all_raw)}")

    result_map = {}
    matched_count = 0

    last_book = None
    for r in all_raw:
        res = parse_and_lookup_verse(r, bible_data, current_book_hint=last_book)
        if res:
            result_map[r] = res
            matched_count += 1
            # 힌트용 책 이름 갱신
            m = re.match(r'^([가-힣0-9a-zA-Z\s]+?)\s*\d+', r)
            if m:
                bk = m.group(1).strip()
                if bk.lower() in ABBREV_MAP:
                    last_book = bk

    out_path = 'src/data/bible/doctrine_proof_verses.json'
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(result_map, f, ensure_ascii=False, indent=2)

    stat = os.stat(out_path)
    print(f"Successfully generated {out_path}!")
    print(f"Mapped verses: {matched_count} / {len(all_raw)}")
    print(f"Output file size: {stat.st_size / 1024:.2f} KB (Originally ~6400 KB)")

if __name__ == '__main__':
    main()
