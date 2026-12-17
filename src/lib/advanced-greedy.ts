import type { AdvancedFrame, AdvancedLab } from "./advanced-types.ts";

type Example = [label: string, input: string];
type Problem = Omit<
  AdvancedLab,
  "category" | "lesson" | "cheatsheet" | "examples"
> & { examples: Example[] };

function define(problem: Problem): AdvancedLab {
  return {
    ...problem,
    category:
      problem.slug === "lich-trong-so-khong-chong-lan" ? "dp" : "greedy",
    lesson: problem.slug,
    cheatsheet: problem.slug,
    examples: problem.examples.map(([label, input]) => ({ label, input })),
  };
}

function read(input: string, width: number, maxRows = 12) {
  if (input.length > 1000) throw Error("Dữ liệu quá dài.");
  const rows = input
    .trim()
    .split(/[;\n]+/)
    .map((line) =>
      line
        .trim()
        .split(/[ ,]+/)
        .map((cell) => {
          if (!/^-?\d+$/.test(cell) || Math.abs(Number(cell)) > 1_000) {
            throw Error("Nhập số nguyên từ −1000 đến 1000.");
          }
          return Number(cell);
        }),
    );
  if (rows.length > maxRows || rows.some((row) => row.length !== width)) {
    throw Error(`Nhập tối đa ${maxRows} dòng, mỗi dòng có ${width} số.`);
  }
  return rows;
}

function positive(values: number[]) {
  if (values.some((value) => value <= 0)) throw Error("Thời lượng phải dương.");
  return values;
}

function scheduling(byDeadline: boolean): AdvancedLab {
  return define({
    slug: byDeadline
      ? "hsg11-tham-lam-han-chot-som"
      : "hsg11-tham-lam-thoi-gian-xu-ly-ngan-truoc",
    title: byDeadline
      ? "Lập lịch ưu tiên công việc đến hạn sớm nhất (EDD)"
      : "Lập lịch ưu tiên công việc ngắn nhất (SPT)",
    summary: byDeadline
      ? "Chạy việc theo hạn chót và theo dõi độ trễ có dấu của từng việc."
      : "Sắp theo thời lượng rồi tính tổng thời điểm hoàn thành của các việc.",
    inputLabel: byDeadline
      ? "Mỗi dòng: thời lượng, hạn chót"
      : "Thời lượng từng việc, cách bằng dấu chấm phẩy hoặc xuống dòng",
    examples: byDeadline
      ? [
          ["Hoàn thành sớm", "3 8; 2 4"],
          ["Có việc trễ", "4 3; 2 1; 3 9"],
          ["Cùng hạn chót", "3 5; 1 5; 2 5"],
        ]
      : [
          ["Ba việc", "4; 1; 3"],
          ["Bằng thời lượng", "2; 2; 2"],
          ["Một việc", "5"],
        ],
    code: [
      byDeadline
        ? "Sắp việc theo hạn chót tăng dần"
        : "Sắp việc theo thời lượng tăng dần",
      "C += thời lượng của việc kế tiếp",
      byDeadline ? "Lmax = max(Lmax, C − hạn chót)" : "tổng += C",
      byDeadline ? "Trả Lmax và max(0, Lmax)" : "Trả tổng thời điểm hoàn thành",
    ],
    run(input) {
      const jobs = read(input, byDeadline ? 2 : 1).map(
        ([duration, deadline], id) => ({ duration, deadline, id }),
      );
      positive(jobs.map((job) => job.duration));
      jobs.sort((a, b) =>
        byDeadline ? a.deadline - b.deadline : a.duration - b.duration,
      );
      const values = jobs.map(({ duration, deadline }) =>
        byDeadline ? `p=${duration}, d=${deadline}` : duration,
      );
      const labels = jobs.map(({ id }) => `Việc ${id + 1}`);
      const frames: AdvancedFrame[] = [
        {
          line: 0,
          title: "Thứ tự chạy",
          detail: byDeadline ? "Hạn chót tăng dần." : "Thời lượng tăng dần.",
          values,
          labels,
        },
      ];
      let end = 0;
      let objective = byDeadline ? -Infinity : 0;
      jobs.forEach(({ duration, deadline }, i) => {
        end += duration;
        const done = Array.from({ length: i }, (_, j) => j);
        frames.push({
          line: 1,
          title: `${labels[i]} hoàn thành`,
          detail: `Cộng ${duration} vào thời điểm hoàn thành trước đó.`,
          values,
          labels,
          active: [i],
          done,
          vars: { C: end },
        });
        const contribution = byDeadline ? end - deadline : end;
        objective = byDeadline
          ? Math.max(objective, contribution)
          : objective + contribution;
        frames.push({
          line: 2,
          title: "Cập nhật mục tiêu",
          detail: byDeadline
            ? `Độ trễ có dấu là ${end} − ${deadline} = ${contribution}.`
            : `Cộng thời điểm hoàn thành ${end} vào tổng.`,
          values,
          labels,
          active: [i],
          done,
          vars: byDeadline ? { Lmax: objective } : { "Tổng C": objective },
        });
      });
      frames.push({
        line: 3,
        title: "Lịch hoàn tất",
        detail: "Đã chạy tất cả công việc.",
        values,
        labels,
        output: byDeadline
          ? `Lmax = ${objective}, Tmax = ${Math.max(0, objective)}`
          : `Tổng C = ${objective}`,
      });
      return frames;
    },
  });
}

