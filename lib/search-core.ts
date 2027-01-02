export type SearchKind = "evidence" | "solution" | "product" | "sector" | "territory";

export type SearchEntry = {
  id: string;
  title: string;
  description: string;
  href: string;
  kind: SearchKind;
  label: string;
  topic?: "gobierno" | "inversion" | "ia";
  date?: string;
  featured?: boolean;
  keywords: string[];
};

export type SearchFilters = {
  query?: string;
  kind?: SearchKind | "all";
  topic?: SearchEntry["topic"] | "all";
  limit?: number;
};

export function isPublicSearchPath(path: string) {
  return /^\/(?:[a-z0-9][a-z0-9./_-]*)?$/i.test(path)
    && !path.split("/").some((segment) => segment === "." || segment === "..")
    && !/^\/(?:admin|portal|api|buscar)(?:\/|$)/i.test(path);
}

const SEARCH_STOPWORDS = new Set([
  "con", "del", "desde", "distrital", "distritales", "el", "en", "gobierno", "gobiernos", "la", "las", "los", "municipalidad", "municipalidades", "para", "por", "provincial", "provinciales", "que", "regional", "regionales", "sin", "una", "uno", "unos", "unas"
]);

export function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .normalize("NFC")
    .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
    .trim();
}

function scoreEntry(entry: SearchEntry, query: string) {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return entry.featured ? 2 : 1;

  const tokens = normalizedQuery
    .split(" ")
    .filter((token) => token.length >= 2 && !SEARCH_STOPWORDS.has(token));
  const title = normalizeSearchText(entry.title);
  const description = normalizeSearchText(entry.description);
  const keywords = normalizeSearchText(entry.keywords.join(" "));
  const phraseMatch = title.includes(normalizedQuery) || keywords.includes(normalizedQuery) || description.includes(normalizedQuery);
  let score = 0;
  let matchedTokens = 0;

  if (title === normalizedQuery) score += 50;
  else if (title.startsWith(normalizedQuery)) score += 32;
  else if (title.includes(normalizedQuery)) score += 24;
  if (keywords.includes(normalizedQuery)) score += 15;
  if (description.includes(normalizedQuery)) score += 8;

  for (const token of tokens) {
    const tokenMatches = title.includes(token) || keywords.includes(token) || description.includes(token);
    if (tokenMatches) matchedTokens += 1;
    if (title.includes(token)) score += 7;
    if (keywords.includes(token)) score += 4;
    if (description.includes(token)) score += 2;
  }

  const minimumTokenMatches = tokens.length <= 2 ? tokens.length : Math.ceil(tokens.length * 0.6);
  if (!phraseMatch && matchedTokens < minimumTokenMatches) return 0;

  return score > 0 && entry.featured ? score + 2 : score;
}

export function searchEntries(entries: SearchEntry[], filters: SearchFilters) {
  const query = filters.query?.trim() ?? "";
  const kind = filters.kind ?? "all";
  const topic = filters.topic ?? "all";
  const limit = Math.max(1, Math.min(filters.limit ?? 40, 100));

  return entries
    .filter((entry) => kind === "all" || entry.kind === kind)
    .filter((entry) => topic === "all" || entry.topic === topic)
    .map((entry) => ({ entry, score: scoreEntry(entry, query) }))
    .filter(({ score }) => !query || score > 0)
    .sort((a, b) => b.score - a.score || Number(Boolean(b.entry.featured)) - Number(Boolean(a.entry.featured)) || +(new Date(b.entry.date ?? 0)) - +(new Date(a.entry.date ?? 0)) || a.entry.title.localeCompare(b.entry.title, "es"))
    .slice(0, limit)
    .map(({ entry }) => entry);
}
