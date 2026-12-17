import type { AdvancedFrame, AdvancedLab } from "./advanced-types.ts";

type Emit = (
  line: number,
  detail: string,
  values?: AdvancedFrame["values"],
  active?: number[],
  vars?: AdvancedFrame["vars"],
  columns?: number,
) => void;
type Algorithm = (input: string, emit: Emit) => string;
function lab(
  slug: string,
  title: string,
  category: AdvancedLab["category"],
  summary: string,
  inputLabel: string,
  presets: string[],
  code: string[],
  algorithm: Algorithm,
): AdvancedLab {
  return {
    slug,
    title,
    category,
    summary,
    inputLabel,
    lesson: slug,
    cheatsheet: slug,
    code,
    examples: presets.map((input, i) => ({
      label: ["Ví dụ mẫu", "Ví dụ thứ hai", "Thử trường hợp biên"][i],
      input,
    })),
    run(input) {
      if (input.length > 800) throw Error("Dữ liệu dài quá 800 ký tự.");
      const frames: AdvancedFrame[] = [
        {
          line: 0,
          title: "Dữ liệu đầu vào",
          detail: summary,
          values: /^[a-z]+$/.test(input.trim())
            ? Array.from(input.trim())
            : input.trim().split(/[\s,;|]+/).filter(Boolean),
        },
      ];
      const emit: Emit = (line, detail, values, active, vars, columns) =>
        frames.push({
          line,
          title: code[line],
          detail,
          values: values?.slice(),
          active: active?.slice(),
          vars,
          columns,
        });
      const output = algorithm(input, emit);
      frames.push({
        ...frames[frames.length - 1],
        line: code.length - 1,
        title: "Hoàn tất",
        detail: output,
        output,
      });
      return frames;
    },
  };
}
function word(input: string) {
  const text = input.trim();
  if (!/^[a-z]{1,24}$/.test(text))
    throw Error("Nhập từ 1 đến 24 chữ cái thường a–z.");
  return text;
}
function integers(input: string, min = 1, max = 16, lower = -99, upper = 99) {
  const tokens = input.trim().split(/[\s,]+/);
  const values = tokens.map(Number);
  if (
    tokens.length < min ||
    tokens.length > max ||
    tokens.some(
      (token, i) =>
        !/^-?\d+$/.test(token) || values[i] < lower || values[i] > upper,
    )
  ) {
    throw Error(
      "Nhập " +
        min +
        "–" +
        max +
        " số nguyên từ " +
        lower +
        " đến " +
        upper +
        ".",
    );
  }
  return values;
}
function sections(input: string, count: number) {
  const parts = input.split(";").map((s) => s.trim());
  if (parts.length !== count)
    throw Error("Cần " + count + " phần, phân cách bằng dấu chấm phẩy.");
  return parts;
}
function prefix(s: string, emit?: Emit) {
  const pi = Array<number>(s.length).fill(0);
  for (let i = 1, j = 0; i < s.length; i++) {
    while (j && s[j] !== s[i]) {
      j = pi[j - 1];
      emit?.(1, "Lùi về biên ngắn hơn đã tính.", pi, [i, j], { i, j });
    }
    if (s[i] === s[j]) j++;
    pi[i] = j;
    emit?.(2, "Ghi độ dài biên của tiền tố hiện tại.", pi, [i], { i, j });
  }
  return pi;
}
const wordLabel = "Chuỗi chữ cái thường a–z";
const prefixCode = [
  "Khởi tạo pi = 0",
  "Khi không khớp, lùi bằng pi[j−1]",
  "Ghi độ dài biên tại i",
];
const period = lab(
  "icpc-tim-chu-ky-tu-bien-chuoi",
  "Tìm chu kỳ lặp ngắn nhất của chuỗi bằng hàm tiền tố",
  "technique",
  "Dùng biên dài nhất để tìm mẫu ngắn nhất lặp phủ kín chuỗi.",
  wordLabel,
  ["abcabcabc", "abababa", "aaaa"],
  [...prefixCode, "Kiểm tra n có chia hết cho n−pi[n−1]"],
  (input, emit) => {
    const s = word(input),
      pi = prefix(s, emit),
      candidate = s.length - pi[s.length - 1];
    const p = s.length % candidate === 0 ? candidate : s.length;
    return "Chu kỳ " + p + " · mẫu " + s.slice(0, p);
  },
);
const prefixCount = lab(
  "icpc-kmp-dem-xuat-hien-tien-to",
  "Đếm số lần xuất hiện của từng tiền tố",
  "technique",
  "Truyền số lần xuất hiện ngược trên cây liên kết biên của KMP.",
  wordLabel,
  ["ababa", "aaaa", "x"],
  [
    ...prefixCode,
    "Truyền đếm từ tiền tố dài về biên",
    "Trả số lần xuất hiện của từng tiền tố",
  ],
  (input, emit) => {
    const s = word(input),
      pi = prefix(s, emit),
      count = Array<number>(s.length + 1).fill(1);
    count[0] = 0;
    for (let i = s.length; i > 0; i--) {
      count[pi[i - 1]] += count[i];
      emit(
        3,
        "Mỗi lần xuất hiện của tiền tố dài cũng chứa biên ở cuối.",
        count,
        [i, pi[i - 1]],
        { i, biên: pi[i - 1] },
      );
    }
    return count
      .slice(1)
      .map((x, i) => s.slice(0, i + 1) + " × " + x)
      .join(" · ");
  },
);
const zArray = lab(
  "icpc-z-array-doi-chieu-tien-to",
  "Tìm các đoạn khớp với tiền tố bằng mảng Z",
  "technique",
  "Tái sử dụng đoạn đã khớp để đối chiếu tiền tố tại mọi vị trí.",
  wordLabel,
  ["aabcaabxaaaz", "aaaaa", "abc"],
  [
    "Khởi tạo đoạn khớp [l, r)",
    "Sao chép phần khớp nằm trong đoạn",
    "Mở rộng bằng so sánh trực tiếp",
    "Đổi đoạn khớp nếu đi xa hơn",
    "Trả mảng Z, quy ước Z[0]=0",
  ],
  (input, emit) => {
    const s = word(input),
      z = Array<number>(s.length).fill(0);
    for (let i = 1, l = 0, r = 0; i < s.length; i++) {
      if (i < r) {
        z[i] = Math.min(r - i, z[i - l]);
        emit(1, "Chặn độ dài sao chép ở đầu phải.", z, [i], { i, l, r });
      }
      while (i + z[i] < s.length && s[z[i]] === s[i + z[i]]) {
        z[i]++;
        emit(2, "Hai ký tự trùng nhau.", z, [i], {
          i,
          l,
          r,
          khớp: s.slice(0, z[i]),
        });
      }
      if (i + z[i] > r) {
        l = i;
        r = i + z[i];
      }
      emit(3, "Ghi giá trị Z của vị trí hiện tại.", z, [i], { i, l, r });
    }
    return z.join(", ");
  },
);
const manacher = lab(
  "icpc-manacher-ban-kinh-doi-xung",
  "Manacher tìm các chuỗi con đối xứng",
  "technique",
  "Theo dõi tâm đối xứng và tái sử dụng bán kính của tâm phản chiếu.",
  wordLabel,
  ["abacaba", "cabbad", "a"],
  [
    "Chèn dấu # giữa các ký tự để gộp tâm chẵn và lẻ",
    "Lấy bán kính từ tâm phản chiếu nếu i nằm trong vùng",
    "Mở rộng hai phía của tâm i",
    "Cập nhật tâm và biên phải",
    "Trích chuỗi đối xứng dài nhất",
  ],
  (input, emit) => {
    const s = word(input),
      t = "#" + [...s].join("#") + "#",
      p = Array<number>(t.length).fill(0);
    let center = 0,
      right = 0,
      best = 0;
    for (let i = 0; i < t.length; i++) {
      if (i < right) {
        p[i] = Math.min(right - i, p[2 * center - i]);
        emit(
          1,
          "Bán kính sao chép bị chặn ở biên phải.",
          p,
          [i, 2 * center - i],
          { i, center, right },
        );
      }
      while (
        i - p[i] - 1 >= 0 &&
        i + p[i] + 1 < t.length &&
        t[i - p[i] - 1] === t[i + p[i] + 1]
      )
        p[i]++;
      emit(2, "So sánh ký tự ở hai đầu bán kính.", p, [i], { i, chuỗi: t });
      if (i + p[i] > right) {
        center = i;
        right = i + p[i];
      }
      if (p[i] > p[best]) best = i;
      emit(3, "Ghi tâm có biên phải xa nhất.", p, [i], { center, right });
    }
    const start = Math.floor((best - p[best]) / 2);
    return (
      "Dài nhất: " +
      s.slice(start, start + p[best]) +
      " · " +
      p[best] +
      " ký tự"
    );
  },
);
const booth = lab(
  "icpc-booth-xoay-tu-dien",
  "Booth tìm phép xoay chuỗi nhỏ nhất theo thứ tự từ điển",
  "technique",
  "So sánh hai điểm bắt đầu trên chuỗi gấp đôi để loại hàng loạt phép xoay.",
  wordLabel,
  ["bbaaccaadd", "caba", "aaaa"],
  [
    "Đặt i=0, j=1 và nhân đôi chuỗi",
    "Tăng k chừng nào hai hậu tố còn khớp",
    "Bỏ k+1 ứng viên phía có ký tự lớn hơn",
    "Lấy phép xoay bắt đầu tại min(i,j)",
  ],
  (input, emit) => {
    const s = word(input),
      t = s + s,
      n = s.length;
    let i = 0,
      j = 1,
      k = 0;
    while (i < n && j < n && k < n) {
      if (t[i + k] === t[j + k]) {
        emit(1, "Hai ứng viên vẫn khớp.", [...t], [i + k, j + k], { i, j, k });
        k++;
        continue;
      }
      const old = [i, j];
      if (t[i + k] > t[j + k]) {
        i += k + 1;
        if (i === j) i++;
      } else {
        j += k + 1;
        if (i === j) j++;
      }
      emit(
        2,
        "Loại ứng viên có ký tự lớn hơn tại chỗ khác đầu tiên.",
        [...t],
        old,
        { i, j, k },
      );
      k = 0;
    }
    const start = Math.min(i, j);
    return "Vị trí " + start + " · " + t.slice(start, start + n);
  },
);
const suffixArray = lab(
  "suffix-array-tim-mau-chuoi",
  "Tìm mẫu bằng mảng hậu tố (Suffix Array)",
  "technique",
  "Xây thứ tự hậu tố bằng nhân đôi hạng, rồi tìm dải hậu tố bắt đầu bằng mẫu.",
  "Chuỗi; mẫu",
  ["banana; ana", "abracadabra; abra", "abc; zz"],
  [
    "Khởi tạo hạng theo ký tự đầu",
    "Sắp xếp theo cặp hạng của hai nửa",
    "Nén cặp hạng thành hạng mới",
    "Tìm cận trái và cận phải trong suffix array",
    "Trả các vị trí khớp",
  ],
  (input, emit) => {
    const [text, pattern] = sections(input, 2).map(word),
      n = text.length;
    const order = Array.from({ length: n }, (_, i) => i);
    let rank = [...text].map((c) => c.charCodeAt(0));
    for (let step = 1; step < n; step *= 2) {
      const second = (i: number) => rank[i + step] ?? -1;
      order.sort((a, b) => rank[a] - rank[b] || second(a) - second(b));
      emit(1, "Sắp hậu tố theo hai hạng tiền tố.", order, [], {
        độ_dài: step * 2,
      });
      const next = Array<number>(n).fill(0);
      for (let i = 1; i < n; i++) {
        const a = order[i - 1],
          b = order[i];
        next[b] =
          next[a] + Number(rank[a] !== rank[b] || second(a) !== second(b));
      }
      rank = next;
      emit(2, "Hai cặp giống nhau nhận cùng một hạng.", rank, [], {
        độ_dài: step * 2,
      });
      if (rank[order[n - 1]] === n - 1) break;
    }
    function bound(upper: boolean) {
      let lo = 0,
        hi = n;
      while (lo < hi) {
        const mid = (lo + hi) >> 1,
          head = text.slice(order[mid], order[mid] + pattern.length);
        emit(3, "So sánh phần đầu hậu tố với mẫu.", order, [mid], {
          lo,
          hi,
          mẫu: pattern,
          đoạn: head,
        });
        if (head < pattern || (upper && head === pattern)) lo = mid + 1;
        else hi = mid;
      }
      return lo;
    }
    const result = order.slice(bound(false), bound(true)).sort((a, b) => a - b);
    return result.length
      ? "Vị trí: " + result.join(", ")
      : "Không có lần xuất hiện";
  },
);
const kasai = lab(
  "icpc-lcp-kasai-dem-chuoi-con",
  "Đếm chuỗi con phân biệt bằng mảng LCP và thuật toán Kasai",
  "technique",
  "Tái sử dụng độ dài khớp giữa hai hậu tố kề nhau trong suffix array.",
  wordLabel,
  ["banana", "aaaa", "abc"],
  [
    "Sắp hậu tố và ghi vị trí trong suffix array",
    "Mở rộng LCP với hậu tố đứng trước",
    "Giảm LCP một đơn vị khi dịch sang ký tự kế",
    "Lấy n(n+1)/2 trừ tổng LCP",
  ],
  (input, emit) => {
    const s = word(input),
      n = s.length,
      sa = Array.from({ length: n }, (_, i) => i).sort((a, b) =>
        s.slice(a).localeCompare(s.slice(b)),
      ),
      rank = Array<number>(n),
      lcp = Array<number>(n).fill(0);
    sa.forEach((idx, r) => (rank[idx] = r));
    emit(0, "Mỗi ô lưu chỉ số bắt đầu của một hậu tố.", sa);
    for (let i = 0, k = 0; i < n; i++) {
      const r = rank[i];
      if (!r) {
        k = 0;
        continue;
      }
      const j = sa[r - 1];
      while (i + k < n && j + k < n && s[i + k] === s[j + k]) k++;
      lcp[r] = k;
      emit(1, "Ghi phần tiền tố chung của hai hậu tố lân cận.", lcp, [r], {
        i,
        j,
        k,
      });
      k = Math.max(0, k - 1);
      emit(2, "Bỏ ký tự đầu, giữ phần khớp còn lại làm cận dưới.", lcp, [r], {
        k,
      });
    }
    return (
      "Số chuỗi con phân biệt: " +
      ((n * (n + 1)) / 2 - lcp.reduce((a, b) => a + b, 0))
    );
  },
);
const sos = lab(
  "icpc-sos-dp-tong-tap-con",
  "Tính tổng trên các tập con (SOS DP)",
  "dp",
  "Cộng dồn các mask theo từng chiều bit để tính tổng mọi mask con.",
  "Dãy 2, 4, 8 hoặc 16 trọng số theo thứ tự mask",
  ["2 1 3 4 0 5 1 2", "1 2 3 4", "0 -2"],
  [
    "Khởi tạo f[mask] = a[mask]",
    "Nếu mask chứa bit b, cộng f[mask bỏ b]",
    "Trả các tổng tập con",
  ],
  (input, emit) => {
    const f = integers(input, 2);
    if ((f.length & (f.length - 1)) !== 0)
      throw Error("Số trọng số phải là lũy thừa của 2.");
    for (let bit = 1; bit < f.length; bit *= 2)
      for (let mask = 0; mask < f.length; mask++)
        if (mask & bit) {
          const source = mask ^ bit;
          f[mask] += f[source];
          emit(
            1,
            "Gộp hai tập mask con được phân biệt bởi bit hiện tại.",
            f,
            [source, mask],
            { bit: Math.log2(bit), mask },
          );
        }
    return f.join(", ");
  },
);
const knuth = lab(
  "icpc-dp-knuth-gop-da",
  "Tối ưu Knuth cho bài toán gộp các đống đá",
  "dp",
  "Thu hẹp khoảng thử điểm chia nhờ tính đơn điệu của điểm chia tối ưu.",
  "Dãy khối lượng đá không âm",
  ["3 2 7 4", "1 1 1 1 1", "5"],
  [
    "Khởi tạo dp[i,i]=0 và opt[i,i]=i",
    "Thử điểm chia trong [opt[l,r−1], opt[l+1,r]]",
    "Ghi chi phí nhỏ nhất và điểm chia tối ưu",
    "Trả dp[0,n−1]",
  ],
  (input, emit) => {
    const a = integers(input, 1, 9, 0, 99),
      n = a.length,
      p = [0],
      dp: (number | null)[] = Array(n * n).fill(null),
      opt = Array<number>(n * n).fill(0);
    a.forEach((x, i) => {
      p.push(p[i] + x);
      dp[i * n + i] = 0;
      opt[i * n + i] = i;
    });
    for (let len = 2; len <= n; len++)
      for (let l = 0; l + len <= n; l++) {
        const r = l + len - 1,
          idx = l * n + r,
          low = opt[idx - 1],
          high = Math.min(r - 1, opt[idx + n]);
        let best = Infinity;
        for (let k = low; k <= high; k++) {
          const cost = dp[l * n + k]! + dp[(k + 1) * n + r]! + p[r + 1] - p[l];
          emit(
            1,
            "Ghép hai đoạn con rồi cộng trọng lượng cả đoạn.",
            dp,
            [l * n + k, (k + 1) * n + r],
            { l, r, k, cost, low, high },
            n,
          );
          if (cost < best) {
            best = cost;
            opt[idx] = k;
          }
        }
        dp[idx] = best;
        emit(
          2,
          "Ghi trạng thái sau khi thử hết các điểm chia hợp lệ.",
          dp,
          [idx],
          { l, r, điểm_chia: opt[idx], chi_phí: best },
          n,
        );
      }
    return "Chi phí tối thiểu: " + dp[n - 1];
  },
);
const valuePack = lab(
  "icpc-dp-balo-theo-gia-tri",
  "Bài toán ba lô với trạng thái theo giá trị",
  "dp",
  "Lưu khối lượng nhỏ nhất để đạt mỗi tổng giá trị khi sức chứa lớn.",
  "Sức chứa; danh sách khối lượng; danh sách giá trị (1–9)",
  ["8; 3 5 6; 4 5 8", "12; 4 7 2 6; 4 8 2 7", "0; 3 2; 4 1"],
  [
    "Đặt dp[0]=0, các giá trị khác chưa tới được",
    "Duyệt tổng giá trị giảm dần để dùng mỗi món một lần",
    "Cập nhật khối lượng nhỏ nhất",
    "Tìm giá trị cao nhất có khối lượng vừa sức chứa",
  ],
  (input, emit) => {
    const [c, wRaw, vRaw] = sections(input, 3),
      [cap] = integers(c, 1, 1, 0, 999),
      w = integers(wRaw, 1, 7, 1, 99),
      v = integers(vRaw, 1, 7, 1, 9);
    if (w.length !== v.length)
      throw Error("Số khối lượng và giá trị phải bằng nhau.");
    const dp: (number | null)[] = Array(v.reduce((x, y) => x + y, 0) + 1).fill(
      null,
    );
    dp[0] = 0;
    for (let i = 0; i < w.length; i++)
      for (let x = dp.length - 1; x >= v[i]; x--) {
        const prev = dp[x - v[i]];
        if (prev === null) continue;
        const weight = prev + w[i],
          current = dp[x];
        if (current === null || weight < current) {
          dp[x] = weight;
          emit(2, "Giữ trạng thái có khối lượng nhỏ hơn.", dp, [x - v[i], x], {
            món: i,
            giá_trị: x,
            khối_lượng: weight,
          });
        }
      }
    return (
      "Giá trị lớn nhất: " +
      dp.findLastIndex((weight) => weight !== null && weight <= cap)
    );
  },
);
const boundedPack = lab(
  "icpc-dp-balo-gioi-han-bang-deque",
  "Ba lô giới hạn số lượng với deque đơn điệu",
  "dp",
  "Duyệt theo lớp đồng dư và giữ cực đại trong cửa sổ số lượng cho phép.",
  "Sức chứa; khối lượng; giá trị; số lượng, mỗi danh sách tối đa 5 loại",
  ["10; 2 3; 3 5; 3 2", "12; 3 5; 4 9; 2 1", "0; 2; 4; 5"],
  [
    "Khởi tạo dp theo sức chứa",
    "Lấy các chỉ số cùng lớp dư modulo khối lượng",
    "Loại phần tử ngoài cửa sổ và ứng viên kém hơn ở đuôi",
    "Đọc cực đại từ đầu deque và ghi dp mới",
    "Trả dp[sức chứa]",
  ],
  (input, emit) => {
    const [c, wRaw, vRaw, mRaw] = sections(input, 4),
      [cap] = integers(c, 1, 1, 0, 30),
      w = integers(wRaw, 1, 5, 1, 30),
      v = integers(vRaw, 1, 5, 0, 99),
      m = integers(mRaw, 1, 5, 0, 30);
    if (w.length !== v.length || w.length !== m.length)
      throw Error("Ba danh sách phải có cùng số phần tử.");
    let dp = Array<number>(cap + 1).fill(0);
    for (let i = 0; i < w.length; i++) {
      const next = dp.slice();
      for (let r = 0; r < w[i] && r <= cap; r++) {
        const queue: number[] = [];
        const score = (index: number) => dp[r + index * w[i]] - index * v[i];
        for (let j = 0; r + j * w[i] <= cap; j++) {
          while (queue.length && queue[0] < j - m[i]) queue.shift();
          while (queue.length && score(queue.at(-1)!) <= score(j)) queue.pop();
          queue.push(j);
          const pos = r + j * w[i];
          next[pos] = score(queue[0]) + j * v[i];
          emit(
            3,
            "Đầu deque chọn số món đem lại giá trị cao nhất.",
            next,
            [pos],
            {
              loại: i,
              lớp_dư: r,
              số_chọn: j - queue[0],
              deque: queue.join(" → "),
            },
          );
        }
      }
      dp = next;
    }
    return "Giá trị lớn nhất: " + dp[cap];
  },
);
function queryInput(input: string, unsigned = false) {
  const [raw, query] = sections(input, 2);
  const values = integers(raw, 1, 16, unsigned ? 0 : -99, 99);
  return { values, query };
}
const sparse = lab(
  "sparse-table-truy-van-tinh",
  "Sparse Table tìm giá trị nhỏ nhất trên đoạn",
  "structure",
  "Tiền xử lý các đoạn có độ dài lũy thừa hai và phủ truy vấn bằng hai đoạn có thể chồng nhau.",
  "Dãy số; hai đầu l r theo chỉ số từ 0",
  ["8 6 7 3 9 0 5; 1 4", "5 2 7 4; 0 3", "-5; 0 0"],
  [
    "Đặt bảng tầng 0 bằng mảng gốc",
    "Gộp hai nửa độ dài 2^(k−1) thành một đoạn tầng k",
    "Chọn hai đoạn phủ [l,r] và lấy min",
  ],
  (input, emit) => {
    const { values, query } = queryInput(input),
      n = values.length,
      [l, r] = integers(query, 2, 2, 0, n - 1);
    if (l > r) throw Error("l phải nhỏ hơn hoặc bằng r.");
    const levels: (number | null)[][] = [values];
    for (let len = 2, k = 1; len <= n; len *= 2, k++) {
      const row: (number | null)[] = Array(n).fill(null);
      levels.push(row);
      for (let i = 0; i + len <= n; i++) {
        row[i] = Math.min(levels[k - 1][i]!, levels[k - 1][i + (len >> 1)]!);
        emit(
          1,
          "Giá trị nhỏ nhất của đoạn dài " + len + ".",
          levels.flat(),
          [k * n + i],
          { tầng: k, đầu: i },
          n,
        );
      }
    }
    const k = Math.floor(Math.log2(r - l + 1)),
      start = r - (1 << k) + 1;
    emit(
      2,
      "Hai khối đều nằm trong đoạn và hợp của chúng phủ kín đoạn.",
      levels.flat(),
      [k * n + l, k * n + start],
      { l, r, độ_dài: 1 << k },
      n,
    );
    return "Giá trị nhỏ nhất: " + Math.min(levels[k][l]!, levels[k][start]!);
  },
);
const disjoint = lab(
  "icpc-sparse-table-phan-doan-roi",
  "Disjoint Sparse Table tính tổng trên đoạn",
  "structure",
  "Tiền xử lý tổng từ hai phía của mỗi điểm giữa để ghép các phần không chồng nhau.",
  "Dãy số; hai đầu l r theo chỉ số từ 0",
  ["2 4 1 7 3 6; 1 4", "1 2 3 4 5; 3 4", "-4; 0 0"],
  [
    "Chia mỗi khối độ dài 2^(k+1) tại điểm giữa",
    "Tính tổng hậu tố bên trái và tiền tố bên phải",
    "Dùng bit cao nhất của l XOR r để chọn tầng",
    "Cộng hai khối rời, hoặc lấy a[l] khi l=r",
  ],
  (input, emit) => {
    const { values: a, query } = queryInput(input),
      n = a.length,
      [l, r] = integers(query, 2, 2, 0, n - 1);
    if (l > r) throw Error("l phải nhỏ hơn hoặc bằng r.");
    const table: number[][] = [];
    for (let half = 1; half < n; half *= 2) {
      const row = Array<number>(n).fill(0);
      for (let start = 0; start < n; start += 2 * half) {
        const mid = Math.min(start + half, n),
          end = Math.min(start + 2 * half, n);
        for (let i = mid - 1, sum = 0; i >= start; i--) row[i] = sum += a[i];
        for (let i = mid, sum = 0; i < end; i++) row[i] = sum += a[i];
        emit(
          1,
          "Hai tổng được tích lũy từ hai phía điểm giữa.",
          row,
          mid < end ? [mid - 1, mid] : [mid - 1],
          { đầu: start, giữa: mid, cuối: end },
        );
      }
      table.push(row);
    }
    if (l === r) return "Tổng đoạn: " + a[l];
    const k = Math.floor(Math.log2(l ^ r));
    emit(
      2,
      "Hai đầu nằm ở hai phía điểm giữa của đúng khối tầng này.",
      table[k],
      [l, r],
      { l, r, k },
    );
    return "Tổng đoạn: " + (table[k][l] + table[k][r]);
  },
);
const trie = lab(
  "cay-tien-to-trie",
  "Cây Trie đếm số từ có cùng tiền tố",
  "structure",
  "Chèn từ qua các cạnh ký tự rồi đi theo một tiền tố để đếm từ phù hợp.",
  "Các từ ngăn cách bằng dấu cách; tiền tố",
  ["an anh anh ap ban; an", "cam can cat; ca", "xyz; a"],
  [
    "Khởi tạo nút gốc",
    "Đọc ký tự tiếp theo; tạo nút nếu cạnh chưa có",
    "Cộng bộ đếm tại nút vừa tới",
    "Đi theo tiền tố truy vấn, dừng nếu thiếu cạnh",
    "Trả số từ có tiền tố",
  ],
  (input, emit) => {
    const [raw, query] = sections(input, 2),
      words = raw.split(/\s+/).map(word),
      q = word(query);
    if (words.length > 8 || words.some((x) => x.length > 8))
      throw Error("Tối đa 8 từ, mỗi từ không quá 8 ký tự.");
    const nodes = [
      { path: "∅", count: 0, children: new Map<string, number>() },
    ];
    const view = () => nodes.map(({ path, count }) => path + " · " + count);
    for (const w of words) {
      let node = 0;
      for (const c of w) {
        let next = nodes[node].children.get(c);
        if (next === undefined) {
          next = nodes.length;
          nodes[node].children.set(c, next);
          nodes.push({
            path: (node ? nodes[node].path : "") + c,
            count: 0,
            children: new Map(),
          });
          emit(
            1,
            "Tạo cạnh mới vì chưa tồn tại tiền tố này.",
            view(),
            [node, next],
            { ký_tự: c, từ: w },
          );
        }
        node = next;
        nodes[node].count++;
        emit(2, "Thêm một từ đi qua nút.", view(), [node], { từ: w });
      }
    }
    let node = 0;
    for (const c of q) {
      const next = nodes[node].children.get(c);
      if (next === undefined) return "Số từ: 0";
      node = next;
      emit(3, "Dịch theo ký tự kế của tiền tố.", view(), [node], { ký_tự: c });
    }
    return "Số từ: " + nodes[node].count;
  },
);
const wavelet = lab(
  "icpc-wavelet-tree-phan-tu-thu-k",
  "Wavelet Tree tìm phần tử nhỏ thứ k",
  "structure",
  "Chiếu chỉ số của đoạn truy vấn xuống hai nửa miền giá trị bằng mảng tiền tố.",
  "Dãy số; l r k, chỉ số l và r từ 0, k từ 1",
  ["7 1 5 2 9 4; 1 4 3", "4 4 1 2 4; 0 4 4", "3; 0 0 1"],
  [
    "Chia miền giá trị làm hai",
    "Lập tiền tố đếm các phần tử sang trái",
    "Chiếu đoạn xuống trái hoặc phải và cập nhật k",
    "Khi miền còn một giá trị, trả giá trị đó",
  ],
  (input, emit) => {
    const { values, query } = queryInput(input),
      [l, r, k] = integers(query, 3, 3, 0, values.length);
    if (l > r || r >= values.length || k < 1 || k > r - l + 1)
      throw Error("Cần 0 ≤ l ≤ r < n và 1 ≤ k ≤ r−l+1.");
    function find(
      a: number[],
      lo: number,
      hi: number,
      left: number,
      right: number,
      rank: number,
    ): number {
      if (lo === hi) return lo;
      const mid = Math.floor((lo + hi) / 2),
        prefix = [0],
        low: number[] = [],
        high: number[] = [];
      for (const x of a) {
        prefix.push(prefix.at(-1)! + Number(x <= mid));
        (x <= mid ? low : high).push(x);
      }
      const from = prefix[left],
        to = prefix[right],
        count = to - from;
      emit(
        2,
        "Đếm " + count + " phần tử trong đoạn sang nhánh trái.",
        a,
        Array.from({ length: right - left }, (_, i) => left + i),
        { lo, hi, mid, k: rank, tiền_tố: prefix.join(", ") },
      );
      return count >= rank
        ? find(low, lo, mid, from, to, rank)
        : find(high, mid + 1, hi, left - from, right - to, rank - count);
    }
    return (
      "Phần tử thứ " +
      k +
      ": " +
      find(values, Math.min(...values), Math.max(...values), l, r + 1, k)
    );
  },
);
const xorTrie = lab(
  "icpc-trie-bit-xor-tham-lam",
  "Trie nhị phân tìm giá trị XOR lớn nhất",
  "structure",
  "Chọn nhánh có bit đối diện từ bit cao xuống thấp để tối đa XOR.",
  "Dãy số 0–99; số truy vấn 0–99",
  ["3 10 5 25 2 8; 5", "4 4 7; 0", "0; 99"],
  [
    "Chèn từng số từ bit cao nhất xuống thấp nhất",
    "Ưu tiên nhánh bit đối diện với bit của x",
    "Dùng nhánh cùng bit khi không có lựa chọn khác",
    "Trả số được chọn và XOR",
  ],
  (input, emit) => {
    const { values, query } = queryInput(input, true),
      [x] = integers(query, 1, 1, 0, 99),
      nodes: [number, number][] = [[-1, -1]];
    for (const value of values) {
      let node = 0;
      for (let bit = 6; bit >= 0; bit--) {
        const b = (value >> bit) & 1;
        if (nodes[node][b] === -1) {
          nodes[node][b] = nodes.length;
          nodes.push([-1, -1]);
        }
        node = nodes[node][b];
      }
      emit(
        0,
        "Đã chèn số dưới dạng bảy bit.",
        values,
        [values.indexOf(value)],
        { số: value, bit: value.toString(2).padStart(7, "0") },
      );
    }
    let node = 0,
      value = 0;
    const path: number[] = [];
    for (let bit = 6; bit >= 0; bit--) {
      const b = (x >> bit) & 1,
        preferred = b ^ 1,
        selected = nodes[node][preferred] >= 0 ? preferred : b;
      node = nodes[node][selected];
      value |= selected << bit;
      path.push(selected);
      emit(
        selected === preferred ? 1 : 2,
        "Cố gắng đặt bit XOR hiện tại thành 1.",
        path,
        [path.length - 1],
        { bit, bit_x: b, đã_chọn: selected },
      );
    }
    return value + " XOR " + x + " = " + (value ^ x);
  },
);
const persistent = lab(
  "icpc-persistent-stack-duong-cha",
  "Ngăn xếp lưu nhiều phiên bản (Persistent Stack)",
  "structure",
  "Chia sẻ nút cha giữa các phiên bản và tiếp tục thao tác từ bất kỳ phiên bản cũ nào.",
  "Lệnh phân cách bằng ; mỗi lệnh: + phiên_bản giá_trị hoặc - phiên_bản. Phiên bản 0 rỗng.",
  ["+ 0 4; + 1 9; - 2; + 1 7", "+ 0 1; + 0 2; + 1 3; - 3", "+ 0 7; - 1"],
  [
    "Phiên bản 0 có đỉnh rỗng",
    "Push: cấp nút mới trỏ về đỉnh của phiên bản nguồn",
    "Pop: dùng nút cha làm đỉnh phiên bản mới",
    "Trả nội dung phiên bản cuối",
  ],
  (input, emit) => {
    const ops = input.split(";").map((x) => x.trim().split(/\s+/));
    if (!ops.length || ops.length > 16) throw Error("Tối đa 16 lệnh.");
    const stack: { value: number; parent: number }[] = [];
    const tops = [-1];
    const view = () =>
      tops.map((id, i) => i + ": " + (id < 0 ? "∅" : stack[id].value));
    for (const [op, rawVersion, ...parts] of ops) {
      const [version] = integers(rawVersion ?? "", 1, 1, 0, tops.length - 1);
      const top = tops[version];
      if (op === "+") {
        const [value] = integers(parts.join(" "), 1, 1);
        stack.push({ value, parent: top });
        tops.push(stack.length - 1);
        emit(
          1,
          "Phiên bản mới có đỉnh mới, dùng lại phần bên dưới.",
          view(),
          [version, tops.length - 1],
          { giá_trị: value, nút_cha: top },
        );
      } else if (op === "-" && !parts.length) {
        if (top < 0) throw Error("Không thể lấy khỏi ngăn xếp rỗng.");
        tops.push(stack[top].parent);
        emit(
          2,
          "Đỉnh mới là nút cha của đỉnh phiên bản nguồn.",
          view(),
          [version, tops.length - 1],
          { đỉnh_mới: tops.at(-1)! },
        );
      } else throw Error("Lệnh không hợp lệ.");
    }
    const result: number[] = [];
    for (let id = tops.at(-1)!; id >= 0; id = stack[id].parent)
      result.push(stack[id].value);
    return "Phiên bản cuối, từ đỉnh xuống: " + (result.join(", ") || "rỗng");
  },
);
const queue = lab(
  "icpc-queue-gop-bang-hai-ngan",
  "Gộp dữ liệu trong hàng đợi bằng hai ngăn xếp (SWAG)",
  "structure",
  "Ghép chuỗi theo thứ tự hàng đợi bằng hai ngăn xếp mang kết quả gộp tích lũy.",
  "Lệnh ngăn cách bằng ; dùng + từ, -, hoặc ?",
  [
    "+ tin; + hoc; ?; -; + vui; ?; -",
    "+ a; + b; -; + c; + d; ?",
    "?; + x; -; ?",
  ],
  [
    "Đưa giá trị vào ngăn nhận, nối từ mới sau phần đã gộp",
    "Nếu ngăn lấy rỗng, chuyển từng phần tử từ ngăn nhận sang",
    "Lấy đỉnh của ngăn lấy",
    "Ghép phần cũ ở ngăn lấy trước phần mới ở ngăn nhận",
  ],
  (input, emit) => {
    const ops = input.split(";").map((x) => x.trim()),
      back: { word: string; joined: string }[] = [],
      front: { word: string; joined: string }[] = [],
      results: string[] = [];
    if (ops.length > 16) throw Error("Tối đa 16 lệnh.");
    const show = (line: number, detail: string) =>
      emit(
        line,
        detail,
        [...front.map((e) => e.word), "|", ...back.map((e) => e.word)],
        [],
        {
          ngăn_lấy: front.at(-1)?.joined ?? "∅",
          ngăn_nhận: back.at(-1)?.joined ?? "∅",
        },
      );
    for (const op of ops) {
      if (op.startsWith("+")) {
        const value = word(op.slice(1));
        back.push({ word: value, joined: (back.at(-1)?.joined ?? "") + value });
        show(0, "Chèn vào đỉnh ngăn nhận.");
      } else if (op === "-") {
        if (!front.length) {
          while (back.length) {
            const value = back.pop()!.word;
            front.push({
              word: value,
              joined: value + (front.at(-1)?.joined ?? ""),
            });
            show(1, "Đảo thứ tự để phần tử đến sớm nằm trên đỉnh.");
          }
        }
        if (!front.length) throw Error("Không thể lấy khỏi hàng đợi rỗng.");
        front.pop();
        show(2, "Bỏ phần tử đầu hàng.");
      } else if (op === "?") {
        results.push(
          (front.at(-1)?.joined ?? "") + (back.at(-1)?.joined ?? ""),
        );
        show(3, "Nối phần cũ trước phần mới để giữ thứ tự vào hàng.");
      } else throw Error("Lệnh không hợp lệ.");
    }
    return results.length
      ? "Kết quả gộp: " + results.map((value) => value || "∅").join(", ")
      : "Đã xử lý " + ops.length + " lệnh";
  },
);

export const optimizationLabs: AdvancedLab[] = [
  period,
  prefixCount,
  zArray,
  manacher,
  booth,
  suffixArray,
  kasai,
  sos,
  knuth,
  valuePack,
  boundedPack,
  sparse,
  disjoint,
  trie,
  wavelet,
  xorTrie,
  persistent,
  queue,
];
