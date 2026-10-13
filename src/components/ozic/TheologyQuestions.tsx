"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  INITIAL_THEOLOGY_QUESTIONS,
  THEOLOGY_QUESTIONS,
} from "@/data/ozic/theologyQuestions";

const ROTATION_MS = 4500;
const DESKTOP_QUERY = "(min-width: 1024px)";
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
  const [selection, setSelection] = useState({
    questions: INITIAL_THEOLOGY_QUESTIONS as string[],
    deck: THEOLOGY_QUESTIONS.map(({ question }) => question as string)
      .filter((question) => !INITIAL_THEOLOGY_QUESTIONS.includes(question as typeof INITIAL_THEOLOGY_QUESTIONS[number])),
    slot: 0,
  });
  const { questions } = selection;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduceMotion = useReducedMotion();
  const interacting = useRef(false);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    // 서버와 hydration은 6개로 시작하고 화면 너비에 맞춰 한 번 섞는다.
    const timer = window.setTimeout(() => {
      const deck = shuffledQuestions();
      const count = desktop.matches ? 9 : 6;
      if (!interacting.current) {
        setSelection({ questions: deck.slice(0, count), deck: deck.slice(count), slot: 0 });
      }
    }, 0);
    const onViewportChange = () => {
      const count = desktop.matches ? 9 : 6;
      setSelection((current) => {
        if (current.questions.length === count) return current;
        if (count < current.questions.length) {
          return {
            questions: current.questions.slice(0, count),
            deck: [...current.questions.slice(count), ...current.deck],
            slot: current.slot % count,
          };
        }
        const candidates = [...new Set([...current.deck, ...THEOLOGY_QUESTIONS.map(({ question }) => question)])]
          .filter((question) => !current.questions.includes(question));
        const needed = count - current.questions.length;
        return {
          questions: [...current.questions, ...candidates.slice(0, needed)],
          deck: candidates.slice(needed),
          slot: current.slot,
        };
      });
    };
    desktop.addEventListener("change", onViewportChange);
    const onVisibilityChange = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    onVisibilityChange();
    return () => {
      window.clearTimeout(timer);
      desktop.removeEventListener("change", onViewportChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (hovered || focused || hidden || reduceMotion) return;

    const timer = window.setInterval(() => {
      if (interacting.current || document.hidden) return;
      const fallback = shuffledQuestions();
      setSelection((current) => {
        const candidates = (current.deck.length ? current.deck : fallback)
          .filter((question) => !current.questions.includes(question));
        const [next, ...deck] = candidates;
        if (!next) return current;
        return {
          questions: current.questions.map((question, index) => index === current.slot ? next : question),
          deck,
          slot: (current.slot + 1) % current.questions.length,
        };
      });
    }, ROTATION_MS);

    return () => window.clearInterval(timer);
  }, [hovered, focused, hidden, reduceMotion, questions]);

  return (
    <section
      aria-label="신앙에 관한 질문"
      className="w-full max-w-md lg:max-w-6xl"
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
      {/* 모바일은 한 줄짜리 질문을 좌우로 엇갈리고, 데스크톱은 세 열로 확장한다. */}
      <LayoutGroup>
        <div className="relative grid h-[252px] grid-cols-1 grid-rows-6 items-center gap-y-2 px-2 lg:h-[144px] lg:grid-cols-3 lg:grid-rows-3 lg:gap-x-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {questions.map((question, index) => (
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
                className={`block max-w-full cursor-pointer whitespace-nowrap rounded-full border border-brand-gold/35 bg-white/50 px-3 py-1.5 text-[11px] font-medium leading-4 text-brand-navy-light transition-colors hover:border-brand-gold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold sm:text-xs dark:bg-[#3A281C]/45 dark:text-brand-grey dark:hover:bg-[#3A281C] ${index % 2 === 0 ? "justify-self-start" : "justify-self-end"} lg:justify-self-center ${index % 3 === 1 ? "lg:mt-2" : ""}`}
              >
                {QUESTION_LABELS.get(question) ?? question}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </LayoutGroup>
    </section>
  );
}
