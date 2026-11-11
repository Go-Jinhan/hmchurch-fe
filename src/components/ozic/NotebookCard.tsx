import { ArrowUpRight, Cpu } from "lucide-react";
import { GEMINI_NOTEBOOKS_DATA } from "@/lib/geminiNotebooksData";

/**
 * 답변 말미의 NotebookLM 유도 카드.
 * 색상은 /pastor#notebook-lm 섹션(Gemini Notebook)의 블루+골드 톤을 그대로 가져와
 * "여기서 이어지는 서비스"라는 인상을 준다.
 * 유도 문구는 정적 렌더링이라 LLM 출력 토큰이 들지 않는다.
 */
export default function NotebookCard({
  notebookId,
  /** 여러 장을 함께 보여줄 때 — 안내 문구는 상위에서 한 번만 쓰므로 카드에서는 생략한다 */
  compact = false,
}: {
  notebookId: string;
  compact?: boolean;
}) {
  const notebook = GEMINI_NOTEBOOKS_DATA.find((n) => n.id === notebookId);
  if (!notebook) return null;

  return (
    <a
      href={notebook.url}
      target="_blank"
      rel="noopener noreferrer"
      data-glass
      style={{ "--glass-glow-rgb": "59, 130, 246" } as React.CSSProperties}
      className="group flex items-center gap-3 overflow-hidden rounded-2xl border-2 border-blue-400/40 bg-gradient-to-r from-blue-500/10 via-brand-gold/5 to-transparent px-4 py-3 backdrop-blur-md transition-all hover:border-blue-400/70 hover:from-blue-500/15 dark:border-blue-400/30 dark:from-blue-500/10"
    >
      <div className="shrink-0 rounded-xl bg-blue-500/10 p-2.5 shadow-inner transition-colors group-hover:bg-blue-500/20">
        <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-300" />
      </div>
      <div className="min-w-0 flex-1">
        <span className="mb-1 inline-flex items-center gap-1 text-[10px] md:text-[11.5px] font-black tracking-wider text-blue-600 dark:text-blue-300">
          Gemini Notebook
        </span>
        {compact ? (
          <p className="text-xs md:text-[14px] leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/80">
            <strong className="text-brand-navy dark:text-brand-beige">{notebook.title}</strong>
            {" — "}
            {notebook.desc}
          </p>
        ) : (
          <p className="text-xs md:text-[14px] leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/80">
            이 주제는 <strong className="text-brand-navy dark:text-brand-beige">{notebook.title}</strong>{" "}
            노트북이 더 깊이 다루고 있습니다. 이어지는 심화 질문은 Gemini Notebook에서 계속해 보세요.
          </p>
        )}
        <span className="mt-1 inline-flex items-center gap-1 text-xs md:text-[14px] font-bold text-brand-gold-dark dark:text-brand-gold">
          {notebook.title} 노트북에서 이어서 질문하기
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}
