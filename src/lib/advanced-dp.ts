import type { AdvancedLab } from "./advanced-types.ts";

type Cell = string | number;
type Emit = (
  line: number,
  title: string,
  message: string,
  cells: Cell[][],
  active?: [number, number],
) => void;

function integers(raw: string, min = -99, max = 99, length = 14) {
  const values = raw
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean);
  if (!values.length || values.length > length)
    throw new Error(`Nhập từ 1 đến ${length} số.`);
  return values.map((value) => bounded(value, min, max));
}

function bounded(raw: string, min: number, max: number) {
  if (!/^[+-]?\d+$/.test(raw.trim()) || Number(raw) < min || Number(raw) > max)
    throw new Error(`Nhập số nguyên từ ${min} đến ${max}.`);
  return Number(raw);
}

function table(rows: number, cols: number, fill = 0) {
  return Array.from({ length: rows }, () => Array<number>(cols).fill(fill));
}

function textPair(a: string, b: string) {
  const left = Array.from(a.trim());
  const right = Array.from(b.trim());
  if (!left.length || !right.length || left.length > 12 || right.length > 12)
    throw new Error("Nhập hai chuỗi dài từ 1 đến 12 ký tự.");
  return [left, right] as const;
}

function define(
  meta: Omit<AdvancedLab, "run" | "examples"> & {
    presets: [string, string, string];
  },
  algorithm: (input: string, emit: Emit) => string,
): AdvancedLab {
  const { presets, ...lab } = meta;
  return {
    ...lab,
    cheatsheet: lab.cheatsheet ?? lab.lesson,
    examples: presets.map((input, index) => ({
      label: ["Ví dụ chính", "Thử trường hợp khác", "Thử trường hợp biên"][
        index
      ],
      input,
    })),
    run(input) {
      const frames: ReturnType<AdvancedLab["run"]> = [];
      const result = algorithm(input, (line, title, detail, cells, current) => {
        const columns = cells[0].length;
        frames.push({
          title,
          detail,
          line,
          columns,
          values: cells.flat(),
          labels: cells.flatMap((row, r) =>
            row.map((_, c) =>
              cells.length === 1 ? String(c) : `[${r}, ${c}]`,
            ),
          ),
          active: current ? [current[0] * columns + current[1]] : [],
        });
      });
      frames.unshift({
        ...frames[0],
        line: 0,
        title: "Chuẩn bị",
        detail: lab.summary,
        active: [],
      });
      frames.push({
        ...frames[frames.length - 1],
        line: lab.code.length - 1,
        title: "Kết quả",
        detail: "Đã xử lý hết các trạng thái cần thiết.",
        output: result,
      });
      return frames;
    },
  };
}

function fields(input: string, count: number) {
  const parts = input.split(";").map((part) => part.trim());
  if (parts.length !== count)
    throw new Error(`Cần ${count} phần, phân cách bởi dấu chấm phẩy.`);
  return parts;
}

const fibonacci = define(
  {
    slug: "quy-hoach-dong-fibonacci",
    title: "Tính số Fibonacci bằng quy hoạch động",
    summary: "Lấp bảng từ trái sang phải, mỗi ô đọc hai kết quả trước.",
    category: "dp",
    inputLabel: "Chỉ số n (0–30)",
    presets: ["8", "13", "0"],
    lesson: "quy-hoach-dong-fibonacci",
    code: [
      "Khởi tạo F[0] = 0 và F[1] = 1 nếu có",
      "Với i từ 2 tới n",
      "  F[i] = F[i−1] + F[i−2]",
      "Trả F[n] · O(n)",
    ],
  },
  (input, emit) => {
    const n = bounded(input, 0, 30);
    const dp: Cell[] = Array(n + 1).fill("·");
    dp[0] = 0;
    if (n > 0) dp[1] = 1;
    emit(0, "Trạng thái gốc", "F[0] bằng 0, F[1] bằng 1 nếu bảng có ô này.", [
      dp,
    ]);
    for (let i = 2; i <= n; i++) {
      dp[i] = Number(dp[i - 1]) + Number(dp[i - 2]);
      emit(
        2,
        `Tính F[${i}]`,
        `${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}`,
        [dp],
        [0, i],
      );
    }
    return String(dp[n]);
  },
);

