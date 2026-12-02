// "Pack Your Bag" checklist logic: an organization aid, not a readiness check.

export type PackStatus = "packed" | "needed" | "na";

export interface PackItem {
  id: string;
  label: string;
  custom: boolean;
  status: PackStatus;
}

export interface PackState {
  items: PackItem[];
}

export const MAX_ITEM_CHARS = 60;
export const MAX_CUSTOM_ITEMS = 30;

// A small selection reused from the Traveling with a Newborn checklists.
const STARTER: [string, string][] = [
  ["diapers", "Diapers"],
  ["wipes", "Wipes"],
  ["change-of-clothes", "Change of clothes"],
  ["changing-pad", "Changing pad & extra wipes"],
  ["ziploc-bags", "Ziploc bags"],
  ["bib", "Bib"],
  ["sun-hat", "Sun hat"],
  ["birth-certificate", "Birth certificate"],
  ["gate-check-bags", "Gate-check bags"],
  ["pacifier-clips", "Pacifier clips"],
];

export function starterPack(): PackState {
  return { items: STARTER.map(([id, label]) => ({ id, label, custom: false, status: "needed" })) };
}

export function cleanLabel(raw: string): string {
  return raw.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().slice(0, MAX_ITEM_CHARS);
}

/** Adds a custom item; ignores blanks, duplicates (case-insensitive), and anything past the cap. */
export function addItem(state: PackState, raw: string, id: string): PackState {
  const label = cleanLabel(raw);
  if (!label) return state;
  if (state.items.some((i) => i.label.toLowerCase() === label.toLowerCase())) return state;
  if (state.items.filter((i) => i.custom).length >= MAX_CUSTOM_ITEMS) return state;
  return { items: [...state.items, { id, label, custom: true, status: "needed" }] };
}

export function setStatus(state: PackState, id: string, status: PackStatus): PackState {
  return { items: state.items.map((i) => (i.id === id ? { ...i, status } : i)) };
}

export function removeItem(state: PackState, id: string): PackState {
  return { items: state.items.filter((i) => !(i.id === id && i.custom)) };
}

/** Progress counts only items the visitor kept on their list (everything not marked "Not relevant"). */
export function progress(state: PackState) {
  const selected = state.items.filter((i) => i.status !== "na");
  const packed = selected.filter((i) => i.status === "packed").length;
  return { packed, total: selected.length, percent: selected.length ? Math.round((packed / selected.length) * 100) : 0 };
}

const STATUSES = new Set<string>(["packed", "needed", "na"]);

export function isPackState(x: unknown): x is PackState {
  const s = x as PackState;
  if (!s || !Array.isArray(s.items) || s.items.length > STARTER.length + MAX_CUSTOM_ITEMS) return false;
  const ids = new Set<string>();
  return s.items.every((i) => {
    const ok =
      i && typeof i.id === "string" && !ids.has(i.id) && typeof i.label === "string" &&
      i.label.length > 0 && i.label.length <= MAX_ITEM_CHARS && typeof i.custom === "boolean" && STATUSES.has(i.status);
    if (ok) ids.add(i.id);
    return ok;
  });
}
