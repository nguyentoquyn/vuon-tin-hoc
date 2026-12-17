import type { AdvancedFrame, AdvancedLab } from "./advanced-types.ts";

type Cells = NonNullable<AdvancedFrame["values"]>;
type Emit = (
  line: number,
  detail: string,
  values: Cells,
  active?: number[],
  columns?: number,
) => void;

function lab(
  slug: string,
  title: string,
  summary: string,
  inputLabel: string,
  presets: [string, string, string],
  code: string[],
  solve: (numbers: number[], emit: Emit) => string,
): AdvancedLab {
  return {
    slug,
    lesson: slug,
    cheatsheet: slug,
    category: "technique",
    title,
    summary,
    inputLabel,
    code: [...code, "Trả kết quả"],
    examples: presets.map((input, index) => ({
      input,
      label: ["Ví dụ mở đầu", "Ví dụ thứ hai", "Trường hợp biên"][index],
    })),
    run(input) {
      const parts = input.trim().split(/[\s,;]+/);
      if (
        !input.trim() ||
        input.length > 400 ||
        parts.some((part) => !/^-?\d+$/.test(part))
      ) {
        throw new Error(
          "Nhập các số nguyên, phân cách bằng khoảng trắng, dấu phẩy hoặc dấu chấm phẩy.",
        );
      }
      const numbers = parts.map(Number);
      if (
        numbers.length > 40 ||
        numbers.some(
          (value) => !Number.isSafeInteger(value) || Math.abs(value) > 10_000,
        )
      ) {
        throw new Error(
          "Dùng tối đa 40 số nguyên, mỗi số trong đoạn [−10000, 10000].",
        );
      }
      const frames: AdvancedFrame[] = [
        { title: "Dữ liệu ban đầu", detail: summary, line: 0, values: numbers },
      ];
      const result = solve(numbers, (line, detail, values, active, columns) => {
        frames.push({
          title: code[line],
          detail,
          line,
          values: values.slice(),
          active,
          columns,
        });
      });
      const end = frames.at(-1)!;
      frames.push({
        title: "Hoàn tất",
        detail: "Đã xử lý xong dữ liệu.",
        line: code.length,
        values: end.values,
        columns: end.columns,
        output: result,
      });
      if (
        slug === "icpc-giao-doan-thang-toa-do-nguyen" ||
        slug === "bao-loi-monotone-chain"
      ) {
        showGeometry(
          frames,
          points(numbers),
          slug === "icpc-giao-doan-thang-toa-do-nguyen",
        );
      }
      return frames;
    },
  };
}

function requireInput(condition: boolean, hint: string) {
  if (!condition) throw new Error(hint);
}

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

function mod(a: number, m: number) {
  return ((a % m) + m) % m;
}

function inverse(a: number, m: number, emit?: Emit) {
  let r = m,
    s = mod(a, m),
    x = 0,
    y = 1;
  while (s) {
    const q = Math.floor(r / s);
    [r, s, x, y] = [s, r % s, y, x - q * y];
    emit?.(
      0,
      `Thương q = ${q}. Hai hệ số của a cập nhật cùng hai số dư.`,
      [r, s, x, y],
      [0, 1],
    );
  }
  return r === 1 ? mod(x, m) : undefined;
}

function choose(n: number, k: number) {
  if (k > n || k < 0) return 0;
  let result = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++)
    result = (result * (n - i + 1)) / i;
  return result;
}

const euclid = lab(
  "ucln-euclid-vong-lap",
  "Tìm ước chung lớn nhất bằng thuật toán Euclid",
  "Theo dõi cặp số giảm dần sau mỗi phép lấy dư.",
  "Hai số a b",
  ["84 30", "144 89", "0 15"],
  ["(a, b) ← (b, a mod b) khi b ≠ 0"],
  ([a, b, ...rest], emit) => {
    requireInput(b !== undefined && !rest.length, "Nhập đúng hai số.");
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      const remainder = a % b;
      emit(0, `${a} chia ${b} dư ${remainder}.`, [a, b, remainder], [2]);
      [a, b] = [b, remainder];
    }
    return `ƯCLN = ${a}`;
  },
);

