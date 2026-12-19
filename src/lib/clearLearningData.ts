import { SIMULATION_SLUGS } from "./activity.ts";
import advanced from "../data/privacy-labs.json" with { type: "json" };
import {isDraftKey} from "./practiceDrafts.ts";
import {isProjectKey} from "./playProjects.ts";
import {queryKey} from "./sqlSaved.ts";

import {shelfKey} from "./bookPosition.ts";
// Keep the historical, unprefixed "recent:" keys limited to known simulations.
const historyKeys = new Set([
  shelfKey,
  "vt-quick-history",
  "vt-usage-1",
  ...[...SIMULATION_SLUGS, ...advanced].map(slug => "recent:" + slug),
]);
import {examKey} from "./graduation.ts";
const progressKeys = new Set([
  examKey,
  "vt-folio-1",
  "vt-counter-v1",
  "vt-logic-1","vt-data-studio-1",
  queryKey,
  "vt-web-projects-1",
  "vt-daily-v1",
  "vt-python-passed",
  "vt-clinic-v1",
  "vt-reading-code-v1",
  "vt-placement-v1",
  "vt-exam-1",
  "vt-recall-1",
  "vt-garden-water",
  "vt-garden-lesson",
  "tin-hoc-bookmarks",
  "vt-reading-pins-v1",
  "vuon-tin-game-v1",
  ...SIMULATION_SLUGS.map(slug => "gallery:v1:" + slug),
]);

export function clearLearningData(
  storage: Pick<Window, "localStorage" | "sessionStorage">,
  groups: ReadonlySet<string>,
) {
  if (groups.has("history")) {
    for (const key of ["vt-reading","vt-python-studio-draft","vt-python-reading","vt-python-clinic"]) {
      storage.sessionStorage.removeItem(key);
    }
    storage.sessionStorage.removeItem("vt-home-panel");
  }
  const store = storage.localStorage;
  for (const key of Object.keys(store)) {
    if (
      (groups.has("history") && historyKeys.has(key)) ||
      (groups.has("plan") && (key === "vt-class-plan-1"||key==="vt-class-batches-1")) ||
      (groups.has("progress") && (progressKeys.has(key) || isDraftKey(key) || isProjectKey(key) ||
        /^vt-path:(?:goal|(?:lesson|title|schedule|simulation|game):[a-z0-9-]+)$/.test(key)))
    ) store.removeItem(key);
  }
}
