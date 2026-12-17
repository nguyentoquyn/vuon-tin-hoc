import type { AdvancedLab } from "./advanced-types";
import { bubble, readList, trace, sortLab, sortExamples, type Cell } from "./sorting-core.ts";

const selection = sortLab(
  "sap-xep-chon",
  "Sắp xếp chọn (Selection Sort)",
  "Tìm phần tử nhỏ nhất còn lại rồi đưa về đầu đoạn. O(n²) phép so sánh, O(n) lần đổi chỗ.",
  [
    "Chọn đầu đoạn chưa sắp xếp",
    "Tìm chỉ số của phần tử nhỏ nhất trong đoạn",
    "Đưa phần tử nhỏ nhất về đầu đoạn",
    "Trả dãy đã sắp xếp",
  ],
  (values, show) => {
    for (let start = 0; start + 1 < values.length; start++) {
      let best = start;
      const done = values.map((_, i) => i).slice(0, start);
      for (let j = start + 1; j < values.length; j++) {
        if (values[j] < values[best]) best = j;
        show(
          1,
          "Chọn ứng viên nhỏ nhất",
          `Ô ${best} nhỏ nhất trong đoạn [${start}, ${j}].`,
          values,
          [...new Set([j, best])],
          { start, best },
          done,
        );
      }
      [values[start], values[best]] = [values[best], values[start]];
      show(
        2,
        "Chốt đầu đoạn",
        `Đặt ${values[start]} ở vị trí ${start}.`,
        values,
        [],
        { start, best },
        [...done, start],
      );
    }
    return values;
  },
);

const insertion = sortLab(
  "sap-xep-chen",
  "Sắp xếp chèn (Insertion Sort)",
  "Dịch các phần tử lớn hơn khóa rồi chèn khóa vào tiền tố đã xếp. O(n²), còn O(n) khi dãy đã tăng.",
  [
    "Lấy khóa từ ô tiếp theo",
    "Trong tiền tố, dịch các ô lớn hơn khóa sang phải",
    "Chèn khóa vào chỗ trống",
    "Trả dãy đã sắp xếp",
  ],
  (values, show) => {
    for (let i = 1; i < values.length; i++) {
      const key = values[i];
      const visual: Cell[] = [...values];
      visual[i] = null;
      show(0, "Nhấc khóa", `Giữ ${key} để chèn vào tiền tố.`, visual, [i], {
        key,
      });
      let j = i;
      while (j > 0 && values[j - 1] > key) {
        values[j] = values[j - 1];
        visual[j] = values[j];
        visual[j - 1] = null;
        show(
          1,
          "Dịch phải",
          `${values[j]} lớn hơn khóa ${key}.`,
          visual,
          [j - 1, j],
          { key },
        );
        j--;
      }
      values[j] = key;
      show(
        2,
        "Chèn khóa",
        `Tiền tố [0, ${i}] đã có thứ tự.`,
        values,
        [j],
        { key },
        values.map((_, index) => index).slice(0, i + 1),
      );
    }
    return values;
  },
  "sap-xep-chen-bang-python",
);

const merge = sortLab(
  "sap-xep-tron",
  "Sắp xếp trộn (Merge Sort)",
  "Quan sát lời gọi đệ quy và phép trộn ổn định. Thời gian O(n log n), bộ nhớ phụ O(n).",
  [
    "Nếu đoạn có ít nhất hai phần tử, chia đôi",
    "Sắp xếp đệ quy mỗi nửa",
    "Lấy số nhỏ hơn ở hai đầu rồi ghi vào đoạn",
    "Trả dãy đã sắp xếp",
  ],
  (values, show) => {
    function split(left: number, right: number) {
      if (right - left <= 1) return;
      const middle = Math.floor((left + right) / 2);
      show(
        0,
        "Chia đoạn",
        `Chia [${left}, ${right}) tại ${middle}.`,
        values,
        [left, middle, right - 1],
        { left, middle, right },
      );
      split(left, middle);
      split(middle, right);
      const a = values.slice(left, middle),
        b = values.slice(middle, right);
      show(
        1,
        "Hai nửa đã xếp",
        `Trộn [${a.join(", ")}] và [${b.join(", ")}].`,
        values,
        [left, middle],
        { left, middle, right },
      );
      for (let i = 0, j = 0, out = left; out < right; out++) {
        const fromLeft = j === b.length || (i < a.length && a[i] <= b[j]);
        values[out] = fromLeft ? a[i++] : b[j++];
        show(
          2,
          `Lấy từ nửa ${fromLeft ? "trái" : "phải"}`,
          `Ghi ${values[out]} vào ô ${out}.`,
          values,
          [out],
          { left, right, i, j },
        );
      }
    }
    split(0, values.length);
    return values;
  },
);

