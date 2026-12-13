export const SIMULATION_SLUGS = ["thu-tu-lenh", "re-nhanh", "vong-lap", "tim-kiem"] as const;
export type SimulationSlug = (typeof SIMULATION_SLUGS)[number];

export type Variables = Readonly<Record<string, number | string>>;

export type SearchMethod = "linear" | "binary";
export type SearchPhase = "ready" | "bounds" | "inspect" | "compare" | "narrow" | "found" | "not-found" | "blocked";

export type SearchState = Readonly<{
  phase: SearchPhase;
  method: SearchMethod;
  target: number | null;
  values: readonly number[];
  low: number;
  high: number;
  current: number | null;
  checked: readonly number[];
  found: number | null;
}>;

export type TraceFrame = {
  line: number | null;
  title: string;
  explanation: string;
  variables: Variables;
  output?: number | string;
  search?: SearchState;
  branch?: "if" | "else";
  completedLoops?: number;
};

export type Trace = {
  code: readonly string[];
  frames: readonly TraceFrame[];
};

export type SearchFrame = TraceFrame & { search: SearchState };
export type SearchTrace = Omit<Trace, "frames"> & { frames: readonly SearchFrame[] };

export function isSimulationSlug(slug: string): slug is SimulationSlug {
  return SIMULATION_SLUGS.some((simulation) => simulation === slug);
}

export type SequenceOrder = "add-first" | "multiply-first";

const ADD_POINTS = { code: "diem = diem + 3", title: "Cộng thêm 3 điểm", sign: "+", operand: 3, apply: (value: number) => value + 3 };
const DOUBLE_POINTS = { code: "diem = diem * 2", title: "Nhân đôi số điểm", sign: "×", operand: 2, apply: (value: number) => value * 2 };

export function createSequenceTrace(order: SequenceOrder = "add-first"): Trace {
  const commands = order === "add-first" ? [ADD_POINTS, DOUBLE_POINTS] : [DOUBLE_POINTS, ADD_POINTS];
  let score = 2;
  const frames: TraceFrame[] = [
    { line: null, title: "Sẵn sàng chạy", explanation: "Python chạy từng dòng lệnh theo thứ tự từ trên xuống.", variables: {} },
    { line: 1, title: "Gán điểm ban đầu", explanation: "Biến diem nhận giá trị 2.", variables: { diem: score } },
  ];
  for (const [index, { title, sign, operand, apply }] of commands.entries()) {
    const next = apply(score);
    frames.push({
      line: index + 2,
      title,
      explanation: `Python tính ${score} ${sign} ${operand} = ${next} rồi lưu kết quả vào diem.`,
      variables: { diem: next },
    });
    score = next;
  }
  frames.push({
    line: 4,
    title: "In kết quả",
    explanation: `print(diem) hiển thị giá trị hiện tại của diem là ${score}.`,
    variables: { diem: score },
    output: score,
  });
  return { code: ["diem = 2", ...commands.map((command) => command.code), "print(diem)"], frames };
}

export function createBranchTrace(score: number): Trace {
  const passes = score >= 5;
  const branch = passes ? "if" : "else";
  const result = passes ? "Đạt" : "Thử lại";
  const resultVariables = { diem: score, ket_qua: `"${result}"` };
  return {
    code: [
      `diem = ${score}`,
      "if diem >= 5:",
      '    ket_qua = "Đạt"',
      "else:",
      '    ket_qua = "Thử lại"',
      "print(ket_qua)",
    ],
    frames: [
      {
        line: null,
        title: "Sẵn sàng chạy",
        explanation: "Thử đổi điểm rồi quan sát nhánh mà chương trình đi vào.",
        variables: {},
      },
      {
        line: 1,
        title: "Gán điểm",
        explanation: `Biến diem nhận giá trị ${score}.`,
        variables: { diem: score },
      },
      {
        line: 2,
        title: passes ? "Điều kiện đúng" : "Điều kiện sai",
        explanation: passes
          ? `${score} lớn hơn hoặc bằng 5 nên Python đi vào nhánh if.`
          : `${score} nhỏ hơn 5 nên Python đi vào nhánh else.`,
        variables: { diem: score },
        branch,
      },
      {
        line: passes ? 3 : 5,
        title: passes ? "Chạy nhánh if" : "Chạy nhánh else",
        explanation: `Nhánh này gán chuỗi “${result}” cho ket_qua.`,
        variables: resultVariables,
        branch,
      },
      {
        line: 6,
        title: "In kết quả",
        explanation: "Python tiếp tục ở dòng phía sau câu lệnh if/else.",
        variables: resultVariables,
        output: result,
        branch,
      },
    ],
  };
}

