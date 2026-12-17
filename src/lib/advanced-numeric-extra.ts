import type { AdvancedFrame, AdvancedLab } from "./advanced-types.ts";

type Emit = (
  line: number,
  detail: string,
  values?: (number | string)[],
  active?: number[],
) => void;
type Solve = (input: number[], emit: Emit) => string;

function lab(
  slug: string,
  title: string,
  inputLabel: string,
  presets: string[],
  code: string[],
  solve: Solve,
): AdvancedLab {
  return {
    slug,
    title,
    summary: code.join(". ") + ".",
    category: "math",
    lesson: slug,
    cheatsheet: slug,
    inputLabel,
    code: ["Đọc dữ liệu", ...code, "Trả kết quả"],
    examples: presets.map((input, i) => ({
      label: ["Ví dụ chính", "Dữ liệu thứ hai", "Trường hợp biên"][i],
      input,
    })),
    run(raw) {
      if (raw.length > 450 || !/^\s*-?\d+(?:[\s,;]+-?\d+)*\s*$/.test(raw))
        throw Error("Nhập các số nguyên cách nhau bằng dấu cách.");
      const input = raw
        .trim()
        .split(/[\s,;]+/)
        .map(Number);
      if (input.length > 40 || input.some((x) => Math.abs(x) > 100_000))
        throw Error("Tối đa 40 số nguyên có trị tuyệt đối không quá 100.000.");
      const frames: AdvancedFrame[] = [
        {
          title: "Dữ liệu ban đầu",
          detail: inputLabel,
          line: 0,
          values: input,
        },
      ];
      const graph = coordinateDiagram(slug, input);
      if (graph) frames[0].graph = graph;
      const result = solve(input, (line, detail, values, active) => {
        frames.push({
          line: line + 1,
          title: code[line],
          detail,
          values: values && [...values],
          active,
          graph,
        });
      });
      frames.push({
        title: "Hoàn tất",
        detail: result,
        line: code.length + 1,
        values: frames.at(-1)?.values,
        graph,
        output: result,
      });
      return frames;
    },
  };
}

