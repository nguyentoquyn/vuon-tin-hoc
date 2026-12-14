import {examBatch} from "./examBatch.ts";
export type ExamPaper = {
  id: string;
  name: string;
  level: "HSG" | "ICPC";
  minutes: number;
  difficulty?: 1|2|3;
  ids: string[];
};

// Keep both the paper ID and task order stable for attempts saved on device.
// The first task is an accessible entry point. Later tasks vary the technique.
export const examPapers: ExamPaper[] = [
  {
    id: "hsg-sprint",
    name: "Khởi động cùng Bíp",
    level: "HSG",
    minutes: 25,
    ids: ["alg-054", "math-zeros"],
  },
  {
    id: "hsg-river",
    name: "Đôi bờ sông Mã",
    level: "HSG",
    minutes: 60,
    ids: ["math-turn", "alg-040", "algo-bicolor"],
  },
  {
    id: "hsg-workshop",
    name: "Xưởng mật mã",
    level: "HSG",
    minutes: 90,
    ids: ["alg-067", "math-union", "algo-merge", "algo-lcs"],
  },
  {
    id: "hsg-highland",
    name: "Đường lên cao nguyên",
    level: "HSG",
    minutes: 120,
    ids: ["math-triangle", "alg-041", "algo-nearest", "algo-paths"],
  },
  {
    id: "hsg-final",
    name: "Chinh phục đỉnh Fansipan",
    level: "HSG",
    minutes: 180,
    ids: ["alg-038", "algo-reachcoin", "alg-019", "algo-edit", "algo-term"],
  },
  {
    id: "icpc-sprint",
    name: "Chạy đà",
    level: "ICPC",
    minutes: 45,
    ids: ["math-basis", "alg-070", "algo-scc"],
  },
  {
    id: "icpc-signal",
    name: "Trạm phát tín hiệu",
    level: "ICPC",
    minutes: 90,
    ids: ["math-rect", "alg-047", "algo-embed", "algo-minimax"],
  },
  {
    id: "icpc-harbor",
    name: "Bến cảng ban đêm",
    level: "ICPC",
    minutes: 120,
    ids: ["math-phi", "alg-068", "math-pick", "algo-rain", "algo-bridge"],
  },
  {
    id: "icpc-orbit",
    name: "Quỹ đạo vệ tinh",
    level: "ICPC",
    minutes: 180,
    ids: ["math-projection", "alg-069", "math-inverse", "algo-circle", "algo-longpar", "algo-cut"],
  },
  {
    id: "icpc-final",
    name: "Đường đua xuyên Việt",
    level: "ICPC",
    minutes: 300,
    ids: [
      "math-xor-count", "math-cross", "alg-046", "algo-roundtrip", "math-misere",
      "algo-hist", "math-surjection", "algo-profit", "math-crt", "algo-ham",
    ],
  },
  ...examBatch,
];
