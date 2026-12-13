import { getCollection } from "astro:content";
import { createSearchTrace } from "../activity.ts";
import { resourceUrl } from "../resourceContract.ts";
import { BANDS, type Band, type GameCatalog, type GamePack, type GameRound, type GameSource, type Island, type Machine, type RoundInfo } from "./model.ts";
import { gradeAnswer, loopTotal, robotTrace, solution } from "./rules.ts";
import type { GameExample } from "./schema.ts";

const islands = {
  "tieu-hoc": {
    title: "Điều khiển Bíp",
    description: "Ghép lệnh, đoán đường đi và sửa hướng cho robot trên lưới.",
    part: "Đế sạc",
    trophy: "Hoa tiêu của Bíp",
    stages: [
      { id: "xep-duong-di", title: "Xếp đường đi", description: "Thắp đèn dẫn đường bằng thẻ lệnh.", rounds: ["bip-re-trai", "bip-ve-den"] },
      { id: "doan-diem-den", title: "Đoán điểm đến", description: "Nhìn lệnh và chọn ô Bíp sẽ dừng.", rounds: ["bip-doan-cua", "bip-doan-san"] },
      { id: "sua-nga-re", title: "Sửa ngã rẽ", description: "Tìm thẻ sai và dẫn Bíp về đúng chỗ.", rounds: ["bip-sua-khuc-re", "bip-sua-duong-vong"] },
      { id: "khoi-dong-de-sac", title: "Khởi động đế sạc", description: "Giao pin về trạm để bật lại đế sạc.", rounds: ["bip-giao-pin", "bip-doan-doi-huong", "bip-sua-lenh-lap"], boss: true },
    ],
  },
  thcs: {
    title: "Trạm tìm kiếm",
    description: "Dò từng ô hoặc chia đôi dãy để tìm linh kiện bị thất lạc.",
    part: "Ra-đa tìm kiếm",
    trophy: "Bíp dò sóng",
    stages: [
      { id: "do-tung-o", title: "Dò từng ô", description: "Đi tiếp từ trái sang phải trên dãy số.", rounds: ["tim-do-so-25", "tim-do-so-12"] },
      { id: "chia-doi-day", title: "Chia đôi dãy", description: "Thu hẹp khoảng tìm rồi chọn ô giữa.", rounds: ["tim-chia-phai", "tim-chia-trai"] },
      { id: "sua-buoc-do", title: "Sửa bước dò", description: "Thay đề xuất sai bằng bước tìm đúng.", rounds: ["tim-sua-day-trai", "tim-sua-day-phai"] },
      { id: "tim-linh-kien", title: "Tìm linh kiện ra-đa", description: "Dùng hai cách tìm kiếm trên một dãy mới.", rounds: ["tim-day-moi", "tim-linh-kien", "tim-ve-tram"], boss: true },
    ],
  },
  thpt: {
    title: "Xưởng dữ liệu",
    description: "Cộng nhị phân, dựng đầu ra Python và sửa bộ đếm bị tràn.",
    part: "Bộ đếm dữ liệu",
    trophy: "Kỹ sư dữ liệu",
    stages: [
      { id: "theo-doi-so-nho", title: "Theo dõi số nhớ", description: "Lắp các bit kết quả và số nhớ ra.", rounds: ["bit-dat-so-nho", "bit-kiem-tra-vua"] },
      { id: "dung-dau-ra", title: "Dựng đầu ra", description: "Xếp thẻ Python để in đúng mẫu.", rounds: ["man-hinh-meo", "man-hinh-dem-nguoc"] },
      { id: "xu-ly-tran", title: "Xử lý tràn số", description: "Kiểm tra giá trị còn lại trong bộ đếm bốn bit.", rounds: ["bit-bo-dem-tran", "bit-giu-bon-bit"] },
      { id: "sua-bo-dem", title: "Sửa bộ đếm", description: "Kiểm tra phép cộng, nâng bộ đếm và sửa vòng lặp.", rounds: ["bit-cuu-bo-dem", "bit-chon-do-rong", "vong-lap-thieu-luot"], boss: true },
    ],
  },
} satisfies Record<Band, Omit<Island, "band" | "rounds">>;

function machineFor(example: GameExample): Machine {
  switch (example.kind) {
    case "robot": return { order: "xep-lenh", predict: "doan-buoc", repair: "tim-loi" }[example.mode] as Machine;
    case "search": return example.proposed === undefined ? "doan-buoc" : "tim-loi";
    case "screen": return "dung-man-hinh";
    case "debug": return "tim-loi";
    default: return "cong-bit";
  }
}

