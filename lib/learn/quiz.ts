// Quiz state and scoring: ordinary application logic, no AI.
import type { QuizBank } from "./questions.ts";

export interface QuizState {
  contentVersion: string;
  index: number; // current question
  answers: Record<string, number>; // question id -> chosen index; first answer is final
  finished: boolean;
}

export function newQuiz(bank: QuizBank): QuizState {
  return { contentVersion: bank.contentVersion, index: 0, answers: {}, finished: false };
}

/** Records an answer to the current question. A question that already has an answer is never re-scored. */
export function answerCurrent(state: QuizState, bank: QuizBank, choice: number): QuizState {
  const q = bank.questions[state.index];
  if (!q || state.finished || q.id in state.answers) return state;
  if (!Number.isInteger(choice) || choice < 0 || choice >= q.choices.length) return state;
  return { ...state, answers: { ...state.answers, [q.id]: choice } };
}

export function goNext(state: QuizState, bank: QuizBank): QuizState {
  const q = bank.questions[state.index];
  if (!q || !(q.id in state.answers)) return state; // must answer first
  if (state.index >= bank.questions.length - 1) return { ...state, finished: true };
  return { ...state, index: state.index + 1 };
}

export function score(state: QuizState, bank: QuizBank): number {
  return bank.questions.reduce((n, q) => n + (state.answers[q.id] === q.correct ? 1 : 0), 0);
}

export function isQuizState(bank: QuizBank) {
  return (x: unknown): x is QuizState => {
    const s = x as QuizState;
    if (!s || typeof s !== "object" || s.contentVersion !== bank.contentVersion) return false;
    if (!Number.isInteger(s.index) || s.index < 0 || s.index >= bank.questions.length) return false;
    if (typeof s.finished !== "boolean" || !s.answers || typeof s.answers !== "object") return false;
    const ids = new Map(bank.questions.map((q) => [q.id, q.choices.length]));
    return Object.entries(s.answers).every(
      ([id, c]) => ids.has(id) && Number.isInteger(c) && c >= 0 && c < (ids.get(id) as number)
    );
  };
}
