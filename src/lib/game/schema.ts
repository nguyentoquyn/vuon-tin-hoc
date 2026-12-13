import { z } from "astro/zod";

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const step = z.enum(["forward", "left", "right"]);
const cell = z.number().int().min(0).max(24);
const integer = z.int();
const positive = z.number().int().min(1).max(8);
const loopRange = z.tuple([z.number().int().min(0).max(30), z.number().int().min(0).max(30)]);
const binary = z.string().regex(/^[01]{1,8}$/);

const example = z.object({ id, title: text, skill: id, prompt: text, hint: text, explanation: text });

export const gameExampleSchema = z.discriminatedUnion("kind", [
  example.extend({
    kind: z.literal("robot"),
    mode: z.enum(["order", "predict", "repair"]),
    start: cell,
    facing: z.number().int().min(0).max(3),
    goal: cell,
    cards: z.array(step).min(2).max(8),
    broken: positive.optional(),
    answer: z.array(z.number().int().min(0).max(24)).min(1).max(8),
  }),
  example.extend({
    kind: z.literal("search"),
    dataset: id,
    method: z.enum(["linear", "binary"]),
    target: integer,
    inspected: z.number().int().min(0).max(11),
    proposed: z.number().int().min(0).max(11).optional(),
    answer: z.number().int().min(0).max(11),
  }),
  example.extend({
    kind: z.literal("screen"),
    target: z.array(z.string()).min(2).max(6),
    cards: z.array(z.string()).min(2).max(10),
    answer: z.array(z.number().int().min(0).max(9)).min(2).max(6),
  }),
  example.extend({
    kind: z.literal("debug"),
    current: loopRange,
    expected: integer,
    choices: z.array(loopRange).min(2).max(6),
    answer: z.number().int().min(0).max(5),
  }),
  example.extend({ kind: z.literal("bits"), left: binary, right: binary, expected: z.string().regex(/^[01]{1,9}$/) }),
  example.extend({
    kind: z.literal("width"),
    value: z.number().int().min(1).max(255),
    choices: z.array(positive).min(2).max(5),
    answer: positive,
  }),
]);

export type GameExample = z.infer<typeof gameExampleSchema>;