const grid = define(
  {
    slug: "quy-hoach-dong-duong-di-luoi",
    title: "Đếm đường đi trên lưới",
    summary: "Cộng số đường từ ô trên và ô trái, để ô bị chặn bằng 0.",
    category: "dp",
    inputLabel:
      "Các hàng lưới, cách nhau bằng ; (dấu . cho ô mở, # cho ô chặn)",
    presets: ["...;.#.;...", "....;.#..;....", "#."],
    lesson: "quy-hoach-dong-duong-di-luoi",
    code: [
      "Khởi tạo bảng dp bằng 0",
      "Duyệt từng ô theo hàng",
      "  Ô chặn giữ 0, ô đầu mở nhận 1",
      "  Các ô khác cộng từ trên và trái",
      "Trả dp[h−1][w−1] · O(h × w)",
    ],
  },
  (input, emit) => {
    const rows = input.split(";").map((row) => row.trim());
    const width = rows[0].length;
    if (
      !width ||
      width > 8 ||
      rows.length > 8 ||
      rows.some((row) => row.length !== width || !/^[.#]+$/.test(row))
    )
      throw new Error("Nhập lưới chữ nhật tối đa 8 × 8, dùng . hoặc #.");
    const dp = table(rows.length, width);
    const view = () =>
      dp.map((row, r) =>
        row.map((value, c) => (rows[r][c] === "#" ? "#" : value)),
      );
    emit(0, "Bảng khởi tạo", "Ô có dấu # bị chặn.", view());
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < width; c++) {
        const above = dp[r - 1]?.[c] ?? 0;
        const left = dp[r][c - 1] ?? 0;
        const blocked = rows[r][c] === "#";
        const origin = r === 0 && c === 0;
        dp[r][c] = blocked ? 0 : origin ? 1 : above + left;
        emit(
          blocked || origin ? 2 : 3,
          `Ô (${r}, ${c})`,
          blocked
            ? "Ô chặn có 0 đường tới."
            : origin
              ? "Đứng tại ô xuất phát là một cách."
              : `${above} từ trên + ${left} từ trái = ${dp[r][c]}.`,
          view(),
          [r, c],
        );
      }
    }
    return String(dp[rows.length - 1][width - 1]);
  },
);

const knapsack = define(
  {
    slug: "balo-0-1-quy-hoach-dong",
    title: "Bài toán ba lô 0/1 (0/1 Knapsack)",
    summary: "Duyệt sức chứa giảm dần để mỗi món chỉ được chọn một lần.",
    category: "dp",
    inputLabel: "Danh sách khối lượng ; danh sách giá trị ; sức chứa",
    presets: ["2, 3, 4; 3, 4, 5; 5", "2, 2, 2; 2, 6, 3; 4", "3; 10; 0"],
    lesson: "balo-0-1-quy-hoach-dong",
    code: [
      "dp[0…W] = 0",
      "Với từng món có khối lượng w và giá trị v",
      "  Duyệt c từ W giảm xuống w",
      "    dp[c] = max(dp[c], dp[c−w] + v)",
      "Trả dp[W] · O(n × W)",
    ],
  },
  (input, emit) => {
    const [weights, values, capacity] = fields(input, 3);
    const w = integers(weights, 1, 20, 8);
    const v = integers(values, 0, 99, 8);
    const limit = bounded(capacity, 0, 20);
    if (w.length !== v.length)
      throw new Error("Mỗi món cần một khối lượng và một giá trị.");
    const dp = Array<number>(limit + 1).fill(0);
    emit(0, "Ba lô rỗng", "Giá trị tốt nhất ban đầu bằng 0.", [dp]);
    w.forEach((weight, i) => {
      if (weight > limit)
        emit(1, `Bỏ qua món ${i + 1}`, "Món vượt quá sức chứa.", [dp]);
      for (let c = limit; c >= weight; c--) {
        const skip = dp[c];
        const take = dp[c - weight] + v[i];
        dp[c] = Math.max(skip, take);
        emit(
          3,
          `Món ${i + 1} · sức chứa ${c}`,
          `Bỏ qua: ${skip}. Chọn món: ${take}. Giữ ${dp[c]}.`,
          [dp],
          [0, c],
        );
      }
    });
    return String(dp[limit]);
  },
);

