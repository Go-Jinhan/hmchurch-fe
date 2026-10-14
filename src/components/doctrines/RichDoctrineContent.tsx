'use client';

import React from 'react';
import ProofTextBadge from './ProofTextBadge';

interface Props {
  content: string;
  className?: string;
}

// 성경 구절 괄호 정규식
// 예: (창 1:1), (창1:1; 행17:28; 잠16:4), (롬 11:36), (고전 10:31)
const BIBLE_PAREN_REGEX = /\(([가-힣0-9a-zA-Z\s:,;\-\.]+)\)/g;

// 유효한 성경 책 약어가 들어있는지 검사하는 간단한 패턴
const BIBLE_BOOK_HINT = /(창|출|레|민|신|수|삿|룻|삼상|삼하|왕상|왕하|대상|대하|스|느|에|욥|시|잠|전|아|사|렘|애|겔|단|호|욜|암|옵|욘|미|나|합|습|학|슥|말|마|막|눅|요|행|롬|고전|고후|갈|엡|빌|골|살전|살후|딤전|딤후|딛|몬|히|약|벧전|벧후|요일|요이|요삼|유|계|창세|출애|레위|민수|신명|여호|사사|마태|마가|누가|요한|사도|로마|갈라|에베|빌립|골로|히브|야고)/;

export default function RichDoctrineContent({ content, className = '' }: Props) {
  if (!content) return null;

  // 괄호로 split하면서 매칭된 부분들을 분리
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  const matches = Array.from(content.matchAll(BIBLE_PAREN_REGEX));

  if (matches.length === 0) {
    return <span className={className}>{content}</span>;
  }

  matches.forEach((m, idx) => {
    const fullMatch = m[0]; // "(창 1:1; 행 17:28)"
    const inner = m[1].trim(); // "창 1:1; 행 17:28"
    const matchStart = m.index ?? 0;

    // 앞부분 일반 텍스트
    if (matchStart > lastIndex) {
      parts.push(content.substring(lastIndex, matchStart));
    }

    // 괄호 내용물이 성경 구절 힌트를 가지고 있고 숫자(장:절)를 포함하는지 확인
    if (BIBLE_BOOK_HINT.test(inner) && /\d+/.test(inner)) {
      // 세미콜론이나 콤마로 나뉘어진 복수 구절 분리
      // 예: "창1:1; 행17:28; 잠16:4"
      const verses = inner.split(/;|\//).map((v) => v.trim()).filter((v) => v);

      parts.push(
        <span key={`group-${idx}`} className="inline-flex flex-wrap items-center gap-1 mx-1 align-baseline">
          <span className="text-gray-400 text-xs">(</span>
          {verses.map((verse, vIdx) => (
            <React.Fragment key={vIdx}>
              <ProofTextBadge verse={verse} />
              {vIdx < verses.length - 1 && <span className="text-gray-400 text-xs">;</span>}
            </React.Fragment>
          ))}
          <span className="text-gray-400 text-xs">)</span>
        </span>
      );
    } else {
      // 성경 구절이 아니면 원래 괄호 텍스트 유지
      parts.push(fullMatch);
    }

    lastIndex = matchStart + fullMatch.length;
  });

  // 뒷부분 잔여 텍스트
  if (lastIndex < content.length) {
    parts.push(content.substring(lastIndex));
  }

  return <span className={className}>{parts}</span>;
}
