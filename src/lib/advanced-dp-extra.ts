import type { AdvancedFrame, AdvancedLab } from "./advanced-types.ts";

type Cell = string | number | null;
type Snapshot = Partial<
  Pick<AdvancedFrame, "active" | "done" | "columns" | "labels" | "vars">
>;
type Step = (
  line: number,
  values: Cell[],
  detail: string,
  snapshot?: Snapshot,
) => void;
type Solver = (input: string, step: Step) => string | number;

function lab(
  slug: string,
  title: string,
  summary: string,
  inputLabel: string,
  examples: [string, string, string],
  code: string[],
  solve: Solver,
  category: AdvancedLab["category"] = "dp",
  lesson = slug,
): AdvancedLab {
  return {
    slug,
    title,
    summary,
    inputLabel,
    category,
    lesson,
    cheatsheet: lesson,
    examples: examples.map((input, i) => ({
      label: ["Ví dụ chính", "Đổi dữ liệu", "Trường hợp biên"][i],
      input,
    })),
    code: [...code, "Trả kết quả"],
    run(input) {
      if (input.length > 400) throw Error("Dữ liệu dài quá 400 ký tự.");
      const frames: AdvancedFrame[] = [];
      const step: Step = (line, values, detail, snapshot = {}) => {
        frames.push({
          line,
          title: code[line],
          detail,
          values: [...values],
          ...snapshot,
        });
      };
      const output = solve(input.trim(), step);
      if (frames.length === 0) throw Error("Không có trạng thái để hiển thị.");
      frames.push({
        ...frames.at(-1)!,
        line: code.length,
        title: "Hoàn tất",
        detail: "Đã xét hết các trạng thái cần thiết.",
        output: String(output),
      });
      return frames;
    },
  };
}

function fields(input: string, count: number) {
  const pieces = input.split("|").map((part) => part.trim());
  if (pieces.length !== count)
    throw Error(`Nhập ${count} phần, cách bằng dấu |.`);
  return pieces;
}
function nums(input: string, min = 1, max = 18, lo = -99, hi = 99) {
  const tokens = input.trim().split(/[\s,]+/);
  const values = tokens.map(Number);
  if (
    tokens.length < min ||
    tokens.length > max ||
    tokens.some(
      (t, i) => !/^-?\d+$/.test(t) || values[i] < lo || values[i] > hi,
    )
  )
    throw Error(`Cần ${min} đến ${max} số nguyên từ ${lo} đến ${hi}.`);
  return values;
}
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
const one = (input: string, lo: number, hi: number) =>
  nums(input, 1, 1, lo, hi)[0];
function letters(input: string, wild = false) {
  if (input.length > 16 || !(wild ? /^[a-z?*]*$/i : /^[a-z]*$/i).test(input))
    throw Error(
      "Dùng tối đa 16 ký tự chữ cái Latin và ký hiệu mẫu nếu được yêu cầu.",
    );
  return [...input];
}
function table(n: number, cols: number, initial: Cell = null) {
  const cells: Cell[] = Array(n * cols).fill(initial);
  return { cells, idx: (r: number, c: number) => r * cols + c, columns: cols };
}
function palindrome(text: string[], lo: number, hi: number) {
  while (lo < hi) if (text[lo++] !== text[hi--]) return false;
  return true;
}

const palindromePieces = lab(
  "hsg11-dp-cat-chuoi-thanh-doi-xung",
  "Chia chuỗi thành ít đoạn đối xứng nhất",
  "Thử đoạn đối xứng cuối của mỗi tiền tố và truy vết các điểm cắt.",
  "Chuỗi chữ cái, tối đa 16 ký tự.",
  ["aab", "abacdc", "racecar"],
  [
    "Đặt dp[0] = 0",
    "Thử đoạn đối xứng kết thúc ở vị trí i",
    "Lưu điểm cắt tốt nhất",
  ],
  (input, step) => {
    const a = letters(input);
    const dp: Cell[] = [0, ...a.map(() => null)];
    const prev = [0];
    step(0, dp, "Tiền tố rỗng cần 0 đoạn.");
    for (let i = 1; i <= a.length; i++) {
      for (let j = 0; j < i; j++) {
        if (!palindrome(a, j, i - 1)) continue;
        const candidate = Number(dp[j]) + 1;
        if (dp[i] === null || candidate < Number(dp[i])) {
          dp[i] = candidate;
          prev[i] = j;
        }
        step(
          1,
          dp,
          `Đoạn cuối ${a.slice(j, i).join("")} cho ứng viên ${candidate} đoạn.`,
          { active: [j, i] },
        );
      }
    }
    const pieces = [];
    for (let i = a.length; i > 0; i = prev[i])
      pieces.unshift(a.slice(prev[i], i).join(""));
    step(2, dp, `Các đoạn: ${pieces.join(" | ") || "rỗng"}.`);
    return `${dp[a.length]} đoạn`;
  },
);

