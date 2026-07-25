import { ArrowUpRight, NotebookPen } from "lucide-react";
import { GEMINI_NOTEBOOKS_DATA } from "@/lib/geminiNotebooksData";

/**
 * 답변 말미의 NotebookLM 유도 카드.
 * 후속 심화 질문을 노트북으로 넘겨 챗봇 토큰 비용을 절감하는 것이 목적이며,
 * 유도 문구는 정적 렌더링이라 LLM 출력 토큰이 들지 않는다.
 */
export default function NotebookCard({ notebookId }: { notebookId: string }) {
  const notebook = GEMINI_NOTEBOOKS_DATA.find((n) => n.id === notebookId);
  if (!notebook) return null;

  return (
    <a
      href={notebook.url}
      target="_blank"
      rel="noopener noreferrer"
      data-glass
      className="group flex items-center gap-3 rounded-2xl border-2 border-brand-gold/40 bg-gradient-to-r from-brand-gold/10 to-transparent px-4 py-3 backdrop-blur-md transition-all hover:border-brand-gold hover:from-brand-gold/20 dark:border-brand-gold/30 dark:from-brand-gold/10"
    >
      <div className="shrink-0 rounded-xl bg-brand-gold/15 p-2.5 transition-colors group-hover:bg-brand-gold/25">
        <NotebookPen className="h-5 w-5 text-brand-gold-dark dark:text-brand-gold" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/80">
          이 주제는 <strong className="text-brand-navy dark:text-brand-beige">{notebook.title}</strong>{" "}
          노트북이 더 깊이 다루고 있습니다. 이어지는 심화 질문은 Gemini Notebook에서 계속해 보세요.
        </p>
        <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-brand-gold-dark dark:text-brand-gold">
          {notebook.title} 노트북에서 이어서 질문하기
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}
