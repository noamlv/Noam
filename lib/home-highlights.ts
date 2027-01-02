export type Highlight = {
  href: string;
  title: string;
  description: string;
  art: "territory" | "track" | "investment" | "municipality" | "publication";
  action?: string;
  date?: string;
  updated?: boolean;
  originalSpanish?: boolean;
};

const dayMs = 86_400_000;
const lima = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Lima" });
export function limaDay(now = new Date()) {
  return lima.format(now);
}

function validDay(date: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString().slice(0, 10) === date;
}

export function isRecent(date: string | undefined, today: string) {
  if (!date) return false;
  const age = (Date.parse(today) - Date.parse(date)) / dayMs;
  return age >= 0 && age < 14;
}

// Filter before serialization. Never infer publication from an observation period.
export function selectHighlights(entries: Highlight[], today: string) {
  const visible = entries
    .filter(({ date }) => date === undefined || (validDay(date) && date <= today))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const seen = new Set<string>();
  let archived = 0;
  return visible.filter(({ href, date }) => {
    if (seen.has(href)) return false;
    seen.add(href);
    if (!date || isRecent(date, today)) return true;
    return ++archived <= 2;
  });
}

// Newest first, otherwise a weekly selection starting on Monday in Peru.
export function firstHighlight(items: Highlight[], today: string) {
  if (!items.length || isRecent(items[0].date, today)) return 0;
  return Math.floor((Date.parse(today) / dayMs + 3) / 7) % items.length;
}