const quick = sortLab(
  "quicksort-phan-hoach",
  "Sắp xếp nhanh với phân hoạch 3 vùng (Quick Sort)",
  "Phân hoạch thành ba nhóm quanh chốt và quan sát kích thước lời gọi con. Trung bình O(n log n), xấu nhất O(n²).",
  [
    "Chọn phần tử ở giữa làm chốt",
    "Chia dãy thành ba nhóm nhỏ hơn, bằng, lớn hơn",
    "Sắp xếp đệ quy hai nhóm ngoài rồi ghép",
    "Trả dãy đã sắp xếp",
  ],
  (values, show) => {
    function sort(items: number[], depth: number): number[] {
      if (items.length < 2) return items;
      const index = Math.floor(items.length / 2);
      const pivot = items[index];
      show(
        0,
        "Chọn chốt",
        `Sử dụng chốt ${pivot} trong dãy con.`,
        items,
        [index],
        { pivot, depth },
      );
      const less: number[] = [],
        equal: number[] = [],
        greater: number[] = [];
      for (const x of items) {
        const group = x < pivot ? less : x === pivot ? equal : greater;
        group.push(x);
        show(
          1,
          "Phân hoạch",
          `Xếp ${x} vào nhóm ${x < pivot ? "nhỏ hơn" : x === pivot ? "bằng" : "lớn hơn"} chốt.`,
          [less.join(", "), equal.join(", "), greater.join(", ")],
          [group === less ? 0 : group === equal ? 1 : 2],
          { pivot, depth },
          [],
          ["< chốt", "= chốt", "> chốt"],
        );
      }
      const result = [
        ...sort(less, depth + 1),
        ...equal,
        ...sort(greater, depth + 1),
      ];
      show(2, "Ghép ba nhóm", `Trả dãy con dài ${result.length}.`, result, [], {
        depth,
      });
      return result;
    }
    return sort(values, 0);
  },
);

const counting = sortLab(
  "sap-xep-dem-tan-so",
  "Sắp xếp đếm (Counting Sort)",
  "Đếm tần số rồi dựng lại dãy. Thời gian O(n + k), với k là độ rộng miền giá trị.",
  [
    "Tạo bảng tần số theo miền từ min đến max",
    "Đếm từng giá trị trong dãy",
    "Duyệt miền theo thứ tự tăng. Ghi mỗi giá trị đủ số lần",
    "Trả dãy đã sắp xếp",
  ],
  (values, show) => {
    if (!values.length) return [];
    const min = Math.min(...values),
      max = Math.max(...values);
    if (max - min >= 24)
      throw Error("Miền giá trị được minh họa rộng tối đa 24 ô.");
    const counts: number[] = Array(max - min + 1).fill(0);
    const labels = counts.map((_, i) => String(min + i));
    for (const x of values) {
      counts[x - min]++;
      show(
        1,
        "Tăng tần số",
        `Giá trị ${x} đã xuất hiện ${counts[x - min]} lần.`,
        counts,
        [x - min],
        { min, max },
        [],
        labels,
      );
    }
    const output: number[] = [];
    for (let i = 0; i < counts.length; i++) {
      if (counts[i] === 0) continue;
      for (let j = 0; j < counts[i]; j++) output.push(min + i);
      show(
        2,
        "Ghi theo tần số",
        `Ghi ${counts[i]} lần giá trị ${min + i}.`,
        output,
        [],
        { "Giá trị": min + i, "Tần số": counts[i] },
      );
    }
    return output;
  },
  undefined,
  [
    ...sortExamples.slice(0, 2),
    { label: "Có số âm", input: "-3, 2, -2, -3, 0, 2" },
  ],
);