const distinctParts = lab(
  "hsg11-dp-chia-thanh-tong-khac-nhau",
  "Phân tích số thành tổng các số nguyên dương khác nhau",
  "Đếm phân hoạch bằng cách duyệt tổng giảm dần để mỗi số hạng chỉ xuất hiện một lần.",
  "Tổng cần phân hoạch từ 0 đến 24.",
  ["8", "12", "0"],
  [
    "Đặt dp[0] = 1",
    "Duyệt số hạng x và cập nhật dp[s] từ dp[s − x] theo s giảm",
  ],
  (input, step) => {
    const n = one(input, 0, 24);
    const dp = seq(n + 1).map((i) => +(i === 0));
    step(0, dp, "Tổng 0 có một cách là tập số hạng rỗng.");
    for (let x = 1; x <= n; x++) {
      const active = [];
      for (let s = n; s >= x; s--) {
        if (dp[s - x]) active.push(s);
        dp[s] += dp[s - x];
      }
      step(1, dp, `Chỉ thêm ${x} từ những trạng thái chưa dùng số hạng này.`, {
        active,
        vars: { x },
      });
    }
    return dp[n];
  },
);

const exactCount = lab(
  "hsg11-dp-chinh-xac-k-so-voi-toi-da-k",
  "So sánh hai cách chọn đúng k hoặc tối đa k phần tử",
  "Giữ trạng thái theo số lượng đã chọn để thấy tác động của giá trị âm.",
  "Nhập k | danh sách giá trị. Mỗi phần tử được lấy tối đa một lần.",
  ["3 | 7 -5 2 -1", "2 | 8 1 5", "0 | -2 -5"],
  [
    "Đặt dp[0] = 0, các số lượng khác chưa đạt",
    "Cập nhật theo số lượng giảm dần",
  ],
  (input, step) => {
    const [size, raw] = fields(input, 2),
      a = nums(raw);
    const k = one(size, 0, a.length);
    const dp: Cell[] = [0, ...Array(k).fill(null)];
    step(0, dp, "Ô rỗng biểu diễn số lượng chưa thể chọn.");
    for (const value of a) {
      const active = [];
      for (let c = k; c >= 1; c--) {
        if (dp[c - 1] === null) continue;
        const take = Number(dp[c - 1]) + value;
        if (dp[c] === null || take > Number(dp[c])) {
          dp[c] = take;
          active.push(c);
        }
      }
      step(1, dp, `Xét chọn hoặc bỏ giá trị ${value}.`, { active });
    }
    return `Đúng ${k}: ${dp[k]}. Tối đa ${k}: ${Math.max(...dp.map((cell) => (cell === null ? -Infinity : Number(cell))))}.`;
  },
);

function separated(mode: "line" | "ring" | "rest") {
  const ring = mode === "ring",
    rest = mode === "rest";
  const spec = ring
    ? [
        "hsg11-dp-tren-vong-tron-khong-ke-nhau",
        "Chọn các ô không kề nhau trên vòng tròn để tối đa hóa tổng",
        "Tách hai trường hợp bằng cách loại đầu hoặc loại cuối.",
      ]
    : rest
      ? [
          "hsg11-dp-lich-viec-co-thoi-gian-nghi",
          "Lập lịch với hai ngày nghỉ giữa các lần làm việc",
          "Chọn ngày đem lại điểm cao với hai ngày nghỉ bắt buộc giữa các lần làm.",
        ]
      : [
          "hsg11-dp-chon-phan-tu-khong-ke-nhau",
          "Chọn các phần tử không kề nhau có tổng lớn nhất",
          "So sánh bỏ phần tử hiện tại với lấy nó và bỏ phần tử liền trước.",
        ];
  return lab(
    spec[0],
    spec[1],
    spec[2],
    "Danh sách các giá trị, cách nhau bằng khoảng trắng.",
    [ring ? "9 2 7 8 10" : "4 2 7 8 1", "6 -3 8 4 9 1", "-8"],
    ["Khởi tạo tiền tố rỗng", "Chọn hoặc bỏ phần tử hiện tại"],
    (input, step) => {
      const a = nums(input),
        gap = rest ? 3 : 2;
      function scan(values: number[], label: string) {
        const dp: Cell[] = [0, ...values.map(() => null)];
        step(0, dp, label);
        values.forEach((value, i) => {
          const j = i + 1,
            parent = Math.max(0, j - gap);
          const take = Number(dp[parent]) + value,
            skip = Number(dp[i]);
          dp[j] = Math.max(take, skip);
          step(1, dp, `${label} Lấy: ${take}. Bỏ: ${skip}.`, {
            active: [j],
            vars: { j, parent },
          });
        });
        return Number(dp.at(-1));
      }
      return ring && a.length > 1
        ? Math.max(
            scan(a.slice(0, -1), "Loại ô cuối."),
            scan(a.slice(1), "Loại ô đầu."),
          )
        : scan(a, "Xét từ trái sang phải.");
    },
  );
}

