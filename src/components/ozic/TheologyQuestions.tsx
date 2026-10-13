"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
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
  const [paused, setPaused] = useState(false);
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
    if (paused || hovered || focused || hidden || reduceMotion) return;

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
  }, [paused, hovered, focused, hidden, reduceMotion, questions]);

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
      {/* 질문 길이가 바뀌어도 제목과 입력창이 움직이지 않도록 높이를 확보한다. */}
      <div className="flex h-[252px] flex-wrap content-center items-center justify-center gap-x-2 gap-y-2 px-1 sm:h-[160px]">
        {questions.map((question, index) => (
          <motion.div
            key={index}
            layout={reduceMotion ? false : "position"}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className={`max-w-full ${index % 3 === 1 ? "mt-2" : index % 3 === 2 ? "mb-1" : ""}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.button
                key={question}
                type="button"
                title={question}
                initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.35 }}
                onClick={() => onSelect(question)}
                className="block max-w-full cursor-pointer rounded-full border border-brand-gold/35 bg-white/50 px-3 py-1.5 text-[11px] font-medium leading-4 text-brand-navy-light transition-colors hover:border-brand-gold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold sm:text-xs dark:bg-[#3A281C]/45 dark:text-brand-grey dark:hover:bg-[#3A281C]"
              >
                {QUESTION_LABELS.get(question) ?? question}
              </motion.button>
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      {!reduceMotion && (
        <button
          type="button"
          aria-label={paused ? "질문 자동 전환 재개" : "질문 자동 전환 멈추기"}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          className="mx-auto mt-1 flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-[10px] text-brand-navy-light/70 hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-brand-gold dark:text-brand-grey/75 dark:hover:text-brand-grey"
        >
          {paused ? <Play size={10} aria-hidden="true" /> : <Pause size={10} aria-hidden="true" />}
          {paused ? "자동 전환 멈춤" : "질문 둘러보기"}
        </button>
      )}
    </section>
  );
}