const power = lab(
  "luy-thua-nhi-phan-python",
  "Lũy thừa nhanh bằng bình phương liên tiếp",
  "Bình phương cơ số qua từng bit và chỉ nhân khi gặp bit 1.",
  "Cơ số a và số mũ e (0 ≤ e ≤ 32)",
  ["3 13", "-2 7", "5 0"],
  ["Nếu e lẻ, nhân kết quả với a", "Bình phương a và chia đôi e"],
  ([a, e, ...rest], emit) => {
    requireInput(
      !rest.length && e >= 0 && e <= 32,
      "Nhập a và số mũ từ 0 đến 32.",
    );
    let base = BigInt(a),
      result = 1n;
    while (e) {
      if (e % 2) {
        result *= base;
        emit(
          0,
          "Bit thấp nhất là 1, đưa lũy thừa hiện tại vào tích.",
          [String(result), String(base), e],
          [0],
        );
      }
      e = Math.floor(e / 2);
      if (e) base *= base;
      emit(
        1,
        "Bỏ bit vừa xét và chuẩn bị lũy thừa kế tiếp.",
        [String(result), String(base), e],
        [1, 2],
      );
    }
    return `Giá trị = ${result}`;
  },
);

const sieve = lab(
  "sang-nguyen-to-bang-sang-eratosthenes",
  "Sàng số nguyên tố Eratosthenes",
  "Gạch từng nhóm bội, bắt đầu từ bình phương của số nguyên tố.",
  "Giới hạn n từ 2 đến 60",
  ["30", "49", "2"],
  ["Gạch các bội của p từ p²"],
  ([n, ...rest], emit) => {
    requireInput(!rest.length && n >= 2 && n <= 60, "Nhập n từ 2 đến 60.");
    const prime = Array.from({ length: n + 1 }, (_, i) => i >= 2);
    for (let p = 2; p * p <= n; p++) {
      if (!prime[p]) continue;
      const marked = [];
      for (let j = p * p; j <= n; j += p) {
        prime[j] = false;
        marked.push(j - 2);
      }
      emit(
        0,
        `Gạch các bội của ${p} từ ${p * p}.`,
        prime.slice(2).map((keep, i) => (keep ? i + 2 : "×")),
        marked,
        10,
      );
    }
    return `Nguyên tố: ${prime.flatMap((keep, i) => (keep ? [i] : [])).join(", ")}`;
  },
);

const factor = lab(
  "phan-tich-thua-so-nguyen-to",
  "Phân tích một số ra thừa số nguyên tố",
  "Chia liên tiếp cho ước nhỏ nhất và theo dõi phần chưa phân tích.",
  "Số n từ 2 đến 10000",
  ["360", "625", "997"],
  ["Chia cho d trong khi d còn là ước", "Phần dư lớn hơn 1 là nguyên tố"],
  ([n, ...rest], emit) => {
    requireInput(!rest.length && n >= 2, "Nhập một số n từ 2 đến 10000.");
    const factors: number[] = [];
    for (let d = 2; d * d <= n; d++) {
      while (n % d === 0) {
        factors.push(d);
        n /= d;
        emit(
          0,
          `Lấy thừa số ${d}, phần chưa phân tích còn ${n}.`,
          [...factors, n],
          [factors.length - 1],
        );
      }
    }
    if (n > 1) {
      factors.push(n);
      emit(1, `${n} là thừa số cuối.`, factors, [factors.length - 1]);
    }
    return factors.join(" × ");
  },
);

const modularInverse = lab(
  "tim-nghich-dao-modulo-bang-euclid-mo-rong",
  "Tìm nghịch đảo modulo",
  "Dùng hệ số Bézout để tìm x sao cho ax ≡ 1 modulo m.",
  "Hai số a m, với m ≥ 2",
  ["17 43", "-3 11", "6 15"],
  ["Cập nhật cặp số dư và hệ số Bézout"],
  ([a, m, ...rest], emit) => {
    requireInput(!rest.length && m >= 2, "Nhập hai số và dùng modulo m ≥ 2.");
    const x = inverse(a, m, emit);
    return x === undefined ? "Không có nghịch đảo" : `Nghịch đảo = ${x}`;
  },
);