const matrixChain = lab(
  "hsg11-dp-chuoi-ma-tran",
  "Tối ưu thứ tự nhân chuỗi ma trận",
  "Thử điểm tách mỗi khoảng và tìm cách đặt ngoặc ít phép nhân vô hướng nhất.",
  "Danh sách kích thước d₀ d₁ … dₙ, ma trận i có kích thước dᵢ₋₁ × dᵢ.",
  ["10 30 5 60", "5 10 3 12 5", "3 7"],
  ["Đường chéo có chi phí 0", "Thử điểm tách k và giữ chi phí nhỏ nhất"],
  (input, step) => {
    const d = nums(input, 2, 9, 1, 60),
      n = d.length - 1;
    const { cells, idx, columns } = table(n, n);
    for (let i = 0; i < n; i++) cells[idx(i, i)] = 0;
    step(0, cells, "Không cần nhân khi đoạn chỉ có một ma trận.", { columns });
    for (let len = 2; len <= n; len++)
      for (let l = 0; l + len <= n; l++) {
        const r = l + len - 1,
          p = idx(l, r);
        for (let k = l; k < r; k++) {
          const cost =
            Number(cells[idx(l, k)]) +
            Number(cells[idx(k + 1, r)]) +
            d[l] * d[k + 1] * d[r + 1];
          cells[p] = Math.min(Number(cells[p] ?? Infinity), cost);
          step(
            1,
            cells,
            `Tách sau ma trận ${k + 1}, ứng viên ${cost} phép nhân.`,
            { active: [p, idx(l, k), idx(k + 1, r)], columns },
          );
        }
      }
    return `${cells[idx(0, n - 1)]} phép nhân`;
  },
);

const longestPalindrome = lab(
  "hsg11-dp-day-con-doi-xung-dai-nhat",
  "Dãy con đối xứng dài nhất",
  "Dùng DP đoạn để giữ cặp ký tự hai đầu hoặc bỏ một đầu.",
  "Chuỗi chữ cái, tối đa 16 ký tự.",
  ["bbbab", "character", "abc"],
  ["Đoạn một ký tự có độ dài 1", "Ghép hai đầu trùng hoặc lấy đoạn bỏ một đầu"],
  (input, step) => {
    const n = letters(input).length,
      { cells, columns, idx } = table(n, n);
    for (let i = 0; i < n; i++) cells[idx(i, i)] = 1;
    step(0, cells, "Một ký tự tự tạo dãy con đối xứng.", {
      columns: Math.max(1, columns),
    });
    for (let len = 2; len <= n; len++)
      for (let l = 0; l + len <= n; l++) {
        const r = l + len - 1,
          p = idx(l, r);
        const pair = input[l] === input[r];
        cells[p] = pair
          ? 2 + (len > 2 ? Number(cells[idx(l + 1, r - 1)]) : 0)
          : Math.max(
              Number(cells[idx(l + 1, r)]),
              Number(cells[idx(l, r - 1)]),
            );
        step(
          1,
          cells,
          `Đoạn [${l}, ${r}]: ${pair ? "ký tự hai đầu giống nhau." : "thử bỏ một đầu."}`,
          { columns, active: [p] },
        );
      }
    return n ? Number(cells[n - 1]) : 0;
  },
);

function scalarSequence(domino: boolean) {
  return lab(
    domino
      ? "hsg11-dp-lat-bang-hai-hang-domino"
      : "hsg11-dp-day-nen-bang-cach-buoc",
    domino ? "Đếm cách lát bảng 2 × n bằng domino" : "Đếm cách leo cầu thang với bước nhảy 1 hoặc 3 bậc",
    domino
      ? "Đếm cách lát khi mép cuối dùng một viên dọc hoặc hai viên ngang."
      : "Phân lớp các cách leo theo bước cuối cùng.",
    "Nhập n từ 0 đến 18.",
    ["6", "10", "0"],
    [
      "Đặt dp[0] = 1",
      domino ? "Cộng dp[i−1] với dp[i−2]" : "Cộng dp[i−1] với dp[i−3]",
    ],
    (input, step) => {
      const n = one(input, 0, 18),
        jump = domino ? 2 : 3;
      const dp: Cell[] = [1, ...Array(n).fill(null)];
      step(0, dp, "Có đúng một cách hoàn tất phần rỗng.");
      for (let i = 1; i <= n; i++) {
        dp[i] = Number(dp[i - 1]) + (i >= jump ? Number(dp[i - jump]) : 0);
        step(
          1,
          dp,
          `Gộp những phương án kết thúc bằng ${domino ? "viên dọc hoặc cặp viên ngang" : "bước 1 hoặc bước 3"}.`,
          { active: [i] },
        );
      }
      return Number(dp[n]);
    },
  );
}

