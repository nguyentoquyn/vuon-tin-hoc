import type { ResourceCard } from "./resourceContract.ts";
import { CONTEST_FILTER } from "./contest.ts";

const filterKeys = ["q", "grade", "topic", "kind"] as const;
export type CatalogFilters = Record<(typeof filterKeys)[number], string> & { track?: typeof CONTEST_FILTER };
export const emptyFilters: CatalogFilters = { q: "", grade: "", topic: "", kind: "" };

export function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d");
}

export function filterSlug(value: string) {
  return normalize(value).trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function resolveLabel(value: string, options: readonly string[]) {
  if (!value) return "";
  const slug = filterSlug(value);
  return options.includes(value) ? value : (options.find((option) => filterSlug(option) === slug) ?? value);
}

export function readCatalogFilters(params: URLSearchParams, topics: readonly string[], kinds: readonly string[]): CatalogFilters {
  const filters: CatalogFilters = {
    q: params.get("q") ?? "",
    grade: params.get("grade")?.trim() ?? "",
    topic: resolveLabel(params.get("topic")?.trim() ?? "", topics),
    kind: resolveLabel(params.get("kind")?.trim() ?? "", kinds),
  };
  if (params.get("track") === CONTEST_FILTER) filters.track = CONTEST_FILTER;
  return filters;
}

export function writeCatalogFilters(params: URLSearchParams, filters: CatalogFilters) {
  for (const key of filterKeys) {
    const value = filters[key].trim();
    if (value) params.set(key, value);
    else params.delete(key);
  }
  if (filters.track) params.set("track", filters.track);
  else params.delete("track");
}

export function indexCatalog(items: readonly ResourceCard[]) {
  return items.map((item) => ({
    item,
    terms: normalize([
      item.title, item.summary, item.topic, ...item.keywords, item.kind,
      ...(item.contest ? ["hsg icpc", "học sinh giỏi", "lập trình thi đấu"] : []),
      ...item.grades.map((grade) => `lớp ${grade}`),
    ].join(" ")),
  }));
}

export function matchCatalog(
  index: ReturnType<typeof indexCatalog>,
  filters: CatalogFilters,
  saved?: ReadonlySet<string>,
) {
  const words = normalize(filters.q).trim().split(/\s+/).filter(Boolean);
  return index
    .filter(({ item, terms }) =>
      words.every((word) => terms.includes(word))
      && (!filters.grade || item.grades.some((grade) => filters.grade === "thpt" ? grade >= 10 && grade <= 12 : String(grade) === filters.grade))
      && (!filters.topic || item.topic === filters.topic)
      && (!filters.kind || item.kind === filters.kind)
      && (!filters.track || item.contest)
      && (!saved || saved.has(item.url))
    )
    .map(({ item }) => item);
}
