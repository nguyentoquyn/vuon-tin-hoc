import type { ReactNode } from "react";
import type { ResourceCard } from "../lib/resourceContract";
import { filterSlug } from "../lib/catalogFilters";
import "./catalog-sketch.css";

// Margin drawings are decorative. Use the resource's own subject first,
// then its curriculum keywords. Keep the kind icon for unfamiliar topics.
const sketches: [RegExp, string, string][] = [
  [/sap-xep|quicksort|radix|mergesort|noi-bot/, "M2 24h50M9 20v-5m10 5V12m10 8V8m10 12V4m10 16V2", "M6 5h12l-3-3m3 3-3 3"],
  [/tim-kiem|nhi-phan-tren/, "M2 7h43v14H2zM12 7v14M23 7v14M34 7v14", "M44 19a8 8 0 1 0-.1.1L52 26"],
  [/do-thi|bfs|dfs|dijkstra|duong-di-ngan|thanh-phan-lien-thong|kruskal/, "M6 8l15 14 13-17 14 14M6 8l42 11", "M3 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M18 22a3 3 0 1 0 6 0a3 3 0 1 0-6 0M31 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0M45 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],
  [/cay|heap|trie/, "M26 4L12 14 4 24m8-10 8 10M26 4l14 10 8 10m-8-10-8 10", "M23 2h6v5h-6zM9 12h6v5H9zM37 12h6v5h-6z"],
  [/quy-hoach-dong|ma-tran|luoi|bang-hai/, "M6 2h40v24H6zM16 2v24M26 2v24M36 2v24M6 10h40M6 18h40", "M11 6h10v8h10v8h10l-3-3m3 3-3 3"],
  [/ngan-xep|stack|lifo/, "M3 3v22h25V3M3 18h25M3 11h25", "M16 7V2h28v12m-4-4 4 4 4-4"],
  [/vong-lap|lap-lai|de-quy|range|while/, "M42 20Q35 26 18 24C-4 22 1 4 17 4h16M12 14h28", "M28 1l6 3-6 4M44 7l6 7-6 7"],
  [/re-nhanh|dieu-kien|neu-thi|logic/, "M1 14h9m20 0h7V5h14M37 14v9h14", "M10 14l10-10 10 10-10 10zM47 2l4 3-4 3"],
  [/chuoi|xau|kmp|van-ban|mang-mot-chieu|danh-sach/, "M2 5h50v15H2zM12 5v15M22 5v15M32 5v15M42 5v15", "M13 23v3h18v-3M17 10v5m10-5v5"],
  [/du-lieu-quan-he|co-so-du-lieu|sql/, "M2 4h19v16H2zM2 10h19M9 10v10M33 8h19v16H33zM33 14h19M40 14v10", "M21 7h6v10h6"],
  [/html|css|web|python|ham|bien|lap-trinh/, "M16 5L4 14l12 9M38 5l12 9-12 9", "M30 2l-7 24"],
  [/thu-tu|trinh-tu|thuat-toan|xep-lenh/, "M2 9h10v10H2zM42 9h10v10H42zM12 14h8m12 0h7l-3-3m3 3-3 3", "M20 14l6-6 6 6-6 6z"],
];
const topics=sketches.map(([rule,a,b])=>[new RegExp("(?:^|-)(?:"+rule.source+")(?:-|$)"),a,b] as const);
export default function CatalogSketch({item,fallback}:{item:ResourceCard;fallback:ReactNode}) {
  const title=filterSlug(item.title);
  const subject=filterSlug([item.topic,...item.keywords].join(" "));
  const match=topics.find(([rule])=>rule.test(title)) ?? topics.find(([rule])=>rule.test(subject));
  if(!match)return fallback;
  return <svg className="catalog-sketch" width="54" height="28" viewBox="0 0 54 28" aria-hidden="true"
      stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path d={match[1]} opacity=".65"/>
    <path d={match[2]} fill="var(--paper)" strokeWidth="2.4"/>
  </svg>;
}
