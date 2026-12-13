import { z } from "astro/zod";
import { BANDS, GAME_MODES, MACHINE_IDS, skillReviewRequest, type GamePack, type GameRound } from "./model.ts";
import { DAILY_ENERGY, REVIEW_INTERVALS, runKey, STARTING_HEARTS, type GameProfile } from "./progress.ts";
import { validAnswer } from "./rules.ts";
import { gameExampleSchema } from "./schema.ts";

const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(120);
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const natural = z.int().min(0);
const band = z.enum(BANDS);
const key = z.string().regex(/^(tieu-hoc|thcs|thpt):(hanh-trinh|arcade|luyen|thuong|on-loi):[a-z0-9-]+$/).max(150);
const reviewKey = key.refine((value) => value.split(":")[1] === "on-loi");
const runId = z.string().regex(/^[a-z0-9-]{12,80}$/);
const round = gameExampleSchema.and(z.object({
  source: z.object({
    id, title: z.string(), topic: z.string(), grades: z.array(z.number().int().min(3).max(12)).min(1).max(10),
    url: z.string().regex(/^\/bai-hoc\/[a-z0-9-]+\/#thuc-hanh-cung-bip$/),
  }),
  machine: z.enum(MACHINE_IDS),
  values: z.array(z.int()).min(2).max(12).optional(),
  checked: z.array(natural).max(12).optional(),
  low: natural.optional(),
  high: natural.optional(),
  result: z.string().optional(),
})).refine((round) => round.kind !== "search" || (
  round.values && round.checked && round.low !== undefined && round.high !== undefined && round.result &&
  round.answer < round.values.length && round.low <= round.high && round.high < round.values.length
));

const run = z.object({
  id: runId,
  request: z.object({ band, mode: z.enum(GAME_MODES), id }),
  rounds: z.array(round).min(1).max(40),
  index: natural,
  revision: natural,
  phase: z.enum(["playing", "feedback", "complete", "guided-complete"]),
  submitted: z.array(natural).max(16).nullable(),
  retryDraft: z.array(natural).max(16).nullable().optional(),
  hearts: natural.max(STARTING_HEARTS),
  guided: z.boolean(),
  missedHere: z.boolean(),
  firstTry: natural,
  updatedAt: natural,
  earnedTrophy: z.boolean(),
  earnedStar: z.boolean(),
  reviewMistakes: natural.optional(),
});

const profile = z.object({
  version: z.literal(1),
  band: band.nullable(),
  sound: z.boolean(),
  runs: z.record(key, run),
  stages: z.record(key, natural),
  arcade: z.record(key, natural),
  arcadeIntro: z.partialRecord(z.enum(MACHINE_IDS), z.literal(true)).default({}),
  mastered: z.record(id, z.literal(true)),
  review: z.record(id, natural),
  skillReviews: z.record(reviewKey, z.object({
    sourceRound: id, dueOn: day, stage: natural.max(REVIEW_INTERVALS.length - 1), turn: natural.max(999), mistakes: natural,
  })).default({}),
  days: z.record(day, z.literal(true)),
  bonus: z.record(day, z.array(runId).max(DAILY_ENERGY).refine((ids) => new Set(ids).size === ids.length)),
});

const pack = z.object({ version: z.literal(1), band, rounds: z.record(id, round) });

export function parsePack(data: unknown): GamePack {
  return pack.parse(data) as GamePack;
}

export function parseProfile(json: string): GameProfile | null {
  if (json.length > 1_500_000) return null;
  try {
    const value = profile.safeParse(JSON.parse(json));
    if (!value.success) return null;
    for (const [key, snapshot] of Object.entries(value.data.runs)) {
      if (key !== runKey(snapshot.request) || snapshot.index >= snapshot.rounds.length || snapshot.firstTry > snapshot.rounds.length) return null;
      if (snapshot.request.mode === "on-loi" &&
        (snapshot.rounds.length !== 1 || key !== runKey(skillReviewRequest(snapshot.request.band, snapshot.rounds[0])))) return null;
      if ((snapshot.phase === "feedback") !== Boolean(snapshot.submitted)) return null;
      if (snapshot.submitted && !validAnswer(snapshot.rounds[snapshot.index] as GameRound, snapshot.submitted)) return null;
      if (snapshot.retryDraft && (snapshot.phase !== "playing" || !validAnswer(snapshot.rounds[snapshot.index] as GameRound, snapshot.retryDraft))) return null;
    }
    return value.data as GameProfile;
  } catch {
    return null;
  }
}

export type { StoredGame } from "./profileStore.ts";
