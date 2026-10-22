"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  ALL_QUESTION_LABELS,
  INITIAL_THEOLOGY_QUESTIONS,
  getQuestionsByAgeTier,
} from "@/data/ozic/theologyQuestions";
import type { AgeTierId } from "@/lib/ozicAgeTiers";

const ROTATION_MS = 4500;
const DESKTOP_QUERY = "(min-width: 1280px)";

function shuffledQuestions(tier?: AgeTierId) {
  const pool = getQuestionsByAgeTier(tier);
  const questions = pool.map(({ question }) => question);
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
  return questions;
}

interface TheologyQuestionsProps {
  onSelect: (question: string) => void;
  ageTier?: AgeTierId;
}

export default function TheologyQuestions({ onSelect, ageTier = "general" }: TheologyQuestionsProps) {
  const [selection, setSelection] = useState({
    questions: INITIAL_THEOLOGY_QUESTIONS as string[],
    deck: getQuestionsByAgeTier("general")
      .map(({ question }) => question as string)
      .filter(
        (question) =>
          !INITIAL_THEOLOGY_QUESTIONS.includes(
            question as (typeof INITIAL_THEOLOGY_QUESTIONS)[number]
          )
      ),
    slot: 0,
  });
  const { questions } = selection;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduceMotion = useReducedMotion();
  const interacting = useRef(false);
  const cloudRef = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState<Record<string, { left: number; top: number }>>({});
  const isFirstMount = useRef(true);

  useLayoutEffect(() => {
    const cloud = cloudRef.current;
    if (!cloud) return;
    const arrange = () => {
      const available = cloud.clientWidth - 24;
      const rows: { question: string; width: number }[][] = [[]];
      let used = 0;
      for (const question of questions) {
        const button = [...cloud.querySelectorAll<HTMLButtonElement>("button")]
          .find((element) => element.title === question);
        if (!button) continue;
        const width = button.offsetWidth;
        if (used && used + 14 + width > available) {
          rows.push([]);
          used = 0;
        }
        rows[rows.length - 1].push({ question, width });
        used += (used ? 14 : 0) + width;
      }
      const rowStep = rows.length <= 3 ? 50 : 42;
      const stagger = rows.length <= 3 ? 7 : 3;
      const top = (cloud.clientHeight - ((rows.length - 1) * rowStep + 30)) / 2;
      const next: Record<string, { left: number; top: number }> = {};
      rows.forEach((row, rowIndex) => {
        const width = row.reduce((sum, item) => sum + item.width, 0) + (row.length - 1) * 14;
        const slack = (cloud.clientWidth - width) / 2 - 8;
        const drift = [0.55, -0.7, 0.3, -0.35, 0.65, -0.15][rowIndex % 6];
        let left = (cloud.clientWidth - width) / 2 + Math.min(40, Math.max(0, slack)) * drift;
        row.forEach((item, index) => {
          next[item.question] = { left, top: top + rowIndex * rowStep + ((index + rowIndex) % 3 - 1) * stagger };
          left += item.width + 14;
        });
      });
      setPositions(next);
    };
    arrange();
    const observer = new ResizeObserver(arrange);
    observer.observe(cloud);
    let active = true;
    void document.fonts.ready.then(() => { if (active) arrange(); });
    return () => { active = false; observer.disconnect(); };
  }, [questions]);

  // ageTier 변경 또는 마운트 시 질문 덱 재설정
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const count = desktop.matches ? 9 : 6;
    const deck = shuffledQuestions(ageTier);

    // 첫 마운트일 때는 hydration mismatch 방지를 위해 비동기 타이머로 섞고,
    // 이후 ageTier가 변경되었을 때는 즉시 새 연령대의 질문들로 반영한다.
    if (isFirstMount.current) {
      isFirstMount.current = false;
      const timer = window.setTimeout(() => {
        if (!interacting.current) {
          setSelection({ questions: deck.slice(0, count), deck: deck.slice(count), slot: 0 });
        }
      }, 0);
      return () => window.clearTimeout(timer);
    } else {
      setSelection({ questions: deck.slice(0, count), deck: deck.slice(count), slot: 0 });
    }
  }, [ageTier]);

  // 뷰포트 크기 변경 및 탭 가시성 전환 대응
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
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
        const fullPool = getQuestionsByAgeTier(ageTier).map(({ question }) => question);
        const candidates = [...new Set([...current.deck, ...fullPool])]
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
      desktop.removeEventListener("change", onViewportChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [ageTier]);

  // 4.5초 주기 질문 회전
  useEffect(() => {
    if (hovered || focused || hidden || reduceMotion) return;

    const timer = window.setInterval(() => {
      if (interacting.current || document.hidden) return;
      const fallback = shuffledQuestions(ageTier);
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
  }, [hovered, focused, hidden, reduceMotion, questions, ageTier]);

  return (
    <section
      aria-label="신앙에 관한 질문"
      className="w-full max-w-[540px] xl:max-w-[720px]"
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
      {/* 실제 버튼 너비로 묶고 중심에서 조금씩 어긋나게 배치한다. */}
      <LayoutGroup>
        <div ref={cloudRef} className="relative h-[252px] sm:h-[176px] xl:h-[184px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {questions.map((question) => (
              <motion.button
                key={question}
                layout={reduceMotion ? false : "position"}
                style={positions[question] ?? { left: 0, top: 0, visibility: "hidden" }}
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
                onClick={() => onSelect(ALL_QUESTION_LABELS.get(question) ?? question)}
                className="absolute block max-w-full cursor-pointer whitespace-nowrap rounded-full border border-brand-gold/35 bg-white/50 px-3 py-1.5 text-[11px] font-medium leading-4 text-brand-navy-light transition-colors hover:border-brand-gold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold sm:text-xs dark:bg-[#3A281C]/45 dark:text-brand-grey dark:hover:bg-[#3A281C]"
              >
                {ALL_QUESTION_LABELS.get(question) ?? question}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </LayoutGroup>
    </section>
  );
}
