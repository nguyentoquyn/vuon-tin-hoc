import type { SchoolBook, SchoolLesson } from "./schoolBook.ts";
import { thptTextbookIndex, type ThptBookIndexItem, type ThptTrack } from "./thptTextbookIndex.ts";

// Some rows in the legacy index map a whole chapter to a set of resources.
// Point students to the matching activity first, keeping the other chapter
// material in the detailed crosswalk.
const projectTopics = [
  "quan-ly-du-an-ban-do-cong-viec", "lap-tien-do-moc-va-phu-thuoc",
  "phan-bo-nguon-luc-chi-phi", "theo-doi-tien-do-cap-nhat", "tang-nang-suat-quy-trinh-du-an",
  "cai-dat-go-bo-phan-mem-an-toan", "cai-dat-he-dieu-hanh-checklist",
  "bao-ve-du-lieu-sao-luu", "thuc-hanh-khoi-phuc-du-lieu",
  "xac-suat-va-lay-mau-ngau-nhien", "thong-ke-trung-vi-phan-vi", "pivottable-phan-tich-bang-tinh",
  "bieu-do-thong-ke-chon-bieu-do", "phan-tich-tuong-quan-voi-du-lieu", "kiem-dinh-gia-thuyet-du-lieu",
];

// First printed page of the appendix (Tin học 10) or glossary, from each
// book's source. Leave the final range open when the index gives no page.
const backMatterPage: Partial<Record<string, number>> = {
  "tin-10": 165, "tin-10-chuyen-de-ict": 79,
  "tin-11-ict": 151, "tin-11-cs": 146, "tin-11-chuyen-de-ict": 74,
  "tin-12-ict": 156, "tin-12-cs": 164, "tin-12-chuyen-de-ict": 92,
};

function lesson(row: Omit<ThptBookIndexItem, "localCandidates">, nextPage: number | null | undefined): SchoolLesson {
  const focus = row.track === "chuyen-de-ict" && row.grade === 12
    ? "thpt12-" + projectTopics[row.lessonNumber - 1] : null;
  const list = (prefix: string) => [...new Set(row.reviewedResources
    .filter(item => item.url.startsWith(prefix))
    .map(item => item.url.slice(prefix.length).replace(/\/$/, ""))
    .filter(slug => !focus || slug === focus || slug.startsWith("a6-")))];
  return {
    textbookId: row.id,
    number: String(row.lessonNumber),
    title: row.title,
    page: row.pageStart,
    ...(nextPage != null && { endPage: nextPage - 1 }),
    slugs: list("/bai-hoc/"),
    sheets: list("/cheatsheet/"),
  };
}

function textbook(grade: 10 | 11 | 12, track: ThptTrack): SchoolBook {
  const id = "tin-" + grade + (track === "chung" ? "" : "-" + track);
  const special = track.startsWith("chuyen-de-");
  const branch = track.endsWith("cs") ? "Khoa học máy tính" : "Tin học ứng dụng";
  const rows = thptTextbookIndex.filter(row => row.grade === grade &&
    (row.track === track || (!special && row.track === "chung")));
  const edition = rows.find(row => row.track === track)!;
  const chapters: SchoolBook["chapters"] = [];
  for (const [i, row] of rows.entries()) {
    if (chapters.at(-1)?.title !== row.chapter)
      chapters.push({ title: row.chapter, lessons: [] });
    const nextPage = i + 1 < rows.length ? rows[i + 1].pageStart : backMatterPage[id];
    chapters.at(-1)!.lessons.push(lesson(row, nextPage));
  }
  const offset = grade !== 10 && (track === "cs" || track === "chuyen-de-ict");
  return {
    id,
    grade,
    title: (special ? "Chuyên đề Tin học " : "Tin học ") + grade + (track === "chung" ? "" : " · " + branch),
    source: (edition.pageSourceUrl ?? edition.sourceUrl).split("#")[0],
    note: [
      offset && "Tra theo số trang in. Mục lục SGKAI tính thêm một trang ở đầu sách.",
      track === "chuyen-de-ict" && grade === 10 && "Mỗi chuyên đề bắt đầu lại từ Bài 1.",
      "Trang kết thúc được tính đến ngay trước bài tiếp theo, phụ lục hoặc bảng thuật ngữ.",
      !backMatterPage[id] && "Bài cuối chỉ ghi trang bắt đầu.",
    ].filter(Boolean).join(" "),
    chapters,
  };
}

export const upperBooks: SchoolBook[] = [
  textbook(10, "chung"), textbook(10, "chuyen-de-ict"), textbook(10, "chuyen-de-cs"),
  textbook(11, "ict"), textbook(11, "cs"), textbook(11, "chuyen-de-ict"), textbook(11, "chuyen-de-cs"),
  textbook(12, "ict"), textbook(12, "cs"), textbook(12, "chuyen-de-ict"), textbook(12, "chuyen-de-cs"),
];