function check(ok: boolean, text: string) {
  if (!ok) throw Error(text);
}
function ints(a: number[], n: number, min: number, max: number) {
  check(
    a.length === n && a.every((x) => x >= min && x <= max),
    `Nhập đúng ${n} số trong [${min}, ${max}].`,
  );
}
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}
function mod(a: number, m: number) {
  return ((a % m) + m) % m;
}
function choose(n: number, k: number) {
  if (n < 0 || !Number.isInteger(k) || k < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  let product = 1;
  for (let i = 1; i <= k; i++) product = (product * (n + 1 - i)) / i;
  return product;
}
function prime(p: number) {
  if (p < 2) return false;
  for (let d = 2; d * d <= p; d++) if (p % d === 0) return false;
  return true;
}

const bezout = lab(
  "hsg11-dang-bezout-cua-uoc-chung",
  "Tìm hệ số Bézout bằng thuật toán Euclid mở rộng",
  "Hai số nguyên a, b, không đồng thời bằng 0.",
  ["30 18", "99 78", "0 -5"],
  ["Chia Euclid và cập nhật hệ số", "Đọc ước chung và hệ số cuối"],
  (input, step) => {
    ints(input, 2, -10000, 10000);
    const [a, b] = input;
    check(a !== 0 || b !== 0, "Hai số không thể cùng bằng 0.");
    let r = Math.abs(a),
      s = Math.abs(b),
      x = 1,
      y = 0,
      u = 0,
      v = 1;
    while (s) {
      const q = Math.floor(r / s);
      [r, s, x, y, u, v] = [s, r - q * s, u, v, x - q * u, y - q * v];
      step(
        0,
        `Thương ${q}, cặp số dư mới (${r}, ${s}). Mỗi số dư vẫn là tổ hợp tuyến tính của |a|, |b|.`,
        [r, s, x, y, u, v],
        [0, 1],
      );
    }
    x *= a < 0 ? -1 : 1;
    y *= b < 0 ? -1 : 1;
    step(1, "Đổi dấu hệ số theo dấu của dữ liệu gốc.", [r, x, y]);
    return `${a} × (${x}) + ${b} × (${y}) = ${r}`;
  },
);

const diophantine = lab(
  "icpc-diophantine-dem-nghiem-trong-hop",
  "Đếm nghiệm nguyên của phương trình tuyến tính trong hình chữ nhật",
  "Nhập a b c xmin xmax ymin ymax với a,b > 0.",
  ["2 3 12 0 10 0 10", "4 6 7 -3 3 -3 3", "3 5 1 -1 3 -2 1"],
  [
    "Dùng Euclid mở rộng để tìm d và một nghiệm",
    "Giao hai khoảng chỉ số k",
    "Đếm số nguyên trong khoảng giao",
  ],
  (a, step) => {
    ints(a, 7, -1000, 1000);
    const [p, q, c, x0, x1, y0, y1] = a;
    check(
      p > 0 && q > 0 && x0 <= x1 && y0 <= y1,
      "Cần hệ số a,b dương và cận đúng thứ tự.",
    );
    let r = p,
      s = q,
      x = 1,
      y = 0,
      u = 0,
      v = 1;
    while (s) {
      const f = Math.floor(r / s);
      [r, s, x, y, u, v] = [s, r - f * s, u, v, x - f * u, y - f * v];
      step(0, `Thương ${f}, cặp số dư mới (${r}, ${s}).`, [r, s, x, y]);
    }
    if (c % r) return "0 nghiệm";
    x *= c / r;
    y *= c / r;
    const dx = q / r,
      dy = p / r;
    const lo = Math.max(Math.ceil((x0 - x) / dx), Math.ceil((y - y1) / dy));
    const hi = Math.min(Math.floor((x1 - x) / dx), Math.floor((y - y0) / dy));
    step(1, `Nghiệm tổng quát x=${x}+${dx}k, y=${y}−${dy}k.`, [lo, hi]);
    const result = Math.max(0, hi - lo + 1);
    step(2, `Khoảng nguyên [${lo}, ${hi}] có ${result} phần tử.`, [result]);
    return `${result} nghiệm`;
  },
);

const legendre = lab(
  "hsg11-so-mu-cua-prime-trong-giai-thua",
  "Tìm số mũ của số nguyên tố trong n!",
  "Nhập n và số nguyên tố p.",
  ["10 2", "100 5", "0 7"],
  ["Chia n cho p lấy phần nguyên", "Cộng thương vào số mũ"],
  (a, step) => {
    ints(a, 2, 0, 100000);
    let [n, p] = a;
    check(prime(p), "p phải là số nguyên tố.");
    let total = 0;
    while (n >= p) {
      n = Math.floor(n / p);
      step(0, `Tầng hiện tại đóng góp ${n} bội.`, [n, p, total], [0]);
      total += n;
      step(1, `Số mũ tích lũy bằng ${total}.`, [n, p, total], [2]);
    }
    return `Số mũ của ${p} là ${total}`;
  },
);

const nonzero = lab(
  "icpc-dem-mu-trong-giai-thua-legendre",
  "Chữ số khác 0 cuối cùng của n!",
  "Nhập n từ 0 đến 100.000.",
  ["10", "7", "0"],
  [
    "Tách các thừa số 5 theo từng tầng",
    "Chia tiếp cho 2^e theo modulo 5",
    "Chọn chữ số chẵn phù hợp",
  ],
  (a, step) => {
    ints(a, 1, 0, 100000);
    let [n] = a;
    if (n < 2) return "Chữ số: 1";
    let e = 0,
      u = 1;
    const fact = [1, 1, 2, 1, 4];
    while (n > 0) {
      const q = Math.floor(n / 5),
        r = n % 5;
      e += q;
      u = mod(u * (q % 2 ? -1 : 1) * fact[r], 5);
      step(
        0,
        `Tách ${n}=5×${q}+${r}: khối đủ năm đóng góp dấu (−1)^${q}, phần dư đóng góp ${r}!.`,
        [q, r, e, u],
        [2, 3],
      );
      n = q;
    }
    const d = (u * 3 ** (e % 4)) % 5;
    step(
      1,
      `Bỏ e=${e} thừa số 2 bằng cách nhân nghịch đảo 3^e modulo 5.`,
      [e, u, d],
      [2],
    );
    const digit = d % 2 ? d + 5 : d;
    step(
      2,
      `n! vẫn còn ít nhất một thừa số 2 sau khi bỏ các cặp (2,5).`,
      [d, digit],
      [1],
    );
    return `Chữ số: ${digit}`;
  },
);

const trailing = lab(
  "hsg11-dem-so-khong-cuoi-giai-thua",
  "Đếm chữ số 0 tận cùng của n!",
  "Nhập n từ 0 đến 100.000.",
  ["100", "25", "4"],
  ["Đếm bội của từng lũy thừa của 5", "Cộng bội theo từng tầng"],
  (a, step) => {
    ints(a, 1, 0, 100000);
    let count = 0;
    for (let power = 5; power <= a[0]; power *= 5) {
      const multiples = Math.floor(a[0] / power);
      step(
        0,
        `Có ${multiples} bội của ${power} trong n!.`,
        [power, multiples, count],
        [1],
      );
      count += multiples;
      step(
        1,
        "Mỗi thừa số 5 ghép được với một thừa số 2 để tạo 10.",
        [power, multiples, count],
        [2],
      );
    }
    return `${count} số 0 tận cùng`;
  },
);

const linearSieve = lab(
  "icpc-sang-tuyen-tinh-uoc-nho-nhat",
  "Sàng tuyến tính tìm ước nguyên tố nhỏ nhất",
  "Nhập n từ 2 đến 50.",
  ["18", "30", "2"],
  ["Nhận diện số nguyên tố mới", "Gán ước nhỏ nhất cho tích i × p"],
  (a, step) => {
    ints(a, 1, 2, 50);
    const n = a[0],
      spf = Array<number>(n - 1).fill(0),
      primes: number[] = [];
    for (let i = 2; i <= n; i++) {
      if (!spf[i - 2]) {
        spf[i - 2] = i;
        primes.push(i);
        step(
          0,
          `${i} chưa từng được gán nên là số nguyên tố. Ô đầu tiên ứng với số 2.`,
          spf,
          [i - 2],
        );
      }
      for (const p of primes) {
        if (i * p > n || p > spf[i - 2]) break;
        spf[i * p - 2] = p;
        step(1, `Tích ${i} × ${p} nhận ước nguyên tố nhỏ nhất là ${p}.`, spf, [
          i * p - 2,
        ]);
      }
    }
    return `Số nguyên tố: ${primes.join(", ")}`;
  },
);

function divisorStats(sum: boolean) {
  return lab(
    sum
      ? "hsg11-tong-uoc-tu-phan-tich-prime"
      : "hsg11-so-uoc-tu-phan-tich-prime",
    sum ? "Tính tổng các ước nguyên dương" : "Đếm số ước nguyên dương",
    "Nhập n từ 1 đến 100.000.",
    sum ? ["36", "49", "1"] : ["360", "97", "1"],
    ["Tách một lũy thừa nguyên tố", "Nhân đóng góp của từng nguyên tố"],
    (a, step) => {
      ints(a, 1, 1, 100000);
      let n = a[0],
        total = 1;
      for (let p = 2; p <= n && (p * p <= n || prime(n)); p++) {
        if (p * p > n) p = n;
        if (n % p) continue;
        let exponent = 0,
          series = 1,
          power = 1;
        while (n % p === 0) {
          n /= p;
          exponent++;
          power *= p;
          series += power;
        }
        step(0, `Tách ${p}^${exponent}, còn ${n}.`, [p, exponent, n], [1]);
        const factor = sum ? series : exponent + 1;
        total *= factor;
        step(
          1,
          `Nhân với ${factor} vì số mũ của ${p} trong một ước nằm từ 0 đến ${exponent}.`,
          [factor, total],
          [1],
        );
      }
      return sum ? `Tổng ước: ${total}` : `Số ước: ${total}`;
    },
  );
}

const rho = lab(
  "icpc-pollard-rho-tim-uoc",
  "Tìm ước số bằng thuật toán Pollard Rho",
  "Nhập n từ 4 đến 100.000.",
  ["8051", "10403", "97"],
  [
    "Chạy hai con trỏ với tốc độ khác nhau",
    "Tính gcd của độ chênh và n",
    "Đổi đa thức khi chu kỳ thất bại",
  ],
  (a, step) => {
    ints(a, 1, 4, 100000);
    const n = a[0];
    if (n % 2 === 0) return "Ước tìm được: 2";
    if (prime(n)) return "n là số nguyên tố";
    for (let c = 1; c <= 20; c++) {
      const f = (x: number) => (x * x + c) % n;
      let x = 2,
        y = 2;
      for (let i = 0; i < 150; i++) {
        x = f(x);
        y = f(f(y));
        step(0, `Dùng f(t)=t²+${c} modulo ${n}.`, [x, y], [0, 1]);
        const d = gcd(x - y, n);
        step(1, `gcd(|${x}−${y}|, ${n}) = ${d}.`, [x, y, d], [2]);
        if (d > 1 && d < n) return `Ước tìm được: ${d}`;
        if (d === n) {
          step(2, "Hai con trỏ trùng theo modulo n.", [x, y, d]);
          break;
        }
      }
    }
    return "Chưa tìm thấy ước trong giới hạn bước.";
  },
);

const sqrtPrime = lab(
  "icpc-can-bac-hai-modulo-p",
  "Tìm căn bậc hai modulo số nguyên tố",
  "Nhập a và số nguyên tố lẻ p.",
  ["2 7", "10 13", "3 7"],
  [
    "Kiểm tra tiêu chuẩn Euler",
    "Nếu p ≡ 3 (mod 4), tính a^((p+1)/4) mod p",
    "Tách p−1 thành q × 2^s",
    "Thu nhỏ bậc của phần dư t",
  ],
  (a, step) => {
    ints(a, 2, 0, 10000);
    const p = a[1],
      v = mod(a[0], p);
    check(p > 2 && prime(p), "p phải là số nguyên tố lẻ.");
    if (!v) return "Nghiệm: 0";
    const pow = (b: number, e: number) => {
      let out = 1;
      for (; e; e = Math.floor(e / 2), b = (b * b) % p)
        if (e % 2) out = (out * b) % p;
      return out;
    };
    const euler = pow(v, (p - 1) / 2);
    step(0, "Ký hiệu Legendre quyết định có thể lấy căn hay không.", [
      v,
      p,
      euler,
    ]);
    if (euler !== 1) return "Không có nghiệm";
    if (p % 4 === 3) {
      const root = pow(v, (p + 1) / 4);
      step(
        1,
        `Bình phương của ${root} đồng dư với ${v}. Nghiệm kia là ${p - root}.`,
        [root, p - root],
      );
      return `Nghiệm: ${Math.min(root, p - root)}, ${Math.max(root, p - root)}`;
    }
    let q = p - 1,
      s = 0,
      z = 2;
    while (!(q % 2)) {
      q /= 2;
      s++;
    }
    while (pow(z, (p - 1) / 2) === 1) z++;
    step(2, `Chọn phần tử không chính phương z=${z}.`, [q, s, z]);
    let m = s,
      c = pow(z, q),
      t = pow(v, q),
      r = pow(v, (q + 1) / 2);
    while (t !== 1) {
      let i = 1;
      while (pow(t, 2 ** i) !== 1) i++;
      const b = pow(c, 2 ** (m - i - 1));
      r = (r * b) % p;
      c = (b * b) % p;
      t = (t * c) % p;
      m = i;
      step(3, `Bậc của t giảm; r² vẫn đồng dư với a × t.`, [m, t, r], [1, 2]);
    }
    return `Nghiệm: ${Math.min(r, p - r)}, ${Math.max(r, p - r)}`;
  },
);

const reflection = lab(
  "icpc-catalan-dem-duong-khong-vuot",
  "Đếm đường đi không chạm biên bằng nguyên lý phản xạ",
  "Nhập số bước L, độ cao đích d và ngưỡng H dương với d < H.",
  ["6 0 2", "6 0 4", "4 -1 3"],
  [
    "Đếm mọi đường tới d",
    "Phản xạ phần đường sau lần đầu chạm H",
    "Trừ số đường xấu khỏi tổng",
  ],
  (a, step) => {
    ints(a, 3, -32, 32);
    const [length, end, limit] = a;
    check(
      length >= 0 && limit > 0 && end < limit,
      "Cần L ≥ 0 và H > max(d,0).",
    );
    const up = (length + end) / 2;
    const overall = choose(length, up);
    step(
      0,
      `Đường tự do cần ${up} bước lên; nếu số này không nguyên thì không có đường.`,
      [length, up, overall],
      [2],
    );
    const reflected = 2 * limit - end;
    const invalid = choose(length, (length + reflected) / 2);
    step(
      1,
      `Đích phản xạ là ${reflected}. Mỗi đường tới đích này tương ứng đúng một đường xấu.`,
      [end, limit, reflected, invalid],
      [2, 3],
    );
    step(
      2,
      `Giữ ${overall} − ${invalid} đường.`,
      [overall, invalid, overall - invalid],
      [2],
    );
    return `Số đường: ${overall - invalid}`;
  },
);

function partitions(all: boolean) {
  return lab(
    all
      ? "hsg11-so-bell-dem-moi-phan-hoach"
      : "hsg11-so-stirling-chia-tap-thanh-nhom",
    all ? "Đếm cách phân hoạch tập hợp (số Bell)" : "Đếm cách chia tập thành k nhóm (số Stirling loại hai)",
    all ? "Nhập n." : "Nhập n và số nhóm k.",
    all ? ["5", "8", "0"] : ["5 3", "7 2", "0 0"],
    [
      "Khởi tạo S(0,0) = 1",
      "Tách trường hợp đứng riêng và nhập nhóm",
      "Đọc ô đích hoặc cộng hàng",
    ],
    (a, step) => {
      ints(a, all ? 1 : 2, 0, 12);
      const [n, k] = a;
      if (!all) check(k <= n, "Số nhóm không được vượt số phần tử.");
      let row = [1, ...Array<number>(n).fill(0)];
      step(0, "Tập rỗng có đúng một phân hoạch rỗng.", row, [0]);
      for (let i = 1; i <= n; i++) {
        const prev = row;
        row = Array<number>(n + 1).fill(0);
        for (let j = 1; j <= i; j++) {
          row[j] = prev[j - 1] + j * prev[j];
          step(1, `S(${i},${j}) = ${prev[j - 1]} + ${j}×${prev[j]}.`, row, [j]);
        }
      }
      const ans = all ? row.reduce((x, y) => x + y, 0) : row[k];
      step(
        2,
        all ? "Cộng số cách với mọi số nhóm." : `Đọc ô ứng với ${k} nhóm.`,
        row,
        all ? undefined : [k],
      );
      return all ? `Số Bell: ${ans}` : `Số Stirling: ${ans}`;
    },
  );
}

const onto = lab(
  "hsg11-dem-anh-xa-toan-anh",
  "Đếm số ánh xạ và số toàn ánh",
  "Nhập kích thước tập nguồn và tập đích.",
  ["3 2", "3 4", "0 0"],
  [
    "Nhân số lựa chọn độc lập",
    "Chọn tập các giá trị bị bỏ sót",
    "Cộng và trừ theo dấu luân phiên",
  ],
  (a, step) => {
    ints(a, 2, 0, 12);
    const [n, k] = a;
    let overall = 1;
    step(0, "Hàm rỗng là một lựa chọn.", [overall]);
    for (let i = 1; i <= n; i++) {
      overall *= k;
      step(0, `Chọn ảnh phần tử ${i} theo ${k} cách.`, [i, k, overall], [2]);
    }
    let result = 0;
    for (let j = 0; j <= k; j++) {
      const choices = choose(k, j);
      const maps = (k - j) ** n;
      step(
        1,
        `Có ${choices} cách chọn ${j} giá trị cấm, mỗi cách để lại ${maps} ánh xạ.`,
        [j, choices, maps],
      );
      result += (j % 2 ? -1 : 1) * choices * maps;
      step(
        2,
        `${j % 2 ? "Trừ" : "Cộng"} ${choices * maps} vào tổng.`,
        [j, result],
        [1],
      );
    }
    return `Mọi ánh xạ: ${overall}. Toàn ánh: ${result}.`;
  },
);

const lehmer = lab(
  "icpc-rank-hoan-vi-lehmer",
  "Xếp hạng hoán vị bằng mã Lehmer",
  "Nhập một hoán vị của 1..n, với n từ 1 đến 12.",
  ["3 1 4 2", "5 4 3 2 1", "1"],
  [
    "Liệt kê các giá trị còn lại",
    "Đếm giá trị nhỏ hơn ở mỗi vị trí",
    "Cộng số hoán vị bị bỏ qua",
  ],
  (a, step) => {
    check(
      a.length <= 12 &&
        a.every((x) => x >= 1 && x <= a.length) &&
        new Set(a).size === a.length,
      "Dữ liệu phải là một hoán vị của 1..n.",
    );
    const fact = [1];
    for (let i = 1; i < a.length; i++) fact[i] = fact[i - 1] * i;
    const available = range(a.length).map((i) => i + 1);
    step(0, "Mỗi giá trị dùng đúng một lần.", available);
    let rank = 0;
    const digits: number[] = [];
    for (let i = 0; i < a.length; i++) {
      const d = available.indexOf(a[i]);
      digits.push(d);
      step(1, `Trước ${a[i]} có ${d} giá trị nhỏ hơn chưa dùng.`, available, [
        d,
      ]);
      available.splice(d, 1);
      rank += d * fact[a.length - i - 1];
      step(
        2,
        `Mỗi lựa chọn nhỏ hơn tạo ${fact[a.length - i - 1]} hoán vị.`,
        [...digits, rank],
        [digits.length],
      );
    }
    return `Hạng từ 0: ${rank}`;
  },
);

const exclusion = lab(
  "hsg11-dem-bang-bo-tru-so-chia-het",
  "Đếm số chia hết bằng nguyên lý bù trừ",
  "Nhập n a b và tùy chọn c để đếm trên [1,n] các số chia hết ít nhất một trong các ước đã cho.",
  ["30 4 6", "20 2 4 8", "5 7 8"],
  ["Chọn một nhóm điều kiện chia hết", "Đếm bội của BCNN và cộng theo dấu"],
  (a, step) => {
    check(a.length === 3 || a.length === 4, "Cần n và hai hoặc ba ước.");
    ints(a, a.length, 1, 1000);
    const [n, ...parts] = a;
    let total = 0;
    for (let mask = 1; mask < 1 << parts.length; mask++) {
      const selected = parts.filter((_, i) => mask & (1 << i));
      const lcm = selected.reduce((x, y) => (x / gcd(x, y)) * y, 1);
      step(
        0,
        `Giao các tập ứng với ${selected.join(", ")} có chu kỳ ${lcm}.`,
        selected,
      );
      const count = Math.floor(n / lcm);
      total += selected.length % 2 ? count : -count;
      step(
        1,
        `Có ${count} bội, tổng tạm là ${total}.`,
        [lcm, count, total],
        [2],
      );
    }
    return `Đếm được: ${total}`;
  },
);

type Point = [number, number];
const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const cross = (a: Point, b: Point) => a[0] * b[1] - a[1] * b[0];
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1];
const side = (a: Point, b: Point, c: Point) => cross(sub(b, a), sub(c, a));
const insideSegment = (a: Point, b: Point, p: Point) =>
  side(a, b, p) === 0 && dot(sub(p, a), sub(p, b)) <= 0;