const lis = define(
  {
    slug: "day-con-tang-dai-nhat",
    title: "Dãy con tăng dài nhất (LIS)",
    summary:
      "Tìm độ dài tốt nhất kết thúc tại mỗi vị trí và phân biệt tăng với không giảm.",
    category: "dp",
    inputLabel: "Dãy số nguyên",
    presets: ["3, 1, 4, 1, 5, 9, 2", "1, 2, 3, 4", "5, 5, 5"],
    lesson: "day-con-tang-dai-nhat",
    code: [
      "Đặt dp[i] = 1 tại mọi i",
      "Duyệt từng cặp j < i",
      "  Nếu a[j] < a[i], dp[i] = max(dp[i], dp[j] + 1)",
      "Trả max(dp) · O(n²)",
    ],
  },
  (input, emit) => {
    const values = integers(input);
    const dp = Array<number>(values.length).fill(1);
    emit(0, "Dãy con một phần tử", "Mỗi vị trí tự tạo một dãy con dài 1.", [
      values,
      dp,
    ]);
    for (let i = 1; i < values.length; i++) {
      for (let j = 0; j < i; j++) {
        const extendsSequence = values[j] < values[i];
        if (extendsSequence) dp[i] = Math.max(dp[i], dp[j] + 1);
        emit(
          extendsSequence ? 2 : 1,
          `Xét ${j} → ${i}`,
          extendsSequence
            ? `${values[j]} < ${values[i]}. Thử nối để dài ${dp[j] + 1}, giữ ${dp[i]}.`
            : `${values[j]} ≥ ${values[i]} nên không nối được.`,
          [values, dp],
          [1, i],
        );
      }
    }
    return String(Math.max(...dp));
  },
);

function stringLab(edit: boolean) {
  const slug = edit
    ? "khoang-cach-chinh-sua-chuoi"
    : "day-con-chung-dai-nhat-lcs";
  return define(
    {
      slug,
      lesson: slug,
      title: edit ? "Khoảng cách chỉnh sửa chuỗi (Edit Distance)" : "Dãy con chung dài nhất (LCS)",
      summary: edit
        ? "So sánh chi phí chèn, xóa và thay ký tự trên hai tiền tố."
        : "So sánh hai tiền tố để xem lúc nào nối được thêm ký tự chung.",
      category: "dp",
      inputLabel: "Hai chuỗi cách nhau bằng ;",
      presets: edit
        ? ["kitten; sitting", "abc; ac", "a; a"]
        : ["ABCBDAB; BDCABA", "banana; atana", "abc; xyz"],
      code: edit
        ? [
            "Khởi tạo dp[i][0] = i và dp[0][j] = j",
            "Duyệt từng cặp tiền tố khác rỗng",
            "  Nếu ký tự cuối giống nhau, lấy ô chéo",
            "  Nếu khác, cộng 1 vào min(trên, trái, chéo)",
            "Trả dp[m][n] · O(m × n)",
          ]
        : [
            "Khởi tạo hàng và cột đầu bằng 0",
            "Duyệt từng cặp tiền tố khác rỗng",
            "  Nếu ký tự cuối giống nhau, lấy ô chéo + 1",
            "  Nếu khác, lấy max(trên, trái)",
            "Trả dp[m][n] · O(m × n)",
          ],
    },
    (input, emit) => {
      const [left, right] = fields(input, 2);
      const [a, b] = textPair(left, right);
      const dp = table(a.length + 1, b.length + 1);
      if (edit) {
        for (let i = 0; i <= a.length; i++) dp[i][0] = i;
        for (let j = 0; j <= b.length; j++) dp[0][j] = j;
      }
      const view = () => [
        ["∅", "∅", ...b],
        ...dp.map((row, r) => [a[r - 1] ?? "∅", ...row]),
      ];
      emit(
        0,
        "Tiền tố rỗng",
        edit
          ? "Đổi từ hoặc về chuỗi rỗng cần một phép cho mỗi ký tự."
          : "Một tiền tố rỗng cho dãy con chung độ dài 0.",
        view(),
      );
      for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
          const same = a[i - 1] === b[j - 1];
          const diagonal = dp[i - 1][j - 1];
          const above = dp[i - 1][j];
          const left = dp[i][j - 1];
          dp[i][j] = edit
            ? same
              ? diagonal
              : Math.min(above, left, diagonal) + 1
            : same
              ? diagonal + 1
              : Math.max(above, left);
          const choice = same
            ? `Ô chéo là ${diagonal}${edit ? "" : ", cộng thêm 1"}`
            : edit
              ? `min(${above}, ${left}, ${diagonal}) + 1`
              : `max(${above}, ${left})`;
          emit(
            same ? 2 : 3,
            `${a[i - 1]} và ${b[j - 1]}`,
            `${choice} → ${dp[i][j]}.`,
            view(),
            [i + 1, j + 1],
          );
        }
      }
      return String(dp[a.length][b.length]);
    },
  );
}

