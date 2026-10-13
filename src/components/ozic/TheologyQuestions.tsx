"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  INITIAL_THEOLOGY_QUESTIONS,
  THEOLOGY_QUESTIONS,
} from "@/data/ozic/theologyQuestions";

const ROTATION_MS = 8000;
const QUESTION_LABELS = new Map(THEOLOGY_QUESTIONS.map(({ question, label }) => [question as string, label]));

function shuffledQuestions() {
  const questions = THEOLOGY_QUESTIONS.map(({ question }) => question);
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
  return questions;
}

export default function TheologyQuestions({ onSelect }: { onSelect: (question: string) => void }) {
  const [questions, setQuestions] = useState<string[]>(INITIAL_THEOLOGY_QUESTIONS);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduceMotion = useReducedMotion();
  const deck = useRef<string[]>([]);
  const slot = useRef(0);
  const interacting = useRef(false);

  useEffect(() => {
    // 첫 방문에도 섞되 서버와 hydration은 같은 목록으로 시작한다.
    const timer = window.setTimeout(() => {
      deck.current = shuffledQuestions();
      const initial = deck.current.splice(0, 6);
      if (!interacting.current) setQuestions(initial);
    }, 0);
    const onVisibilityChange = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    onVisibilityChange();
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (hovered || focused || hidden || reduceMotion) return;

    const timer = window.setInterval(() => {
      if (interacting.current || document.hidden) return;
      // 현재 표시 중인 질문을 제외하고, 후보를 모두 소진한 뒤 다시 섞는다.
      if (deck.current.length === 0) deck.current = shuffledQuestions();
      let next = deck.current.shift();
      while (next && questions.includes(next)) next = deck.current.shift();
      if (!next) return;
      const replacement = next;
      const index = slot.current;
      slot.current = (index + 1) % questions.length;
      setQuestions((current) => current.map((question, i) => i === index ? replacement : question));
    }, ROTATION_MS);

    return () => window.clearInterval(timer);
  }, [hovered, focused, hidden, reduceMotion, questions]);

  return (
    <section
      aria-label="신앙에 관한 질문"
      className="w-full max-w-xl"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          interacting.current = true;
          setHovered(true);
        }
      }}
      onPointerLeave={() => { interacting.current = false; setHovered(false); }}
      onPointerDown={() => { interacting.current = true; }}
      onPointerUp={() => { interacting.current = false; }}
      onPointerCancel={() => { interacting.current = false; }}
      onFocusCapture={(event) => {
        const isQuestion = (event.target as HTMLElement).matches("button[title]");
        interacting.current = isQuestion;
        setFocused(isQuestion);
      }}
      onBlurCapture={(event) => {
        if (!(event.relatedTarget instanceof HTMLElement) || !event.relatedTarget.matches("button[title]")) {
          interacting.current = false;
          setFocused(false);
        }
      }}
    >
      {/* 두 질문씩 세 줄을 유지하되, 문장 길이에 따라 폭과 중심이 자연스럽게 달라진다. */}
      <LayoutGroup>
        <div className="flex h-[180px] flex-col justify-center px-1 sm:h-[144px]">
          {[0, 2, 4].map((start) => (
            <div
              key={start}
              className="relative flex h-1/3 items-center justify-center gap-2"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {questions.slice(start, start + 2).map((question, index) => (
                  <motion.button
                    key={question}
                    layout={reduceMotion ? false : "position"}
                    type="button"
                    title={question}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
                    transition={{
                      layout: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: reduceMotion ? 0 : 0.3 },
                      scale: { duration: reduceMotion ? 0 : 0.45 },
                      y: { duration: reduceMotion ? 0 : 0.45 },
                    }}
                    onClick={() => onSelect(question)}
                    className={`block min-w-0 max-w-[calc(50%-4px)] shrink-0 cursor-pointer text-balance break-keep rounded-full border border-brand-gold/35 bg-white/50 px-3 py-1.5 text-[11px] font-medium leading-4 text-brand-navy-light transition-colors hover:border-brand-gold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold sm:text-xs dark:bg-[#3A281C]/45 dark:text-brand-grey dark:hover:bg-[#3A281C] ${index === (start / 2) % 2 ? "mt-2" : "mb-1"}`}
                  >
                    {QUESTION_LABELS.get(question) ?? question}
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </LayoutGroup>
    </section>
  );
}