const crt = lab(
  "giai-he-dong-du-bang-so-du-trung-hoa",
  "Định lý số dư Trung Hoa",
  "Ghép từng đồng dư vào nghiệm chung, kể cả khi hai modulo có ước chung.",
  "Các cặp số dư và modulo r₁ m₁ r₂ m₂ …",
  ["2 3 3 5 2 7", "1 4 3 6", "0 4 1 2"],
  ["Tìm k sao cho x + M k khớp đồng dư mới", "Chuẩn hóa nghiệm và chu kỳ mới"],
  (items, emit) => {
    requireInput(
      items.length % 2 === 0 &&
        items.length <= 10 &&
        items.every((v, i) => i % 2 === 0 || (v >= 2 && v <= 100)),
      "Nhập tối đa 5 cặp, mỗi modulo từ 2 đến 100.",
    );
    let x = 0,
      period = 1;
    for (let i = 0; i < items.length; i += 2) {
      const r = mod(items[i], items[i + 1]),
        m = items[i + 1];
      const d = gcd(period, m);
      emit(
        0,
        `Cần ${period}k ≡ ${r - x} (mod ${m}), ƯCLN = ${d}.`,
        [x, period, r, m, d],
        [4],
      );
      if ((r - x) % d) return "Hệ vô nghiệm";
      const reduced = m / d;
      const k =
        reduced === 1
          ? 0
          : mod(((r - x) / d) * inverse(period / d, reduced)!, reduced);
      x = mod(x + period * k, period * reduced);
      period *= reduced;
      emit(
        1,
        `Mọi nghiệm hiện tại có dạng ${x} + ${period}t.`,
        [x, period],
        [0, 1],
      );
    }
    return `x ≡ ${x} (mod ${period})`;
  },
);

const floorSum = lab(
  "icpc-floor-sum-bang-euclid",
  "Tính tổng các phần nguyên (Floor Sum) bằng thuật toán Euclid",
  "Rút phần nguyên rồi đổi trục để tính tổng các giá trị sàn.",
  "Bốn số n m a b với n,a,b ≥ 0 và m ≥ 1",
  ["7 5 3 4", "10 3 8 9", "0 5 4 2"],
  ["Tách phần nguyên của a/m và b/m", "Đổi trục với a·n + b"],
  ([n, m, a, b, ...rest], emit) => {
    requireInput(
      !rest.length && n >= 0 && m >= 1 && a >= 0 && b >= 0,
      "Nhập n m a b với n,a,b ≥ 0 và m ≥ 1.",
    );
    let total = 0;
    for (;;) {
      total += (Math.floor(a / m) * n * (n - 1)) / 2 + Math.floor(b / m) * n;
      a %= m;
      b %= m;
      emit(
        0,
        `Tổng đã tách là ${total}; còn hệ số ${a} và số hạng tự do ${b}.`,
        [n, m, a, b, total],
        [2, 3, 4],
      );
      const boundary = a * n + b;
      if (boundary < m) break;
      [n, m, a, b] = [Math.floor(boundary / m), a, m, boundary % m];
      emit(
        1,
        "Đổi n và mẫu mới để tiếp tục với mẫu nhỏ hơn.",
        [n, m, a, b, total],
        [0, 1],
      );
    }
    return `Tổng = ${total}`;
  },
);

