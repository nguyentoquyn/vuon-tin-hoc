import { BANDS, MACHINES, skillLabel, skillReviewRequest, type Band, type GameCatalog, type GamePack, type GameRound, type Island, type Machine, type PlayRequest, type RoundInfo } from "./model.ts";
import { nextReviewVariant } from "./reviewVariants.ts";
import { gradeAnswer, validAnswer } from "./rules.ts";

export const STARTING_HEARTS = 3;
export const DAILY_ENERGY = 3;

export type GameRun = {
  id: string;
  request: PlayRequest;
  rounds: GameRound[];
  index: number;
  revision: number;
  phase: "playing" | "feedback" | "complete" | "guided-complete";
  submitted: number[] | null;
  retryDraft?: number[] | null;
  hearts: number;
  guided: boolean;
  missedHere: boolean;
  firstTry: number;
  updatedAt: number;
  earnedTrophy: boolean;
  earnedStar: boolean;
  reviewMistakes?: number;
};

export type SkillReview = {
  sourceRound: string;
  dueOn: string;
  stage: number;
  turn: number;
  mistakes: number;
};

export const REVIEW_INTERVALS = [1, 3, 7, 14] as const;

export type GameProfile = {
  version: 1;
  band: Band | null;
  sound: boolean;
  runs: Record<string, GameRun>;
  stages: Record<string, number>;
  arcade: Record<string, number>;
  arcadeIntro: Partial<Record<Machine, true>>;
  mastered: Record<string, true>;
  review: Record<string, number>;
  skillReviews: Record<string, SkillReview>;
  days: Record<string, true>;
  bonus: Record<string, string[]>;
};

export function newProfile(): GameProfile {
  return { version: 1, band: null, sound: false, runs: {}, stages: {}, arcade: {}, arcadeIntro: {}, mastered: {}, review: {}, skillReviews: {}, days: {}, bonus: {} };
}

export function localDay(now: Date) {
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, "0")).join("-");
}

export function weekPlayed(profile: GameProfile, now: Date) {
  const date = new Date(now);
  const offset = (date.getDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, index) => {
    date.setFullYear(now.getFullYear(), now.getMonth(), now.getDate() - offset + index);
    return { today: index === offset, played: Boolean(profile.days[localDay(date)]) };
  });
}

export function energyLeft(profile: GameProfile, now: Date) {
  return DAILY_ENERGY - (profile.bonus[localDay(now)]?.length ?? 0);
}

export function runKey({ band, mode, id }: PlayRequest) {
  return `${band}:${mode}:${id}`;
}

export function stageScore(profile: GameProfile, band: Band, id: string) {
  return profile.stages[runKey({ band, mode: "hanh-trinh", id })];
}

export function stageUnlocked(profile: GameProfile, island: Island, index: number) {
  return island.stages.slice(0, index).every(({ id }) => stageScore(profile, island.band, id) !== undefined);
}

export function nextStage(profile: GameProfile, island: Island) {
  return island.stages.find(({ id }) => stageScore(profile, island.band, id) === undefined);
}

export function resumeRun(profile: GameProfile, band: Band) {
  return Object.values(profile.runs)
    .filter((run) => run.request.band === band && run.request.mode !== "on-loi" && (run.phase === "playing" || run.phase === "feedback"))
    .sort((a, b) => b.updatedAt - a.updatedAt)[0];
}

export function reviewRound(profile: GameProfile, island: Island) {
  const pending = Object.keys(profile.review)
    .filter((id) => Object.hasOwn(island.rounds, id))
    .sort((a, b) => profile.review[a] - profile.review[b]);
  const boss = island.stages.at(-1);
  const fallback = nextStage(profile, island)?.rounds[0] ?? boss?.rounds[0];
  return { round: island.rounds[pending[0] ?? fallback ?? ""], pending: pending.length > 0 };
}

function reviewGroup(island: Island, request: PlayRequest) {
  return Object.values(island.rounds).filter((round) => skillReviewRequest(island.band, round).id === request.id);
}