const name = (p: Point) => `(${p.join(", ")})`;

function points(a: number[], min: number) {
  check(
    a.length >= min * 2 &&
      a.length % 2 === 0 &&
      a.every((x) => Math.abs(x) <= 1000),
    `Nhập ít nhất ${min} cặp tọa độ từ −1000 đến 1000.`,
  );
  return range(a.length / 2).map((i): Point => [a[i * 2], a[i * 2 + 1]]);
}
function distinct(vertices: Point[]) {
  check(
    new Set(vertices.map((p) => p.join(","))).size === vertices.length,
    "Các đỉnh phải phân biệt.",
  );
}

function coordinateDiagram(
  slug: string,
  input: number[],
): AdvancedFrame["graph"] {
  const query =
    slug === "icpc-diem-trong-da-giac-ban-tia" ||
    slug === "icpc-diem-trong-da-giac-loi-nhi-phan";
  const polygon =
    query ||
    slug === "icpc-dien-tich-day-giay" ||
    slug === "icpc-pick-dem-diem-nguyen";
  const segment = slug === "icpc-khoang-cach-doan-bang-chieu";
  const angle = slug === "icpc-sap-goc-bang-tich-cheo";
  if (!polygon && !segment && !angle) return;
  const vertices = points(input, query ? 4 : polygon || segment ? 3 : 1);
  if (angle) vertices.unshift([0, 0]);
  const xs = vertices.map(([x]) => x),
    ys = vertices.map(([, y]) => y);
  const left = Math.min(...xs),
    bottom = Math.min(...ys);
  const width = Math.max(...xs) - left,
    height = Math.max(...ys) - bottom;
  const scale = 76 / Math.max(1, width, height);
  const nodes = vertices.map(([x, y], i) => ({
    label:
      query && i === 0
        ? "P"
        : segment
          ? ["A", "B", "P"][i]
          : angle && i === 0
            ? "O"
            : String(query || angle ? i : i + 1),
    x: 50 + (x - left - width / 2) * scale,
    y: 50 - (y - bottom - height / 2) * scale,
  }));
  if (segment) return { nodes, edges: [{ from: 0, to: 1 }], activeNodes: [2] };
  if (angle)
    return {
      nodes,
      edges: range(nodes.length - 1).map((i) => ({
        from: 0,
        to: i + 1,
        directed: true,
      })),
    };
  const first = query ? 1 : 0;
  const edges = range(nodes.length - first).map((i) => ({
    from: i + first,
    to: i + first + 1 === nodes.length ? first : i + first + 1,
  }));
  return { nodes, edges, activeNodes: query ? [0] : undefined };
}