const lucas = lab(
  "icpc-lucas-to-hop-modulo-nguyen-to",
  "Tính tổ hợp modulo số nguyên tố bằng định lý Lucas",
  "Tách n và k thành chữ số cơ số p rồi nhân các tổ hợp nhỏ.",
  "Ba số n k p, p là số nguyên tố không quá 31",
  ["100 25 7", "19 6 5", "5 2 5"],
  ["Nhân C(n mod p, k mod p) rồi bỏ hai chữ số thấp"],
  ([n, k, p, ...rest], emit) => {
    requireInput(
      !rest.length &&
        n >= 0 &&
        k >= 0 &&
        [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31].includes(p),
      "Nhập n và k không âm cùng p nguyên tố không quá 31.",
    );
    let answer = 1;
    while (n || k) {
      const ni = n % p,
        ki = k % p;
      const factor = choose(ni, ki);
      answer = (answer * factor) % p;
      emit(
        0,
        `C(${ni}, ${ki}) = ${factor}; tích modulo ${p} thành ${answer}.`,
        [ni, ki, factor, answer],
        [3],
      );
      n = Math.floor(n / p);
      k = Math.floor(k / p);
    }
    return `Tổ hợp modulo ${p} = ${answer}`;
  },
);

const phi = lab(
  "icpc-phi-euler-dem-nguyen-to-cung-nhau",
  "Hàm phi Euler và các số nguyên tố cùng nhau",
  "Mỗi thừa số nguyên tố khác nhau loại đúng một phần khỏi kết quả.",
  "Số nguyên n dương",
  ["36", "97", "1"],
  ["Với p | n, bỏ mọi lũy thừa của p và cập nhật φ ← φ − φ/p"],
  ([n, ...rest], emit) => {
    requireInput(n >= 1 && !rest.length, "Nhập đúng một số nguyên dương.");
    let answer = n;
    function remove(p: number) {
      answer -= answer / p;
      while (n % p === 0) n /= p;
      emit(
        0,
        `Đã bỏ thừa số ${p}; φ tạm thời là ${answer}.`,
        [p, n, answer],
        [2],
      );
    }
    for (let p = 2; p * p <= n; p++) if (n % p === 0) remove(p);
    if (n > 1) remove(n);
    return `φ = ${answer}`;
  },
);

const mobius = lab(
  "icpc-mobius-dem-cap-nguyen-to-cung-nhau",
  "Đếm cặp số nguyên tố cùng nhau bằng hàm Möbius",
  "Cộng bù các nhóm cặp có chung ước, dùng dấu của hàm Möbius.",
  "Hai giới hạn A B trong đoạn 1–60, đếm cặp có thứ tự",
  ["6 8", "12 12", "1 8"],
  ["Cộng μ(d) · ⌊A/d⌋ · ⌊B/d⌋"],
  ([a, b, ...rest], emit) => {
    requireInput(
      !rest.length && a >= 1 && a <= 60 && b >= 1 && b <= 60,
      "Nhập A và B trong đoạn 1–60.",
    );
    let count = 0;
    for (let d = 1; d <= Math.min(a, b); d++) {
      let remainder = d,
        mu = 1;
      for (let p = 2; p <= remainder; p++) {
        if (remainder % p) continue;
        remainder /= p;
        if (remainder % p === 0) {
          mu = 0;
          break;
        }
        mu = -mu;
      }
      const term = mu * Math.floor(a / d) * Math.floor(b / d);
      count += term;
      emit(
        0,
        `Ước ${d} có μ = ${mu}, đóng góp ${term} cặp.`,
        [d, mu, term, count],
        [3],
      );
    }
    return `Số cặp = ${count}`;
  },
);

const pascal = lab(
  "hsg11-tam-giac-pascal-va-truy-hoi-to-hop",
  "Tam giác Pascal",
  "Dựng bảng tổ hợp và đọc từng ô từ hai ô ở hàng trước.",
  "Hai số n k với 0 ≤ k ≤ n ≤ 12",
  ["6 3", "8 4", "0 0"],
  ["C(i,j) ← C(i−1,j−1) + C(i−1,j), hai biên bằng 1"],
  ([n, k, ...rest], emit) => {
    requireInput(
      !rest.length && k >= 0 && n >= k && n <= 12,
      "Nhập n và k với 0 ≤ k ≤ n ≤ 12.",
    );
    const columns = n + 1;
    const table: (number | null)[] = Array(columns * columns).fill(null);
    for (let i = 0; i <= n; i++) {
      for (let j = 0; j <= i; j++) {
        const index = i * columns + j;
        table[index] =
          j === 0 || j === i
            ? 1
            : table[index - columns - 1]! + table[index - columns]!;
        emit(0, `C(${i}, ${j}) = ${table[index]}.`, table, [index], columns);
      }
    }
    return `C(${n}, ${k}) = ${table[n * columns + k]}`;
  },
);

