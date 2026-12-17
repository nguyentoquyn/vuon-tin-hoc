import type { AdvancedFrame, AdvancedLab } from "./advanced-types.ts";

function define(
  lab: Omit<AdvancedLab, "category" | "lesson" | "cheatsheet">,
): AdvancedLab {
  return {
    ...lab,
    category: "technique",
    lesson: lab.slug,
    cheatsheet: lab.slug,
  };
}

function integers(raw: string, min: number, max: number) {
  const fields = raw.trim().split(/[\s,]+/);
  if (raw.length > 500 || fields.some((text) => !/^[+-]?\d+$/.test(text)))
    throw Error("Nhập các số nguyên, cách bằng dấu cách.");
  const numbers = fields.map(Number);
  if (numbers.some((number) => number < min || number > max))
    throw Error(`Mỗi số phải nằm trong đoạn [${min}, ${max}].`);
  return numbers;
}

const submasks = define({
  slug: "hsg11-duyet-tap-con-con-cua-mask",
  title: "Liệt kê các tập con của một bitmask",
  summary:
    "Theo dõi phép trừ một và phép AND khi liệt kê các tập con theo thứ tự giảm.",
  inputLabel: "Một mask nhị phân có tối đa 8 bit.",
  examples: [
    { label: "Ba bit bật", input: "10110" },
    { label: "Mask rỗng", input: "0" },
    { label: "Các bit liền nhau", input: "1111" },
  ],
  code: [
    "sub = mask",
    "Ghi nhận sub",
    "Nếu sub = 0 thì dừng",
    "sub = (sub − 1) AND mask",
    "Trả số submask",
  ],
  run(input) {
    const bits = input.trim();
    if (!/^[01]{1,8}$/.test(bits))
      throw Error("Chỉ nhập từ 1 đến 8 chữ số 0 hoặc 1.");
    const mask = Number.parseInt(bits, 2);
    const format = (value: number) =>
      value.toString(2).padStart(bits.length, "0");
    const labels = [...bits].map(
      (_, index) => `Bit ${bits.length - index - 1}`,
    );
    const frames: AdvancedFrame[] = [
      {
        line: 0,
        title: "Bắt đầu từ mask gốc",
        detail: "Tập con đầu tiên chứa mọi bit đang bật.",
        values: [...bits],
        labels,
      },
    ];
    let count = 0;
    let sub = mask;
    while (true) {
      count++;
      const current = [...format(sub)];
      frames.push({
        line: 1,
        title: `Ghi nhận ${format(sub)}`,
        detail: "Các bit bằng 1 biểu diễn phần tử có trong tập con hiện tại.",
        values: current,
        labels,
        active: current.flatMap((bit, index) => (bit === "1" ? [index] : [])),
        vars: { "Đã ghi": count },
      });
      if (sub === 0) {
        frames.push({
          line: 2,
          title: "Đã xét tập rỗng",
          detail: "Dừng ngay để không quay lại mask ban đầu.",
          values: current,
          labels,
        });
        break;
      }
      const next = (sub - 1) & mask;
      const nextBits = [...format(next)];
      frames.push({
        line: 3,
        title: "Chuyển sang submask kế",
        detail: `${format(sub - 1)} AND ${bits} = ${format(next)}.`,
        values: nextBits,
        labels,
        active: nextBits.flatMap((bit, index) =>
          bit !== current[index] ? [index] : [],
        ),
      });
      sub = next;
    }
    frames.push({
      line: 4,
      title: "Hoàn tất",
      detail:
        "Mỗi cách bật hoặc tắt các bit thuộc mask xuất hiện đúng một lần.",
      output: `${count} submask`,
    });
    return frames;
  },
});

function subsetSums(numbers: number[]) {
  let sums = [0];
  for (const number of numbers)
    sums = [...sums, ...sums.map((sum) => sum + number)];
  return sums;
}