const switchCost = lab(
  "hsg11-dp-dong-tien-va-phi-chuyen-trang-thai",
  "Lập lịch tối ưu khi chuyển trạng thái có chi phí",
  "Theo dõi chi phí tối ưu khi kết thúc mỗi ngày ở trạng thái A hoặc B.",
  "Phí chuyển | chi phí A B của từng ngày, ngăn ngày bằng dấu chấm phẩy.",
  ["2 | 3 5; 4 1; 2 6", "0 | 3 5; 4 1; 2 6", "9 | 4 2"],
  ["Khởi tạo chi phí ngày đầu", "So sánh ở lại với chuyển trạng thái có phí"],
  (input, step) => {
    const [fee, raw] = fields(input, 2),
      p = one(fee, 0, 99);
    const days = raw.split(";").map((s) => nums(s, 2, 2, 0));
    if (days.length > 12) throw Error("Tối đa 12 ngày.");
    const costs: Cell[] = Array(days.length * 2).fill(null);
    [costs[0], costs[1]] = days[0];
    const labels = days.flatMap((_, i) => [
      `Ngày ${i + 1} · A`,
      `Ngày ${i + 1} · B`,
    ]);
    step(0, costs, "Ngày đầu chưa phải trả phí chuyển.", {
      columns: 2,
      labels,
    });
    for (let i = 1; i < days.length; i++) {
      const [stayA, stayB] = costs.slice(2 * i - 2, 2 * i).map(Number);
      costs[2 * i] = days[i][0] + Math.min(stayA, stayB + p);
      costs[2 * i + 1] = days[i][1] + Math.min(stayB, stayA + p);
      step(
        1,
        costs,
        `A: so sánh ${stayA} và ${stayB + p}. B: so sánh ${stayB} và ${stayA + p} trước khi cộng chi phí ngày.`,
        { columns: 2, labels, active: [2 * i, 2 * i + 1] },
      );
    }
    return `Chi phí nhỏ nhất: ${Math.min(...costs.slice(-2).map(Number))}`;
  },
);

function binaryMatrix(input: string) {
  const rows = input
    .split(/[;\n]+/)
    .map((row) => row.trim().replace(/\s+/g, ""));
  if (
    rows.length > 8 ||
    rows[0].length > 10 ||
    rows.some((row) => row.length !== rows[0].length || !/^[01]+$/.test(row))
  ) {
    throw Error("Cần ma trận 0/1 có cùng độ dài mỗi hàng, tối đa 8 × 10.");
  }
  return rows.map((row) => [...row].map(Number));
}
const squares = lab(
  "hsg11-dp-hinh-chu-nhat-thanh-hinh-vuong",
  "Đếm hình vuông chỉ chứa số 1",
  "Mỗi ô chứa số hình vuông kết thúc ở góc dưới phải tại ô đó.",
  "Các hàng 0/1 cách bằng dấu chấm phẩy hoặc xuống dòng.",
  ["111; 111", "101; 111; 111", "0"],
  [
    "Khởi tạo bảng cạnh hình vuông",
    "Ô 1 nhận 1 + min(trên, trái, chéo), ô 0 nhận 0",
  ],
  (input, step) => {
    const a = binaryMatrix(input),
      { cells, idx, columns } = table(a.length, a[0].length);
    const read = (r: number, c: number) =>
      r < 0 || c < 0 ? 0 : Number(cells[idx(r, c)]);
    let total = 0;
    step(0, cells, "Bảng bắt đầu chưa xét ô nào.", { columns });
    a.forEach((row, r) =>
      row.forEach((v, c) => {
        const p = idx(r, c);
        cells[p] = v
          ? 1 + Math.min(read(r - 1, c), read(r, c - 1), read(r - 1, c - 1))
          : 0;
        total += Number(cells[p]);
        step(
          1,
          cells,
          `Ô (${r + 1}, ${c + 1}) có giá trị ${v} và thêm ${cells[p]} hình vuông.`,
          { columns, active: [p], vars: { Tổng: total } },
        );
      }),
    );
    return `${total} hình vuông`;
  },
);
const rectangles = lab(
  "hsg11-dp-ma-tran-nhi-phan-toan-o",
  "Tìm hình chữ nhật lớn nhất chỉ chứa số 1",
  "Đổi từng hàng thành biểu đồ chiều cao và dùng ngăn xếp tìm diện tích lớn nhất.",
  "Các hàng 0/1 cách bằng dấu chấm phẩy hoặc xuống dòng.",
  ["1011; 1111; 0111", "11; 11; 11", "0"],
  [
    "Cập nhật chiều cao cột ở hàng mới",
    "Lấy cột khỏi ngăn xếp để chốt một hình chữ nhật",
  ],
  (input, step) => {
    const a = binaryMatrix(input),
      heights = a[0].map(() => 0);
    let best = 0;
    a.forEach((row, r) => {
      row.forEach((v, c) => {
        heights[c] = v ? heights[c] + 1 : 0;
      });
      const stack: number[] = [];
      step(
        0,
        heights,
        `Hàng ${r + 1}: nối các cột có ô 1, đặt lại cột có ô 0.`,
        { vars: { "Diện tích tốt nhất": best } },
      );
      for (let c = 0; c <= heights.length; c++) {
        const current = heights[c] ?? 0;
        while (stack.length && heights[stack.at(-1)!] > current) {
          const j = stack.pop()!;
          const left = (stack.at(-1) ?? -1) + 1,
            area = heights[j] * (c - left);
          best = Math.max(best, area);
          step(
            1,
            heights,
            `Chiều cao ${heights[j]} phủ cột ${left + 1} đến ${c}, diện tích ${area}.`,
            { active: [j], vars: { "Tốt nhất": best } },
          );
        }
        if (c < heights.length) stack.push(c);
      }
    });
    return `Diện tích lớn nhất: ${best}`;
  },
);