const twoMachines = define({
  slug: "hsg11-tham-lam-chia-viec-hai-may",
  title: "Phân công công việc cho hai máy",
  summary:
    "Gán từng việc vào máy nhẹ tải và đối chiếu thời gian hoàn thành với cận dưới.",
  inputLabel:
    "Thời lượng từng việc theo thứ tự, cách bằng dấu chấm phẩy hoặc xuống dòng",
  examples: [
    ["Chia 4, 3, 2", "4; 3; 2"],
    ["Hòa tải", "4; 4; 3"],
    ["Việc dài đến cuối", "1; 1; 2"],
  ],
  code: [
    "Tải A = tải B = 0",
    "Gán việc tiếp theo cho máy tải nhỏ hơn; hòa thì chọn A",
    "Trả tải lớn nhất và cận dưới",
  ],
  run(input) {
    const jobs = positive(read(input, 1).flat());
    const loads = [0, 0];
    const labels = ["Máy A", "Máy B"];
    const frames: AdvancedFrame[] = [
      {
        line: 0,
        title: "Máy đang rảnh",
        detail: "Hai máy bắt đầu ở thời điểm 0.",
        values: [...loads],
        labels,
      },
    ];
    jobs.forEach((duration, index) => {
      const machine = loads[0] <= loads[1] ? 0 : 1;
      const previous = loads[machine];
      loads[machine] += duration;
      frames.push({
        line: 1,
        title: `Việc ${index + 1} vào ${labels[machine]}`,
        detail: `Chọn máy có tải ${previous}, rồi cộng ${duration}.`,
        values: [...loads],
        labels,
        active: [machine],
        vars: { Việc: index + 1, "Thời lượng": duration },
      });
    });
    const bound = Math.max(
      jobs.reduce((sum, duration) => sum + duration, 0) / 2,
      ...jobs,
    );
    frames.push({
      line: 2,
      title: "Tải cuối cùng",
      detail:
        "Cận dưới đến từ một nửa tổng việc và thời lượng của việc dài nhất.",
      values: [...loads],
      labels,
      output: `Makespan = ${Math.max(...loads)}, cận dưới = ${bound}`,
    });
    return frames;
  },
});