const meet = define({
  slug: "meet-in-the-middle-dem-tap-con-co-tong-muc-tieu",
  title: "Đếm tập con bằng kỹ thuật chia đôi (Meet in the Middle)",
  summary:
    "Liệt kê tổng theo hai nửa rồi ghép các tổng bù nhau, kể cả khi nhiều tập con có cùng tổng.",
  inputLabel:
    "Nhập tổng mục tiêu rồi dấu | và tối đa 10 số nguyên. Ví dụ 7 | 2 3 4 5.",
  examples: [
    { label: "Hai cách chọn", input: "7 | 2 3 4 5" },
    { label: "Giữ số trùng", input: "2 | 1 1 1" },
    { label: "Có số âm và tổng 0", input: "0 | 2 -2 0 4" },
  ],
  code: [
    "Tách dãy tại điểm giữa",
    "Liệt kê tổng theo tập con ở cả hai nửa",
    "Đếm tần suất của từng tổng bên phải",
    "Với mỗi tổng s bên trái, cộng tần suất của T − s",
    "Trả tổng số tập con",
  ],
  run(input) {
    const parts = input.split("|");
    if (parts.length !== 2)
      throw Error("Dùng dấu | để tách tổng mục tiêu và dãy.");
    const target = integers(parts[0], -1000, 1000);
    const numbers = integers(parts[1], -100, 100);
    if (target.length !== 1 || numbers.length > 10)
      throw Error("Cần đúng một mục tiêu và tối đa 10 phần tử.");
    const middle = Math.floor(numbers.length / 2);
    const left = subsetSums(numbers.slice(0, middle));
    const right = subsetSums(numbers.slice(middle));
    const frequencies = new Map<number, number>();
    for (const sum of right)
      frequencies.set(sum, (frequencies.get(sum) ?? 0) + 1);
    const frames: AdvancedFrame[] = [
      {
        line: 0,
        title: "Chia đôi dãy",
        detail: `Nửa trái có ${middle} phần tử, nửa phải có ${numbers.length - middle}.`,
        values: numbers,
        active: [middle],
      },
      {
        line: 1,
        title: "Các tổng bên trái",
        detail: "Mỗi ô ứng với một tập con, gồm cả tổng 0 của tập rỗng.",
        values: left,
      },
      {
        line: 1,
        title: "Các tổng bên phải",
        detail: "Giữ lại từng lần xuất hiện của tổng trùng.",
        values: right,
      },
      {
        line: 2,
        title: "Gộp tần suất bên phải",
        detail: "Tần suất cho biết có bao nhiêu tập con tạo cùng tổng.",
        values: [...frequencies.values()],
        labels: [...frequencies.keys()].map((sum) => `Tổng ${sum}`),
      },
    ];
    let count = 0;
    for (const [index, sum] of left.entries()) {
      const complement = target[0] - sum;
      const options = frequencies.get(complement) ?? 0;
      count += options;
      frames.push({
        line: 3,
        title: `Ghép tổng ${sum}`,
        detail: `Cần ${complement} từ nửa phải, có ${options} cách.`,
        values: left,
        active: [index],
        vars: { "Số cách": count },
      });
    }
    frames.push({
      line: 4,
      title: "Đếm xong",
      detail: "Mỗi tập con chia duy nhất thành một lựa chọn từ mỗi nửa.",
      output: `${count} tập con`,
    });
    return frames;
  },
});

