import { z } from "astro/zod";

export const RESOURCE_LABELS = {
  "bai-hoc": "Bài học",
  "mo-phong": "Mô phỏng",
  "tro-choi": "Trò chơi",
  cheatsheet: "Cheatsheet",
} as const;

export type ResourceRoute = keyof typeof RESOURCE_LABELS;

const nonEmptyText = z.string().trim().min(1);
export const resourceSlug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const lessonSchema = z.object({
  title: nonEmptyText,
  summary: nonEmptyText,
  grades: z.array(z.number().int().min(3).max(12)).min(1),
  topic: nonEmptyText,
  keywords: z.array(nonEmptyText),
});
export const sheetSchema = lessonSchema.extend({ lesson: resourceSlug.optional() });

const activitySchema = z.object({
  kind: z.enum(["mo-phong", "tro-choi"]),
  slug: resourceSlug,
  title: nonEmptyText,
  summary: nonEmptyText,
  lesson: resourceSlug,
});

type LessonData = z.infer<typeof lessonSchema>;
type SheetData = z.infer<typeof sheetSchema>;
export type ActivityDefinition = z.infer<typeof activitySchema>;
export type ActivityKind = ActivityDefinition["kind"];
export type ResourceCard = LessonData & {
  kind: (typeof RESOURCE_LABELS)[ResourceRoute];
  url: string;
  contest?: true;
};

type ResourceEntry = {
  kind: ResourceRoute;
  slug: string;
  card: ResourceCard;
  lesson?: string;
};

export function markdownResourceId({ entry, data }: {
  entry: string;
  data: Record<string, unknown>;
}) {
  if (Object.hasOwn(data, "slug")) {
    throw Error(`${entry}: slug được lấy từ tên tệp. Hãy bỏ trường slug trong frontmatter.`);
  }
  const slug = entry.slice(0, -3);
  if (!entry.endsWith(".md") || !resourceSlug.safeParse(slug).success) {
    throw Error(`${entry}: tên tệp phải là slug viết thường, ví dụ tim-kiem.md.`);
  }
  return slug;
}

export function resourceUrl(kind: ResourceRoute, slug: string) {
  return `/${kind}/${slug}/`;
}

export function buildResourceCatalog({ lessons, sheets, activities }: {
  lessons: readonly { id: string; data: LessonData }[];
  sheets: readonly { id: string; data: SheetData }[];
  activities: readonly ActivityDefinition[];
}) {
  const entries = new Map<string, ResourceEntry>();

  function add(kind: ResourceRoute, slug: string, data: LessonData, lesson?: string) {
    const url = resourceUrl(kind, resourceSlug.parse(slug));
    if (entries.has(url)) throw Error(`Trùng slug học liệu: ${url}`);
    const card = { ...lessonSchema.parse(data), kind: RESOURCE_LABELS[kind], url };
    entries.set(url, { kind, slug, card, lesson });
  }

  function linkedLesson(kind: ResourceRoute, slug: string, lesson: string) {
    const url = resourceUrl("bai-hoc", lesson);
    const entry = entries.get(url);
    if (!entry) throw Error(`${resourceUrl(kind, slug)}: thiếu bài học ${url}`);
    return entry.card;
  }

  for (const { id, data } of lessons) add("bai-hoc", id, data);
  for (const { id, data } of sheets) {
    if (data.lesson !== undefined) linkedLesson("cheatsheet", id, data.lesson);
    add("cheatsheet", id, data, data.lesson);
  }
  for (const definition of activities) {
    const { kind, slug, title, summary, lesson } = activitySchema.parse(definition);
    const data = linkedLesson(kind, slug, lesson);
    add(kind, slug, { ...data, title, summary }, lesson);
  }

  return [...entries.values()];
}