export function createLoopTrace(count: number): Trace {
  const frames: TraceFrame[] = [
    {
      line: null,
      title: "Sẵn sàng chạy",
      explanation: "Vòng lặp cộng từng số do range() tạo ra vào biến tong.",
      variables: {},
    },
    {
      line: 1,
      title: "Khởi tạo tổng",
      explanation: "Biến tong bắt đầu ở 0.",
      variables: { tong: 0 },
    },
  ];
  let total = 0;

  for (let value = 1; value <= count; value++) {
    frames.push({
      line: 2,
      title: `Lượt ${value} trong ${count}`,
      explanation: `Vòng lặp lấy số ${value} từ range() và gán cho so.`,
      variables: { tong: total, so: value },
      completedLoops: value - 1,
    });
    const nextTotal = total + value;
    frames.push({
      line: 3,
      title: "Cộng vào tổng",
      explanation: `tong += so cập nhật tong thành ${total} + ${value} = ${nextTotal}.`,
      variables: { tong: nextTotal, so: value },
      completedLoops: value,
    });
    total = nextTotal;
  }

  frames.push({
    line: 2,
    title: "Kết thúc vòng lặp",
    explanation: `range(1, ${count + 1}) dừng trước ${count + 1}. Python chuyển đến lệnh in.`,
    variables: count > 0 ? { tong: total, so: count } : { tong: total },
    completedLoops: count,
  });
  frames.push({
    line: 4,
    title: "In tổng",
    explanation: `Sau ${count} lượt lặp, giá trị của tong là ${total}.`,
    variables: count > 0 ? { tong: total, so: count } : { tong: total },
    output: total,
    completedLoops: count,
  });

  return {
    code: ["tong = 0", `for so in range(1, ${count + 1}):`, "    tong += so", "print(tong)"],
    frames,
  };
}

export const SEARCH_DATASETS = {
  sorted: [3, 7, 12, 19, 25, 34, 46, 58],
  unsorted: [19, 3, 46, 12, 58, 7, 25, 34],
  empty: [],
} as const;

export type SearchDataset = keyof typeof SEARCH_DATASETS;

const LINEAR_CODE = [
  "def tim_tuan_tu(ds, dich):",
  "    for i in range(len(ds)):",
  "        if ds[i] == dich:",
  "            return i",
  "    return -1",
];

const BINARY_CODE = [
  "def tim_nhi_phan(ds, dich):",
  "    trai, phai = 0, len(ds) - 1",
  "    while trai <= phai:",
  "        giua = (trai + phai) // 2",
  "        if ds[giua] == dich:",
  "            return giua",
  "        if ds[giua] < dich:",
  "            trai = giua + 1",
  "        else:",
  "            phai = giua - 1",
  "    return -1",
];

