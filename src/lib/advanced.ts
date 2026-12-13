import { sortingLabs } from "./advanced-sorting.ts";
import { graphLabs } from "./advanced-graphs.ts";
import { graphMoreLabs } from "./advanced-graph-more.ts";
import { dpLabs } from "./advanced-dp.ts";
import { greedyLabs } from "./advanced-greedy.ts";
import { mathLabs } from "./advanced-math.ts";
import { optimizationLabs } from "./advanced-optimization.ts";
import { searchExtraLabs } from "./advanced-search-extra.ts";
import { numericExtraLabs } from "./advanced-numeric-extra.ts";
import { dpExtraLabs } from "./advanced-dp-extra.ts";
import { treesExtraLabs } from "./advanced-trees-extra.ts";
import type { AdvancedLab } from "./advanced-types.ts";

export const advancedLabs: AdvancedLab[] = [
  ...sortingLabs,
  ...graphLabs,
  ...graphMoreLabs,
  ...dpLabs,
  ...greedyLabs,
  ...mathLabs.map((lab): AdvancedLab => ({ ...lab, category: "math" })),
  ...optimizationLabs.map((lab): AdvancedLab =>
    lab.category === "technique" ? { ...lab, category: "string" } : lab,
  ),
  ...searchExtraLabs,
  ...numericExtraLabs,
  ...dpExtraLabs,
  ...treesExtraLabs,
];
export const advancedBySlug = new Map(
  advancedLabs.map((lab) => [lab.slug, lab]),
);