const gray = lab(
  "hsg11-gray-code-duyet-tap-con-thay-mot-bit",
  "Duyệt tập con bằng mã Gray",
  "Quan sát bit thay đổi duy nhất giữa hai tập con liên tiếp.",
  "Số bit n từ 1 đến 6",
  ["3", "5", "1"],
  ["G(i) ← i XOR (i >> 1)"],
  ([n, ...rest], emit) => {
    requireInput(!rest.length && n >= 1 && n <= 6, "Nhập số bit từ 1 đến 6.");
    let previous = 0;
    for (let i = 0; i < 2 ** n; i++) {
      const mask = i ^ (i >> 1);
      const changed = mask ^ previous;
      const active = changed ? [n - 1 - Math.log2(changed)] : [];
      emit(
        0,
        `i = ${i}, mặt nạ Gray = ${mask}.`,
        mask.toString(2).padStart(n, "0").split(""),
        active,
      );
      previous = mask;
    }
    return `Đã duyệt ${2 ** n} tập con`;
  },
);

function nim(misere: boolean) {
  return lab(
    misere ? "icpc-nim-misere-truong-hop-cuoi" : "nim-va-xor-tong-trang-thai",
    misere ? "Nim với luật lấy viên cuối thì thua (Misère Nim)" : "Trò chơi Nim và phép XOR",
    misere
      ? "So sánh quy tắc XOR với trường hợp mọi đống còn đúng một viên."
      : "Tính XOR để xác định thế thắng và thử nước đưa đối thủ về XOR bằng 0.",
    "Dãy kích thước đống (số nguyên dương)",
    ["3 4 5", "1 1 1", "2 2"],
    ["XOR lần lượt các kích thước đống", "Chọn mức mới cho một đống"],
    (heaps, emit) => {
      requireInput(
        heaps.every((h) => h > 0),
        "Mỗi đống phải chứa ít nhất một viên.",
      );
      let xor = 0;
      heaps.forEach((heap, i) => {
        xor ^= heap;
        emit(0, `Sau đống ${i + 1}, XOR = ${xor}.`, heaps, [i]);
      });
      const large = heaps.filter((h) => h > 1).length;
      const winning = misere && !large ? heaps.length % 2 === 0 : xor !== 0;
      if (!winning) return "Thế thua nếu đối phương chơi tối ưu";
      let index = heaps.findIndex((h) => (h ^ xor) < h);
      let target = index < 0 ? 0 : heaps[index] ^ xor;
      if (misere && large <= 1) {
        index = large ? heaps.findIndex((h) => h > 1) : 0;
        target = large ? heaps.length % 2 : 0;
      }
      const changed = heaps.slice();
      changed[index] = target;
      emit(1, `Giảm đống ${index + 1} về ${target}.`, changed, [index]);
      return `Thế thắng · lấy ${heaps[index] - target} viên từ đống ${index + 1}`;
    },
  );
}