function coinLab(count: boolean) {
  const slug = count
    ? "hsg11-dp-dem-cach-doi-tien-khong-xet-thu-tu"
    : "hsg11-dp-doi-tien-so-dong-xu-it-nhat";
  return define(
    {
      slug,
      lesson: count ? slug : "doi-tien-it-xu-nhat-khong-gioi-han",
      title: count ? "Đếm số cách đổi tiền" : "Đổi tiền với ít đồng xu nhất",
      summary: count
        ? "Duyệt từng mệnh giá phía ngoài để không đếm lại các hoán vị."
        : "Từ một số tiền đã đổi được, thêm một xu để thử cải thiện số xu.",
      category: "dp",
      inputLabel: "Các mệnh giá phân biệt ; số tiền cần đổi",
      presets: ["1, 3, 4; 6", "2, 3, 5; 10", "2, 4; 3"],
      code: count
        ? [
            "ways[0] = 1, các ô khác bằng 0",
            "Với từng xu c, duyệt s tăng từ c đến T",
            "  ways[s] += ways[s−c]",
            "Trả ways[T] · O(T × n)",
          ]
        : [
            "dp[0] = 0, các ô khác là ∞",
            "Với từng tổng s từ 1 đến T, thử từng xu c ≤ s",
            "  dp[s] = min(dp[s], dp[s−c] + 1)",
            "Trả dp[T], hoặc báo không đổi được · O(T × n)",
          ],
    },
    (input, emit) => {
      const [coins, amount] = fields(input, 2);
      const c = integers(coins, 1, 30, 8);
      const target = bounded(amount, 0, 30);
      if (new Set(c).size !== c.length)
        throw new Error("Mỗi mệnh giá chỉ nhập một lần.");
      const dp = Array<number>(target + 1).fill(count ? 0 : Infinity);
      dp[0] = count ? 1 : 0;
      const view = () => [
        dp.map((value) => (Number.isFinite(value) ? value : "∞")),
      ];
      emit(
        0,
        "Số tiền bằng 0",
        count ? "Có một cách là không lấy xu nào." : "Không cần dùng xu.",
        view(),
      );
      if (count) {
        for (const coin of c) {
          for (let s = coin; s <= target; s++) {
            const before = dp[s];
            dp[s] += dp[s - coin];
            emit(
              2,
              `Xu ${coin} · tổng ${s}`,
              `${before} + ${dp[s - coin]} = ${dp[s]} cách.`,
              view(),
              [0, s],
            );
          }
        }
      } else {
        for (let s = 1; s <= target; s++) {
          for (const coin of c) {
            if (coin > s) continue;
            const candidate = dp[s - coin] + 1;
            dp[s] = Math.min(dp[s], candidate);
            emit(
              2,
              `Tổng ${s} · thử xu ${coin}`,
              Number.isFinite(candidate)
                ? `Phương án này cần ${candidate} xu. Tốt nhất hiện có ${dp[s]}.`
                : `Tổng ${s - coin} chưa thể đổi.`,
              view(),
              [0, s],
            );
          }
        }
      }
      return Number.isFinite(dp[target])
        ? String(dp[target])
        : "Không đổi được";
    },
  );
}

