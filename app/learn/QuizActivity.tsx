"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { QuizBank } from "@/lib/learn/questions";
import { newQuiz, answerCurrent, goNext, score, isQuizState, type QuizState } from "@/lib/learn/quiz";
import { getBrowserStore, loadState, saveState, resetState } from "@/lib/learn/storage";
import SavedNote from "./SavedNote";

type Props = { bank: QuizBank; storageKey: string; intro: string };

const LETTERS = ["A", "B", "C", "D", "E"];

export default function QuizActivity({ bank, storageKey, intro }: Props) {
  const [state, setState] = useState<QuizState>(() => newQuiz(bank));
  const [hydrated, setHydrated] = useState(false);
  const [canSave, setCanSave] = useState(false);
  const focusRef = useRef<HTMLElement | null>(null);
  const shouldFocus = useRef(false);

  // Resume saved progress after mount (storage is browser-only).
  useEffect(() => {
    const store = getBrowserStore();
    const saved = loadState(store, storageKey, isQuizState(bank));
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from browser storage */
    setCanSave(Boolean(store));
    if (saved) setState(saved);
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [bank, storageKey]);

  useEffect(() => {
    if (hydrated) saveState(getBrowserStore(), storageKey, state);
  }, [state, hydrated, storageKey]);

  useEffect(() => {
    if (shouldFocus.current) {
      focusRef.current?.focus();
      shouldFocus.current = false;
    }
  });

  const total = bank.questions.length;
  const q = bank.questions[state.index];
  const chosen = q ? state.answers[q.id] : undefined;
  const answered = chosen !== undefined;

  function choose(i: number) {
    shouldFocus.current = true;
    setState((s) => answerCurrent(s, bank, i));
  }
  function next() {
    shouldFocus.current = true;
    setState((s) => goNext(s, bank));
  }
  function replay() {
    resetState(getBrowserStore(), storageKey);
    shouldFocus.current = true;
    setState(newQuiz(bank));
  }

  if (state.finished) {
    const s = score(state, bank);
    return (
      <div>
        <h4
          ref={(el) => { focusRef.current = el; }}
          tabIndex={-1}
          className="text-xl font-black text-gray-900 mb-2 focus:outline-none"
        >
          You scored {s} out of {total}
        </h4>
        <p className="text-gray-600 text-sm mb-5">
          {s === total ? "Every answer right. Nicely done!" : "Each explanation links to the guide it came from, so you can read more."}
        </p>
        <button type="button" onClick={replay} className="btn-primary">
          Play again
        </button>
        <SavedNote canSave={canSave} />
      </div>
    );
  }

  return (
    <div>
      {state.index === 0 && !answered && <p className="text-gray-600 text-sm mb-4">{intro}</p>}
      <p className="text-xs font-bold tracking-widest uppercase text-violet-500 mb-2" aria-live="polite">
        Question {state.index + 1} of {total}
      </p>
      <fieldset>
        <legend className="w-full">
          <h4
            ref={(el) => { if (!answered) focusRef.current = el; }}
            tabIndex={-1}
            className="text-lg font-bold text-gray-900 mb-4 leading-snug focus:outline-none"
          >
            {q.prompt}
          </h4>
        </legend>
        <div className="grid gap-2.5">
          {q.choices.map((c, i) => {
            const isChosen = chosen === i;
            const isRight = answered && i === q.correct;
            const tone = !answered
              ? "border-gray-200 bg-white hover:border-violet-300 hover:bg-violet-50"
              : isRight
                ? "border-emerald-400 bg-emerald-50"
                : isChosen
                  ? "border-rose-300 bg-rose-50"
                  : "border-gray-100 bg-gray-50 text-gray-500";
            return (
              <button
                key={i}
                type="button"
                onClick={() => choose(i)}
                disabled={answered}
                aria-pressed={isChosen}
                className={`flex items-start gap-3 text-left rounded-xl border-2 px-4 py-3 min-h-12 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:cursor-default ${tone}`}
              >
                <span className="font-black text-violet-500 w-4 flex-shrink-0" aria-hidden>{LETTERS[i]}</span>
                <span className="flex-1">{c}</span>
                {isRight && <span className="font-bold text-emerald-700">✓<span className="sr-only"> correct answer</span></span>}
                {answered && isChosen && !isRight && <span className="font-bold text-rose-600">✗<span className="sr-only"> your answer</span></span>}
              </button>
            );
          })}
        </div>
      </fieldset>

      {answered && (
        <div
          ref={(el) => { focusRef.current = el; }}
          tabIndex={-1}
          role="status"
          className="mt-5 rounded-xl bg-violet-50 border border-violet-100 p-4 focus:outline-none"
        >
          <p className="font-bold text-gray-900 mb-1">{chosen === q.correct ? "Correct!" : "Not quite."}</p>
          <p className="text-sm text-gray-700 mb-2">{q.explanation}</p>
          <Link href={q.sourceUrl} className="text-sm font-semibold text-violet-700 underline underline-offset-2">
            Source: {q.sourceLabel}
          </Link>
          <div className="mt-4">
            <button type="button" onClick={next} className="btn-primary">
              {state.index === total - 1 ? "See my score" : "Next question"}
            </button>
          </div>
        </div>
      )}
      <SavedNote canSave={canSave} />
    </div>
  );
}