const radix = sortLab(
  "sap-xep-radix-lsd",
  "Radix Sort từ chữ số hàng đơn vị (LSD)",
  "Sắp theo hàng đơn vị, chục rồi trăm. Mỗi lượt giữ thứ tự trong từng ngăn để bảo toàn kết quả lượt trước.",
  [
    "Chọn hàng thấp nhất chưa xét",
    "Đưa số vào ngăn tương ứng với chữ số",
    "Ghép ngăn theo thứ tự từ 0 đến 9",
    "Trả dãy đã sắp xếp",
  ],
  (values, show) => {
    if (values.some((x) => x < 0))
      throw Error("Radix LSD ở đây nhận số nguyên không âm.");
    const max = Math.max(0, ...values);
    for (let place = 1; place <= max; place *= 10) {
      const buckets: number[][] = Array.from({ length: 10 }, () => []);
      for (const x of values) {
        const digit = Math.floor(x / place) % 10;
        buckets[digit].push(x);
        show(
          1,
          "Đưa vào ngăn",
          `Chữ số của ${x} ở hàng ${place} là ${digit}.`,
          buckets.map((b) => b.join(", ") || null),
          [digit],
          { place },
          [],
          buckets.map((_, i) => String(i)),
        );
      }
      values = buckets.flat();
      show(
        2,
        "Thu các ngăn",
        "Giữ nguyên thứ tự bên trong mỗi ngăn.",
        values,
        [],
        { place },
      );
    }
    return values;
  },
  undefined,
  [
    { label: "Đủ ba hàng", input: "170, 45, 75, 90, 802, 24, 2, 66" },
    { label: "Trùng chữ số hàng đơn vị", input: "92, 22, 32, 12, 52" },
    { label: "Có số 0", input: "0, 10, 100, 20, 0" },
  ],
);

function structureLab(
  slug: string,
  title: string,
  summary: string,
  code: string[],
  run: AdvancedLab["run"],
  examples: AdvancedLab["examples"],
  inputLabel = "Dãy số nguyên (tối đa 16 phần tử)",
): AdvancedLab {
  return {
    slug,
    title,
    summary,
    category: "structure",
    inputLabel,
    examples,
    code,
    lesson: slug,
    cheatsheet: slug,
    run,
  };
}

const stack = structureLab(
  "ngan-xep-don-dieu",
  "Ngăn xếp đơn điệu (Monotonic Stack)",
  "Tìm giá trị lớn hơn đầu tiên bên phải. Mỗi chỉ số vào và ra ngăn xếp tối đa một lần, tổng O(n).",
  [
    "Duyệt dãy từ trái sang phải",
    "Khi số hiện tại lớn hơn đỉnh, lấy chỉ số đỉnh ra và ghi đáp án",
    "Đưa chỉ số hiện tại lên đỉnh",
    "Giữ −1 cho những chỉ số chưa có đáp án",
  ],
  (input) => {
    const values = readList(input);
    const pending: number[] = [];
    const answer: number[] = values.map(() => -1);
    const state = () => ({
      "Ngăn xếp chỉ số": pending.join(", ") || "rỗng",
      "Giá trị đáp án": answer.join(", "),
    });
    return trace(values, (show) => {
      for (let i = 0; i < values.length; i++) {
        while (pending.length && values[pending.at(-1)!] < values[i]) {
          const j = pending.pop()!;
          answer[j] = values[i];
          show(
            1,
            "Tìm được phần tử lớn hơn",
            `Ghi giá trị ${values[i]} của ô ${i} vào đáp án của ô ${j}.`,
            values,
            [j, i],
            state(),
          );
        }
        pending.push(i);
        show(
          2,
          "Đẩy chỉ số",
          `Đợi phần tử lớn hơn ${values[i]}.`,
          values,
          [i],
          state(),
        );
      }
      show(
        3,
        "Bảng đáp án",
        "Mỗi ô chứa giá trị lớn hơn đầu tiên bên phải hoặc −1 khi không tìm thấy.",
        answer,
      );
      return `Các giá trị lớn hơn: [${answer.join(", ")}].`;
    });
  },
  [
    { label: "Ví dụ bài học", input: "2, 1, 4, 3" },
    { label: "Có giá trị bằng nhau", input: "3, 3, 5, 2" },
    { label: "Không có số lớn hơn", input: "7, 6, 4, 1" },
  ],
);