const intervalGame = define(
  {
    slug: "hsg11-dp-tro-choi-lay-hai-dau-doan",
    title: "Trò chơi lấy số ở hai đầu dãy (DP đoạn)",
    summary:
      "Mỗi lượt chọn một đầu dãy rồi trừ lợi thế tối ưu của người chơi tiếp theo.",
    category: "dp",
    inputLabel: "Dãy điểm nguyên",
    presets: ["8, 15, 3, 7", "1, 5, 2", "-4"],
    lesson: "hsg11-dp-tro-choi-lay-hai-dau-doan",
    code: [
      "dp[i][i] = a[i]",
      "Xét đoạn [l, r] theo độ dài tăng dần",
      "  dp[l][r] = max(a[l]−dp[l+1][r], a[r]−dp[l][r−1])",
      "Trả lợi thế người đi trước · O(n²)",
    ],
  },
  (input, emit) => {
    const a = integers(input, -99, 99, 9);
    const dp = table(a.length, a.length);
    a.forEach((x, i) => {
      dp[i][i] = x;
    });
    const view = (length: number, left: number) =>
      dp.map((row, l) =>
        row.map((value, r) => {
          const size = r - l + 1;
          return size > 0 && (size < length || (size === length && l <= left))
            ? value
            : "·";
        }),
      );
    emit(
      0,
      "Đoạn một ô",
      "Người tới lượt lấy toàn bộ điểm của ô duy nhất.",
      view(1, a.length),
    );
    for (let length = 2; length <= a.length; length++) {
      for (let l = 0; l + length <= a.length; l++) {
        const r = l + length - 1;
        const takeLeft = a[l] - dp[l + 1][r];
        const takeRight = a[r] - dp[l][r - 1];
        dp[l][r] = Math.max(takeLeft, takeRight);
        emit(
          2,
          `Đoạn [${l}, ${r}]`,
          `Lấy trái được lợi thế ${takeLeft}; lấy phải ${takeRight}. Giữ ${dp[l][r]}.`,
          view(length, l),
          [l, r],
        );
      }
    }
    return String(dp[0][a.length - 1]);
  },
);

const assignment = define(
  {
    slug: "quy-hoach-dong-bitmask-ghep-viec",
    title: "Bài toán phân công công việc (DP bitmask)",
    summary:
      "Mỗi bit cho biết một việc đã giao. Ô có mặt nạ đầy đủ chứa tổng chi phí tối ưu.",
    category: "dp",
    inputLabel: "Ma trận vuông chi phí, các hàng cách nhau bằng ;",
    presets: ["4,1,3; 2,0,5; 3,2,2", "5,6; 1,9", "7"],
    lesson: "quy-hoach-dong-bitmask-ghep-viec",
    code: [
      "Đặt dp[0] = 0, các mặt nạ khác có chi phí ∞",
      "Với mỗi mask, người kế tiếp = số bit 1",
      "  Với từng việc j chưa dùng, next = mask | (1 << j)",
      "  dp[next] = min(dp[next], dp[mask] + cost[người][j])",
      "Trả dp[(1 << n)−1] · O(n × 2ⁿ)",
    ],
  },
  (input, emit) => {
    const costs = input.split(";").map((row) => integers(row, 0, 99, 4));
    const n = costs.length;
    if (n > 4 || costs.some((row) => row.length !== n))
      throw new Error("Nhập ma trận vuông tối đa 4 × 4.");
    const size = 1 << n;
    const dp = Array<number>(size).fill(Infinity);
    dp[0] = 0;
    const maskText = (mask: number) => mask.toString(2).padStart(n, "0");
    const view = () => [
      dp.map((_, mask) => maskText(mask)),
      dp.map((cost) => (Number.isFinite(cost) ? cost : "∞")),
    ];
    emit(0, "Mặt nạ rỗng", "Khi chưa giao việc, chi phí bằng 0.", view());
    for (let mask = 0; mask < size - 1; mask++) {
      const worker = maskText(mask).split("1").length - 1;
      for (let job = 0; job < n; job++) {
        if ((mask & (1 << job)) !== 0) continue;
        const next = mask | (1 << job);
        const cost = dp[mask] + costs[worker][job];
        dp[next] = Math.min(dp[next], cost);
        emit(
          3,
          `${maskText(mask)} → ${maskText(next)}`,
          `Giao việc ${job} cho người ${worker}. Chi phí thử ${cost}, giữ ${dp[next]}.`,
          view(),
          [1, next],
        );
      }
    }
    return String(dp[size - 1]);
  },
);

