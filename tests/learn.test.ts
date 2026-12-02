import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { QUIZ_BANKS, ONE_MINUTE_QUIZ as bank } from "../lib/learn/questions.ts";
import { newQuiz, answerCurrent, goNext, score, isQuizState } from "../lib/learn/quiz.ts";
import { starterPack, addItem, setStatus, removeItem, progress, isPackState } from "../lib/learn/pack.ts";
import { loadState, saveState, resetState, STORAGE_KEYS, type KeyValueStore } from "../lib/learn/storage.ts";

class MemStore implements KeyValueStore {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}

test("question banks are well-formed", () => {
  const ids = new Set<string>();
  for (const b of QUIZ_BANKS) {
    assert.equal(b.questions.length, 5);
    assert.ok(b.contentVersion);
    for (const q of b.questions) {
      assert.ok(!ids.has(q.id), `duplicate id ${q.id}`);
      ids.add(q.id);
      assert.ok(q.choices.length >= 2 && q.correct >= 0 && q.correct < q.choices.length);
      assert.ok(q.explanation && q.sourceUrl.startsWith("/") && q.sourceLabel);
    }
  }
});

test("quiz: repeated answers never award extra points", () => {
  const q0 = bank.questions[0];
  let s = answerCurrent(newQuiz(bank), bank, q0.correct);
  s = answerCurrent(s, bank, q0.correct);
  s = answerCurrent(s, bank, (q0.correct + 1) % q0.choices.length); // can't change a locked answer
  assert.equal(score(s, bank), 1);
  assert.equal(s.answers[q0.id], q0.correct);
});

test("quiz: must answer before advancing; full run scores and finishes; replay starts clean", () => {
  let s = newQuiz(bank);
  assert.equal(goNext(s, bank).index, 0);
  bank.questions.forEach((q, i) => {
    s = answerCurrent(s, bank, i % 2 === 0 ? q.correct : (q.correct + 1) % q.choices.length);
    s = goNext(s, bank);
  });
  assert.equal(s.finished, true);
  assert.equal(score(s, bank), 3);
  assert.equal(answerCurrent(s, bank, 0), s); // finished quiz ignores input
  const replay = newQuiz(bank);
  assert.equal(score(replay, bank), 0);
  assert.equal(replay.finished, false);
});

test("quiz: saved state validation rejects stale or tampered data", () => {
  const valid = isQuizState(bank);
  assert.ok(valid(newQuiz(bank)));
  assert.ok(!valid({ ...newQuiz(bank), contentVersion: "old" }));
  assert.ok(!valid({ ...newQuiz(bank), index: 99 }));
  assert.ok(!valid({ ...newQuiz(bank), answers: { "not-a-question": 0 } }));
  assert.ok(!valid({ ...newQuiz(bank), answers: { [bank.questions[0].id]: 9 } }));
});

test("pack: progress counts only items on the visitor's list", () => {
  let s = starterPack();
  const [a, b, c] = s.items;
  s = setStatus(s, a.id, "packed");
  s = setStatus(s, b.id, "na");
  s = setStatus(s, c.id, "packed");
  assert.deepEqual(progress(s), { packed: 2, total: s.items.length - 1, percent: Math.round((2 / (s.items.length - 1)) * 100) });
  for (const i of s.items) s = setStatus(s, i.id, "na");
  assert.deepEqual(progress(s), { packed: 0, total: 0, percent: 0 });
});

test("pack: custom items are cleaned, de-duplicated, and removable; starter items can't be removed", () => {
  let s = starterPack();
  const n = s.items.length;
  s = addItem(s, "  Favorite   toy  ", "c1");
  assert.equal(s.items[n].label, "Favorite toy");
  assert.equal(addItem(s, "favorite TOY", "c2"), s);
  assert.equal(addItem(s, "   ", "c3"), s);
  assert.equal(addItem(s, "x".repeat(100), "c4").items[n + 1].label.length, 60);
  assert.equal(removeItem(s, s.items[0].id).items.length, n + 1);
  assert.equal(removeItem(s, "c1").items.length, n);
  assert.ok(isPackState(s));
  assert.ok(!isPackState({ items: [{ id: "a", label: "A", custom: true, status: "maybe" }] }));
});

test("storage: save/resume round-trip, corrupt data handled, reset keeps unrelated keys", () => {
  const store = new MemStore();
  store.setItem("traveling-newborn-checks", '{"x":true}'); // unrelated saved preference
  store.setItem("theme", "dark");
  const s = setStatus(starterPack(), "diapers", "packed");
  assert.ok(saveState(store, STORAGE_KEYS.pack, s));
  assert.deepEqual(loadState(store, STORAGE_KEYS.pack, isPackState), s);

  saveState(store, STORAGE_KEYS.oneMinute, newQuiz(bank));
  resetState(store, STORAGE_KEYS.pack);
  assert.equal(store.getItem(STORAGE_KEYS.pack), null);
  assert.ok(store.getItem(STORAGE_KEYS.oneMinute));
  assert.equal(store.getItem("traveling-newborn-checks"), '{"x":true}');
  assert.equal(store.getItem("theme"), "dark");

  store.setItem(STORAGE_KEYS.pack, "{not json");
  assert.equal(loadState(store, STORAGE_KEYS.pack, isPackState), null);
  store.setItem(STORAGE_KEYS.pack, JSON.stringify({ v: 999, data: s }));
  assert.equal(loadState(store, STORAGE_KEYS.pack, isPackState), null);
  assert.equal(store.getItem("theme"), "dark");
});

test("storage: unavailable or throwing storage never crashes", () => {
  const broken: KeyValueStore = {
    getItem() { throw new Error("SecurityError"); },
    setItem() { throw new Error("QuotaExceededError"); },
    removeItem() { throw new Error("SecurityError"); },
  };
  assert.equal(loadState(broken, STORAGE_KEYS.pack, isPackState), null);
  assert.equal(saveState(broken, STORAGE_KEYS.pack, {}), false);
  assert.doesNotThrow(() => resetState(broken, STORAGE_KEYS.pack));
  assert.equal(loadState(null, STORAGE_KEYS.pack, isPackState), null);
  assert.equal(saveState(null, STORAGE_KEYS.pack, {}), false);
});

test("activities make no network, model, or API calls and never clear all storage", () => {
  const files: string[] = [];
  const walk = (d: string) => readdirSync(d).forEach((f) => {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p); else files.push(p);
  });
  walk("app/learn");
  walk("lib/learn");
  for (const f of files) {
    const src = readFileSync(f, "utf8");
    assert.doesNotMatch(src, /\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|\/api\/|anthropic/i, f);
    assert.doesNotMatch(src, /localStorage\.clear|\.clear\(\)/, f);
  }
});
