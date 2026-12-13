export const advancedCategories = {
  sort: "Sắp xếp",
  structure: "Cấu trúc dữ liệu",
  graph: "Đồ thị",
  dp: "Quy hoạch động",
  technique: "Kỹ thuật thi đấu",
  math: "Toán thi đấu",
  greedy: "Tham lam và lập lịch",
  string: "Xử lý chuỗi",
} as const;

export type AdvancedFrame = {
  title: string;
  detail: string;
  line: number;
  values?: (string | number | null)[];
  labels?: string[];
  active?: number[];
  done?: number[];
  columns?: number;
  vars?: Record<string, string | number>;
  output?: string;
  graph?: {
    nodes: { label: string; x: number; y: number }[];
    edges: { from: number; to: number; label?: string; directed?: boolean }[];
    activeEdges?: number[];
    activeNodes?: number[];
    doneNodes?: number[];
  };
};

export type AdvancedLab = {
  slug: string;
  title: string;
  summary: string;
  category: keyof typeof advancedCategories;
  inputLabel: string;
  examples: { label: string; input: string }[];
  code: string[];
  lesson?: string;
  cheatsheet?: string;
  run(input: string): AdvancedFrame[];
};