const kadane = define(
  {
    slug: "day-con-tong-lon-nhat-kadane",
    title: "Kadane tìm đoạn con có tổng lớn nhất",
    summary:
      "Tại mỗi vị trí, chọn bắt đầu đoạn mới hoặc nối vào đoạn tốt nhất trước đó.",
    category: "technique",
    inputLabel: "Dãy số nguyên khác rỗng",
    presets: ["-2, 1, -3, 4, -1, 2, 1, -5, 4", "2, 3, 4", "-7, -2, -6"],
    lesson: "day-con-tong-lon-nhat-kadane",
    code: [
      "ending = best = a[0]",
      "Duyệt x từ phần tử thứ hai",
      "  ending = max(x, ending + x)",
      "  best = max(best, ending)",
      "Trả best · O(n)",
    ],
  },
  (input, emit) => {
    const a = integers(input);
    const endings: Cell[] = a.map(() => "·");
    let ending = a[0];
    let best = ending;
    endings[0] = ending;
    emit(
      0,
      "Đoạn bắt đầu tại ô đầu",
      `Tổng đầu tiên bằng ${ending}.`,
      [a, endings],
      [1, 0],
    );
    for (let i = 1; i < a.length; i++) {
      const extend = ending + a[i];
      ending = Math.max(a[i], extend);
      endings[i] = ending;
      best = Math.max(best, ending);
      emit(
        2,
        `Xét a[${i}] = ${a[i]}`,
        `max(${a[i]}, ${extend}) = ${ending}, kỷ lục hiện tại ${best}.`,
        [a, endings],
        [1, i],
      );
    }
    return String(best);
  },
);

const prefix = define(
  {
    slug: "tong-doan-bang-mang-tien-to",
    title: "Tính tổng đoạn bằng mảng cộng dồn (Prefix Sum)",
    summary: "Xây bảng tích lũy rồi dùng hai ô để trả lời truy vấn tổng đoạn.",
    category: "technique",
    inputLabel: "Dãy số ; chỉ số trái, phải (từ 0, lấy cả hai đầu)",
    presets: ["3, 5, 2, 6, 4, 7, 1; 2, 5", "2, -5, 10, -4; 0, 3", "-7; 0, 0"],
    lesson: "tong-doan-bang-mang-tien-to",
    code: [
      "prefix[0] = 0",
      "Với mỗi i, prefix[i+1] = prefix[i] + a[i]",
      "Tính prefix[r+1] − prefix[l]",
      "Trả tổng · O(n) xây bảng, O(1) mỗi truy vấn",
    ],
  },
  (input, emit) => {
    const [array, range] = fields(input, 2);
    const a = integers(array);
    const endpoints = integers(range, 0, a.length - 1, 2);
    const [l, r] = endpoints;
    if (endpoints.length !== 2 || l > r)
      throw new Error("Nhập hai chỉ số với trái ≤ phải.");
    const sums: Cell[] = [0, ...a.map(() => "·")];
    const view = [sums];
    emit(0, "Tiền tố rỗng", "Prefix[0] chưa chứa phần tử nào.", view, [0, 0]);
    a.forEach((value, i) => {
      sums[i + 1] = Number(sums[i]) + value;
      emit(
        1,
        `Tiền tố dài ${i + 1}`,
        `${sums[i]} + ${value} = ${sums[i + 1]}.`,
        view,
        [0, i + 1],
      );
    });
    const result = Number(sums[r + 1]) - Number(sums[l]);
    emit(
      2,
      `Truy vấn [${l}, ${r}]`,
      `${sums[r + 1]} − ${sums[l]} = ${result}.`,
      view,
      [0, r + 1],
    );
    return String(result);
  },
);

const twoPointers = define(
  {
    slug: "tim-cap-co-tong-hai-con-tro",
    title: "Tìm cặp có tổng cho trước bằng hai con trỏ",
    summary: "Tận dụng dãy đã sắp xếp để loại bỏ một đầu sau mỗi so sánh.",
    category: "technique",
    inputLabel: "Dãy không giảm ; tổng cần tìm",
    presets: ["1, 2, 4, 6, 9, 12; 10", "-4, -2, 0, 3, 8; 4", "1, 2, 3; 10"],
    lesson: "tim-cap-co-tong-hai-con-tro",
    code: [
      "Đặt l = 0, r = n−1",
      "Khi l < r, tính a[l] + a[r]",
      "  Nếu bằng đích, trả cặp (l, r)",
      "  Nếu nhỏ hơn đích tăng l, nếu lớn hơn đích giảm r",
      "Báo không tìm thấy khi hai con trỏ gặp nhau · O(n)",
    ],
  },
  (input, emit) => {
    const [array, target] = fields(input, 2);
    const a = integers(array);
    if (a.some((value, i) => i > 0 && value < a[i - 1]))
      throw new Error("Dãy đầu vào phải không giảm.");
    const goal = bounded(target, -198, 198);
    let l = 0;
    let r = a.length - 1;
    const view = () => [
      a,
      a.map((_, i) =>
        l === i && r === i ? "L/R" : l === i ? "L" : r === i ? "R" : "·",
      ),
    ];
    emit(
      0,
      "Đặt hai con trỏ",
      `Tìm hai vị trí khác nhau có tổng ${goal}.`,
      view(),
    );
    while (l < r) {
      const sum = a[l] + a[r];
      const detail = `${a[l]} + ${a[r]} = ${sum}`;
      if (sum === goal) {
        emit(2, "Tìm thấy cặp", detail, view());
        return `(${l}, ${r})`;
      }
      emit(
        3,
        sum < goal ? "Dịch trái sang phải" : "Dịch phải sang trái",
        `${detail}, ${sum < goal ? "nhỏ" : "lớn"} hơn đích ${goal}.`,
        view(),
      );
      if (sum < goal) l++;
      else r--;
    }
    emit(
      4,
      "Hết cặp ứng viên",
      "Hai con trỏ gặp nhau, không còn hai vị trí khác nhau để thử.",
      view(),
    );
    return "Không tìm thấy cặp";
  },
);