function skillReviewEntry(profile: GameProfile, group: RoundInfo[], request: PlayRequest): SkillReview | undefined {
  const entry = profile.skillReviews[runKey(request)];
  if (entry) return entry;

  const legacy = group.filter(({ id }) => Object.hasOwn(profile.review, id))
    .sort((a, b) => profile.review[b.id] - profile.review[a.id])[0];
  if (!legacy) return;
  const date = new Date(profile.review[legacy.id]);
  if (Number.isFinite(date.getTime())) return { sourceRound: legacy.id, dueOn: localDay(date), stage: 0, turn: 0, mistakes: 1 };
}

export function scheduledReviews(profile: GameProfile, catalog: GameCatalog) {
  const reviews = new Map<string, { request: PlayRequest; round: RoundInfo; entry: SkillReview; started: boolean }>();
  for (const band of BANDS) {
    const island = catalog[band];
    for (const round of Object.values(island.rounds)) {
      const request = skillReviewRequest(band, round);
      const key = runKey(request);
      if (reviews.has(key)) continue;
      const group = reviewGroup(island, request);
      const entry = skillReviewEntry(profile, group, request);
      if (!entry) continue;
      const active = profile.runs[key];
      reviews.set(key, { request, round: group.find(({ id }) => id === entry.sourceRound) ?? round, entry, started: active?.phase === "playing" });
    }
  }
  return [...reviews.values()].sort((a, b) => a.entry.dueOn.localeCompare(b.entry.dueOn) || a.round.title.localeCompare(b.round.title, "vi"));
}

export function reviewDueLabel(dueOn: string, now: Date) {
  const today = localDay(now);
  if (dueOn === today) return "Đến hạn hôm nay";
  if (dueOn < today) return "Đã đến hạn";
  return "Ôn ngày " + dueOn.split("-").reverse().join("/");
}

export function savedReviewExamples(profile: GameProfile, request: PlayRequest) {
  const examples = new Map<string, GameRound>();
  for (const run of Object.values(profile.runs)) {
    if (run.request.band !== request.band || run.request.mode === "on-loi") continue;
    for (const round of run.rounds) {
      if (skillReviewRequest(request.band, round).id === request.id) examples.set(round.id, round);
    }
  }
  return [...examples.values()];
}

export function earnedTrophies(profile: GameProfile, catalog: GameCatalog) {
  return BANDS.filter((band) => catalog[band].stages.some((stage) => stage.boss && stageScore(profile, band, stage.id) !== undefined));
}

export function earnedTitles(profile: GameProfile, catalog: GameCatalog) {
  const mastered = new Set(Object.values(catalog).flatMap(({ rounds }) =>
    Object.values(rounds).filter(({ id, skill }) => skill === "vong-lap" && profile.mastered[id]).map(({ id }) => id),
  ));
  const titles = [];
  if (Object.keys(profile.stages).length) titles.push("Bạn của Bíp");
  if (mastered.size >= 3) titles.push("Thám tử vòng lặp");
  if (earnedTrophies(profile, catalog).length === BANDS.length) titles.push("Kỹ sư quần đảo");
  return titles;
}

type PlaySpec = { title: string; ids: readonly string[]; locked?: string };

