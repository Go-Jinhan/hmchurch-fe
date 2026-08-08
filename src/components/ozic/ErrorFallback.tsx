import { ArrowUpRight, Cpu } from "lucide-react";
import { GEMINI_NOTEBOOKS_DATA } from "@/lib/geminiNotebooksData";

/**
 * OZic 답변 생성이 실패했을 때 답변 말풍선 안에 보여 주는 대체 화면.
 * 빨간 에러 문구 대신, 답변이 가능해질 때까지 Gemini Notebook 6종으로
 * 계속 질문할 수 있도록 안내한다.
 */
export default function ErrorFallback() {
  return (
    <div className="mt-1 flex flex-col gap-3">
      <p className="text-[13px] leading-relaxed text-brand-navy-light/85 dark:text-brand-grey/85">
        지금은 요청이 불가합니다. 답변이 가능한 시점까지, 아래 Gemini Notebook에서 계속 질문해 보세요.
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {GEMINI_NOTEBOOKS_DATA.map((notebook) => (
          <a
            key={notebook.id}
            href={notebook.url}
            target="_blank"
            rel="noopener noreferrer"
            data-glass
            style={{ "--glass-glow-rgb": "59, 130, 246" } as React.CSSProperties}
            className="group flex items-center gap-2.5 overflow-hidden rounded-xl border border-blue-400/40 bg-gradient-to-r from-blue-500/10 via-brand-gold/5 to-transparent px-3 py-2.5 backdrop-blur-md transition-all hover:border-blue-400/70 hover:from-blue-500/15 dark:border-blue-400/30 dark:from-blue-500/10"
          >
            <span className="shrink-0 rounded-lg bg-blue-500/10 p-1.5 shadow-inner transition-colors group-hover:bg-blue-500/20">
              <Cpu className="h-4 w-4 text-blue-600 dark:text-blue-300" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-bold text-brand-navy dark:text-brand-beige">
                {notebook.title}
              </span>
              <span className="block truncate text-[10px] text-brand-navy-light/70 dark:text-brand-grey/70">
                {notebook.category}
              </span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-brand-gold-dark opacity-60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 dark:text-brand-gold" />
          </a>
        ))}
      </div>
    </div>
  );
}