const wildcard = lab(
  "hsg11-dp-khop-chuoi-voi-ky-tu-tuy-chon",
  "So khớp chuỗi với ký tự đại diện ? và *",
  "Theo dõi khi dấu * khớp rỗng hoặc tiếp tục ăn ký tự văn bản.",
  "Văn bản | mẫu. Dùng ký tự Latin, ? khớp một ký tự, * khớp 0 hoặc nhiều ký tự.",
  ["abbbc | a*c", "abc | a?d", " | **"],
  ["Đặt dp[0, 0] = đúng", "Cập nhật khả năng khớp hai tiền tố"],
  (input, step) => {
    const [raw, pattern] = fields(input, 2),
      a = letters(raw),
      b = letters(pattern, true);
    const { cells, idx, columns } = table(a.length + 1, b.length + 1);
    cells[0] = 1;
    const labels = cells.map(
      (_, i) => `${Math.floor(i / columns)}, ${i % columns}`,
    );
    step(0, cells, "Hai tiền tố rỗng khớp nhau.", { columns, labels });
    for (let i = 0; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++) {
        const current = b[j - 1],
          p = idx(i, j);
        const hit =
          current === "*"
            ? cells[idx(i, j - 1)] === 1 ||
              (i > 0 && cells[idx(i - 1, j)] === 1)
            : i > 0 &&
              (current === "?" || a[i - 1] === current) &&
              cells[idx(i - 1, j - 1)] === 1;
        cells[p] = Number(hit);
        step(
          1,
          cells,
          current === "*"
            ? "Thử dấu * khớp rỗng hoặc ăn thêm một ký tự."
            : `Đối chiếu ký tự cuối với ${current}.`,
          { columns, labels, active: [p] },
        );
      }
    return (a.length === 0 && b.length === 0) ||
      cells[idx(a.length, b.length)] === 1
      ? "Khớp mẫu"
      : "Không khớp mẫu";
  },
);

const subsequence = lab(
  "hsg11-dp-nhan-chuoi-mot-mau",
  "Đếm số dãy con khớp với mẫu",
  "Cập nhật ngược theo độ dài tiền tố để mỗi ký tự văn bản chỉ được dùng một lần.",
  "Văn bản | mẫu. Chữ cái Latin, mỗi phần tối đa 16 ký tự.",
  ["babgbag | bag", "aaaa | aa", "ab | abc"],
  ["Tiền tố mẫu rỗng có một cách", "Duyệt ngược mẫu và cộng khi ký tự trùng"],
  (input, step) => {
    const [raw, pattern] = fields(input, 2),
      a = letters(raw),
      b = letters(pattern);
    const dp = seq(b.length + 1).map((i) => +(i === 0));
    step(0, dp, "Chọn không có ký tự khớp được mẫu rỗng.");
    a.forEach((ch, i) => {
      const active = [];
      for (let j = b.length; j >= 1; j--)
        if (b[j - 1] === ch) {
          dp[j] += dp[j - 1];
          active.push(j);
        }
      step(
        1,
        dp,
        `Văn bản vị trí ${i + 1}: ${ch}. Các ô đang xét nhận số cách nối ký tự này.`,
        { active },
      );
    });
    return `${dp[b.length]} cách`;
  },
);
const partition = lab(
  "hsg11-dp-phan-doan-day-thanh-k-nhom",
  "Chia dãy thành k đoạn để tối thiểu hóa tổng bình phương",
  "Chọn vị trí bắt đầu nhóm cuối để tối thiểu hóa tổng bình phương tổng của các đoạn.",
  "Số nhóm k | dãy các giá trị.",
  ["2 | 1 2 3 4", "3 | 3 -2 1 5 -4", "1 | 2 3"],
  ["Đặt dp[0, 0] = 0", "Thử tách nhóm cuối ở từng vị trí hợp lệ"],
  (input, step) => {
    const [group, raw] = fields(input, 2),
      a = nums(raw, 1, 12);
    const k = one(group, 1, Math.min(6, a.length)),
      n = a.length;
    const prefix = [0];
    a.forEach((v, i) => prefix.push(prefix[i] + v));
    const { cells, columns, idx } = table(k + 1, n + 1);
    cells[0] = 0;
    step(0, cells, "Chỉ có cách chia dãy rỗng thành 0 đoạn ban đầu.", {
      columns,
    });
    for (let g = 1; g <= k; g++)
      for (let i = g; i <= n; i++) {
        const p = idx(g, i);
        let cut = 0;
        for (let j = g - 1; j < i; j++) {
          const prior = cells[idx(g - 1, j)];
          if (prior === null) continue;
          const score = Number(prior) + (prefix[i] - prefix[j]) ** 2;
          if (cells[p] === null || score < Number(cells[p])) {
            cells[p] = score;
            cut = j;
          }
        }
        step(
          1,
          cells,
          `Chia ${i} phần tử thành ${g} nhóm. Nhóm cuối tốt nhất bắt đầu sau ${cut} phần tử.`,
          { columns, active: [p], vars: { g, i, cut } },
        );
      }
    return `Chi phí nhỏ nhất: ${cells[idx(k, n)]}`;
  },
);

