import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { lessonSchema, markdownResourceId, sheetSchema } from "./lib/resourceContract.ts";
import { gameExampleSchema } from "./lib/game/schema.ts";

export const collections = {
  lessons: defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/lessons", generateId: markdownResourceId }),
    schema: lessonSchema.extend({ gameExamples: z.array(gameExampleSchema).optional() }),
  }),
  sheets: defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/sheets", generateId: markdownResourceId }),
    schema: sheetSchema,
  }),
};
