import MessageBubble from "@/components/ozic/MessageBubble";
import type { OzicSource } from "@/lib/ozicApi";

/**
 * 실제 채팅에서 쓰는 MessageBubble/renderMarkdown을 그대로 재사용해
 * OZic 답변에서 나올 수 있는 마크다운 문법이 실제로 어떻게 렌더링되는지 보여주는 내부 확인용 페이지.
 * 공개 내비게이션에는 노출하지 않는다.
 */
export default function MarkdownPreviewPage() {
  return (
    <div className="w-full min-h-screen bg-brand-beige pt-28 pb-20 dark:bg-[#2A1B12]">
      <div className="mx-auto flex max-w-2xl flex-col gap-8 px-4">
        <div>
          <h1 className="text-xl font-extrabold text-brand-navy dark:text-brand-beige">
            마크다운 렌더링 예시
          </h1>
          <p className="mt-1 text-sm text-brand-navy-light/70 dark:text-brand-grey/70">
            OZic 답변 말풍선(MessageBubble)이 지원하는 마크다운 문법을 실제 컴포넌트로 렌더링합니다.
          </p>
        </div>

        <Section title="제목 (# ~ ####)">
          <MessageBubble role="model" content={HEADER_SAMPLE} />
        </Section>

        <Section title="강조 · 문단">
          <MessageBubble role="model" content={INLINE_SAMPLE} />
        </Section>

        <Section title="순서 없는 목록 / 순서 있는 목록">
          <MessageBubble role="model" content={LIST_SAMPLE} />
        </Section>

        <Section title="표 (좌/가운데/우 정렬)">
          <MessageBubble role="model" content={TABLE_SAMPLE} />
        </Section>

        <Section title="인용문 · 구분선">
          <MessageBubble role="model" content={QUOTE_SAMPLE} />
        </Section>

        <Section title="출처 인용 배지 · 링크 버튼">
          <MessageBubble role="model" content={CITATION_SAMPLE} sources={SAMPLE_SOURCES} />
        </Section>

        <Section title="종합 예시 (실제 답변과 유사한 구성)">
          <MessageBubble role="model" content={FULL_SAMPLE} sources={SAMPLE_SOURCES} />
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-xs font-bold uppercase tracking-wide text-brand-gold-dark dark:text-brand-gold">
        {title}
      </h2>
      {children}
    </section>
  );
}

const SAMPLE_SOURCES: OzicSource[] = [
  {
    title: "로마서 13장 강해 — 그리스도인과 국가 권세",
    source: "YOUTUBE",
    url: "https://www.youtube.com/watch?v=sample1",
    category: "신약",
    startTime: 120,
    endTime: null,
    similarity: 0.86,
  },
  {
    title: "웨스트민스터 신앙고백서 23장 해설",
    source: "NAVER_CAFE",
    url: "https://cafe.naver.com/hmchurch/sample2",
    category: "교리문답",
    startTime: null,
    endTime: null,
    similarity: 0.81,
  },
];

const HEADER_SAMPLE = `# 대제목 (h1)
## 중제목 (h2)
### 소제목 (h3)
#### 소소제목 (h4)`;

const INLINE_SAMPLE = `**OZic**은 신원균 목사님의 설교와 카페 자료를 근거로 답변합니다.

일반 문단은 **굵게** 표시된 핵심 단어와 함께 자연스럽게 이어집니다.`;

const LIST_SAMPLE = `- 성경론
- 신론
- 인간론
- 기독론

1. 원칙을 먼저 제시합니다
2. 예외 조건을 확인합니다
3. 조건이 모두 확인될 때만 예외를 적용합니다`;

const TABLE_SAMPLE = `| 구분 | 내용 | 비고 |
|:---|:---:|---:|
| 칭의 | 단번에 완성되는 신분의 변화<br/>하나님의 법정적 의롭다 칭하심 | 개혁주의 구원론 |
| 성화 | 점진적으로 이루어지는 거룩함의 성장<br/>성령의 인도하심에 따른 순종 | 평생 지속 |
| 영화 | 종말에 완성되는 최종 상태 | 재림 이후 |`;

const QUOTE_SAMPLE = `> "의인은 믿음으로 말미암아 살리라" (로마서 1:17)

인용문은 이렇게 왼쪽에 골드 라인과 함께 표시됩니다.

---

구분선 위아래로 문단이 분리됩니다.`;

const CITATION_SAMPLE = `그리스도인은 로마서 13장의 권세론에 근거해 국가 권위를 존중합니다 [1]. 이 원리는 웨스트민스터 신앙고백서에서도 동일하게 확인됩니다 [1, 2].

[더 알아보기](/pastor)`;

const FULL_SAMPLE = `### 그리스도인과 국가 권세

성경은 국가 권세를 하나님이 세우신 질서로 가르칩니다 [1].

- 권세는 하나님으로부터 나옵니다
- 그리스도인은 정당한 권세에 복종할 의무가 있습니다
- 다만 하나님의 명령과 충돌할 때는 하나님께 순종이 우선합니다

| 구분 | 원칙 | 근거 |
|:---|:---|:---:|
| 일반 원칙 | 권세에 복종 | [1] |
| 예외 | 신앙 양심과 충돌 시 | [2] |

> 권세는 두려움을 위한 것이 아니요 선을 행하는 자의 것입니다 (로마서 13:3)

더 깊은 내용은 목사님과 직접 상담하시길 권합니다.`;