const wordBreak = lab(
  "hsg11-dp-tu-dien-tach-chuoi",
  "Tách chuỗi thành các từ có trong từ điển",
  "Đánh dấu tiền tố đến được và truy vết từ cuối cùng.",
  "Chuỗi | từ điển, các từ cách nhau bằng dấu cách.",
  [
    "applepie | apple pie app",
    "catsandog | cats dog sand and cat",
    "aaaa | a aa",
  ],
  ["Tiền tố rỗng tách được", "Đánh dấu đích nếu nối được một từ"],
  (input, step) => {
    const [raw, rawDict] = fields(input, 2),
      n = letters(raw).length;
    const words = [...new Set(rawDict.split(/\s+/))];
    if (words.length > 12 || words.some((word) => !letters(word).length))
      throw Error("Nhập tối đa 12 từ khác rỗng.");
    const dp = seq(n + 1).map((i) => +(i === 0)),
      prev = [0];
    step(
      0,
      dp,
      "□ tại chỉ số i biểu diễn tiền tố dài i; 1 nghĩa là tách được.",
    );
    for (let i = 0; i < n; i++)
      if (dp[i])
        for (const word of words) {
          if (!raw.startsWith(word, i)) continue;
          const j = i + word.length;
          dp[j] = 1;
          prev[j] = i;
          step(1, dp, `Nối '${word}' từ vị trí ${i} đến ${j}.`, {
            active: [i, j],
          });
        }
    if (!dp[n]) return "Không thể tách";
    const parts = [];
    for (let i = n; i > 0; i = prev[i]) parts.unshift(raw.slice(prev[i], i));
    return `Tách được: ${parts.join(" + ") || "chuỗi rỗng"}`;
  },
);

const boundedCoins = lab(
  "doi-tien-it-xu-nhat-so-luong-huu-han",
  "Đổi tiền với số xu hữu hạn",
  "Giữ ảnh chụp của lớp trước để không dùng lố số lượng từng mệnh giá.",
  "Số tiền | mệnh giá số lượng; mệnh giá số lượng; …",
  ["11 | 5 1; 3 2; 1 4", "7 | 4 1; 3 1; 1 2", "8 | 3 2; 5 0"],
  ["Chỉ tổng 0 đạt được ban đầu", "Thử dùng 0 đến số lượng giới hạn từ lớp cũ"],
  (input, step) => {
    const [rawSum, raw] = fields(input, 2),
      n = one(rawSum, 0, 36);
    const groups = raw.split(";").map((item) => nums(item, 2, 2, 0, 36));
    if (
      groups.length > 8 ||
      groups.some(([coin, count]) => coin < 1 || count > 12)
    )
      throw Error("Tối đa 8 mệnh giá dương, mỗi loại tối đa 12 đồng.");
    let dp: (number | null)[] = [0, ...Array(n).fill(null)];
    step(0, dp, "Ô trống là tổng chưa đạt được.");
    for (const [coin, count] of groups) {
      const previous = dp;
      dp = [...previous];
      const active = [];
      for (let s = 1; s <= n; s++) {
        for (let c = 1; c <= count && c * coin <= s; c++) {
          const rest = previous[s - c * coin];
          if (rest !== null && (dp[s] === null || rest + c < dp[s]!))
            dp[s] = rest + c;
        }
        if (dp[s] !== previous[s]) active.push(s);
      }
      step(
        1,
        dp,
        `Thêm tối đa ${count} đồng giá trị ${coin}, tính từ mọi tổng của lớp trước.`,
        { active },
      );
    }
    return dp[n] === null ? "Không thể đổi" : `${dp[n]} đồng xu`;
  },
  "dp",
  "hsg11-dp-doi-tien-so-dong-xu-it-nhat",
);