const sliding = define(
  {
    slug: "cua-so-truot",
    title: "Cửa sổ trượt có độ dài cố định (Sliding Window)",
    summary:
      "Giữ lại tổng cũ và chỉ cập nhật hai phần tử thay đổi khi cửa sổ dịch.",
    category: "technique",
    inputLabel: "Dãy số ; độ dài cửa sổ",
    presets: ["3, 5, 2, 6, 4, 7, 1; 3", "2, -1, 4, -3, 8; 2", "8, 2; 2"],
    lesson: "cua-so-truot",
    code: [
      "Tính tổng cửa sổ đầu tiên",
      "Với mỗi vị trí mới r từ k đến n−1",
      "  Tổng mới = tổng cũ + a[r] − a[r−k]",
      "Trả các tổng · O(n)",
    ],
  },
  (input, emit) => {
    const [array, width] = fields(input, 2);
    const a = integers(array);
    const k = bounded(width, 1, a.length);
    const totals: number[] = [
      a.slice(0, k).reduce((total, value) => total + value, 0),
    ];
    const view = (r: number) => [
      a,
      a.map((_, i) => (i > r - k && i <= r ? "Trong" : "·")),
    ];
    emit(
      0,
      "Cửa sổ đầu",
      `Tổng của ${k} phần tử đầu là ${totals[0]}.`,
      view(k - 1),
    );
    for (let r = k; r < a.length; r++) {
      const previous = totals[totals.length - 1];
      const sum = previous + a[r] - a[r - k];
      totals.push(sum);
      emit(
        2,
        `Cửa sổ [${r - k + 1}, ${r}]`,
        `${previous} + (${a[r]}) − (${a[r - k]}) = ${sum}.`,
        view(r),
        [0, r],
      );
    }
    return totals.join(", ");
  },
);