function simplePolygon(vertices: Point[]) {
  distinct(vertices);
  const n = vertices.length;
  for (let i = 0; i < n; i++) {
    const a = vertices[i],
      b = vertices[(i + 1) % n];
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const c = vertices[j],
        d = vertices[(j + 1) % n];
      const intersects =
        side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
      check(
        !intersects &&
          !insideSegment(a, b, c) &&
          !insideSegment(a, b, d) &&
          !insideSegment(c, d, a) &&
          !insideSegment(c, d, b),
        "Các cạnh không kề nhau của đa giác không được giao nhau.",
      );
    }
  }
}

const polygonExample = ["0 0 4 0 4 3 0 3", "0 0 0 3 4 0", "0 0 1 0 0 1"];
function area(pick: boolean) {
  return lab(
    pick ? "icpc-pick-dem-diem-nguyen" : "icpc-dien-tich-day-giay",
    pick
      ? "Đếm điểm có tọa độ nguyên bằng định lý Pick"
      : "Tính diện tích đa giác bằng công thức Shoelace",
    "Nhập các cặp x y của một đa giác đơn theo thứ tự chu vi.",
    polygonExample,
    [
      "Xét cạnh và cộng tích chéo",
      pick ? "Đếm bước nguyên dọc cạnh" : "Lấy nửa trị tuyệt đối của tổng",
      ...(pick ? ["Áp dụng định lý Pick"] : []),
    ],
    (a, step) => {
      const vertices = points(a, 3);
      simplePolygon(vertices);
      let twice = 0,
        boundary = 0;
      vertices.forEach((p, i) => {
        const q = vertices[(i + 1) % vertices.length];
        const term = cross(p, q);
        twice += term;
        step(
          0,
          `Cạnh ${name(p)} → ${name(q)} đóng góp ${term}.`,
          [term, twice],
          [1],
        );
        if (pick) {
          const [dx, dy] = sub(q, p);
          const count = gcd(dx, dy);
          boundary += count;
          step(
            1,
            `gcd(|Δx|,|Δy|)=${count}. Tính một đầu mút để khỏi đếm lặp.`,
            [dx, dy, count, boundary],
            [3],
          );
        }
      });
      check(twice !== 0, "Đa giác phải có diện tích dương.");
      if (!pick) {
        step(
          1,
          "Đổi chiều duyệt chỉ đổi dấu của tổng.",
          [twice, Math.abs(twice) / 2],
          [1],
        );
        return `Diện tích: ${Math.abs(twice) / 2}`;
      }
      const interior = (Math.abs(twice) - boundary + 2) / 2;
      check(interior >= 0, "Cần đa giác đơn có diện tích dương.");
      step(
        2,
        "I = A − B/2 + 1.",
        [Math.abs(twice) / 2, boundary, interior],
        [2],
      );
      return `Trong: ${interior}, biên: ${boundary}`;
    },
  );
}

