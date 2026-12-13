import { getCollection, type CollectionEntry } from "astro:content";
import { buildResourceCatalog, resourceUrl, type ActivityDefinition } from "./resourceContract.ts";
import curriculum from "../data/curriculum.json";
import { CONTEST_TRACK } from "./contest.ts";
import { SIMULATION_SLUGS, type SimulationSlug } from "./activity.ts";
import { advancedLabs } from "./advanced.ts";
import { advancedCategories } from "./advanced-types.ts";

const contestUrls = new Set(curriculum.filter((row) => row.track === CONTEST_TRACK).flatMap((row) => [
  ...row.lessons.map((slug) => resourceUrl("bai-hoc", slug)),
  ...(row.activities?.cheatsheets ?? []).map((slug) => resourceUrl("cheatsheet", slug)),
]));

export const simulations = [
  {
    kind: "mo-phong",
    slug: "thu-tu-lenh",
    title: "Thứ tự thực hiện lệnh",
    summary: "Xếp lệnh để vẽ đường đi trên lưới hoặc đổi thứ tự cộng và nhân trong Python.",
    lesson: "thu-tu-lenh",
    cheatsheet: "cac-buoc-va-thu-tu",
  },
  {
    kind: "mo-phong",
    slug: "re-nhanh",
    title: "Điều kiện và rẽ nhánh",
    summary: "Theo dõi sơ đồ câu đố và đổi ngưỡng điểm để xem nhánh nào được chọn.",
    lesson: "re-nhanh",
    cheatsheet: "cau-truc-dieu-khien",
  },
  {
    kind: "mo-phong",
    slug: "vong-lap",
    title: "Bên trong vòng lặp",
    summary: "Vẽ đa giác bằng lệnh lặp hoặc khám phá cách range() tạo từng số trong tổng.",
    lesson: "vong-lap",
    cheatsheet: "cau-truc-dieu-khien",
  },
  {
    kind: "mo-phong",
    slug: "tim-kiem",
    title: "Tìm kiếm trên dãy",
    summary: "So sánh cách dò từng ô với cách chia đôi khoảng tìm kiếm.",
    lesson: "tim-kiem",
    cheatsheet: "tim-kiem",
  },
] as const satisfies readonly (ActivityDefinition & { slug: SimulationSlug; cheatsheet: string })[];

export const activities = [
  ...simulations,
  {
    kind: "tro-choi",
    slug: "xep-lenh",
    title: "Xếp lệnh về đích",
    summary: "Sắp xếp lệnh để dẫn nhân vật đến đúng vị trí.",
    lesson: "thu-tu-lenh",
  },
  {
    kind: "tro-choi",
    slug: "doan-buoc",
    title: "Đoán bước tiếp theo",
    summary: "Giúp Bíp chọn ô tiếp theo trong tìm kiếm tuần tự và nhị phân.",
    lesson: "tim-kiem",
  },
  {
    kind: "tro-choi",
    slug: "tim-loi",
    title: "Thám tử tìm lỗi",
    summary: "Tìm nguyên nhân khiến chương trình cho kết quả bất ngờ.",
    lesson: "vong-lap",
  },
  {
    kind: "tro-choi",
    slug: "dung-man-hinh",
    title: "Đúng màn hình",
    summary: "Xếp thẻ lệnh Python để in đúng mẫu trên màn hình máy tính.",
    lesson: "python-lap-trinh-co-ban",
  },
] satisfies readonly ActivityDefinition[];

export async function getResourceEntries() {
  const [lessons, sheets] = await Promise.all([
    getCollection("lessons"),
    getCollection("sheets"),
  ]);
  const catalog = buildResourceCatalog({ lessons, sheets, activities });
  const sheetIds = new Set(sheets.map(({ id }) => id));
  for (const slug of SIMULATION_SLUGS) {
    const simulation = simulations.find((item) => item.slug === slug);
    if (!simulation) throw Error(`Thiếu cấu hình mô phỏng: ${slug}`);
    if (!sheetIds.has(simulation.cheatsheet))
      throw Error(`Mô phỏng ${slug}: thiếu cheatsheet ${simulation.cheatsheet}`);
    if (!curriculum.some((row) =>
      row.lessons.includes(simulation.lesson) &&
      row.activities?.simulations.includes(slug) &&
      row.activities.cheatsheets.includes(simulation.cheatsheet)
    )) throw Error(`Mô phỏng ${slug}: bài và cheatsheet chưa cùng mạch chương trình`);
  }
  const documents = new Map<string, CollectionEntry<"lessons" | "sheets">>();
  for (const lesson of lessons) documents.set(resourceUrl("bai-hoc", lesson.id), lesson);
  for (const sheet of sheets) documents.set(resourceUrl("cheatsheet", sheet.id), sheet);
  const advanced = advancedLabs.map((lab) => {
    const lesson = lab.lesson && documents.get(resourceUrl("bai-hoc", lab.lesson));
    const sheet = lab.cheatsheet && documents.get(resourceUrl("cheatsheet", lab.cheatsheet));
    if (!lesson || !sheet) throw Error(`Mô phỏng ${lab.slug}: thiếu bài học hoặc cheatsheet tương ứng`);
    const topic = advancedCategories[lab.category];
    return {
      kind: "mo-phong" as const,
      slug: lab.slug,
      lesson: lab.lesson,
      card: {
        title: lab.title,
        summary: lab.summary,
        kind: "Mô phỏng" as const,
        topic,
        grades: [10, 11, 12],
        keywords: [...new Set(["HSG", "ICPC", topic, ...lesson.data.keywords, ...sheet.data.keywords])],
        url: resourceUrl("mo-phong", lab.slug),
        contest: true as const,
      },
    };
  });
  return [...catalog, ...advanced].map((resource) => ({
    ...resource,
    card: contestUrls.has(resource.card.url) ? { ...resource.card, contest: true as const } : resource.card,
    entry: documents.get(resource.card.url) ?? null,
  }));
}

export async function resources() {
  return (await getResourceEntries()).map(({ card }) => card);
}