function readParts(input: string, count: number): string[] {
  const parts = input.split(";").map((part) => part.trim());
  if (parts.length !== count)
    throw Error(`Nhập đúng ${count} phần, cách nhau bằng dấu chấm phẩy.`);
  return parts;
}

function readInteger(input: string, min: number, max: number): number {
  const [value, extra] = readList(input, 2);
  if (value === undefined || extra !== undefined || value < min || value > max)
    throw Error(`Nhập một số nguyên từ ${min} đến ${max}.`);
  return value;
}

const deque = structureLab(
  "cua-so-truot-cuc-dai-bang-hang-doi",
  "Hàng đợi hai đầu đơn điệu (Monotonic Deque)",
  "Dùng hai đầu deque để tìm cực đại của mọi cửa sổ độ rộng k trong O(n).",
  [
    "Duyệt dãy từ trái sang phải",
    "Bỏ chỉ số đã ra khỏi cửa sổ ở đầu deque",
    "Bỏ chỉ số có giá trị không lớn hơn số mới ở cuối deque",
    "Thêm chỉ số mới vào cuối deque",
    "Khi cửa sổ đủ k ô, ghi giá trị của chỉ số đầu",
  ],
  (input) => {
    const [rawValues, rawWindow] = readParts(input, 2);
    const values = readList(rawValues);
    if (!values.length) throw Error("Cửa sổ cần dãy có ít nhất một số.");
    const k = readInteger(rawWindow, 1, values.length);
    const queue: number[] = [],
      output: number[] = [];
    let head = 0;
    const state = () => ({
      k,
      "Deque chỉ số": queue.slice(head).join(", ") || "rỗng",
      "Cực đại": output.join(", "),
    });
    return trace(values, (show) => {
      for (let i = 0; i < values.length; i++) {
        if (head < queue.length && queue[head] <= i - k) {
          const j = queue[head++];
          show(
            1,
            "Bỏ đầu deque",
            `Ô ${j} đã nằm ngoài cửa sổ.`,
            values,
            [j, i],
            state(),
          );
        }
        while (head < queue.length && values[queue.at(-1)!] <= values[i]) {
          const j = queue.pop()!;
          show(
            2,
            "Bỏ cuối deque",
            `Ô ${i} có giá trị lớn hơn hoặc bằng ô ${j} và tồn tại lâu hơn.`,
            values,
            [j, i],
            state(),
          );
        }
        queue.push(i);
        show(
          3,
          "Thêm cuối deque",
          `Ô ${i} là ứng viên của các cửa sổ tiếp theo.`,
          values,
          [i],
          state(),
        );
        if (i + 1 < k) continue;
        const best = queue[head];
        output.push(values[best]);
        show(
          4,
          "Ghi cực đại",
          `Cửa sổ [${i - k + 1}, ${i}] có cực đại ${values[best]}.`,
          values,
          [best],
          state(),
        );
      }
      return `Các cực đại: [${output.join(", ")}].`;
    });
  },
  [
    { label: "Cửa sổ 3 ô", input: "1, 3, -1, -3, 5, 3, 6, 7; 3" },
    { label: "Các giá trị bằng nhau", input: "4, 4, 4, 4; 2" },
    { label: "Cực đại cả dãy", input: "2, -3, 1, 9, 6; 5" },
  ],
  "Dãy số; độ rộng cửa sổ k",
);

