import type { AdvancedLab, AdvancedFrame } from "./advanced-types";

export type Cell = string | number | null;
type Show = (
  line: number,
  title: string,
  detail: string,
  values: Cell[],
  active?: number[],
  vars?: Record<string, string | number>,
  done?: number[],
  labels?: string[],
) => void;

export function readList(input: string, limit = 16): number[] {
  if (!input.trim()) return [];
  const tokens = input.trim().split(/\s*,\s*|\s+/);
  if (tokens.length > limit) throw Error(`Nhập tối đa ${limit} số.`);
  return tokens.map((token) => {
    if (!/^[+-]?\d+$/.test(token) || Math.abs(Number(token)) > 999)
      throw Error("Mỗi phần tử phải là số nguyên từ −999 đến 999.");
    return Number(token);
  });
}

export function trace(
  start: Cell[],
  execute: (show: Show) => string,
): AdvancedFrame[] {
  const frames: AdvancedFrame[] = [
    {
      title: "Bắt đầu",
      detail: "Quan sát dữ liệu trước thao tác đầu tiên.",
      line: 0,
      values: [...start],
    },
  ];
  const show: Show = (
    line,
    title,
    detail,
    values,
    active,
    vars,
    done,
    labels,
  ) =>
    frames.push({
      line,
      title,
      detail,
      values: [...values],
      active: active && [...active],
      vars,
      done: done && [...done],
      labels: labels && [...labels],
    });
  const output = execute(show);
  const last = frames.at(-1)!;
  frames.push({
    ...last,
    title: "Hoàn tất",
    detail: output,
    active: [],
    output,
  });
  return frames;
}

export const sortExamples = [
  { label: "Lẫn thứ tự và trùng", input: "5, 2, 5, 1, 9, 2" },
  { label: "Giảm dần", input: "8, 6, 4, 2, 0" },
  { label: "Đã tăng dần", input: "0, 2, 4, 6, 8" },
];
type Sort = (values: number[], show: Show) => number[];
export function sortLab(
  slug: string,
  title: string,
  summary: string,
  code: string[],
  sort: Sort,
  lesson = slug,
  examples = sortExamples,
): AdvancedLab {
  return {
    slug,
    title,
    summary,
    category: "sort",
    code,
    lesson,
    cheatsheet: lesson,
    inputLabel: "Dãy số nguyên (tối đa 16 phần tử)",
    examples,
    run(input) {
      const values = readList(input);
      return trace(values, (show) => {
        const result = sort(values, show);
        show(
          code.length - 1,
          "Dãy đã sắp xếp",
          "Đọc từ trái sang phải.",
          result,
          [],
          {},
          result.map((_, index) => index),
        );
        return `Dãy tăng dần: [${result.join(", ")}].`;
      });
    },
  };
}

export const bubble = sortLab(
  "sap-xep-noi-bot",
  "Sắp xếp nổi bọt (Bubble Sort)",
  "Đẩy phần tử lớn nhất của phần chưa xếp về cuối từng lượt. O(n²), dừng sớm nếu không có đổi chỗ.",
  [
    "Xét đuôi của phần chưa sắp xếp",
    "So sánh từng cặp phần tử kề nhau",
    "Nếu sai thứ tự, đổi chỗ",
    "Chốt đuôi. Dừng nếu cả lượt không đổi chỗ",
    "Trả dãy đã sắp xếp",
  ],
  (values, show) => {
    let comparisons = 0,
      swaps = 0;
    for (let end = values.length - 1; end > 0; end--) {
      const done = values.map((_, i) => i).slice(end + 1);
      let changed = false;
      for (let i = 0; i < end; i++) {
        comparisons++;
        show(
          1,
          "So sánh hai ô kề",
          `So sánh ${values[i]} và ${values[i + 1]}.`,
          values,
          [i, i + 1],
          { comparisons, swaps },
          done,
        );
        if (values[i] <= values[i + 1]) continue;
        [values[i], values[i + 1]] = [values[i + 1], values[i]];
        changed = true;
        swaps++;
        show(
          2,
          "Đổi chỗ",
          "Đẩy số lớn hơn sang phải.",
          values,
          [i, i + 1],
          { comparisons, swaps },
          done,
        );
      }
      show(
        3,
        changed ? "Chốt phần tử cuối" : "Dừng sớm",
        changed ? `Vị trí ${end} đã đúng.` : "Cả lượt không cần đổi chỗ.",
        values,
        [],
        { comparisons, swaps },
        changed ? [end, ...done] : values.map((_, i) => i),
      );
      if (!changed) break;
    }
    return values;
  },
);