function searchDataset(body: string, id: string): number[] {
  const pattern = /<!-- game-dataset: ([a-z0-9-]+) -->\s*```python\s*[a-z_][a-z_0-9]*\s*=\s*(\[[^\]\r\n]*\])\s*```/g;
  const matches = [...body.matchAll(pattern)].filter((match) => match[1] === id);
  if (matches.length !== 1) throw Error(`Cần đúng một dãy có nhãn ${id} trong bài học.`);
  const values: unknown = JSON.parse(matches[0][2]);
  if (!Array.isArray(values) || values.length < 2 || values.length > 12 || !values.every(Number.isSafeInteger)) {
    throw Error(`Dãy ${id} cần 2–12 số nguyên.`);
  }
  return values;
}

function compileExample(example: GameExample, source: GameSource, body: string): GameRound {
  const info: RoundInfo = { id: example.id, machine: machineFor(example), skill: example.skill, title: example.title, source };
  if (example.kind === "search") {
    const values = searchDataset(body, example.dataset);
    const { frames } = createSearchTrace(values, example.target, example.method);
    const probes = frames.flatMap((frame, index) => frame.search.phase === "inspect" ? [index] : []);
    const probeIndex = probes[example.inspected];
    const probe = frames[probeIndex];
    const before = frames[probeIndex - 1];
    if (!before || probe?.search.current !== example.answer) throw Error("Đáp án khác bước mà thuật toán kiểm tra.");
    if (example.proposed !== undefined && (example.proposed >= values.length || example.proposed === example.answer)) {
      throw Error("Bước dò cần sửa phải là một chỉ số sai trong dãy.");
    }
    const result = frames[probeIndex + 1].explanation;
    return { ...example, ...info, values, checked: [...before.search.checked], low: probe.search.low, high: probe.search.high, result };
  }

  const round = { ...example, ...info } as GameRound;
  if (example.kind === "bits") {
    const sum = parseInt(example.left, 2) + parseInt(example.right, 2);
    if (example.left.length !== example.right.length || sum.toString(2).padStart(example.left.length, "0") !== example.expected) {
      throw Error("Kết quả cộng hoặc chiều rộng bit không khớp.");
    }
  }
  if (example.kind === "width" && (new Set(example.choices).size !== example.choices.length || example.value.toString(2).length !== example.answer)) {
    throw Error("Đáp án cần là chiều rộng bit nhỏ nhất.");
  }
  if (example.kind === "debug" && (loopTotal(example.current) === example.expected || example.choices.filter((choice) => loopTotal(choice) === example.expected).length !== 1)) {
    throw Error("Vòng lặp cần có lỗi và chỉ có một cách sửa trong các lựa chọn.");
  }
  if (example.kind === "robot") {
    if (example.mode === "predict" && example.answer[0] !== example.goal) throw Error("Đáp án khác vị trí đích.");
    if (example.mode === "repair") {
      if (!example.broken || example.broken > example.cards.length) throw Error("Thiếu số thẻ cần sửa.");
      const original = robotTrace(example.start, example.facing, example.cards);
      if (original.blockedAt === null && original.cell === example.goal) throw Error("Đường đi ban đầu đã đến đích.");
    }
  }
  if (!gradeAnswer(round, solution(round))) throw Error("Đáp án không đạt mục tiêu của màn.");
  return round;
}

function bandFor(grade: number): Band {
  return grade <= 5 ? "tieu-hoc" : grade <= 9 ? "thcs" : "thpt";
}

async function buildGame() {
  const lessons = await getCollection("lessons", ({ data }) => Boolean(data.gameExamples?.length));
  const roundIds = new Set<string>();
  const catalog = {} as GameCatalog;
  const packs = {} as Record<Band, GamePack>;

  for (const band of BANDS) {
    catalog[band] = { ...islands[band], band, rounds: {} };
    packs[band] = { version: 1, band, rounds: {} };
  }
  for (const { id, body, data } of lessons) {
    const source = { id, title: data.title, url: resourceUrl("bai-hoc", id) + "#thuc-hanh-cung-bip", topic: data.topic, grades: data.grades };
    for (const example of data.gameExamples ?? []) {
      if (roundIds.has(example.id)) throw Error(`${id}: trùng màn Game ${example.id}`);
      roundIds.add(example.id);
      let round: GameRound;
      try {
        round = compileExample(example, source, body ?? "");
      } catch (error) {
        throw Error(`${id} → ${example.id}: ${error instanceof Error ? error.message : error}`);
      }
      for (const band of new Set(data.grades.map(bandFor))) {
        const { title, skill, machine } = round;
        catalog[band].rounds[round.id] = { id: round.id, title, skill, machine, source };
        packs[band].rounds[round.id] = round;
      }
    }
  }
  for (const { band, stages, rounds } of Object.values(catalog)) {
    for (const stage of stages) {
      for (const id of stage.rounds) {
        if (!Object.hasOwn(rounds, id)) throw Error(`Game ${band} → ${stage.id}: thiếu bài học phù hợp cho màn ${id}.`);
      }
    }
  }
  return { catalog, packs };
}

let game: ReturnType<typeof buildGame> | undefined;
export function getGame() {
  return import.meta.env.DEV ? buildGame() : (game ??= buildGame());
}