const heap = structureLab(
  "heap-hang-doi-uu-tien",
  "Hàng đợi ưu tiên dùng Min-Heap",
  "Thêm và rút phần tử nhỏ nhất qua các phép đổi chỗ cha–con. Mỗi thao tác mất O(log n).",
  [
    "Thêm phần tử ở cuối heap",
    "Nổi lên khi phần tử mới nhỏ hơn cha",
    "Lấy gốc và đặt phần tử ở cuối lên gốc",
    "Chìm xuống qua nút con nhỏ hơn cho đến khi đúng thứ tự",
    "Trả thứ tự lấy ra",
  ],
  (input) => {
    const values = readList(input);
    const heap: number[] = [],
      output: number[] = [];
    return trace(values, (show) => {
      for (const x of values) {
        let i = heap.push(x) - 1;
        show(0, "Thêm vào cuối", `Thêm ${x} vào ô ${i}.`, heap, [i]);
        while (i > 0) {
          const parent = Math.floor((i - 1) / 2);
          if (heap[parent] <= heap[i]) break;
          [heap[parent], heap[i]] = [heap[i], heap[parent]];
          show(
            1,
            "Đổi chỗ với cha",
            `${x} nhỏ hơn cha cũ nên nổi lên ô ${parent}.`,
            heap,
            [i, parent],
          );
          i = parent;
        }
      }
      while (heap.length) {
        const min = heap[0];
        const tail = heap.pop()!;
        output.push(min);
        if (heap.length) heap[0] = tail;
        const state = { "Đã lấy": output.join(", ") };
        show(
          2,
          "Lấy phần tử ưu tiên",
          `Lấy ${min} và phục hồi heap từ gốc.`,
          heap,
          heap.length ? [0] : [],
          state,
        );
        let i = 0;
        while (2 * i + 1 < heap.length) {
          const left = 2 * i + 1,
            right = left + 1;
          const child =
            right < heap.length && heap[right] < heap[left] ? right : left;
          if (heap[i] <= heap[child]) break;
          [heap[i], heap[child]] = [heap[child], heap[i]];
          show(
            3,
            "Đổi chỗ với con nhỏ hơn",
            `Hạ giá trị cũ ở ô ${i} xuống ô ${child}.`,
            heap,
            [i, child],
            state,
          );
          i = child;
        }
      }
      show(
        4,
        "Thứ tự lấy khỏi heap",
        "Các phần tử được lấy theo ưu tiên từ nhỏ đến lớn.",
        output,
      );
      return `Đã lấy: [${output.join(", ")}].`;
    });
  },
  sortExamples,
);

function words(raw: string): string[][] {
  const operations = raw.split(";").map((item) => item.trim().split(/\s+/));
  if (operations.length > 12) throw Error("Nhập tối đa 12 thao tác.");
  return operations;
}