const propagate = define({
  slug: "hsg11-truyen-rang-buoc-trong-tim-kiem",
  title: "Thu hẹp lựa chọn khi quay lui bằng lan truyền ràng buộc",
  summary:
    "Thu hẹp miền của các biến đôi một khác nhau, phát hiện mâu thuẫn và phân nhánh khi cần.",
  inputLabel:
    "Mỗi dòng hoặc nhóm cách bằng ; là miền của một biến. Tối đa 5 biến, giá trị từ 1 đến 5.",
  examples: [
    { label: "Buộc giá trị", input: "1; 1 2; 1 2 3" },
    { label: "Cần phân nhánh", input: "1 2; 1 2 3; 2 3" },
    { label: "Mâu thuẫn", input: "1; 1; 2 3" },
  ],
  code: [
    "Đọc miền các biến",
    "Biến có một giá trị loại giá trị đó khỏi miền biến khác",
    "Nếu có miền rỗng, bỏ nhánh này",
    "Chọn miền nhỏ nhất còn nhiều giá trị, thử từng giá trị",
    "Trả một nghiệm hoặc kết luận vô nghiệm",
  ],
  run(input) {
    const rows = input.trim().split(/[;\n]/);
    if (rows.length > 5) throw Error("Mỗi ví dụ có tối đa 5 biến.");
    const start = rows.map((row) => [...new Set(integers(row, 1, 5))]);
    const frames: AdvancedFrame[] = [];
    const labels = start.map((_, index) => `X${index + 1}`);
    function step(
      line: number,
      title: string,
      detail: string,
      domains: number[][],
      active: number[] = [],
    ) {
      frames.push({
        line,
        title,
        detail,
        values: domains.map((domain) => domain.join(", ") || "∅"),
        labels,
        active,
      });
    }
    function search(domains: number[][]): number[][] | null {
      let changed = true;
      while (changed) {
        changed = false;
        for (let i = 0; i < domains.length; i++) {
          if (domains[i].length !== 1) continue;
          const value = domains[i][0];
          for (let j = 0; j < domains.length; j++) {
            if (i === j || !domains[j].includes(value)) continue;
            domains[j] = domains[j].filter((other) => other !== value);
            changed = true;
            step(
              1,
              `Loại ${value} khỏi ${labels[j]}`,
              `${labels[i]} đã bắt buộc bằng ${value}.`,
              domains,
              [i, j],
            );
            if (!domains[j].length) {
              step(
                2,
                "Miền rỗng",
                "Không thể mở rộng nhánh hiện tại thành nghiệm.",
                domains,
                [j],
              );
              return null;
            }
          }
        }
      }
      let branch = -1;
      for (let i = 0; i < domains.length; i++)
        if (
          domains[i].length > 1 &&
          (branch < 0 || domains[i].length < domains[branch].length)
        )
          branch = i;
      if (branch < 0) return domains;
      for (const value of domains[branch]) {
        const next = domains.map((domain, index) =>
          index === branch ? [value] : [...domain],
        );
        step(
          3,
          `Thử ${labels[branch]} = ${value}`,
          "Tạo bản sao miền để có thể quay lại khi gặp mâu thuẫn.",
          next,
          [branch],
        );
        const result = search(next);
        if (result) return result;
      }
      return null;
    }
    step(
      0,
      "Miền ban đầu",
      "Mỗi biến phải chọn đúng một giá trị và khác các biến còn lại.",
      start,
    );
    const solution = search(start.map((domain) => [...domain]));
    frames.push({
      line: 4,
      title: "Kết luận",
      detail: solution
        ? "Các miền đơn tạo thành một phép gán hợp lệ."
        : "Đã thử hết các nhánh khả thi.",
      output: solution
        ? solution
            .map(([value], index) => `${labels[index]}=${value}`)
            .join(", ")
        : "Vô nghiệm",
    });
    return frames;
  },
});

const inversions = define({
  slug: "hsg11-xay-dung-hoan-vi-k-nghich-the",
  title: "Dựng hoán vị có đúng k nghịch thế",
  summary:
    "Phân phối số nghịch thế từ phần tử lớn nhất rồi chèn lại từng phần tử.",
  inputLabel: "Hai số n và k, với 1 ≤ n ≤ 15 và 0 ≤ k ≤ n(n−1)/2.",
  examples: [
    { label: "Năm nghịch thế", input: "4 5" },
    { label: "Không có nghịch thế", input: "5 0" },
    { label: "Tối đa", input: "5 10" },
  ],
  code: [
    "Kiểm tra 0 ≤ k ≤ n(n−1)/2",
    "Chọn r = min(k, n−1), dựng bài toán nhỏ hơn với k−r",
    "Chèn n sao cho đúng r phần tử nằm bên phải",
    "Trả hoán vị",
  ],
  run(input) {
    const fields = integers(input, 0, 105);
    const [n, k] = fields;
    if (fields.length !== 2 || n < 1 || n > 15 || k > (n * (n - 1)) / 2)
      throw Error("n hoặc k ngoài cận đã nêu.");
    const frames: AdvancedFrame[] = [
      {
        line: 0,
        title: "Kiểm tra tính khả thi",
        detail: `Có tối đa ${(n * (n - 1)) / 2} nghịch thế.`,
        vars: { n, k },
      },
    ];
    function construct(size: number, remaining: number): number[] {
      if (!size) return [];
      const r = Math.min(remaining, size - 1);
      frames.push({
        line: 1,
        title: `Dành ${r} nghịch thế cho ${size}`,
        detail: `Còn ${remaining - r} nghịch thế cho các số nhỏ hơn.`,
        vars: { r, "Còn lại": remaining - r },
      });
      const values = construct(size - 1, remaining - r);
      const index = size - 1 - r;
      values.splice(index, 0, size);
      frames.push({
        line: 2,
        title: `Chèn ${size} tại vị trí ${index + 1}`,
        detail: `Có đúng ${r} phần tử nhỏ hơn ở bên phải.`,
        values: [...values],
        active: [index],
      });
      return values;
    }
    const values = construct(n, k);
    frames.push({
      line: 3,
      title: "Hoán vị hoàn tất",
      detail: `Tổng số nghịch thế bằng ${k}.`,
      values,
      output: values.join(" "),
    });
    return frames;
  },
});

export const searchExtraLabs = [submasks, meet, propagate, inversions];