const angleSort = lab(
  "icpc-sap-goc-bang-tich-cheo",
  "Sắp xếp vectơ theo góc cực bằng tích có hướng",
  "Nhập các cặp hướng x y khác (0,0). Thứ tự bắt đầu từ trục x dương.",
  ["1 1 -1 1 -1 -1 1 -1", "2 0 1 0 0 3 -2 0", "-1 -1"],
  [
    "So nửa mặt phẳng",
    "So tích chéo trong cùng nửa mặt phẳng",
    "Chèn hướng vào đúng vị trí",
  ],
  (a, step) => {
    const input = points(a, 1),
      sorted: Point[] = [];
    check(
      input.every((p) => p[0] !== 0 || p[1] !== 0),
      "Hướng không được là (0,0).",
    );
    const half = ([x, y]: Point) => (y > 0 || (y === 0 && x > 0) ? 0 : 1);
    for (const next of input) {
      let i = 0;
      while (i < sorted.length) {
        const cur = sorted[i],
          hd = half(cur) - half(next),
          c = cross(cur, next);
        step(
          hd !== 0 ? 0 : 1,
          `${name(cur)} và ${name(next)}: chênh nửa = ${hd}, tích chéo = ${c}.`,
          sorted.map(name),
          [i],
        );
        if (
          hd > 0 ||
          (hd === 0 && (c < 0 || (c === 0 && dot(cur, cur) > dot(next, next))))
        )
          break;
        i++;
      }
      sorted.splice(i, 0, next);
      step(2, `Chèn ${name(next)}.`, sorted.map(name), [i]);
    }
    return sorted.map(name).join(" → ");
  },
);