const kmp = define(
  {
    slug: "kmp-tim-chuoi",
    title: "Tìm chuỗi con bằng KMP",
    summary:
      "Dùng bảng tiền tố để lùi con trỏ mẫu và tìm cả các lần xuất hiện chồng lấn.",
    category: "technique",
    inputLabel: "Văn bản ; mẫu cần tìm",
    presets: ["ababcababd; abab", "aaaaa; aaa", "abc; xyz"],
    lesson: "kmp-tim-chuoi",
    code: [
      "Khởi tạo bảng tiền tố π và j = 0",
      "Duyệt mẫu từ vị trí 1",
      "  Khi sai và j > 0, lùi j = π[j−1]",
      "  Khi khớp tăng j; lưu π[i] = j",
      "Duyệt văn bản, dùng π để lùi j khi sai",
      "  Khi khớp tăng j; nếu j = m, ghi vị trí và lùi j",
      "Trả các vị trí bắt đầu · O(n + m)",
    ],
  },
  (input, emit) => {
    const [text, pattern] = fields(input, 2);
    const t = [...text];
    const p = [...pattern];
    if (!p.length || p.length > 12 || !t.length || t.length > 32)
      throw new Error(
        "Văn bản cần từ 1 đến 32 ký tự, mẫu cần từ 1 đến 12 ký tự.",
      );
    const pi = Array<number>(p.length).fill(0);
    emit(
      0,
      "Khởi tạo tiền tố",
      "Mẫu một ký tự không có tiền tố thực sự khác rỗng.",
      [p, pi],
    );
    let j = 0;
    for (let i = 1; i < p.length; i++) {
      while (j > 0 && p[i] !== p[j]) {
        const old = j;
        j = pi[j - 1];
        emit(
          2,
          "Lùi tiền tố",
          `${p[i]} khác ${p[old]}. Độ dài thử kế tiếp là ${j}.`,
          [p, pi],
          [0, i],
        );
      }
      if (p[i] === p[j]) j++;
      pi[i] = j;
      emit(
        3,
        `Tính π[${i}]`,
        `Độ dài tiền tố thực sự cũng là hậu tố bằng ${j}.`,
        [p, pi],
        [1, i],
      );
    }
    const matches: number[] = [];
    const view = [
      t,
      Array.from({ length: t.length }, (_, i) => p[i] ?? "·"),
      Array.from({ length: t.length }, (_, i) => pi[i] ?? "·"),
    ];
    j = 0;
    for (let i = 0; i < t.length; i++) {
      while (j > 0 && t[i] !== p[j]) {
        const old = j;
        j = pi[j - 1];
        emit(
          4,
          "Lùi mẫu",
          `Đã khớp ${old} ký tự. Dùng π để tiếp tục với độ dài ${j} tại cùng ô văn bản.`,
          view,
          [0, i],
        );
      }
      if (t[i] === p[j]) j++;
      if (j === p.length) {
        const at = i + 1 - j;
        matches.push(at);
        j = pi[j - 1];
        emit(
          5,
          `Khớp tại ${at}`,
          `Giữ lại tiền tố dài ${j} để tìm lần xuất hiện chồng lấn.`,
          view,
          [0, i],
        );
      } else {
        emit(
          5,
          `Xét ký tự ${i}`,
          `Độ dài tiền tố đã khớp sau ô này là ${j}.`,
          view,
          [0, i],
        );
      }
    }
    return matches.length ? matches.join(", ") : "Không tìm thấy mẫu";
  },
);

const boundedSums = define(
  {
    slug: "icpc-dp-tong-co-gioi-han-bang-cua-so-truot",
    title: "Đếm cách tạo tổng bằng DP và cửa sổ trượt",
    summary:
      "Cộng các trạng thái cũ trong cửa sổ giới hạn để đếm số cách tạo tổng.",
    category: "dp",
    inputLabel: "Giới hạn từng biến ; tổng cần đạt",
    presets: ["2, 3, 1; 4", "1, 1, 1, 1; 2", "0, 1; 4"],
    lesson: "icpc-dp-tong-co-gioi-han-bang-cua-so-truot",
    code: [
      "prev[0] = 1, các ô khác bằng 0",
      "Với mỗi giới hạn b, đặt win = 0",
      "  Thêm prev[s]; nếu s > b, trừ prev[s−b−1]",
      "  Đặt next[s] = win, rồi chuyển sang hàng kế tiếp",
      "Trả prev[T] · O(n × T)",
    ],
  },
  (input, emit) => {
    const [limits, sum] = fields(input, 2);
    const a = integers(limits, 0, 20, 8);
    const target = bounded(sum, 0, 20);
    let previous = Array<number>(target + 1).fill(0);
    previous[0] = 1;
    emit(0, "Chưa thêm biến", "Chỉ đạt được tổng 0 bằng một cách.", [previous]);
    a.forEach((limit, index) => {
      const next: Cell[] = previous.map(() => "·");
      let win = 0;
      for (let s = 0; s <= target; s++) {
        const add = previous[s];
        const remove = previous[s - limit - 1] ?? 0;
        win += add - remove;
        next[s] = win;
        emit(
          2,
          `Biến ${index + 1} · tổng ${s}`,
          `Cộng ${add}, trừ ${remove}. Cửa sổ [${Math.max(0, s - limit)}, ${s}] có ${win} cách.`,
          [previous, next],
          [1, s],
        );
      }
      previous = next.map(Number);
    });
    return String(previous[target]);
  },
);

export const dpLabs: AdvancedLab[] = [
  fibonacci,
  grid,
  knapsack,
  lis,
  stringLab(false),
  stringLab(true),
  coinLab(false),
  coinLab(true),
  intervalGame,
  assignment,
  boundedSums,
  kadane,
  prefix,
  twoPointers,
  sliding,
  kmp,
];
