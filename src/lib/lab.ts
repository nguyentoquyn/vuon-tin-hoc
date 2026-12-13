import {
  createSearchTrace,
  SEARCH_DATASETS,
  type SimulationSlug,
  type TraceFrame,
} from "./activity.ts";

export const modes = {
  grid: "Đường đi",
  points: "Tính điểm",
  quiz: "Câu đố",
  score: "So sánh điểm",
  draw: "Vẽ hình",
  sum: "Tính tổng",
  linear: "Tuần tự",
  binary: "Nhị phân",
};
export type Mode = keyof typeof modes;
export const pairs: Record<SimulationSlug, [Mode, Mode]> = {
  "thu-tu-lenh": ["grid", "points"],
  "re-nhanh": ["quiz", "score"],
  "vong-lap": ["draw", "sum"],
  "tim-kiem": ["linear", "binary"],
};
export const defaults = {
  array: SEARCH_DATASETS.sorted.join(", "),
  target: "25",
  start: "2",
  reverse: "0",
  moves: "FTFFPF",
  answer: "8",
  score: "5",
  threshold: "5",
  op: ">=",
  turns: "4",
  length: "60",
  angle: "90",
  from: "1",
  stop: "5",
  step: "1",
};
export type Config = typeof defaults;
export type Point = { x: number; y: number; heading: number };
export type Step = TraceFrame & { point?: Point; work?: boolean };
export type Run = {
  frames: Step[];
  code: string[][];
  complexity: string;
  mode: Mode;
};
export const operators = {
  ">=": (x: number, y: number) => x >= y,
  ">": (x: number, y: number) => x > y,
  "<=": (x: number, y: number) => x <= y,
  "<": (x: number, y: number) => x < y,
  "==": (x: number, y: number) => x === y,
  "!=": (x: number, y: number) => x !== y,
};
function integer(raw: string, min = -9999, max = 9999) {
  if (!/^[+-]?\d+$/.test(raw.trim()) || +raw < min || +raw > max)
    throw Error(`Nhập số nguyên từ ${min} đến ${max}.`);
  return Number(raw);
}
export function numbers(raw: string) {
  if (!raw.trim()) return [];
  const parts = raw.trim().split(/\s*,\s*|\s+/);
  if (parts.length > 64) throw Error("Dãy có tối đa 64 số.");
  return parts.map((part) => integer(part));
}
export function simulate(mode: Mode, c: Config): Run {
  const frames: Step[] = [];
  const run = (
    pseudo: string[],
    python: string[],
    complexity = "O(1)",
    cpp?: string[],
  ): Run => ({
    frames,
    mode,
    code: cpp ? [pseudo, python, cpp] : [pseudo, python],
    complexity,
  });
  if (mode === "linear" || mode === "binary") {
    const trace = createSearchTrace(numbers(c.array), integer(c.target), mode);
    if (trace.frames[0].search.phase === "blocked")
      throw Error(
        "Nhị phân cần dãy tăng dần. Hãy sắp xếp bản sao hoặc chọn tuần tự.",
      );
    for (const frame of trace.frames)
      frames.push({ ...frame, work: frame.search.phase === "inspect" });
    const binary = mode === "binary";
    return run(
      binary
        ? [
            "Tìm trong dãy đã sắp",
            "Đặt hai biên",
            "Khi trái ≤ phải",
            "  Chọn ô giữa",
            "  Nếu bằng đích",
            "    Trả chỉ số giữa",
            "  Nếu nhỏ hơn đích",
            "    Bỏ nửa trái",
            "  Ngược lại",
            "    Bỏ nửa phải",
            "Trả −1",
          ]
        : [
            "Tìm trong dãy",
            "Xét lần lượt từng ô",
            "  Nếu bằng đích",
            "    Trả chỉ số ô",
            "Trả −1",
          ],
      [...trace.code],
      binary
        ? "O(log n) · Mỗi lần thu hẹp loại ít nhất nửa khoảng đang xét."
        : "O(n) · Có thể phải xem cả n ô.",
      binary
        ? [
            "int tim(const vector<int>& ds, int dich) {",
            " int trai=0, phai=int(ds.size())-1;",
            " while (trai<=phai) {",
            "  int giua=(trai+phai)/2;",
            "  if (ds[giua]==dich)",
            "    return giua;",
            "  if (ds[giua]<dich)",
            "    trai=giua+1;",
            "  else",
            "    phai=giua-1;",
            " } return -1; }",
          ]
        : [
            "int tim(const vector<int>& ds, int dich) {",
            " for (int i=0; i<int(ds.size()); ++i)",
            "  if (ds[i]==dich)",
            "    return i;",
            " return -1; }",
          ],
    );
  }
  function add(
    line: number | null,
    title: string,
    explanation: string,
    variables: Step["variables"],
    extra: Partial<Step> = {},
  ) {
    frames.push({ line, title, explanation, variables, ...extra });
  }
  if (mode === "grid" || mode === "draw") {
    const grid = mode === "grid";
    const turns = grid ? 0 : integer(c.turns, 0, 100);
    const distance = grid ? 1 : integer(c.length, 1, 200);
    const angle = grid ? 90 : integer(c.angle, -360, 360);
    if (grid && !/^[FTP]{0,40}$/.test(c.moves))
      throw Error("Dùng tối đa 40 lệnh tiến, trái hoặc phải.");
    const commands = grid ? c.moves : "FP".repeat(turns);
    let x = grid ? 2 : 0,
      y = grid ? 3 : 0,
      heading = grid ? -90 : 0;
    const point = () => ({ x, y, heading });
    const vars = () => ({ x: +x.toFixed(2), y: +y.toFixed(2), goc: heading });
    const names = { F: "Tiến", T: "Trái", P: "Phải" };
    const lines = grid
      ? [...commands].map((ch) => names[ch as keyof typeof names])
      : [
          `Lặp ${turns} lần`,
          `  Tiến ${distance} bước`,
          `  Quay phải ${angle}°`,
        ];
    add(
      null,
      "Điểm xuất phát",
      grid
        ? "Bắt đầu ở cột 2, hàng 3, nhìn lên. Chỉ số bắt đầu từ 0."
        : "Bắt đầu tại gốc, hướng sang phải. Trục y tăng xuống dưới.",
      vars(),
      { point: point() },
    );
    for (const [i, ch] of [...commands].entries()) {
      const line = grid ? i + 1 : (i % 2) + 2;
      if (ch === "F") {
        const dx = Math.cos((heading * Math.PI) / 180),
          dy = Math.sin((heading * Math.PI) / 180);
        const nx = x + distance * (grid ? Math.round(dx) : dx),
          ny = y + distance * (grid ? Math.round(dy) : dy);
        if (grid && (nx < 0 || nx > 4 || ny < 0 || ny > 4)) {
          add(
            line,
            "Chạm biên",
            `Lệnh ${i + 1} đi ra ngoài lưới. Hãy quay trước khi tiến.`,
            vars(),
            { point: point(), output: "Dừng ở biên" },
          );
          return run(lines, [], "O(n) · Mỗi lệnh được xét một lần.");
        }
        x = nx;
        y = ny;
      } else heading += ch === "P" ? angle : -angle;
      add(
        line,
        lines[line - 1].trim(),
        ch === "F"
          ? `Tiến ${distance} bước theo hướng hiện tại.`
          : `Đổi hướng tại chỗ. Góc tích lũy so với trục ngang là ${heading}°.`,
        vars(),
        { point: point(), work: true },
      );
    }
    const closed = turns > 0 && Math.hypot(x, y) < 1e-6;
    add(
      null,
      "Đã chạy hết lệnh",
      grid
        ? "Đọc vị trí theo cột, rồi theo hàng."
        : "So sánh điểm cuối với điểm xuất phát.",
      vars(),
      {
        point: point(),
        output: grid
          ? `(${x}, ${y})`
          : turns === 0
            ? "Chưa vẽ"
            : closed
              ? "Đã khép kín"
              : "Chưa khép kín",
      },
    );
    return run(
      lines,
      grid
        ? []
        : [
            `for i in range(${turns}):`,
            `    pen.forward(${distance})`,
            `    pen.right(${angle})`,
          ],
      "O(n) · Số thao tác tỉ lệ với số lệnh hoặc lượt vẽ.",
    );
  }
  add(null, "Sẵn sàng", "Dự đoán kết quả rồi chạy từng bước.", {});
  if (mode === "points") {
    let diem = integer(c.start);
    const commands = c.reverse === "1" ? ["* 2", "+ 3"] : ["+ 3", "* 2"];
    const first = diem;
    add(1, "Điểm ban đầu", `Gán ${diem} cho diem.`, { diem });
    for (const [i, cmd] of commands.entries()) {
      const old = diem;
      diem = cmd === "+ 3" ? diem + 3 : diem * 2;
      add(
        i + 2,
        "Cập nhật điểm",
        `${old} ${cmd} = ${diem}`,
        { diem },
        { work: true },
      );
    }
    add(
      4,
      "In điểm",
      "Thứ tự phép tính quyết định kết quả.",
      { diem },
      { output: diem },
    );
    return run(
      [
        `Bắt đầu từ ${first}`,
        ...commands.map((cmd) => (cmd === "+ 3" ? "Cộng 3" : "Nhân 2")),
        "In điểm",
      ],
      [
        `diem = ${first}`,
        ...commands.map((cmd) => "diem = diem " + cmd),
        "print(diem)",
      ],
    );
  }
  if (mode === "sum") {
    const start = integer(c.from),
      stop = integer(c.stop),
      step = integer(c.step);
    if (!step) throw Error("Bước nhảy phải khác 0.");
    let tong = 0,
      count = 0;
    add(1, "Khởi tạo", "Tổng ban đầu bằng 0.", { tong });
    for (let so = start; step > 0 ? so < stop : so > stop; so += step) {
      if (++count > 100)
        throw Error(
          "Giảm khoảng hoặc tăng độ lớn bước nhảy để có tối đa 100 lượt.",
        );
      add(2, `Lượt ${count}`, `Lấy số ${so}. Mốc dừng ${stop} được loại trừ.`, {
        tong,
        so,
      });
      const old = tong;
      tong += so;
      add(
        3,
        "Cộng vào tổng",
        `${old} + (${so}) = ${tong}`,
        { tong, so },
        { work: true },
      );
    }
    add(4, "In tổng", `Đã cộng ${count} số.`, frames.at(-1)!.variables, {
      output: tong,
    });
    return run(
      [
        "Tổng ban đầu bằng 0",
        `Từ ${start}, dừng trước ${stop}, bước ${step}`,
        "  Cộng số vào tổng",
        "In tổng",
      ],
      [
        "tong = 0",
        `for so in range(${start}, ${stop}, ${step}):`,
        "    tong += so",
        "print(tong)",
      ],
      "O(n) · Mỗi lượt thực hiện một phép cộng.",
    );
  }
  const quiz = mode === "quiz",
    value = integer(quiz ? c.answer : c.score),
    limit = quiz ? 8 : integer(c.threshold);
  const op = quiz ? "==" : c.op;
  if (!Object.hasOwn(operators, op)) throw Error("Hãy chọn phép so sánh.");
  const ok = operators[op as keyof typeof operators](value, limit);
  const yes = quiz ? "Chính xác!" : "Đạt",
    no = quiz ? "Thử lại nhé." : "Thử lại";
  const result = ok ? yes : no,
    branch = ok ? "if" : "else",
    name = quiz ? "tra_loi" : "diem";
  const condition = `${name} ${op} ${limit}`;
  add(1, "Đọc dữ liệu", `${name} = ${value}`, { [name]: value });
  add(
    2,
    ok ? "Điều kiện đúng" : "Điều kiện sai",
    `${value} ${op} ${limit} → ${ok ? "Đúng" : "Sai"}`,
    { [name]: value },
    { branch, work: true },
  );
  add(
    ok ? 3 : 5,
    "Chọn một nhánh",
    "Bỏ qua nhánh còn lại.",
    { [name]: value, ket_qua: result },
    { branch },
  );
  add(
    6,
    "In kết quả",
    "Hai nhánh gặp nhau ở lệnh in.",
    frames.at(-1)!.variables,
    { branch, output: result },
  );
  return run(
    [
      `Nhận ${value}`,
      `Nếu ${condition}`,
      `  Chọn “${yes}”`,
      "Ngược lại",
      `  Chọn “${no}”`,
      "In kết quả",
    ],
    [
      `${name} = ${value}`,
      `if ${condition}:`,
      `    ket_qua = "${yes}"`,
      "else:",
      `    ket_qua = "${no}"`,
      "print(ket_qua)",
    ],
  );
}