export function createSearchTrace(
  input: readonly number[],
  requestedTarget: number | null,
  method: SearchMethod,
): SearchTrace {
  const values = Object.freeze([...input]);
  const target = Number.isSafeInteger(requestedTarget) ? requestedTarget : null;
  const frames: SearchFrame[] = [];
  const variables: Record<string, number> = {};
  const checked: number[] = [];
  let low = 0;
  let high = values.length - 1;
  let current: number | null = null;
  let found: number | null = null;

  const code = method === "linear" ? LINEAR_CODE : BINARY_CODE;
  const trace: SearchTrace = { code, frames };

  function addStep(
    phase: SearchPhase,
    line: number | null,
    title: string,
    explanation: string,
    output?: number,
  ) {
    frames.push({
      line,
      title,
      explanation,
      variables: { ...variables },
      output,
      search: { phase, method, target, values, low, high, current, checked: [...checked], found },
    });
  }

  if (target === null) {
    addStep("blocked", null, "Cần số muốn tìm", "Nhập một số nguyên để bắt đầu.");
    return trace;
  }
  if (values.some((value) => !Number.isFinite(value))) {
    addStep("blocked", null, "Dãy có giá trị không hợp lệ", "Chọn dãy gồm các số hữu hạn để tiếp tục.");
    return trace;
  }

  variables.dich = target;
  if (method === "binary" && values.some((value, index) => index > 0 && value < values[index - 1])) {
    addStep(
      "blocked",
      null,
      "Cần dãy đã sắp xếp",
      "Chọn dãy tăng dần để dùng tìm kiếm nhị phân, hoặc chuyển sang tìm kiếm tuần tự để thử dãy xáo trộn.",
    );
    return trace;
  }

  addStep("ready", null, "Sẵn sàng tìm", `Hãy tìm số ${target}. Chỉ số của ô đầu tiên là 0.`);

  if (method === "linear") {
    for (const [index, value] of values.entries()) {
      low = index;
      current = index;
      variables.i = index;
      addStep("inspect", 2, "Xét ô tiếp theo", `i = ${index} nên Python đọc ds[${index}].`);

      checked.push(index);
      if (value === target) {
        addStep("compare", 3, "Hai số bằng nhau", `ds[${index}] = ${target} bằng số muốn tìm.`);
        found = index;
        addStep("found", 4, "Tìm thấy", `Hàm trả về chỉ số ${index}.`, index);
        return trace;
      }

      addStep("compare", 3, "Hai số khác nhau", `ds[${index}] = ${value}. Hãy đi tiếp sang ô kế bên.`);
    }

    low = values.length;
    current = null;
    addStep("not-found", 5, "Không tìm thấy", `Đã xét hết dãy. Hàm trả về -1 vì dãy không chứa số ${target}.`, -1);
    return trace;
  }

  variables.trai = low;
  variables.phai = high;
  addStep(
    "bounds",
    2,
    "Đặt hai biên",
    values.length === 0 ? "Dãy rỗng nên không có ô nào để xét." : `Xét từ chỉ số ${low} đến ${high}.`,
  );

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const value = values[middle];
    current = middle;
    variables.giua = middle;
    addStep(
      "inspect",
      4,
      "Chọn ô giữa",
      `Chỉ số giữa là (${low} + ${high}) // 2 = ${middle}. Toán tử // lấy phần nguyên.`,
    );

    checked.push(middle);
    if (value === target) {
      addStep("compare", 5, "Hai số bằng nhau", `ds[${middle}] = ${target} bằng số muốn tìm.`);
      found = middle;
      addStep("found", 6, "Tìm thấy", `Hàm trả về chỉ số ${middle}.`, middle);
      return trace;
    }

    const searchRight = value < target;
    addStep(
      "compare",
      5,
      "Hai số khác nhau",
      `ds[${middle}] = ${value}, khác với số ${target}. Xét tiếp điều kiện để chọn nửa còn lại.`,
    );
    addStep(
      "compare",
      7,
      "Chọn nửa để tìm tiếp",
      `Ô giữa có giá trị ${value}, ${searchRight ? "nhỏ hơn" : "lớn hơn"} ${target}. Tiếp tục ở nửa ${searchRight ? "phải" : "trái"}.`,
    );
    current = null;

    if (searchRight) {
      low = middle + 1;
      variables.trai = low;
      addStep("narrow", 8, "Thu hẹp về bên phải", `Bỏ qua ô giữa và các ô bên trái. Biên trái mới là ${low}.`);
    } else {
      high = middle - 1;
      variables.phai = high;
      addStep("narrow", 10, "Thu hẹp về bên trái", `Bỏ qua ô giữa và các ô bên phải. Biên phải mới là ${high}.`);
    }
  }

  addStep("not-found", 11, "Không tìm thấy", "Biên trái vượt biên phải. Khoảng tìm đã rỗng nên hàm trả về -1.", -1);
  return trace;
}