const burnside = lab(
  "icpc-burnside-to-mau-vong",
  "Đếm cách tô màu vòng tròn bằng bổ đề Burnside",
  "Mỗi phép quay giữ nguyên các cách tô đồng nhất trên mọi chu trình vị trí.",
  "Số vị trí n (1–20) và số màu c (1–10)",
  ["6 2", "5 3", "1 4"],
  ["Đếm c^ƯCLN(n,k) cách tô bất biến dưới phép quay k"],
  ([n, colors, ...rest], emit) => {
    requireInput(
      !rest.length && n >= 1 && n <= 20 && colors >= 1 && colors <= 10,
      "Nhập n từ 1–20 và c từ 1–10.",
    );
    let total = 0n;
    for (let shift = 0; shift < n; shift++) {
      const cycles = gcd(n, shift);
      const fixed = BigInt(colors) ** BigInt(cycles);
      total += fixed;
      emit(
        0,
        `Quay ${shift} bước tạo ${cycles} chu trình, giữ ${fixed} cách tô.`,
        Array.from({ length: n }, (_, i) => i % cycles),
        [shift],
      );
    }
    return `Số cách tô xét theo phép quay = ${total / BigInt(n)}`;
  },
);

type Point = [number, number];

function cross(a: Point, b: Point, c: Point) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

function points(numbers: number[]): Point[] {
  const result: Point[] = [];
  for (let i = 0; i < numbers.length; i += 2)
    result.push([numbers[i], numbers[i + 1]]);
  return result;
}

function pointLabel([x, y]: Point) {
  return `(${x},${y})`;
}

function showGeometry(
  frames: AdvancedFrame[],
  input: Point[],
  segments: boolean,
) {
  const figure = segments
    ? input
    : [...new Map(input.map((point) => [pointLabel(point), point])).values()];
  const xs = figure.map(([x]) => x);
  const ys = figure.map(([, y]) => y);
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs);
  const y0 = Math.min(...ys),
    y1 = Math.max(...ys);
  const scale = 78 / Math.max(x1 - x0, y1 - y0, 1);
  const nodes = figure.map(([x, y], i) => ({
    x: 50 + (x - (x0 + x1) / 2) * scale,
    y: 50 - (y - (y0 + y1) / 2) * scale,
    label: String.fromCharCode(65 + i),
  }));
  const lookup = new Map(
    figure.map((point, index) => [pointLabel(point), index]),
  );
  for (const frame of frames) {
    const vertices = segments
      ? []
      : (frame.values ?? []).flatMap((value) => {
          const index = lookup.get(String(value));
          return index === undefined ? [] : [index];
        });
    const finalVertices =
      !segments && frame.output
        ? frame.output
            .slice("Bao lồi: ".length)
            .split(" → ")
            .map((label) => lookup.get(label)!)
        : undefined;
    const path =
      finalVertices && finalVertices.length >= 3
        ? [...finalVertices, finalVertices[0]]
        : (finalVertices ?? vertices);
    const edges = segments
      ? [
          { from: 0, to: 1 },
          { from: 2, to: 3 },
        ]
      : path.slice(1).map((to, i) => ({ from: path[i], to }));
    frame.graph = {
      nodes,
      edges,
      activeEdges: segments && frame.line === 1 ? [0, 1] : undefined,
      activeNodes: segments
        ? undefined
        : frame.active?.flatMap((index) =>
            vertices[index] === undefined ? [] : [vertices[index]],
          ),
      doneNodes: finalVertices ?? vertices,
    };
    frame.vars = Object.fromEntries(
      figure.map((point, i) => [nodes[i].label, pointLabel(point)]),
    );
  }
}