const fenwick = structureLab(
  "cay-fenwick-tong-tich-luy",
  "Cây Fenwick (Binary Indexed Tree)",
  "Theo đường đi lowbit khi cập nhật điểm và truy vấn tổng tiền tố. Mỗi thao tác mất O(log n).",
  [
    "Tạo cây có n ô, đánh số 1 đến n",
    "Cộng delta vào ô hiện tại rồi đi lên bằng i += lowbit(i)",
    "Gộp ô hiện tại rồi đi xuống bằng i -= lowbit(i)",
    "Trả lần lượt các tổng tiền tố",
  ],
  (input) => {
    const [rawSize, ...rawCommands] = input.split(";");
    const n = readInteger(rawSize, 1, 16);
    const operations = words(rawCommands.join(";")).map(
      ([kind, i, delta, extra]) => {
        if (
          extra !== undefined ||
          (kind !== "add" && kind !== "sum") ||
          (kind === "add") !== (delta !== undefined)
        )
          throw Error("Dùng add i delta hoặc sum i.");
        return {
          kind,
          index: readInteger(i ?? "", kind === "sum" ? 0 : 1, n),
          value: delta === undefined ? 0 : readInteger(delta, -999, 999),
        };
      },
    );
    const bit: number[] = Array(n + 1).fill(0);
    return trace(bit.slice(1), (show) => {
      const totals: number[] = [];
      const labels = bit.slice(1).map((_, i) => String(i + 1));
      for (const { kind, index, value } of operations) {
        if (kind === "add") {
          for (let i = index; i <= n; i += i & -i) {
            const step = i & -i;
            bit[i] += value;
            show(
              1,
              "Cập nhật nút",
              `Nút ${i} giữ tổng của [${i - step + 1}, ${i}]. Nút tiếp theo là ${i + step}.`,
              bit.slice(1),
              [i - 1],
              { delta: value, lowbit: step },
              [],
              labels,
            );
          }
          continue;
        }
        let sum = 0;
        for (let i = index; i > 0; i -= i & -i) {
          const step = i & -i;
          sum += bit[i];
          show(
            2,
            "Gộp đoạn vào tổng",
            `Dùng đoạn [${i - step + 1}, ${i}]. Còn xét tiền tố [1, ${i - step}].`,
            bit.slice(1),
            [i - 1],
            { sum, lowbit: step },
            [],
            labels,
          );
        }
        totals.push(sum);
        show(
          3,
          "Trả tổng tiền tố",
          `Tổng của ${index} ô đầu là ${sum}.`,
          bit.slice(1),
          [],
          { sum },
          [],
          labels,
        );
      }
      return totals.length
        ? `Các tổng tiền tố: [${totals.join(", ")}].`
        : "Đã thực hiện các lượt cập nhật.";
    });
  },
  [
    {
      label: "Hai truy vấn",
      input: "8; add 1 3; add 3 2; add 4 5; sum 3; sum 8",
    },
    { label: "Thay đổi âm", input: "7; add 5 4; add 5 -6; sum 4; sum 7" },
    { label: "Biên trái và phải", input: "8; sum 0; add 8 9; sum 7; sum 8" },
  ],
  "Số ô n; add i delta; sum i",
);

const segment = structureLab(
  "cay-doan-truy-van-khoang",
  "Cây phân đoạn tính tổng (Segment Tree)",
  "Cập nhật điểm rồi dùng các nút rời nhau để tính tổng trên [l, r). Mỗi thao tác mất O(log n).",
  [
    "Đặt các số ở lá rồi gộp hai con lên cha",
    "Thay giá trị tại lá, gộp lại các tổ tiên",
    "Lấy nút nguyên ở hai biên, sau đó đi lên một mức",
    "Trả tổng của các nút đã lấy",
  ],
  (input) => {
    const [rawValues, ...rawCommands] = input.split(";");
    const values = readList(rawValues);
    if (!values.length) throw Error("Nhập ít nhất một phần tử cho cây đoạn.");
    const operations = words(rawCommands.join(";")).map(
      ([kind, first, second, extra]) => {
        if (extra !== undefined || (kind !== "set" && kind !== "sum"))
          throw Error("Dùng set i value hoặc sum l r.");
        const a = readInteger(
          first ?? "",
          0,
          kind === "set" ? values.length - 1 : values.length,
        );
        const b = readInteger(
          second ?? "",
          kind === "set" ? -999 : a,
          kind === "set" ? 999 : values.length,
        );
        return { kind, a, b };
      },
    );
    let size = 1;
    while (size < values.length) size *= 2;
    const tree: (number | null)[] = Array(2 * size).fill(null);
    const bounds = Array.from({ length: 2 * size }, (_, i) =>
      i >= size ? [i - size, i - size + 1] : [0, 0],
    );
    for (let i = size - 1; i > 0; i--)
      bounds[i] = [bounds[2 * i][0], bounds[2 * i + 1][1]];
    const label = (i: number) => `[${bounds[i][0]}, ${bounds[i][1]})`;
    const labels = bounds.slice(1).map((_, index) => label(index + 1));
    const results: number[] = [];
    return trace(values, (show) => {
      const snapshot = (
        line: number,
        title: string,
        detail: string,
        i?: number,
        vars?: Record<string, number>,
      ) =>
        show(
          line,
          title,
          detail,
          tree.slice(1),
          i ? [i - 1] : [],
          vars,
          [],
          labels,
        );
      for (let i = 0; i < size; i++) tree[size + i] = values[i] ?? 0;
      snapshot(0, "Ghi các lá", "Điền 0 ở lá đệm để đủ lũy thừa của 2.");
      for (let i = size - 1; i > 0; i--) {
        tree[i] = tree[2 * i]! + tree[2 * i + 1]!;
        snapshot(0, "Gộp lên cha", `Nút ${label(i)} có tổng ${tree[i]}.`, i);
      }
      for (const { kind, a, b } of operations) {
        if (kind === "set") {
          let i = size + a;
          tree[i] = b;
          snapshot(1, "Thay giá trị lá", `Ô ${a} nhận giá trị ${b}.`, i);
          for (i >>= 1; i > 0; i >>= 1) {
            tree[i] = tree[2 * i]! + tree[2 * i + 1]!;
            snapshot(
              1,
              "Cập nhật tổ tiên",
              `Tổng của ${label(i)} đổi thành ${tree[i]}.`,
              i,
            );
          }
          continue;
        }
        let sum = 0;
        function take(i: number) {
          sum += tree[i]!;
          snapshot(
            2,
            "Lấy nút nguyên",
            `Gộp đoạn ${label(i)} có tổng ${tree[i]}.`,
            i,
            { sum },
          );
        }
        for (let l = a + size, r = b + size; l < r; l >>= 1, r >>= 1) {
          if (l & 1) take(l++);
          if (r & 1) take(--r);
        }
        results.push(sum);
        snapshot(
          3,
          "Trả tổng đoạn",
          `Tổng của [${a}, ${b}) là ${sum}.`,
          undefined,
          { sum },
        );
      }
      return results.length
        ? `Các tổng đoạn: [${results.join(", ")}].`
        : "Đã thực hiện các lượt cập nhật.";
    });
  },
  [
    {
      label: "Trước và sau cập nhật",
      input: "4, 2, 7, 1, 5; sum 1 5; set 2 -3; sum 1 5",
    },
    { label: "Đoạn rỗng", input: "1, 3, 5; sum 1 1; sum 0 3" },
    { label: "Một ô", input: "8; sum 0 1; set 0 13; sum 0 1" },
  ],
  "Dãy số; set i value; sum l r (dùng [l, r))",
);

