"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  starterPack, addItem, setStatus, removeItem, progress, isPackState,
  MAX_ITEM_CHARS, type PackState, type PackStatus,
} from "@/lib/learn/pack";
import { getBrowserStore, loadState, saveState, resetState, STORAGE_KEYS } from "@/lib/learn/storage";
import SavedNote from "./SavedNote";

const KEY = STORAGE_KEYS.pack;

const OPTIONS: { value: PackStatus; label: string; on: string; print: string }[] = [
  { value: "packed", label: "Packed", on: "bg-emerald-600 text-white border-emerald-600", print: "☑ Packed" },
  { value: "needed", label: "Still needed", on: "bg-amber-500 text-white border-amber-500", print: "☐ Still needed" },
  { value: "na", label: "Not relevant", on: "bg-gray-500 text-white border-gray-500", print: "— Not relevant" },
];

function newId() {
  return `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function PackYourBag() {
  const [state, setState] = useState<PackState>(starterPack);
  const [hydrated, setHydrated] = useState(false);
  const [canSave, setCanSave] = useState(false);
  const [resumed, setResumed] = useState(false);
  const [draft, setDraft] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const store = getBrowserStore();
    const saved = loadState(store, KEY, isPackState);
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from browser storage */
    setCanSave(Boolean(store));
    if (saved) { setState(saved); setResumed(true); }
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (hydrated) saveState(getBrowserStore(), KEY, state);
  }, [state, hydrated]);

  const { packed, total, percent } = progress(state);

  function add(e: React.FormEvent) {
    e.preventDefault();
    const next = addItem(state, draft, newId());
    if (next === state) {
      setNotice(draft.trim() ? "That item is already on your list (or the list is full)." : "Type an item name first.");
      return;
    }
    setState(next);
    setDraft("");
    setNotice(`Added “${next.items[next.items.length - 1].label}”.`);
  }

  function reset() {
    if (!window.confirm("Reset your packing list? This clears only this checklist's saved progress.")) return;
    resetState(getBrowserStore(), KEY);
    setState(starterPack());
    setResumed(false);
    setNotice("List reset to the starter items.");
  }

  function printList() {
    const cleanup = () => document.body.classList.remove("print-pack");
    document.body.classList.add("print-pack");
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1000); // fallback for browsers that don't fire afterprint
  }

  return (
    <div>
      <p className="text-gray-600 text-sm mb-4">
        Starter items come from the{" "}
        <Link href="/posts/traveling-with-a-newborn" className="text-violet-700 underline underline-offset-2">Traveling with a Newborn</Link>{" "}
        checklists. Mark each one, add your own, and print the list when you&apos;re done.
      </p>

      <div id="pack-print" className="rounded-2xl bg-white">
        <h4 className="hidden print:block text-xl font-black mb-2">My packing list — Femi9 Power</h4>

        <div className="mb-4">
          <div className="flex justify-between text-sm font-semibold text-gray-800 mb-1.5">
            <span id="pack-progress-label">Packed {packed} of {total} on your list</span>
            <span>{percent}%</span>
          </div>
          <div
            role="progressbar"
            aria-labelledby="pack-progress-label"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={packed}
            className="h-2.5 rounded-full bg-gray-100 overflow-hidden print:hidden"
          >
            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all" style={{ width: `${percent}%` }} />
          </div>
          {resumed && <p className="text-xs text-gray-500 mt-1.5 print:hidden">Picked up where you left off.</p>}
        </div>

        <ul className="divide-y divide-gray-100 border border-gray-100 rounded-xl">
          {state.items.map((item) => {
            const current = OPTIONS.find((o) => o.value === item.status)!;
            return (
              <li key={item.id} className="px-3 sm:px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 break-inside-avoid">
                <span className={`flex-1 text-sm font-medium ${item.status === "na" ? "text-gray-400 line-through" : "text-gray-900"}`}>
                  {item.label}
                  {item.custom && <span className="ml-2 text-[10px] uppercase tracking-wider text-violet-500 print:hidden">yours</span>}
                </span>
                <span className="hidden print:inline text-sm">{current.print}</span>
                <div role="group" aria-label={`Status for ${item.label}`} className="flex flex-wrap gap-1.5 print:hidden">
                  {OPTIONS.map((o) => {
                    const on = item.status === o.value;
                    return (
                      <button
                        key={o.value}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setState((s) => setStatus(s, item.id, o.value))}
                        className={`rounded-full border px-3 py-1.5 min-h-9 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 ${
                          on ? o.on : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        {o.label}
                      </button>
                    );
                  })}
                  {item.custom && (
                    <button
                      type="button"
                      onClick={() => { setState((s) => removeItem(s, item.id)); setNotice(`Removed “${item.label}”.`); }}
                      aria-label={`Remove ${item.label}`}
                      className="rounded-full border border-transparent px-2.5 py-1.5 min-h-9 text-xs font-semibold text-rose-600 hover:bg-rose-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="hidden print:block text-xs mt-3">
          An organization aid only. It doesn&apos;t confirm medical or travel readiness.
        </p>
      </div>

      <form onSubmit={add} className="mt-5 flex flex-col sm:flex-row gap-2 print:hidden">
        <label htmlFor="pack-new-item" className="sr-only">Add your own item</label>
        <input
          id="pack-new-item"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={MAX_ITEM_CHARS}
          placeholder="Add your own item, e.g. Favorite toy"
          autoComplete="off"
          className="flex-1 rounded-full border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-200"
        />
        <button type="submit" className="btn-primary">Add item</button>
      </form>
      <p className="text-xs text-gray-500 mt-1.5 print:hidden">Item names only. Please don&apos;t enter names, contact details, or medical information.</p>
      <p role="status" className="text-sm text-gray-700 mt-2 min-h-5 print:hidden">{notice}</p>

      <div className="mt-3 flex flex-wrap gap-2 print:hidden">
        <button type="button" onClick={printList} className="btn-secondary">🖨️ Print my list</button>
        <button type="button" onClick={reset} className="btn-secondary">Reset list</button>
      </div>

      <p className="mt-4 text-xs text-gray-500 print:hidden">
        This is a tool for getting organized. It isn&apos;t a guarantee that you&apos;re ready to travel and isn&apos;t medical
        advice. Check airline rules and talk to your healthcare provider about anything health-related.
      </p>
      <SavedNote canSave={canSave} />
    </div>
  );
}