const intersection = lab(
  "icpc-giao-doan-thang-toa-do-nguyen",
  "Kiểm tra hai đoạn thẳng có giao nhau",
  "Dùng dấu tích có hướng và kiểm tra hộp bao cho các đoạn thẳng hàng.",
  "Tám tọa độ xA yA xB yB xC yC xD yD",
  ["0 0 4 4 0 4 4 0", "0 0 2 0 2 0 4 0", "0 0 2 0 3 0 5 0"],
  [
    "Tính dấu định hướng ở hai đầu mỗi đoạn",
    "Kiểm tra chạm, thẳng hàng hoặc cắt trong",
  ],
  (numbers, emit) => {
    requireInput(numbers.length === 8, "Nhập đúng tám tọa độ cho bốn điểm.");
    const [a, b, c, d] = points(numbers);
    const signs = [
      cross(a, b, c),
      cross(a, b, d),
      cross(c, d, a),
      cross(c, d, b),
    ].map(Math.sign);
    emit(
      0,
      "Theo thứ tự là orient(A,B,C), orient(A,B,D), orient(C,D,A), orient(C,D,B).",
      signs,
      [0, 1, 2, 3],
    );
    const inside = (p: Point, q: Point, r: Point) =>
      p.every((v, i) => r[i] >= Math.min(v, q[i]) && r[i] <= Math.max(v, q[i]));
    const [s, t, u, v] = signs;
    const touch =
      (!s && inside(a, b, c)) ||
      (!t && inside(a, b, d)) ||
      (!u && inside(c, d, a)) ||
      (!v && inside(c, d, b));
    const proper = s * t < 0 && u * v < 0;
    emit(
      1,
      touch
        ? "Một đầu mút nằm trên đoạn còn lại."
        : proper
          ? "Hai cặp dấu đều trái nhau."
          : "Không có đầu mút chung hoặc hai cặp dấu trái nhau.",
      signs,
    );
    return touch || proper ? "Hai đoạn giao nhau" : "Hai đoạn không giao nhau";
  },
);

const hull = lab(
  "bao-loi-monotone-chain",
  "Dựng bao lồi bằng thuật toán Andrew (Monotone Chain)",
  "Dựng hai nửa bao lồi bằng cách loại những điểm tạo góc quay sai.",
  "Từ 2 đến 16 cặp x y",
  ["0 0 2 0 2 2 0 2 1 1", "0 0 1 1 2 2 3 3", "0 0 0 0"],
  [
    "Sắp xếp và loại điểm trùng",
    "Bỏ đỉnh cuối khi góc quay không trái",
    "Đưa điểm vào nửa bao",
  ],
  (numbers, emit) => {
    requireInput(
      numbers.length >= 4 && numbers.length <= 32 && numbers.length % 2 === 0,
      "Nhập 2–16 cặp tọa độ x y.",
    );
    const label = pointLabel;
    const ordered = points(numbers)
      .sort(([x, y], [a, b]) => x - a || y - b)
      .filter(
        (point, i, sorted) => !i || label(point) !== label(sorted[i - 1]),
      );
    emit(0, "Duyệt theo thứ tự từ trái qua phải.", ordered.map(label));
    const chain = (input: Point[], name: string) => {
      const stack: Point[] = [];
      for (const point of input) {
        while (
          stack.length >= 2 &&
          cross(stack.at(-2)!, stack.at(-1)!, point) <= 0
        ) {
          const removed = stack.pop()!;
          emit(
            1,
            `Nửa ${name}: bỏ đỉnh ${label(removed)} khi xét ${label(point)}.`,
            [...stack, point].map(label),
            [stack.length],
          );
        }
        stack.push(point);
        emit(2, `Nửa ${name}: thêm ${label(point)}.`, stack.map(label), [
          stack.length - 1,
        ]);
      }
      return stack;
    };
    if (ordered.length === 1) return `Bao lồi: ${label(ordered[0])}`;
    const lower = chain(ordered, "dưới");
    const upper = chain(ordered.slice().reverse(), "trên");
    return `Bao lồi: ${lower.slice(0, -1).concat(upper.slice(0, -1)).map(label).join(" → ")}`;
  },
);