const profile = lab(
  "icpc-dp-profile-lat-domino",
  "Đếm cách lát domino bằng DP bitmask theo cột",
  "Ghi các ô đã được lấp ở mép cột bằng bitmask và truyền mặt nạ sang cột tiếp theo.",
  "Chiều cao 1–4 và chiều rộng 1–9.",
  ["3 2", "4 6", "3 3"],
  [
    "Biên đầu là mặt nạ 0",
    "Lấp ô trống đầu tiên bằng domino dọc hoặc ngang",
    "Cộng số cách vào mặt nạ cột mới",
  ],
  (input, step) => {
    const [height, width] = nums(input, 2, 2, 1, 9);
    if (height > 4) throw Error("Chiều cao tối đa 4.");
    const size = 1 << height,
      full = size - 1;
    const labels = seq(size).map((i) => i.toString(2).padStart(height, "0"));
    let dp = seq(size).map((i) => +(i === 0));
    step(0, dp, "Chưa có domino nào nhô vào cột thứ nhất.", { labels });
    for (let column = 0; column < width; column++) {
      const next = seq(size).map(() => 0);
      for (let mask = 0; mask < size; mask++) {
        if (dp[mask] === 0) continue;
        const emitted = new Set<number>();
        function fill(current: number, future: number) {
          if (current === full) {
            next[future] += dp[mask];
            emitted.add(future);
            return;
          }
          let row = 0;
          while (current & (1 << row)) row++;
          const bit = 1 << row,
            below = bit << 1;
          if (row + 1 < height && !(current & below))
            fill(current | bit | below, future);
          if (column + 1 < width) fill(current | bit, future | bit);
        }
        fill(mask, 0);
        step(
          1,
          dp,
          `Cột ${column + 1}, biên vào ${labels[mask]}. Biên ra: ${[...emitted].map((i) => labels[i]).join(", ") || "không thể lấp"}.`,
          { labels, active: [mask] },
        );
      }
      dp = next;
      step(2, dp, `Tổng hợp mọi biên ra của cột ${column + 1}.`, { labels });
    }
    return `${dp[0]} cách lát`;
  },
);

const fenwickRank = lab(
  "icpc-fenwick-tim-theo-tan-suat",
  "Tìm phần tử thứ k bằng cây Fenwick",
  "Nhảy theo lũy thừa hai để xác định tiền tố đầu tiên đạt k.",
  "Thứ hạng k | dãy tần suất không âm.",
  ["4 | 2 0 3 1", "1 | 0 3 0 2 4", "5 | 1 1 2 3"],
  [
    "Dựng mảng khối Fenwick",
    "Thử bước nhảy lớn nhất còn lại",
    "Trả chỉ số ngay sau tiền tố chưa đủ",
  ],
  (input, step) => {
    const [rawRank, frequency] = fields(input, 2),
      a = nums(frequency, 1, 16, 0, 30);
    let rank = one(
      rawRank,
      1,
      a.reduce((sum, v) => sum + v, 0),
    );
    const bit = Array(a.length + 1).fill(0) as number[];
    a.forEach((count, i) => {
      for (let p = i + 1; p < bit.length; p += p & -p) bit[p] += count;
    });
    const labels = a.map((_, i) => `BIT[${i + 1}]`);
    step(0, bit.slice(1), "Mỗi ô là tổng khối kết thúc tại chỉ số đó.", {
      labels,
    });
    let jump = 1,
      pos = 0;
    while (jump * 2 <= a.length) jump *= 2;
    for (; jump > 0; jump >>= 1) {
      const next = pos + jump;
      const accept = next <= a.length && bit[next] < rank;
      if (accept) {
        rank -= bit[next];
        pos = next;
      }
      step(
        1,
        bit.slice(1),
        next > a.length
          ? `Bỏ bước nhảy tới ${next}: vượt biên.`
          : `Khối kết thúc ở ${next} chứa ${bit[next]}. ${accept ? "Nhận bước nhảy." : "Giữ vị trí cũ."}`,
        {
          labels,
          active: next <= a.length ? [next - 1] : [],
          vars: { "Vị trí": pos, "Hạng còn thiếu": rank },
        },
      );
    }
    step(
      2,
      bit.slice(1),
      `Chỉ số ${pos + 1} là tiền tố đầu tiên đủ hạng cần tìm.`,
      { labels, active: [pos] },
    );
    return `Chỉ số: ${pos + 1}`;
  },
  "structure",
);