const segmentDistance = lab(
  "icpc-khoang-cach-doan-bang-chieu",
  "Khoảng cách từ điểm đến đoạn thẳng",
  "Nhập Ax Ay Bx By Px Py.",
  ["0 0 6 0 2 3", "0 0 2 0 5 4", "2 3 2 3 5 7"],
  [
    "Tính độ dài bình phương của AB",
    "Tìm tham số hình chiếu rồi kẹp vào [0,1]",
    "Tính khoảng cách đến điểm gần nhất",
  ],
  (a, step) => {
    ints(a, 6, -1000, 1000);
    const [p, q, r] = points(a, 3);
    const ab = sub(q, p),
      length2 = dot(ab, ab);
    step(0, "Nếu A trùng B, đoạn chỉ còn một điểm.", [length2]);
    const t = length2 ? dot(sub(r, p), ab) / length2 : 0;
    const used = Math.max(0, Math.min(1, t));
    step(
      1,
      `Tham số chiếu là ${Number(t.toFixed(5))}, sau khi kẹp là ${Number(used.toFixed(5))}.`,
      [t, used],
      [1],
    );
    const nearest: Point = [p[0] + ab[0] * used, p[1] + ab[1] * used];
    const d = Math.hypot(...sub(nearest, r));
    step(2, `Điểm gần nhất là ${name(nearest)}.`, [Number(d.toFixed(6))], [0]);
    return `Khoảng cách: ${Number(d.toFixed(6))}`;
  },
);