const fractional = define({
  slug: "hsg11-tham-lam-balo-phan-so",
  title: "Bài toán ba lô cho phép chia nhỏ vật phẩm",
  summary:
    "Xếp món theo mật độ giá trị và lấy một phần món ở ranh giới sức chứa.",
  inputLabel: "Dòng đầu là sức chứa. Mỗi dòng sau: trọng lượng, giá trị.",
  examples: [
    ["Lấy một phần", "50; 10 60; 20 100; 30 120"],
    ["Còn sức chứa", "80; 10 60; 20 100; 30 120"],
    ["Ba lô rỗng", "0; 5 10"],
  ],
  code: [
    "Sắp món theo giá trị / trọng lượng giảm dần",
    "Lấy min(sức chứa còn lại, trọng lượng món)",
    "Trả tổng giá trị đã lấy",
  ],
  run(input) {
    const [capacity, ...rest] = input.trim().split(/[;\n]+/);
    const [[weightLimit]] = read(capacity, 1, 1);
    const items = read(rest.join(";"), 2).map(([weight, value], id) => ({
      weight,
      value,
      id,
    }));
    if (
      weightLimit < 0 ||
      items.some(({ weight, value }) => weight <= 0 || value < 0)
    ) {
      throw Error("Sức chứa và giá trị không âm, trọng lượng phải dương.");
    }
    items.sort((a, b) => b.value * a.weight - a.value * b.weight);
    const labels = items.map(({ id }) => `Món ${id + 1}`);
    const format = (value: number) => Number(value.toFixed(6));
    const values = items.map(({ weight, value }) => format(value / weight));
    const frames: AdvancedFrame[] = [
      {
        line: 0,
        title: "Mật độ theo thứ tự",
        detail: "Mỗi ô là giá trị trên một đơn vị trọng lượng.",
        values,
        labels,
      },
    ];
    let remaining = weightLimit;
    let total = 0;
    for (const [i, { weight, value }] of items.entries()) {
      if (remaining === 0) break;
      const take = Math.min(remaining, weight);
      remaining -= take;
      total += (take * value) / weight;
      frames.push({
        line: 1,
        title: `Lấy ${labels[i].toLowerCase()}`,
        detail: `Lấy ${take}/${weight} trọng lượng của món.`,
        values,
        labels,
        active: [i],
        vars: { "Còn lại": remaining, "Giá trị": format(total) },
      });
    }
    frames.push({
      line: 2,
      title: "Giá trị đạt được",
      detail: `Sức chứa còn lại là ${remaining}.`,
      values,
      labels,
      output: `Tổng giá trị = ${format(total)}`,
    });
    return frames;
  },
});

const weighted = define({
  slug: "lich-trong-so-khong-chong-lan",
  title: "Chọn lịch làm việc có tổng trọng số lớn nhất",
  summary:
    "Chọn hoặc bỏ từng hoạt động để tối đa tổng giá trị của lịch không chồng nhau.",
  inputLabel: "Mỗi dòng: giờ bắt đầu, giờ kết thúc, giá trị.",
  examples: [
    ["Việc dài đáng chọn", "0 2 3; 2 4 4; 0 4 12"],
    ["Hai việc chạm đầu mút", "1 3 4; 3 5 7; 2 5 9"],
    ["Bỏ việc lỗ", "0 2 -5; 2 3 2"],
  ],
  code: [
    "Sắp hoạt động theo giờ kết thúc, F[0] = 0",
    "Tìm p(i) có giờ kết thúc ≤ giờ bắt đầu của i",
    "F[i] = max(F[i−1], giá trị[i] + F[p(i)])",
    "Truy vết các hoạt động được chọn",
  ],
  run(input) {
    const jobs = read(input, 3).map(([start, end, value], id) => ({
      start,
      end,
      value,
      id,
    }));
    if (jobs.some(({ start, end }) => start >= end))
      throw Error("Giờ bắt đầu phải nhỏ hơn giờ kết thúc.");
    jobs.sort((a, b) => a.end - b.end);
    const scores: (number | null)[] = [0, ...jobs.map(() => null)];
    const predecessors = [0];
    const picks = [false];
    const snap = (
      line: number,
      title: string,
      detail: string,
      active: number[] = [],
      vars?: AdvancedFrame["vars"],
    ): AdvancedFrame => ({
      line,
      title,
      detail,
      active,
      vars,
      values: [...scores],
      labels: scores.map((_, i) => `F[${i}]`),
    });
    const frames = [
      snap(0, "Bảng giá trị ban đầu", "F[0] là giá trị của lịch trống.", [0]),
    ];
    for (const [index, job] of jobs.entries()) {
      const i = index + 1;
      let left = 0;
      let right = index;
      while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (jobs[mid].end <= job.start) left = mid + 1;
        else right = mid;
      }
      const p = left;
      predecessors[i] = p;
      frames.push(
        snap(
          1,
          `Xét hoạt động ${job.id + 1}`,
          `Hoạt động chiếm khoảng [${job.start}, ${job.end}).`,
          [p],
          { "p(i)": p },
        ),
      );
      const take = scores[p]! + job.value;
      const skip = scores[i - 1]!;
      picks[i] = take > skip;
      scores[i] = Math.max(take, skip);
      frames.push(
        snap(
          2,
          picks[i] ? "Nhận hoạt động" : "Bỏ hoạt động",
          `So sánh ${take} khi nhận và ${skip} khi bỏ.`,
          [i],
          { Nhận: take, Bỏ: skip },
        ),
      );
    }
    const selected = [];
    for (let i = jobs.length; i > 0;) {
      if (!picks[i]) {
        i--;
        continue;
      }
      selected.push(jobs[i - 1].id + 1);
      i = predecessors[i];
    }
    frames.push({
      ...snap(
        3,
        "Lịch tối ưu",
        `Chọn hoạt động ${selected.reverse().join(", ") || "∅"}.`,
        [jobs.length],
      ),
      output: `Tổng giá trị = ${scores[jobs.length]}`,
    });
    return frames;
  },
});