const forbidden = lab(
  "icpc-aho-dp-tranh-mau-cam",
  "Đếm chuỗi không chứa mẫu cấm bằng Aho–Corasick",
  "Lan truyền trạng thái cấm qua liên kết thất bại rồi đếm đường đi hợp lệ trong tự động.",
  "Độ dài | các mẫu nhị phân khác rỗng, cách bằng dấu cách.",
  ["3 | 11", "6 | 00 101", "0 | 0 1"],
  [
    "Dựng trie và bảng chuyển Aho–Corasick",
    "Chỉ cộng số cách qua trạng thái không cấm",
  ],
  (input, step) => {
    const [length, raw] = fields(input, 2),
      n = one(length, 0, 18),
      patterns = raw.split(/\s+/);
    if (
      patterns.length > 6 ||
      patterns.some((word) => !/^[01]{1,6}$/.test(word))
    )
      throw Error("Tối đa 6 mẫu 0/1, mỗi mẫu dài từ 1 đến 6.");
    type Node = {
      next: [number, number];
      fail: number;
      bad: boolean;
      prefix: string;
    };
    const make = (prefix: string): Node => ({
      next: [-1, -1],
      fail: 0,
      bad: false,
      prefix,
    });
    const nodes = [make("")];
    for (const word of patterns) {
      let u = 0;
      for (const ch of word) {
        const bit = Number(ch) as 0 | 1;
        if (nodes[u].next[bit] < 0) {
          nodes[u].next[bit] = nodes.length;
          nodes.push(make(nodes[u].prefix + ch));
        }
        u = nodes[u].next[bit];
      }
      nodes[u].bad = true;
    }
    const queue: number[] = [];
    for (const bit of [0, 1] as const) {
      const to = nodes[0].next[bit];
      if (to < 0) nodes[0].next[bit] = 0;
      else queue.push(to);
    }
    for (let i = 0; i < queue.length; i++) {
      const u = queue[i],
        node = nodes[u],
        fail = nodes[node.fail];
      node.bad ||= fail.bad;
      for (const bit of [0, 1] as const) {
        const to = node.next[bit];
        if (to < 0) node.next[bit] = fail.next[bit];
        else {
          nodes[to].fail = fail.next[bit];
          queue.push(to);
        }
      }
    }
    const labels = nodes.map((node) => node.prefix || "Gốc");
    let dp = nodes.map((_, i) => +(i === 0));
    const visible = () => dp.map((count, i) => (nodes[i].bad ? "Cấm" : count));
    step(
      0,
      visible(),
      "Một mẫu kết thúc trực tiếp hoặc qua liên kết thất bại đều đánh dấu ô cấm.",
      { labels },
    );
    for (let i = 1; i <= n; i++) {
      const next = nodes.map(() => 0);
      let rejected = 0;
      nodes.forEach((node, u) =>
        node.next.forEach((v) => {
          if (!nodes[v].bad) next[v] += dp[u];
          else rejected += dp[u];
        }),
      );
      dp = next;
      step(
        1,
        visible(),
        `Độ dài ${i}: loại ${rejected} lượt nối vào trạng thái cấm.`,
        { labels, active: seq(dp.length).filter((u) => dp[u] > 0) },
      );
    }
    return `${dp.reduce((sum, count) => sum + count, 0)} chuỗi hợp lệ`;
  },
);

const optimalWays = lab(
  "hsg11-dp-dem-so-phuong-an-toi-uu",
  "Đếm số đường đi tối ưu",
  "Cập nhật chi phí nhỏ nhất và cộng số đường đi khi hai ứng viên bằng nhau.",
  "Số đỉnh | các cạnh u v w cách bằng dấu chấm phẩy. Cạnh phải đi từ u nhỏ đến v lớn.",
  [
    "4 | 1 2 1; 1 3 1; 2 4 2; 3 4 2; 1 4 5",
    "3 | 1 2 -2; 2 3 1; 1 3 0",
    "3 | 1 2 5",
  ],
  [
    "Khởi tạo đỉnh nguồn có một đường với chi phí 0",
    "Thay khi chi phí giảm, cộng khi chi phí bằng",
  ],
  (input, step) => {
    const [size, raw] = fields(input, 2),
      n = one(size, 2, 8);
    const edges = raw.split(";").map((row) => nums(row, 3, 3, -99, 99));
    if (edges.length > 16 || edges.some(([u, v]) => u < 1 || v > n || u >= v))
      throw Error("Cần tối đa 16 cạnh thỏa 1 ≤ u < v ≤ n.");
    if (new Set(edges.map(([u, v]) => `${u},${v}`)).size !== edges.length)
      throw Error("Mỗi cặp đỉnh có tối đa một cạnh.");
    const best = seq(n).map((u) => (u === 0 ? 0 : Infinity));
    const ways = seq(n).map((u) => +(u === 0));
    const labels = seq(n).flatMap((i) => [
      `Chi phí ${i + 1}`,
      `Số cách ${i + 1}`,
    ]);
    const values = () =>
      best.flatMap((cost, i) => [Number.isFinite(cost) ? cost : null, ways[i]]);
    step(0, values(), "Tại nguồn có đúng một đường rỗng.", {
      columns: 2,
      labels,
    });
    for (const [a, b, cost] of edges.sort((a, b) => a[0] - b[0])) {
      const u = a - 1,
        v = b - 1,
        candidate = best[u] + cost;
      if (!ways[u]) continue;
      let action = "Không cải thiện chi phí.";
      if (candidate < best[v]) {
        best[v] = candidate;
        ways[v] = ways[u];
        action = "Thay chi phí và số cách.";
      } else if (candidate === best[v]) {
        ways[v] += ways[u];
        action = "Bằng chi phí tốt nhất nên cộng số cách.";
      }
      step(1, values(), `Cạnh ${a} → ${b}: ứng viên ${candidate}. ${action}`, {
        columns: 2,
        labels,
        active: [v * 2, v * 2 + 1],
      });
    }
    return ways[n - 1]
      ? `Chi phí ${best[n - 1]}, ${ways[n - 1]} đường tối ưu`
      : "Không đến được đích";
  },
);

export const dpExtraLabs: AdvancedLab[] = [
  palindromePieces,
  distinctParts,
  exactCount,
  separated("line"),
  separated("ring"),
  separated("rest"),
  matrixChain,
  longestPalindrome,
  scalarSequence(true),
  scalarSequence(false),
  switchCost,
  squares,
  rectangles,
  wildcard,
  subsequence,
  partition,
  wordBreak,
  boundedCoins,
  profile,
  fenwickRank,
  forbidden,
  optimalWays,
];
