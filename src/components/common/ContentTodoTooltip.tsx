"use client";

import { useState } from "react";

interface Props {
  content: string;
  positionClasses?: string;
}

export default function ContentTodoTooltip({ 
  content, 
  positionClasses = "top-4 right-4 md:top-8 md:right-8" 
}: Props) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`absolute z-20 flex items-start justify-end ${positionClasses}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative flex flex-col items-end">
        <button className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-gold/90 text-white dark:text-brand-navy flex items-center justify-center shadow-lg hover:bg-brand-gold hover:scale-105 transition-all duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
        
        {isHovered && (
          <div className="absolute top-14 right-0 w-64 md:w-80 bg-white dark:bg-[#3F2C20] border border-brand-gold/30 shadow-xl rounded-xl p-4 md:p-5 text-sm md:text-base text-brand-navy dark:text-brand-grey text-left z-20 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="font-bold mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-gold" />
              추가 예정 내용
            </div>
            <p className="whitespace-pre-wrap leading-relaxed opacity-90 text-sm">{content}</p>
          </div>
        )}
      </div>
    </div>
  );
}