const greedyCoins = define({
  slug: "tham-lam-doi-tien",
  title: "Khi nào đổi tiền bằng thuật toán tham lam cho kết quả sai?",
  summary:
    "So sánh cách lấy đồng lớn nhất với số đồng tối thiểu từ quy hoạch động.",
  inputLabel:
    "Dòng đầu là số tiền từ 0 đến 50. Dòng sau chứa tối đa 10 mệnh giá dương.",
  examples: [
    ["Tham lam thua", "6; 1 3 4"],
    ["Hai cách bằng nhau", "17; 1 5 10"],
    ["Tham lam mắc kẹt", "6; 3 4"],
  ],
  code: [
    "Sắp mệnh giá giảm dần",
    "Lấy đồng lớn nhất không vượt số tiền còn lại",
    "dp[s] = min(dp[s − đồng] + 1) qua các đồng hợp lệ",
    "Đối chiếu hai kết quả",
  ],
  run(input) {
    const rows = input.trim().split(/[;\n]+/);
    if (rows.length !== 2)
      throw Error("Nhập số tiền và mệnh giá trên hai dòng.");
    const [[target]] = read(rows[0], 1);
    const count = rows[1].trim().split(/[ ,]+/).length;
    const coins = [...new Set(read(rows[1], count, 1).flat())].sort(
      (a, b) => b - a,
    );
    if (
      target < 0 ||
      target > 50 ||
      count > 10 ||
      coins.some((coin) => coin <= 0)
    )
      throw Error("Số tiền từ 0 đến 50 và tối đa 10 mệnh giá dương.");
    const frames: AdvancedFrame[] = [
      {
        line: 0,
        title: "Sắp mệnh giá",
        detail: "Xét các đồng theo mệnh giá giảm dần.",
        values: coins,
      },
    ];
    let remaining = target;
    let taken = 0;
    for (const [i, coin] of coins.entries()) {
      const times = Math.floor(remaining / coin);
      remaining -= coin * times;
      taken += times;
      frames.push({
        line: 1,
        title: `Lấy ${times} đồng mệnh giá ${coin}`,
        detail: `Còn ${remaining} cần đổi.`,
        values: coins,
        active: [i],
        vars: { "Số đồng đã lấy": taken },
      });
    }
    const dp: (number | null)[] = Array(target + 1).fill(null);
    dp[0] = 0;
    for (let sum = 0; sum <= target; sum++) {
      for (const coin of coins) {
        const previous = dp[sum - coin];
        if (previous != null)
          dp[sum] = Math.min(dp[sum] ?? Infinity, previous + 1);
      }
      frames.push({
        line: 2,
        title: `Tính lời giải cho số tiền ${sum}`,
        detail:
          dp[sum] === null
            ? "Không đổi được số tiền này."
            : `Cần ít nhất ${dp[sum]} đồng.`,
        values: [...dp],
        active: [sum],
      });
    }
    frames.push({
      line: 3,
      title: "So sánh hai cách",
      detail: "Lời giải quy hoạch động xét mọi mệnh giá làm đồng cuối.",
      values: [...dp],
      active: [target],
      output: `Tham lam: ${remaining === 0 ? taken + " đồng" : "mắc kẹt"}. Tối ưu: ${dp[target] === null ? "không đổi được" : dp[target] + " đồng"}.`,
    });
    return frames;
  },
});

export const greedyLabs = [
  scheduling(true),
  scheduling(false),
  twoMachines,
  fractional,
  weighted,
  greedyCoins,
];