export function describePlay(island: Island, profile: GameProfile, request: PlayRequest, now: Date): PlaySpec | null {
  switch (request.mode) {
    case "hanh-trinh": {
      const index = island.stages.findIndex((stage) => stage.id === request.id);
      if (index === -1) return null;
      const stage = island.stages[index];
      return {
        title: stage.title, ids: stage.rounds,
        locked: stageUnlocked(profile, island, index) ? undefined : "Hoàn thành màn trước để mở màn này.",
      };
    }
    case "arcade": {
      if (!Object.hasOwn(MACHINES, request.id)) return null;
      const machine = MACHINES[request.id as Machine];
      const ids = Object.values(island.rounds).filter((round) => round.machine === request.id).map(({ id }) => id);
      if (ids.length === 0) return null;
      return { title: machine.title, ids };
    }
    case "luyen": {
      if (!Object.hasOwn(island.rounds, request.id)) return null;
      const round = island.rounds[request.id];
      return round ? { title: round.title, ids: [round.id] } : null;
    }
    case "on-loi": {
      const group = reviewGroup(island, request);
      if (!group.length) return null;
      return { title: "Ôn cùng Bíp · " + skillLabel(group[0]), ids: group.map(({ id }) => id) };
    }
    case "thuong": {
      if (request.id !== "ngay") return null;
      const ids = Object.keys(island.rounds);
      if (ids.length === 0) return null;
      const offset = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000;
      const left = energyLeft(profile, now);
      const index = ((offset % ids.length) + ids.length + DAILY_ENERGY - left) % ids.length;
      return {
        title: "Thử thách thưởng",
        ids: [ids[index]], locked: left ? undefined : "Hôm nay đã dùng hết lượt thưởng. Luyện tự do vẫn mở.",
      };
    }
  }
}

function withRun(profile: GameProfile, run: GameRun, updatedAt: number): GameProfile {
  const key = runKey(run.request);
  return { ...profile, runs: { ...profile.runs, [key]: { ...run, updatedAt, revision: run.revision + 1 } } };
}

export function startRun(profile: GameProfile, island: Island, pack: GamePack | null, request: PlayRequest, id: string, previous: string | null, now: Date, reviewRevision?: number) {
  const key = runKey(request);
  const existing = profile.runs[key];
  const skillPractice = request.mode === "on-loi";
  const nextReview = skillPractice && existing?.phase === "feedback" && existing.revision === reviewRevision;
  if ((existing?.id ?? null) !== previous || existing?.phase === "playing" || existing?.phase === "feedback" && !nextReview) return profile;
  const spec = describePlay(island, profile, request, now);
  if (!spec || spec.locked || pack && pack.band !== request.band) return profile;

  let rounds: GameRound[];
  let skillReviews = profile.skillReviews;
  let reviewMistakes: number | undefined;
  if (skillPractice) {
    const templates = pack ? spec.ids.flatMap((id) => pack.rounds[id] ? [pack.rounds[id]] : []) : savedReviewExamples(profile, request);
    if (!templates.length) return profile;
    const entry = skillReviewEntry(profile, reviewGroup(island, request), request)
      ?? { sourceRound: templates[0].id, dueOn: localDay(now), stage: 0, turn: 0, mistakes: 0 };
    const turn = (entry.turn + 1) % 1000;
    const variant = nextReviewVariant(templates, turn, entry.sourceRound, existing?.rounds[0]);
    if (!variant) return profile;
    rounds = [variant];
    skillReviews = { ...skillReviews, [key]: { ...entry, turn } };
    reviewMistakes = entry.mistakes;
  } else {
    if (!pack || spec.ids.some((id) => !Object.hasOwn(pack.rounds, id))) return profile;
    rounds = spec.ids.map((id) => pack.rounds[id]);
  }

  return withRun({ ...profile, band: skillPractice ? profile.band : request.band, skillReviews }, {
    id, request, rounds, index: 0, revision: 0, phase: "playing", submitted: null,
    ...(reviewMistakes === undefined ? {} : { reviewMistakes }),
    hearts: STARTING_HEARTS, guided: false, missedHere: false, firstTry: 0, updatedAt: now.getTime(), earnedTrophy: false, earnedStar: false,
  }, now.getTime());
}

function currentRun(profile: GameProfile, observed: GameRun) {
  const run = profile.runs[runKey(observed.request)];
  return run?.id === observed.id && run.revision === observed.revision ? run : undefined;
}

function retrySkill(entry: SkillReview | undefined, sourceRound: string, now: Date): SkillReview {
  return { sourceRound, dueOn: localDay(now), stage: 0, turn: entry?.turn ?? 0, mistakes: (entry?.mistakes ?? 0) + 1 };
}