function dsuLab(rollback: boolean): AdvancedLab {
  const slug = rollback
    ? "dsu-hoan-tac-ghep-nhom-ve-moc"
    : "cau-truc-disjoint-set";
  const examples = [
    {
      label: "Nối hai nhóm",
      input: "6; join 0 1; join 2 3; ask 0 3; join 0 2; ask 1 3",
    },
    { label: "Ghép lặp", input: "4; join 0 1; join 1 0; ask 0 2; ask 1 1" },
    rollback
      ? {
          label: "Hoàn tác về mốc",
          input: "5; join 0 1; mark; join 1 2; ask 0 2; undo; ask 0 2",
        }
      : {
          label: "Đường dẫn qua hai cha",
          input: "5; join 0 1; join 2 3; join 0 2; ask 3 1; ask 3 1",
        },
  ];
  return structureLab(
    slug,
    rollback ? "DSU có hoàn tác (Rollback DSU)" : "Gộp và tìm tập hợp (DSU)",
    rollback
      ? "Ghép theo kích thước, ghi lại thay đổi rồi khôi phục theo thứ tự ngược. Tìm gốc O(log n), hoàn tác O(1) mỗi lần ghép."
      : "Ghép theo kích thước và nén đường đi để kiểm tra cùng nhóm. Chi phí khấu hao O(α(n)) mỗi thao tác.",
    [
      "Mỗi đỉnh ban đầu là gốc của chính nó",
      rollback
        ? "Đi theo cha tới gốc. Giữ nguyên đường đi"
        : "Tìm gốc rồi trỏ các đỉnh trên đường đi thẳng tới gốc",
      "Nếu khác gốc, ghép nhóm nhỏ vào nhóm lớn",
      "So sánh hai gốc để trả lời truy vấn",
      ...(rollback
        ? [
            "Lưu độ dài lịch sử làm mốc",
            "Bỏ từng thay đổi sau mốc và khôi phục cha, kích thước",
          ]
        : []),
    ],
    (input) => {
      const [rawSize, ...rawCommands] = input.split(";");
      const n = readInteger(rawSize, 1, 16);
      const operations = words(rawCommands.join(";")).map(
        ([kind, left, right, extra]) => {
          if (
            rollback &&
            (kind === "mark" || kind === "undo") &&
            left === undefined
          )
            return { kind, a: 0, b: 0 };
          if (extra !== undefined || (kind !== "join" && kind !== "ask"))
            throw Error(
              rollback
                ? "Dùng join a b, ask a b, mark hoặc undo."
                : "Dùng join a b hoặc ask a b.",
            );
          return {
            kind,
            a: readInteger(left ?? "", 0, n - 1),
            b: readInteger(right ?? "", 0, n - 1),
          };
        },
      );
      const parent = Array.from({ length: n }, (_, index) => index);
      const size: number[] = Array(n).fill(1);
      const history: { child: number; root: number; oldSize: number }[] = [];
      const marks: number[] = [];
      const answers: string[] = [];
      return trace(parent, (show) => {
        function root(i: number): number {
          const path: number[] = [];
          let x = i;
          while (parent[x] !== x) {
            path.push(x);
            x = parent[x];
            show(1, "Lần theo cha", `Đi từ ${path.at(-1)} tới ${x}.`, parent, [
              path.at(-1)!,
              x,
            ]);
          }
          if (!rollback && path.length > 1) {
            for (const node of path) parent[node] = x;
            show(
              1,
              "Nén đường đi",
              `Các đỉnh vừa qua trỏ thẳng tới gốc ${x}.`,
              parent,
              [...path, x],
            );
          }
          return x;
        }
        for (const { kind, a, b } of operations) {
          if (kind === "mark") {
            marks.push(history.length);
            show(
              4,
              "Lưu mốc",
              `Mốc được lưu sau ${history.length} lần ghép thành công.`,
              parent,
              [],
              { "Số mốc": marks.length },
            );
            continue;
          }
          if (kind === "undo") {
            const mark = marks.pop();
            if (mark === undefined)
              throw Error("Không thể undo khi chưa lưu mốc bằng mark.");
            if (mark === history.length)
              show(5, "Đã ở đúng mốc", "Mảng cha giữ nguyên.", parent);
            while (history.length > mark) {
              const change = history.pop()!;
              parent[change.child] = change.child;
              size[change.root] = change.oldSize;
              show(
                5,
                "Hoàn tác một lần ghép",
                `Tách gốc ${change.child} khỏi ${change.root}.`,
                parent,
                [change.child, change.root],
                { "Kích thước gốc": change.oldSize },
              );
            }
            continue;
          }
          let x = root(a),
            y = root(b);
          if (kind === "ask") {
            const same = x === y;
            answers.push(same ? "cùng nhóm" : "khác nhóm");
            show(
              3,
              answers.at(-1)!,
              `Gốc của ${a} là ${x}. Gốc của ${b} là ${y}.`,
              parent,
              [a, b],
            );
            continue;
          }
          if (x === y) {
            show(2, "Hai đỉnh đã cùng nhóm", `Cả hai có gốc ${x}.`, parent, [
              a,
              b,
            ]);
            continue;
          }
          if (size[x] < size[y]) [x, y] = [y, x];
          if (rollback) history.push({ child: y, root: x, oldSize: size[x] });
          parent[y] = x;
          size[x] += size[y];
          show(
            2,
            "Ghép hai gốc",
            `Đặt cha của ${y} là ${x}. Nhóm hợp nhất có ${size[x]} đỉnh.`,
            parent,
            [x, y],
            { "Kích thước nhóm": size[x] },
          );
        }
        return answers.length
          ? `Kết quả truy vấn: ${answers.join(", ")}.`
          : `Mảng cha: [${parent.join(", ")}].`;
      });
    },
    examples,
    rollback
      ? "Số đỉnh n; join a b; ask a b; mark; undo"
      : "Số đỉnh n; join a b; ask a b",
  );
}

export const sortingLabs: AdvancedLab[] = [
  bubble,
  selection,
  insertion,
  merge,
  quick,
  counting,
  radix,
  stack,
  deque,
  heap,
  fenwick,
  segment,
  dsuLab(false),
  dsuLab(true),
];