const segmented = lab(
  "icpc-sang-phan-doan-khoang-lon",
  "Sàng số nguyên tố trên một đoạn",
  "Sàng một đoạn hẹp bằng các số nguyên tố không vượt quá căn cận phải.",
  "Hai đầu đoạn L R, 1 ≤ L ≤ R ≤ 10000, độ dài tối đa 50",
  ["80 101", "1010 1030", "1 10"],
  ["Tìm p nguyên tố ≤ √R", "Gạch từ max(p², ⌈L/p⌉·p)"],
  ([left, right, ...rest], emit) => {
    requireInput(
      !rest.length && left >= 1 && right >= left && right - left < 50,
      "Nhập L và R dương, đúng thứ tự và cách nhau tối đa 49.",
    );
    const candidates = Array.from(
      { length: right - left + 1 },
      (_, i) => left + i,
    );
    const keep = candidates.map((value) => value >= 2);
    const limit = Math.floor(Math.sqrt(right));
    const small = Array(limit + 1).fill(true);
    for (let p = 2; p <= limit; p++) {
      if (!small[p]) continue;
      emit(
        0,
        `Dùng số nguyên tố ${p} để sàng đoạn.`,
        candidates.map((v, i) => (keep[i] ? v : "×")),
        [],
        10,
      );
      for (let k = p * p; k <= limit; k += p) small[k] = false;
      const start = Math.max(p * p, Math.ceil(left / p) * p);
      const marked = [];
      for (let k = start; k <= right; k += p) {
        keep[k - left] = false;
        marked.push(k - left);
      }
      if (marked.length)
        emit(
          1,
          `Các bội cần bỏ bắt đầu từ ${start}.`,
          candidates.map((v, i) => (keep[i] ? v : "×")),
          marked,
          10,
        );
    }
    return `Nguyên tố: ${candidates.filter((_, i) => keep[i]).join(", ") || "không có"}`;
  },
);

const lastDigit = lab(
  "hsg11-chu-ky-chu-so-cuoi-luy-thua",
  "Tìm chu kỳ chữ số tận cùng của lũy thừa",
  "Phát hiện chu kỳ số dư modulo 10 rồi giảm số mũ theo chu kỳ.",
  "Cơ số a và số mũ e ≥ 0",
  ["7 2026", "12 15", "10 0"],
  [
    "Sinh chữ số cuối đến khi gặp lại trạng thái",
    "Chọn vị trí của số mũ trong chu kỳ",
  ],
  ([a, exponent, ...rest], emit) => {
    requireInput(
      !rest.length && exponent >= 0,
      "Nhập cơ số và số mũ không âm.",
    );
    const cycle: number[] = [];
    const digit = mod(a, 10);
    let current = digit;
    while (!cycle.includes(current)) {
      cycle.push(current);
      emit(0, `Chữ số cuối của mũ ${cycle.length} là ${current}.`, cycle, [
        cycle.length - 1,
      ]);
      current = (current * digit) % 10;
    }
    const index = mod(exponent - 1, cycle.length);
    if (exponent)
      emit(
        1,
        `Số mũ ${exponent} ứng với vị trí ${index + 1} trong chu kỳ.`,
        cycle,
        [index],
      );
    return `Chữ số cuối = ${exponent ? cycle[index] : 1}`;
  },
);

const combinadic = lab(
  "icpc-combinadic-xep-hang-to-hop",
  "Xếp hạng tổ hợp theo thứ tự colex (Combinadic)",
  "Đếm các tổ hợp đứng trước theo thứ tự colex bằng tổng hệ số nhị thức.",
  "Dãy phần tử tăng dần, đánh chỉ số từ 0 (0–20)",
  ["1 3 5", "0 4 7 9", "0 1 2"],
  ["Cộng C(aᵢ, i + 1) vào hạng bắt đầu từ 0"],
  (values, emit) => {
    requireInput(
      values.every((v, i) => v >= 0 && v <= 20 && (!i || v > values[i - 1])),
      "Nhập các phần tử tăng dần trong đoạn 0–20.",
    );
    let rank = 0;
    values.forEach((value, i) => {
      const term = choose(value, i + 1);
      rank += term;
      emit(
        0,
        `C(${value}, ${i + 1}) = ${term}; hạng tạm thời ${rank}.`,
        values,
        [i],
      );
    });
    return `Hạng colex = ${rank}`;
  },
);

export const mathLabs: AdvancedLab[] = [
  euclid,
  power,
  sieve,
  factor,
  modularInverse,
  crt,
  floorSum,
  lucas,
  phi,
  mobius,
  pascal,
  gray,
  nim(false),
  nim(true),
  burnside,
  intersection,
  hull,
  segmented,
  lastDigit,
  combinadic,
];
