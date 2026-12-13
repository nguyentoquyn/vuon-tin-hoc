import type { GameExample } from "./schema.ts";

export const BANDS = ["tieu-hoc", "thcs", "thpt"] as const;
export type Band = (typeof BANDS)[number];

export const BAND_LABELS: Record<Band, string> = {
  "tieu-hoc": "Tiểu học",
  thcs: "THCS",
  thpt: "THPT",
};

export const MACHINES = {
  "xep-lenh": { title: "Xếp lệnh về đích", shortTitle: "Xếp lệnh", description: "Xếp thẻ vào bàn điều khiển rồi theo dấu Bíp trên lưới.", art: "/game/art/may-xep-lenh.webp" },
  "doan-buoc": { title: "Đoán bước tiếp theo", shortTitle: "Dò bước", description: "Quan sát đường đi hoặc khoảng tìm kiếm rồi chọn bước Bíp sẽ thực hiện.", art: "/game/art/may-doan-buoc.webp" },
  "tim-loi": { title: "Thám tử tìm lỗi", shortTitle: "Tìm lỗi", description: "Thay một lệnh sai và theo dõi máy chạy lại từng bước.", art: "/game/art/may-tim-loi.webp" },
  "dung-man-hinh": { title: "Đúng màn hình", shortTitle: "In mẫu", description: "Xếp thẻ Python và so từng dòng máy in với hình mẫu.", art: "/game/art/may-dung-man-hinh.webp" },
  "cong-bit": { title: "Bộ đếm nhị phân", shortTitle: "Cộng bit", description: "Gạt công tắc bit, lần theo số nhớ và tìm giới hạn bộ đếm.", art: "/game/art/may-cong-bit.webp" },
} as const;

export type Machine = keyof typeof MACHINES;
export const MACHINE_IDS = Object.keys(MACHINES) as Machine[];

export const LEGACY_GAME_BAND = {
  "xep-lenh": "tieu-hoc",
  "doan-buoc": "thcs",
  "tim-loi": "thpt",
  "dung-man-hinh": "thpt",
} as const satisfies Partial<Record<Machine, Band>>;

export const GAME_PATHS = {
  home: "/game/",
  islands: "/game/quan-dao/",
  arcade: "/game/arcade/",
  play: "/game/choi/",
} as const;

export type GameView = keyof typeof GAME_PATHS;
export const GAME_MODES = ["hanh-trinh", "arcade", "luyen", "thuong", "on-loi"] as const;
export type GameMode = (typeof GAME_MODES)[number];
export type PlayRequest = { band: Band; mode: GameMode; id: string };
export const REVIEW_SCHEDULE_PATH = GAME_PATHS.arcade + "#lich-on";

export function playUrl(request: PlayRequest, nextReview = false) {
  const params = new URLSearchParams({ dao: request.band, "che-do": request.mode, man: request.id });
  if (request.mode === "on-loi" && nextReview) params.set("bai", "moi");
  return GAME_PATHS.play + "?" + params;
}

export function readPlayRequest(search: string): PlayRequest | null {
  const params = new URLSearchParams(search);
  const band = BANDS.find((candidate) => candidate === params.get("dao"));
  const mode = GAME_MODES.find((candidate) => candidate === params.get("che-do"));
  const id = params.get("man");
  return band && mode && id && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) ? { band, mode, id } : null;
}

export type GameSource = {
  id: string;
  title: string;
  url: string;
  topic: string;
  grades: number[];
};

export type RoundInfo = {
  id: string;
  title: string;
  skill: string;
  machine: Machine;
  source: GameSource;
};

const skillLabels: Record<string, string> = {
  "thu-tu-lenh": "Xếp lệnh theo thứ tự",
  "du-doan-duong-di": "Dự đoán đường đi",
  "sua-lenh": "Sửa lệnh điều khiển",
  "tim-tuan-tu": "Tìm kiếm tuần tự",
  "tim-nhi-phan": "Tìm kiếm nhị phân",
  "sua-tim-kiem": "Sửa bước tìm kiếm",
  "cong-nhi-phan": "Cộng nhị phân",
  "tran-so": "Xử lý tràn số",
  "do-rong-bit": "Chọn độ rộng bit",
  "xep-dau-ra": "Xếp đầu ra Python",
  "vong-lap": "Sửa vòng lặp Python",
};

export function skillLabel(round: Pick<RoundInfo, "skill" | "title">) {
  return Object.hasOwn(skillLabels, round.skill) ? skillLabels[round.skill] : round.title;
}

export function skillReviewRequest(band: Band, round: Pick<RoundInfo, "machine" | "skill">): PlayRequest {
  return { band, mode: "on-loi", id: round.machine + "-" + round.skill };
}

type CompiledExample = Exclude<GameExample, { kind: "search" }> | (
  Extract<GameExample, { kind: "search" }> & {
    values: number[];
    checked: number[];
    low: number;
    high: number;
    result: string;
  }
);

export type GameRound = CompiledExample & RoundInfo;
export type GamePack = { version: 1; band: Band; rounds: Record<string, GameRound> };

export type GameStage = {
  id: string;
  title: string;
  description: string;
  rounds: readonly string[];
  boss?: boolean;
};

export type Island = {
  band: Band;
  title: string;
  description: string;
  part: string;
  trophy: string;
  stages: readonly GameStage[];
  rounds: Record<string, RoundInfo>;
};

export type GameCatalog = Record<Band, Island>;

export function packUrl(band: Band) {
  return `/game/goi/${band}.json`;
}