export function submitAnswer(profile: GameProfile, observed: GameRun, answer: number[], now: Date) {
  const run = currentRun(profile, observed);
  if (!run || run.phase !== "playing") return profile;
  const round = run.rounds[run.index];
  if (!validAnswer(round, answer)) return profile;

  const correct = gradeAnswer(round, answer);
  const skillPractice = run.request.mode === "on-loi";
  const clean = correct && !skillPractice && !run.missedHere && !run.guided;
  const hasHearts = run.request.mode === "hanh-trinh" && !run.guided;
  const next = withRun(profile, {
    ...run, phase: "feedback", submitted: answer, retryDraft: null,
    hearts: hasHearts && !correct ? Math.max(0, run.hearts - 1) : run.hearts,
    firstTry: run.firstTry + Number(clean), missedHere: run.missedHere || !correct,
  }, now.getTime());

  if (skillPractice) {
    const key = runKey(run.request);
    const entry = profile.skillReviews[key];
    if (!correct) next.skillReviews = { ...profile.skillReviews, [key]: retrySkill(entry, entry?.sourceRound ?? round.id, now) };
    else if (entry && entry.dueOn <= localDay(now) && entry.mistakes === run.reviewMistakes) {
      const date = new Date(now);
      date.setDate(date.getDate() + REVIEW_INTERVALS[entry.stage]);
      next.skillReviews = { ...profile.skillReviews, [key]: {
        ...entry, dueOn: localDay(date), stage: Math.min(entry.stage + 1, REVIEW_INTERVALS.length - 1),
      } };
    }
    return next;
  }

  if (clean) {
    next.mastered = { ...profile.mastered, [round.id]: true };
    next.review = { ...profile.review };
    delete next.review[round.id];
  } else if (!correct) {
    next.review = { ...profile.review, [round.id]: now.getTime() };
    if (run.request.mode === "arcade") {
      const key = runKey(skillReviewRequest(run.request.band, round));
      next.skillReviews = { ...profile.skillReviews, [key]: retrySkill(profile.skillReviews[key], round.id, now) };
    }
  }
  return next;
}

export function advanceRun(profile: GameProfile, catalog: GameCatalog, observed: GameRun, now: Date) {
  const run = currentRun(profile, observed);
  if (!run || run.request.mode === "on-loi" || run.phase !== "feedback" || !run.submitted) return profile;
  const { band, id, mode } = run.request;
  const key = runKey(run.request);
  const round = run.rounds[run.index];
  if (!gradeAnswer(round, run.submitted)) {
    return withRun(profile, { ...run, phase: "playing", submitted: null, retryDraft: run.submitted, guided: run.guided || run.hearts === 0 }, now.getTime());
  }
  if (run.guided) return withRun(profile, { ...run, phase: "guided-complete", submitted: null }, now.getTime());
  if (run.index + 1 < run.rounds.length) {
    return withRun(profile, { ...run, phase: "playing", submitted: null, index: run.index + 1, missedHere: false }, now.getTime());
  }

  const day = localDay(now);
  const used = profile.bonus[day] ?? [];
  const island = catalog[band];
  const stage = island.stages.find((candidate) => candidate.id === id);
  const earnedTrophy = mode === "hanh-trinh" && Boolean(stage?.boss) && profile.stages[key] === undefined;
  const earnedStar = mode === "thuong" && used.length < DAILY_ENERGY && !used.includes(run.id);
  const next = withRun(profile, { ...run, phase: "complete", submitted: null, earnedTrophy, earnedStar }, now.getTime());
  next.days = { ...profile.days, [day]: true };
  if (mode === "hanh-trinh" && stage) next.stages = { ...profile.stages, [key]: Math.max(run.firstTry, profile.stages[key] ?? 0) };
  if (mode === "arcade") next.arcade = { ...profile.arcade, [key]: Math.max(run.firstTry, profile.arcade[key] ?? 0) };
  if (earnedStar) next.bonus = { ...profile.bonus, [day]: [...used, run.id] };
  return next;
}