const pointRay = lab(
  "icpc-diem-trong-da-giac-ban-tia",
  "Kiểm tra điểm trong đa giác bằng phương pháp Ray Casting",
  "Cặp đầu là điểm truy vấn. Các cặp sau là đỉnh của đa giác đơn theo chu vi.",
  ["2 2 0 0 4 0 4 4 0 4", "5 0 0 0 4 0 3 4", "0 2 0 0 4 0 4 4 0 4"],
  [
    "Kiểm tra điểm nằm trên cạnh",
    "Tìm lần tia ngang cắt cạnh",
    "Lấy tính chẵn lẻ số lần cắt",
  ],
  (a, step) => {
    const [p, ...poly] = points(a, 4);
    simplePolygon(poly);
    let cuts = 0;
    for (const [i, q] of poly.entries()) {
      const r = poly[(i + 1) % poly.length];
      const on = insideSegment(q, r, p);
      step(
        0,
        `Kiểm tra cạnh ${name(q)} → ${name(r)}.`,
        [on ? "Trên cạnh" : "Không trên cạnh", cuts],
        [0],
      );
      if (on) return "Điểm trên biên";
      if (q[1] > p[1] !== r[1] > p[1]) {
        const yDiff = r[1] - q[1],
          c = side(q, r, p);
        if (c > 0 === yDiff > 0) {
          cuts++;
          step(
            1,
            "Tia sang phải cắt cạnh. Điều kiện nửa mở tránh đếm đỉnh hai lần.",
            [cuts],
            [0],
          );
        }
      }
    }
    step(2, `Có ${cuts} lần cắt.`, [cuts]);
    return cuts % 2 ? "Điểm bên trong" : "Điểm bên ngoài";
  },
);

const pointConvex = lab(
  "icpc-diem-trong-da-giac-loi-nhi-phan",
  "Xác định vị trí của điểm so với đa giác lồi",
  "Cặp đầu là điểm truy vấn. Tiếp theo là các đỉnh lồi nghiêm ngặt ngược chiều kim đồng hồ.",
  ["2 2 0 0 4 0 4 4 0 4", "5 2 0 0 4 0 4 4 0 4", "0 3 0 0 4 0 4 4 0 4"],
  [
    "Kiểm tra miền quạt từ đỉnh gốc",
    "Tìm hai tia kề bằng tìm nhị phân",
    "Xét cạnh ngoài của tam giác",
  ],
  (a, step) => {
    const [p, ...poly] = points(a, 4),
      n = poly.length;
    distinct(poly);
    check(
      poly.every((q, i) =>
        poly.every(
          (r, j) =>
            j === i || j === (i + 1) % n || side(q, poly[(i + 1) % n], r) > 0,
        ),
      ),
      "Cần đa giác lồi nghiêm ngặt và đúng hướng.",
    );
    const o = poly[0],
      first = side(o, poly[1], p),
      last = side(o, poly[n - 1], p);
    step(0, "Điểm phải nằm giữa tia đầu và tia cuối.", [first, last]);
    if (first < 0 || last > 0) return "Điểm bên ngoài";
    if (first === 0)
      return insideSegment(o, poly[1], p) ? "Điểm trên biên" : "Điểm bên ngoài";
    if (last === 0)
      return insideSegment(o, poly[n - 1], p)
        ? "Điểm trên biên"
        : "Điểm bên ngoài";
    let l = 1,
      r = n - 1;
    while (l + 1 < r) {
      const m = (l + r) >> 1,
        c = side(o, poly[m], p);
      if (c >= 0) l = m;
      else r = m;
      step(1, `So với tia qua đỉnh ${m}; tích chéo = ${c}.`, [l, m, r], [1]);
    }
    const c = side(poly[l], poly[r], p);
    step(2, `Tích chéo của cạnh ${l} → ${r} với điểm = ${c}.`, [l, r, c], [2]);
    return c < 0
      ? "Điểm bên ngoài"
      : c === 0
        ? "Điểm trên biên"
        : "Điểm bên trong";
  },
);

const lagrange = lab(
  "icpc-lagrange-tai-moc-lien-tiep",
  "Nội suy Lagrange tại các điểm có hoành độ nguyên liên tiếp",
  "Nhập số nguyên tố p, điểm hỏi x rồi P(0), P(1), …, P(d).",
  ["101 3 1 2 5", "17 6 2 5 10", "7 9 5 1 6"],
  [
    "Kiểm tra điểm hỏi có trùng mốc",
    "Lập tích tiền tố và hậu tố",
    "Cộng từng hạng nội suy",
  ],
  (a, step) => {
    const [p, x, ...values] = a;
    const n = values.length;
    check(
      n >= 1 && n <= 12 && p <= 10000 && prime(p) && n <= p,
      "Cần p nguyên tố ≤10000, số mốc từ 1 đến 12, không vượt p.",
    );
    const vertex = mod(x, p);
    step(0, `Chuẩn hóa điểm hỏi thành ${vertex} modulo ${p}.`, values);
    if (vertex < n) return `P(x) ≡ ${mod(values[vertex], p)} (mod ${p})`;
    const prefix = [1],
      suffix = Array<number>(n + 1).fill(1),
      fact = [1],
      invFact = [1];
    for (let i = 0; i < n; i++) {
      prefix[i + 1] = mod(prefix[i] * (vertex - i), p);
      if (i) fact[i] = (fact[i - 1] * i) % p;
    }
    for (let i = n - 1; i >= 0; i--)
      suffix[i] = mod(suffix[i + 1] * (vertex - i), p);
    step(1, "Hai dãy tích cho phép bỏ đúng một thừa số.", [
      ...prefix,
      "|",
      ...suffix,
    ]);
    let b = fact[n - 1],
      e = p - 2,
      inverse = 1;
    while (e) {
      if (e % 2) inverse = (inverse * b) % p;
      b = (b * b) % p;
      e = Math.floor(e / 2);
    }
    invFact[n - 1] = inverse;
    for (let i = n - 1; i > 0; i--) invFact[i - 1] = (invFact[i] * i) % p;
    let result = 0;
    for (let i = 0; i < n; i++) {
      const sign = (n - 1 - i) % 2 ? -1 : 1;
      const weight = mod(
        ((((prefix[i] * suffix[i + 1]) % p) * invFact[i]) % p) *
          invFact[n - 1 - i] *
          sign,
        p,
      );
      result = mod(result + weight * mod(values[i], p), p);
      step(
        2,
        `Mốc ${i} có trọng số ${weight}.`,
        [i, weight, mod(values[i], p), result],
        [3],
      );
    }
    return `P(x) ≡ ${result} (mod ${p})`;
  },
);

const grundy = lab(
  "icpc-grundy-tong-tro-choi",
  "Kết hợp các trò chơi bằng số Grundy",
  "Nhập kích thước các đống từ 0 đến 24. Mỗi lượt bỏ 1 hoặc 2 viên ở một đống.",
  ["1 2", "2 2", "0 0"],
  [
    "Khởi tạo trạng thái hết lượt",
    "Lấy mex của các trạng thái đến được",
    "XOR giá trị của các đống",
  ],
  (a, step) => {
    check(
      a.length <= 12 && a.every((x) => x >= 0 && x <= 24),
      "Tối đa 12 đống, mỗi đống từ 0 đến 24 viên.",
    );
    const g = [0];
    step(0, "Đống rỗng không còn nước đi.", g, [0]);
    for (let n = 1; n <= Math.max(...a); n++) {
      const next = new Set(g.slice(Math.max(0, n - 2), n));
      let mex = 0;
      while (next.has(mex)) mex++;
      g[n] = mex;
      step(1, `mex({${[...next].join(",")}}) = ${mex}.`, g, [n]);
    }
    let result = 0;
    for (const x of a) {
      const before = result;
      result ^= g[x];
      step(2, `${before} XOR ${g[x]} = ${result}.`, [x, g[x], result], [2]);
    }
    return `XOR = ${result}. ${result ? "Thế thắng" : "Thế thua"}.`;
  },
);

const karatsuba = lab(
  "icpc-karatsuba-ba-tich-con",
  "Nhân đa thức bằng Karatsuba",
  "Nhập n rồi n hệ số của A, tiếp đó n hệ số của B, bậc thấp trước.",
  ["2 1 2 3 4", "3 1 -2 1 0 1 2", "1 -3 7"],
  [
    "Tách mỗi đa thức thành hai nửa",
    "Tính ba tích con P, Q, R",
    "Lấy R−P−Q để ghép hệ số",
  ],
  (a, step) => {
    const [n, ...coef] = a;
    check(
      n >= 1 &&
        n <= 8 &&
        coef.length === n * 2 &&
        coef.every((x) => Math.abs(x) <= 100),
      "n từ 1 đến 8 và cần đúng 2n hệ số trong [−100,100].",
    );
    let size = 1;
    while (size < n) size *= 2;
    const pad = (x: number[]) => [...x, ...Array<number>(size - n).fill(0)];
    const add = (x: number[], y: number[]) => x.map((v, i) => v + y[i]);
    const multiply = (x: number[], y: number[]): number[] => {
      if (x.length === 1) {
        const result = x[0] * y[0];
        step(1, `Trường hợp cơ sở: ${x[0]}×${y[0]}=${result}.`, [result], [0]);
        return [result];
      }
      const k = x.length / 2,
        x0 = x.slice(0, k),
        x1 = x.slice(k),
        y0 = y.slice(0, k),
        y1 = y.slice(k);
      step(0, `Tách tại k=${k}.`, [...x0, "|", ...x1, ";", ...y0, "|", ...y1]);
      const p = multiply(x0, y0),
        q = multiply(x1, y1),
        r = multiply(add(x0, x1), add(y0, y1));
      step(1, `Hoàn tất ba tích với mỗi nửa dài ${k}.`, [
        ...p,
        "|",
        ...q,
        "|",
        ...r,
      ]);
      const output = Array<number>(x.length * 2 - 1).fill(0);
      for (let i = 0; i < r.length; i++) {
        output[i] += p[i];
        output[i + k] += r[i] - p[i] - q[i];
        output[i + k * 2] += q[i];
      }
      step(2, `Dịch tích chéo ${k} vị trí và Q ${2 * k} vị trí.`, output);
      return output;
    };
    const result = multiply(pad(coef.slice(0, n)), pad(coef.slice(n))).slice(
      0,
      2 * n - 1,
    );
    return `Hệ số: ${result.join(", ")}`;
  },
);

export const numericExtraLabs: AdvancedLab[] = [
  nonzero,
  lagrange,
  grundy,
  karatsuba,
  bezout,
  diophantine,
  legendre,
  trailing,
  linearSieve,
  divisorStats(false),
  divisorStats(true),
  rho,
  sqrtPrime,
  reflection,
  partitions(false),
  partitions(true),
  onto,
  lehmer,
  exclusion,
  area(false),
  area(true),
  angleSort,
  segmentDistance,
  pointRay,
  pointConvex,
];
