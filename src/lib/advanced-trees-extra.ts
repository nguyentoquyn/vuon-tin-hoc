import type { AdvancedFrame, AdvancedLab } from "./advanced-types.ts";

type Edge = { from: number; to: number; w: number; id: number };
type Arc = Edge;
type Graph = { n: number; edges: Edge[]; adj: Arc[][]; args: number[] };
type View = NonNullable<AdvancedFrame["graph"]>;
type Step = (
  line: number,
  detail: string,
  data?: Partial<AdvancedFrame>,
) => void;
type Options = {
  directed?: boolean;
  weighted?: boolean;
  tree?: boolean;
  args?: string;
};
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
const show = (x: number) => (Number.isFinite(x) ? x : "∞");
const names = (a: number[]) => a.map((x) => x + 1).join(" → ");

function graphInput(input: string, options: Options): Graph {
  if (input.length > 1500) throw Error("Dữ liệu quá dài.");
  const [body, tail = "", ...extra] = input.split("|");
  const [size, ...rows] = body.trim().split(/[\n;]+/);
  const n = Number(size);
  if (
    !/^\s*\d+\s*$/.test(size) ||
    !Number.isInteger(n) ||
    n < 1 ||
    n > 9 ||
    extra.length ||
    rows.length > 26
  )
    throw Error("Nhập 1–9 đỉnh và tối đa 26 cạnh.");
  const adj: Arc[][] = seq(n).map(() => []);
  const edges = rows.map((row, id) => {
    const parts = row.trim().split(/[ ,]+/);
    const [a, b, w = 1] = parts.map(Number);
    if (
      parts.length !== (options.weighted ? 3 : 2) ||
      parts.some((x) => !/^-?\d+$/.test(x)) ||
      a < 1 ||
      a > n ||
      b < 1 ||
      b > n ||
      Math.abs(w) > 99
    )
      throw Error(
        "Đầu mút phải là đỉnh hợp lệ và trọng số nguyên từ −99 đến 99.",
      );
    const edge = { from: a - 1, to: b - 1, w, id };
    adj[a - 1].push(edge);
    if (!options.directed) adj[b - 1].push({ ...edge, from: b - 1, to: a - 1 });
    return edge;
  });
  const args = tail.trim()
    ? tail
        .trim()
        .split(/[ ,]+/)
        .map((x) => {
          if (!/^-?\d+$/.test(x) || Math.abs(Number(x)) > 99)
            throw Error("Tham số phải là số nguyên từ −99 đến 99.");
          return Number(x);
        })
    : [];
  if ((!options.args && args.length) || args.length > 27)
    throw Error("Tham số sau dấu | không hợp lệ.");
  const g = { n, edges, adj, args };
  if (options.tree && (edges.length !== n - 1 || walk(adj, 0).length !== n))
    throw Error("Dữ liệu phải là một cây liên thông.");
  return g;
}

function picture(n: number, edges: Edge[], options: Options = {}): View {
  return {
    nodes: seq(n).map((i) => ({
      label: String(i + 1),
      x: n === 1 ? 50 : 50 + 42 * Math.sin((2 * Math.PI * i) / n),
      y: n === 1 ? 50 : 50 - 42 * Math.cos((2 * Math.PI * i) / n),
    })),
    edges: edges.map(({ from, to, w }) => ({
      from,
      to,
      label: options.weighted ? String(w) : undefined,
      directed: options.directed,
    })),
  };
}

function vertices(g: Graph, count?: number) {
  if (
    (count !== undefined && g.args.length !== count) ||
    g.args.some((x) => x < 1 || x > g.n)
  )
    throw Error(
      count === undefined
        ? "Nhập các đỉnh hợp lệ sau dấu |."
        : `Nhập đúng ${count} đỉnh sau dấu |.`,
    );
  return g.args.map((x) => x - 1);
}

function walk(adj: Arc[][], source: number, avoid = -1) {
  const order = source === avoid ? [] : [source];
  const seen = new Set(order);
  for (const u of order)
    for (const edge of adj[u]) {
      if (edge.to === avoid || seen.has(edge.to)) continue;
      seen.add(edge.to);
      order.push(edge.to);
    }
  return order;
}

function root(g: Graph, source = 0) {
  const parent = Array<number>(g.n).fill(-1);
  const depth = Array<number>(g.n).fill(0);
  const order: number[] = [];
  const exit = [...depth];
  const enter = [...depth];
  const children: number[][] = seq(g.n).map(() => []);
  function dfs(u: number, p: number) {
    parent[u] = p;
    enter[u] = order.length;
    order.push(u);
    for (const { to: v } of g.adj[u]) {
      if (v === p) continue;
      depth[v] = depth[u] + 1;
      children[u].push(v);
      dfs(v, u);
    }
    exit[u] = order.length;
  }
  dfs(source, -1);
  return { parent, depth, order, exit, enter, children };
}

function lca(tree: ReturnType<typeof root>, a: number, b: number) {
  const { parent, depth } = tree;
  while (depth[a] > depth[b]) a = parent[a];
  while (depth[b] > depth[a]) b = parent[b];
  while (a !== b) {
    a = parent[a];
    b = parent[b];
  }
  return a;
}

function lab(
  slug: string,
  title: string,
  summary: string,
  options: Options,
  code: string[],
  examples: string[],
  run: (g: Graph, step: Step, view: View) => string,
): AdvancedLab {
  return {
    slug,
    lesson: slug,
    cheatsheet: slug,
    title,
    summary,
    category: "graph",
    inputLabel: `Dòng đầu là số đỉnh. Các dòng sau: u v${options.weighted ? " w" : ""}.${options.args ? " Sau | nhập " + options.args + "." : ""}`,
    code: ["Đọc dữ liệu", ...code, "Trả kết quả"],
    examples: examples.map((input, i) => ({
      label: ["Ví dụ chính", "Đổi cấu trúc", "Trường hợp biên"][i],
      input,
    })),
    run(input) {
      const g = graphInput(input, options);
      const view = picture(g.n, g.edges, options);
      const frames: AdvancedFrame[] = [
        { line: 0, title: "Đồ thị đầu vào", detail: summary, graph: view },
      ];
      const step: Step = (line, detail, data) =>
        frames.push({
          line: line + 1,
          title: code[line],
          detail,
          graph: view,
          ...data,
        });
      const output = run(g, step, view);
      frames.push({
        ...frames.at(-1)!,
        line: code.length + 1,
        title: "Hoàn tất",
        detail: "Đã xử lý đồ thị.",
        output,
      });
      return frames;
    },
  };
}

const fork = "7;1 2;1 3;2 4;2 5;3 6;6 7";
const chain = "5;1 2;2 3;3 4;4 5";
const star = "5;1 2;1 3;1 4;1 5";
const weightedNet = "5;1 2 2;1 3 4;2 3 1;2 4 3;3 4 2;4 5 1";
const weightedTie = "4;1 2 1;2 3 1;3 4 2;4 1 2;1 3 1";
const directedNet = "5;1 2 3;1 3 6;2 3 2;2 4 2;3 5 1;4 5 3";
const dag = "6;1 2;1 3;2 4;3 4;3 5;4 6;5 6";

const heavyLight = lab(
  "xac-dinh-duong-dan-tren-cay-bang-heavy-light",
  "Phân rã cây Heavy-Light (HLD) để truy vấn đường đi",
  "Chọn nhánh nặng và đưa một đường đi trên cây về các đoạn trên mảng.",
  { tree: true, args: "hai đầu đường đi" },
  [
    "Tính size và chọn con lớn nhất",
    "Duyệt con nặng trước để đánh số",
    "Bóc đoạn từ đầu chuỗi sâu hơn",
  ],
  [fork + "|4 7", chain + "|2 5", star + "|2 4"],
  (g, step, view) => {
    let [a, b] = vertices(g, 2);
    const t = root(g);
    const size = seq(g.n).map((u) => t.exit[u] - t.enter[u]);
    const heavy = t.children.map((arr) =>
      arr.reduce(
        (best, v) => (best < 0 || size[v] > size[best] ? v : best),
        -1,
      ),
    );
    step(0, "Mỗi đỉnh giữ tối đa một cạnh nặng.", {
      values: size,
      graph: {
        ...view,
        activeEdges: g.edges
          .filter((e) => heavy[e.from] === e.to || heavy[e.to] === e.from)
          .map((e) => e.id),
      },
    });
    const order: number[] = [];
    const head: number[] = [];
    const pos: number[] = [];
    function number(u: number, top: number) {
      head[u] = top;
      pos[u] = order.length;
      order.push(u);
      if (heavy[u] >= 0) number(heavy[u], top);
      for (const v of t.children[u]) if (v !== heavy[u]) number(v, v);
    }
    number(0, 0);
    step(1, "Các đỉnh cùng chuỗi nặng nằm liền nhau.", {
      values: order.map((u) => u + 1),
    });
    const segments: string[] = [];
    while (head[a] !== head[b]) {
      if (t.depth[head[a]] < t.depth[head[b]]) [a, b] = [b, a];
      const start = pos[head[a]],
        stop = pos[a];
      segments.push(`[${start + 1}, ${stop + 1}]`);
      step(2, `Tách đoạn cuối từ đỉnh ${head[a] + 1} đến đỉnh ${a + 1}.`, {
        values: order.map((u) => u + 1),
        active: seq(stop - start + 1).map((i) => i + start),
        graph: { ...view, activeNodes: order.slice(start, stop + 1) },
      });
      a = t.parent[head[a]];
    }
    const left = Math.min(pos[a], pos[b]),
      right = Math.max(pos[a], pos[b]);
    segments.push(`[${left + 1}, ${right + 1}]`);
    step(2, "Hai đầu còn lại nằm cùng chuỗi.", {
      values: order.map((u) => u + 1),
      active: seq(right - left + 1).map((i) => i + left),
    });
    return `Các đoạn chỉ số 1-based: ${segments.join(", ")}.`;
  },
);

const virtualTree = lab(
  "icpc-cay-ao-cho-nhom-dinh",
  "Dựng cây ảo từ một tập đỉnh",
  "Chỉ giữ các đỉnh cần xét và các tổ tiên chung nối chúng.",
  { tree: true, args: "danh sách đỉnh cần giữ" },
  [
    "Sắp các đỉnh theo thứ tự vào DFS",
    "Thêm LCA của từng cặp kề nhau",
    "Dùng ngăn xếp nối tổ tiên gần nhất",
  ],
  [fork + "|4 5 7", chain + "|2 4 5", star + "|2"],
  (g, step, view) => {
    const t = root(g);
    const byTime = (a: number, b: number) => t.enter[a] - t.enter[b];
    const selected = [...new Set(vertices(g))].sort(byTime);
    if (!selected.length) throw Error("Cần ít nhất một đỉnh.");
    step(0, "Các đỉnh được chọn sắp theo thứ tự vào DFS.", {
      values: selected.map((u) => u + 1),
      graph: { ...view, activeNodes: selected },
    });
    const all = new Set(selected);
    for (let i = 1; i < selected.length; i++) {
      const a = selected[i - 1],
        b = selected[i],
        c = lca(t, a, b);
      all.add(c);
      step(1, `LCA(${a + 1}, ${b + 1}) = ${c + 1}.`, {
        values: [...all].map((u) => u + 1),
        graph: { ...view, activeNodes: [a, b, c] },
      });
    }
    const stack: number[] = [];
    const links: string[] = [];
    for (const u of [...all].sort(byTime)) {
      while (stack.length && t.exit[stack.at(-1)!] <= t.enter[u]) stack.pop();
      const parent = stack.at(-1);
      if (parent !== undefined)
        links.push(
          `${parent + 1}→${u + 1} (dài ${t.depth[u] - t.depth[parent]})`,
        );
      stack.push(u);
      step(
        2,
        parent === undefined
          ? `Đỉnh ${u + 1} là gốc cây ảo.`
          : `Nối ${parent + 1} với ${u + 1}.`,
        {
          values: stack.map((v) => v + 1),
          graph: { ...view, activeNodes: [...stack] },
        },
      );
    }
    return `Cây ảo có ${all.size} đỉnh: ${links.join(", ") || "không có cạnh"}.`;
  },
);

function groups(n: number) {
  const parent = seq(n);
  const size = parent.map(() => 1);
  function find(x: number): number {
    if (parent[x] !== x) parent[x] = find(parent[x]);
    return parent[x];
  }
  function join(a: number, b: number) {
    a = find(a);
    b = find(b);
    if (a === b) return false;
    if (size[a] < size[b]) [a, b] = [b, a];
    parent[b] = a;
    size[a] += size[b];
    return true;
  }
  return { find, join, marks: () => seq(n).map((i) => find(i) + 1) };
}

const tarjan = lab(
  "icpc-tarjan-lca-ngoai-tuyen",
  "Tarjan trả lời hàng loạt truy vấn LCA (Offline LCA)",
  "Trả lời nhiều truy vấn LCA khi hai đầu đã xử lý trong DFS.",
  { tree: true, args: "các cặp đỉnh (ví dụ 4 7 4 5)" },
  [
    "Gán ancestor[find(u)] = u",
    "Hợp nhất cây con rồi cập nhật ancestor",
    "Đánh dấu xong u; trả lời với đầu còn lại đã xong",
  ],
  [fork + "|4 7 4 5 2 2", chain + "|2 5 1 4", star + "|2 3 4 5"],
  (g, step, view) => {
    const all = vertices(g);
    if (!all.length || all.length % 2) throw Error("Cần các cặp đỉnh đầy đủ.");
    const queries = seq(all.length / 2).map((i) => [
      all[2 * i],
      all[2 * i + 1],
    ]);
    const answers: (number | null)[] = queries.map(() => null);
    const complete = new Set<number>();
    const dsu = groups(g.n),
      ancestor = seq(g.n);
    const t = root(g);
    function visit(u: number) {
      ancestor[dsu.find(u)] = u;
      step(0, `Bắt đầu đỉnh ${u + 1}.`, {
        values: dsu.marks(),
        graph: { ...view, activeNodes: [u] },
      });
      for (const v of t.children[u]) {
        visit(v);
        dsu.join(u, v);
        ancestor[dsu.find(u)] = u;
        step(1, `Gộp cây con ${v + 1} với cha ${u + 1}.`, {
          values: dsu.marks(),
          graph: { ...view, activeNodes: [u, v] },
        });
      }
      complete.add(u);
      queries.forEach(([a, b], i) => {
        const v = a === u ? b : b === u ? a : -1;
        if (!complete.has(v) || answers[i] !== null) return;
        answers[i] = ancestor[dsu.find(v)] + 1;
        step(2, `LCA(${u + 1}, ${v + 1}) = ${answers[i]}.`, {
          values: [...answers],
          active: [i],
          graph: {
            ...view,
            activeNodes: [u, v, answers[i]! - 1],
            doneNodes: [...complete],
          },
        });
      });
    }
    visit(0);
    return `Các LCA theo thứ tự: ${answers.join(", ")}.`;
  },
);

const mapMerge = lab(
  "icpc-hop-map-cay-con",
  "Đếm màu trong cây con bằng kỹ thuật Small to Large",
  "Tái dùng tập màu lớn nhất và chỉ chuyển các màu từ tập nhỏ.",
  { tree: true, args: "một màu nguyên cho mỗi đỉnh" },
  [
    "Ghé các con trước theo hậu thứ tự",
    "Gộp tập nhỏ vào tập lớn",
    "Lưu số màu phân biệt của cây con",
  ],
  [fork + "|1 2 2 1 3 4 2", chain + "|1 1 1 2 3", star + "|1 2 3 4 5"],
  (g, step, view) => {
    if (g.args.length !== g.n) throw Error("Nhập đúng một màu cho mỗi đỉnh.");
    const t = root(g);
    const counts: (number | null)[] = g.args.map(() => null);
    function dfs(u: number) {
      let set = new Set([g.args[u]]);
      step(0, `Đỉnh ${u + 1} có màu ${g.args[u]}.`, {
        values: [...counts],
        graph: { ...view, activeNodes: [u] },
      });
      for (const v of t.children[u]) {
        let child = dfs(v);
        if (child.size > set.size) [set, child] = [child, set];
        for (const color of child) set.add(color);
        step(1, `Sau khi gộp cây con ${v + 1}, tập có ${set.size} màu.`, {
          values: [...set],
          graph: { ...view, activeNodes: [u, v] },
        });
      }
      counts[u] = set.size;
      step(2, `Đáp án cho ${u + 1} là ${set.size}.`, {
        values: [...counts],
        active: [u],
      });
      return set;
    }
    dfs(0);
    return `Số màu ở từng cây con: ${counts.join(", ")}.`;
  },
);

function topo(g: Graph) {
  const incoming = seq(g.n).map(() => 0);
  for (const e of g.edges) incoming[e.to]++;
  const order = seq(g.n).filter((u) => !incoming[u]);
  for (const u of order)
    for (const e of g.adj[u]) if (--incoming[e.to] === 0) order.push(e.to);
  if (order.length !== g.n) throw Error("Đồ thị phải là DAG.");
  return order;
}

function shortest(
  g: Graph,
  source: number,
  onMove?: (d: number[], u: number, edge?: Arc) => void,
) {
  if (g.edges.some((e) => e.w < 0))
    throw Error("Dijkstra cần trọng số không âm.");
  const d = seq(g.n).map(() => Infinity);
  const parent = seq(g.n).map(() => -1);
  const done = new Set<number>();
  d[source] = 0;
  while (true) {
    const u = seq(g.n).reduce(
      (a, b) => (!done.has(b) && d[b] < (a < 0 ? Infinity : d[a]) ? b : a),
      -1,
    );
    if (u < 0) break;
    done.add(u);
    onMove?.(d, u);
    for (const e of g.adj[u]) {
      if (d[u] + e.w >= d[e.to]) continue;
      d[e.to] = d[u] + e.w;
      parent[e.to] = u;
      onMove?.(d, u, e);
    }
  }
  return { d, parent };
}

const restore = lab(
  "khoi-phuc-duong-di-dijkstra",
  "Truy vết đường đi ngắn nhất trong Dijkstra",
  "Ghi cha khi nới lỏng rồi truy ngược từ đích.",
  { weighted: true, directed: true, args: "nguồn và đích" },
  ["Chốt đỉnh nhỏ nhất", "Nới lỏng và ghi cha", "Truy ngược từ đích"],
  [directedNet + "|1 5", "4;1 2 5;2 3 3|1 4", "1|1 1"],
  (g, step, view) => {
    const [source, goal] = vertices(g, 2);
    const { d, parent } = shortest(g, source, (d, u, edge) =>
      step(
        edge ? 1 : 0,
        edge ? `Ghi cha[${edge.to + 1}] = ${u + 1}.` : `Chốt đỉnh ${u + 1}.`,
        {
          values: d.map(show),
          active: [edge?.to ?? u],
          graph: {
            ...view,
            activeNodes: [u],
            activeEdges: edge ? [edge.id] : [],
          },
        },
      ),
    );
    if (d[goal] === Infinity) return "Không tới được đích.";
    const path: number[] = [];
    for (let u = goal; u !== -1; u = parent[u]) {
      path.push(u);
      step(2, `Đã truy đến đỉnh ${u + 1}.`, {
        values: path.map((v) => v + 1),
        graph: { ...view, activeNodes: [...path] },
      });
    }
    return `${names(path.reverse())}, độ dài ${d[goal]}.`;
  },
);

const dagShortest = lab(
  "duong-di-ngan-nhat-tren-dag",
  "Đường đi ngắn nhất trên DAG",
  "Duyệt tô pô và nới lỏng được cả cạnh âm.",
  { weighted: true, directed: true, args: "đỉnh nguồn" },
  ["Tìm thứ tự tô pô", "Nới lỏng cạnh từ đỉnh đã tới"],
  [directedNet + "|1", "4;1 2 3;1 3 4;2 3 -9;3 4 2|1", "4;1 2 3|2"],
  (g, step, view) => {
    const [source] = vertices(g, 1),
      order = topo(g),
      d = seq(g.n).map(() => Infinity);
    d[source] = 0;
    step(0, "Mọi cạnh đi từ đỉnh trước sang đỉnh sau trong thứ tự.", {
      values: order.map((x) => x + 1),
    });
    for (const u of order)
      for (const e of g.adj[u]) {
        if (!Number.isFinite(d[u])) continue;
        const candidate = d[u] + e.w;
        d[e.to] = Math.min(d[e.to], candidate);
        step(1, `Thử cạnh ${u + 1} → ${e.to + 1} với tổng ${candidate}.`, {
          values: d.map(show),
          active: [e.to],
          graph: { ...view, activeEdges: [e.id] },
        });
      }
    return `Khoảng cách từ ${source + 1}: ${d.map(show).join(", ")}.`;
  },
);

const shortestEdges = lab(
  "icpc-do-thi-duong-di-bat-buoc-qua-canh",
  "Tìm cạnh thuộc đường đi ngắn nhất",
  "Dùng khoảng cách từ nguồn và đến đích để kiểm tra từng cạnh.",
  { weighted: true, directed: true, args: "nguồn và đích" },
  [
    "Chạy Dijkstra từ nguồn",
    "Chạy Dijkstra từ đích trên đồ thị đảo",
    "Kiểm tra dNguồn[u] + w + dĐích[v]",
  ],
  [directedNet + "|1 5", "4;1 2 1;1 3 1;2 4 1;3 4 1|1 4", "3;1 2 2|1 3"],
  (g, step, view) => {
    const [s, t] = vertices(g, 2);
    if (g.edges.some((e) => e.w <= 0))
      throw Error("Trọng số phải dương để tập cạnh hợp lệ không có chu trình.");
    const { d: ds } = shortest(g, s);
    step(0, "Khoảng cách từ nguồn.", { values: ds.map(show) });
    const edges = g.edges.map((e) => ({ ...e, from: e.to, to: e.from }));
    const adj = seq(g.n).map((u) => edges.filter((e) => e.from === u));
    const { d: dt } = shortest({ ...g, edges, adj }, t);
    step(1, "Khoảng cách đến đích.", {
      values: dt.map(show),
      graph: picture(g.n, edges, { directed: true, weighted: true }),
    });
    const good: number[] = [];
    for (const e of g.edges) {
      const length = ds[e.from] + e.w + dt[e.to];
      if (Number.isFinite(length) && length === ds[t]) good.push(e.id);
      step(
        2,
        `Qua cạnh ${e.id + 1}: ${show(length)}, đường ngắn nhất: ${show(ds[t])}.`,
        {
          values: g.edges.map((x) => (good.includes(x.id) ? "Có" : "·")),
          active: [e.id],
          graph: { ...view, activeEdges: [e.id] },
        },
      );
    }
    return `Cạnh có thể dùng: ${good.map((i) => i + 1).join(", ") || "không có"}.`;
  },
);

const coupon = lab(
  "icpc-duong-di-voi-tai-nguyen",
  "Tìm đường đi rẻ nhất khi có phiếu giảm giá bằng Dijkstra",
  "Thêm một lớp trạng thái để nhớ phiếu đã dùng hay chưa.",
  { weighted: true, directed: true, args: "nguồn và đích" },
  ["Dựng hai lớp: còn phiếu và đã dùng", "Dijkstra trên các trạng thái"],
  [directedNet + "|1 5", "3;1 2 10;1 3 20;2 3 4|1 3", "3;1 2 2|1 3"],
  (g, step, view) => {
    const [s, t] = vertices(g, 2),
      n = g.n * 2;
    const edges = g.edges.flatMap((e) => [
      { ...e },
      { ...e, from: e.from + g.n, to: e.to + g.n },
      { ...e, to: e.to + g.n, w: Math.floor(e.w / 2) },
    ]);
    const adj = seq(n).map((u) => edges.filter((e) => e.from === u));
    const labels = seq(n).map(
      (u) => `${(u % g.n) + 1} · ${u < g.n ? "Còn" : "Đã dùng"}`,
    );
    step(0, "Cạnh chuyển lớp trả một nửa chi phí, làm tròn xuống.", {
      values: seq(n).map(() => "∞"),
      labels,
      columns: g.n,
    });
    const { d } = shortest({ n, edges, adj, args: [] }, s, (d, u, edge) => {
      step(
        1,
        edge ? `Nới lỏng đến ${labels[edge.to]}.` : `Chốt ${labels[u]}.`,
        {
          values: d.map(show),
          labels,
          columns: g.n,
          active: [edge?.to ?? u],
          graph: {
            ...view,
            activeNodes: [u % g.n],
            activeEdges: edge ? [edge.id] : [],
          },
        },
      );
    });
    const best = Math.min(d[t], d[t + g.n]);
    return Number.isFinite(best)
      ? `Chi phí ít nhất là ${best}.`
      : "Không tới được đích.";
  },
);

function mst(g: Graph, skip = -1) {
  const d = groups(g.n);
  const edges = [...g.edges]
    .sort((a, b) => a.w - b.w || a.id - b.id)
    .filter((e) => e.id !== skip && d.join(e.from, e.to));
  return {
    edges,
    sum: edges.reduce((sum, edge) => sum + edge.w, 0),
    connected: edges.length === g.n - 1,
  };
}

function pathOnTree(edges: Edge[], n: number, s: number, t: number): Edge[] {
  const adj = seq(n).map((u) =>
    edges.filter((e) => e.from === u || e.to === u),
  );
  function dfs(u: number, p: number): Edge[] | null {
    if (u === t) return [];
    for (const e of adj[u]) {
      const v = e.from === u ? e.to : e.from;
      if (p === v) continue;
      const rest = dfs(v, u);
      if (rest) return [e, ...rest];
    }
    return null;
  }
  return dfs(s, -1) ?? [];
}

const minimax = lab(
  "icpc-nguong-duong-di-minimax-mst",
  "Đường đi minimax trên cây khung nhỏ nhất",
  "Đọc cạnh nặng nhất trong đường nối hai đỉnh trên MST.",
  { weighted: true, args: "hai đầu đường đi" },
  ["Dựng MST bằng Kruskal", "Lấy đường trên cây và tính cạnh lớn nhất"],
  [weightedNet + "|1 5", weightedTie + "|1 3", "3;1 2 1|1 3"],
  (g, step, view) => {
    const [s, t] = vertices(g, 2),
      tree = mst(g);
    step(0, `Rừng khung hiện giữ ${tree.edges.length} cạnh.`, {
      graph: { ...view, activeEdges: tree.edges.map((e) => e.id) },
    });
    const path = pathOnTree(tree.edges, g.n, s, t);
    if (s !== t && !path.length) return "Hai đỉnh không liên thông.";
    let max = -Infinity;
    for (const e of path) {
      max = Math.max(max, e.w);
      step(1, `Qua cạnh trọng số ${e.w}; ngưỡng hiện tại là ${max}.`, {
        vars: { Ngưỡng: max },
        graph: { ...view, activeEdges: [e.id] },
      });
    }
    return `Ngưỡng nhỏ nhất là ${path.length ? max : 0}.`;
  },
);

const replacement = lab(
  "icpc-cay-khung-thay-the-canh",
  "Tìm cây khung thay thế có trọng số nhỏ nhất",
  "Thử từng cạnh ngoài MST và bỏ cạnh nặng nhất trên chu trình tạo ra.",
  { weighted: true },
  ["Dựng MST ban đầu", "Thêm cạnh ngoài cây, bỏ cạnh lớn nhất trên chu trình"],
  [weightedNet, weightedTie, "3;1 2 1;2 3 2"],
  (g, step, view) => {
    const tree = mst(g);
    if (!tree.connected) throw Error("Đồ thị phải liên thông.");
    const ids = new Set(tree.edges.map((e) => e.id));
    step(0, `Trọng số MST là ${tree.sum}.`, {
      graph: { ...view, activeEdges: [...ids] },
    });
    let best = Infinity;
    for (const e of g.edges) {
      if (ids.has(e.id) || e.from === e.to) continue;
      const path = pathOnTree(tree.edges, g.n, e.from, e.to);
      const remove = path.reduce((a, b) => (a.w >= b.w ? a : b));
      const candidate = tree.sum + e.w - remove.w;
      best = Math.min(best, candidate);
      step(
        1,
        `Thêm cạnh ${e.id + 1}, bỏ cạnh ${remove.id + 1}, tổng mới ${candidate}.`,
        {
          vars: { "Tốt nhất": best },
          graph: { ...view, activeEdges: [...path.map((f) => f.id), e.id] },
        },
      );
    }
    return best === Infinity
      ? "Không có cây khung khác."
      : `Cây khung khác rẻ nhất có tổng ${best}.`;
  },
);

const mandatory = lab(
  "icpc-cay-khung-kiem-dinh-canh-bat-buoc",
  "Phân loại cạnh trong cây khung nhỏ nhất (MST)",
  "Nén DSU theo trọng số nhỏ hơn rồi kiểm tra cầu của từng lô bằng nhau.",
  { weighted: true },
  [
    "Nén đầu mút theo các lô đã xử lý",
    "Tìm cầu trong đồ thị nén của lô",
    "Gộp tất cả cạnh lô hiện tại",
  ],
  [weightedNet, weightedTie, "3;1 2 1;1 2 1;2 3 2;1 3 4"],
  (g, step, view) => {
    if (!mst(g).connected) throw Error("Đồ thị phải liên thông.");
    const dsu = groups(g.n),
      out = g.edges.map(() => "·");
    const weights = [...new Set(g.edges.map((e) => e.w))].sort((a, b) => a - b);
    for (const weight of weights) {
      const batch = g.edges.filter((e) => e.w === weight);
      const compressed = batch.map((e) => ({
        ...e,
        from: dsu.find(e.from),
        to: dsu.find(e.to),
      }));
      step(0, `Cùng xét ${batch.length} cạnh có trọng số ${weight}.`, {
        values: dsu.marks(),
        graph: { ...view, activeEdges: batch.map((e) => e.id) },
      });
      const adj: Arc[][] = seq(g.n).map(() => []);
      for (const edge of compressed) {
        if (edge.from === edge.to) continue;
        adj[edge.from].push(edge);
        adj[edge.to].push({ ...edge, from: edge.to, to: edge.from });
      }
      const tin = seq(g.n).map(() => -1);
      const low = [...tin];
      const bridges = new Set<number>();
      let timer = 0;
      function visit(u: number, parentEdge: number) {
        tin[u] = low[u] = timer++;
        for (const e of adj[u]) {
          if (e.id === parentEdge) continue;
          if (tin[e.to] >= 0) {
            low[u] = Math.min(low[u], tin[e.to]);
            continue;
          }
          visit(e.to, e.id);
          low[u] = Math.min(low[u], low[e.to]);
          if (low[e.to] > tin[u]) bridges.add(e.id);
        }
      }
      for (const u of seq(g.n)) if (tin[u] < 0 && adj[u].length) visit(u, -1);
      for (const edge of compressed) {
        const { from, to, id } = edge;
        out[id] =
          from === to ? "Không" : bridges.has(id) ? "Bắt buộc" : "Có thể";
        step(1, `Cạnh ${id + 1}: ${out[id].toLowerCase()}.`, {
          values: [...out],
          active: [id],
          graph: { ...view, activeEdges: [id] },
        });
      }
      for (const e of batch) dsu.join(e.from, e.to);
      step(2, "Gộp xong toàn bộ lô bằng trọng số.", { values: dsu.marks() });
    }
    return out.map((state, i) => `${i + 1}: ${state}`).join("; ");
  },
);

const reverseEdges = lab(
  "icpc-xoa-canh-chay-nguoc-thoi-gian",
  "Xử lý truy vấn xóa cạnh theo thứ tự ngược bằng DSU",
  "Xây DSU từ trạng thái cuối rồi biến từng lần xóa thành phép thêm cạnh.",
  { args: "các chỉ số cạnh bị xóa theo thứ tự" },
  [
    "Gộp các cạnh còn lại ở trạng thái cuối",
    "Đi ngược, ghi đáp án trước khi thêm cạnh",
  ],
  [fork + "|1 3 6", "4;1 2;2 3;3 4;4 1|1 3", "2;1 2|1"],
  (g, step, view) => {
    const order = g.args.map((id) => id - 1);
    if (
      !order.length ||
      new Set(order).size !== order.length ||
      order.some((i) => i < 0 || i >= g.edges.length)
    )
      throw Error("Nhập các chỉ số cạnh hợp lệ, mỗi cạnh chỉ xóa một lần.");
    const current = new Set(
      g.edges.map((e) => e.id).filter((i) => !order.includes(i)),
    );
    const dsu = groups(g.n);
    let count = g.n;
    const add = (i: number) => {
      current.add(i);
      if (dsu.join(g.edges[i].from, g.edges[i].to)) count--;
    };
    for (const id of current) add(id);
    step(0, `Sau hết lượt xóa còn ${count} thành phần.`, {
      values: dsu.marks(),
      graph: { ...view, activeEdges: [...current] },
    });
    const ans: number[] = [];
    for (const i of [...order].reverse()) {
      ans.push(count);
      add(i);
      step(1, `Ghi ${ans.at(-1)} rồi thêm lại cạnh ${i + 1}.`, {
        values: dsu.marks(),
        graph: { ...view, activeEdges: [i] },
      });
    }
    return `Số thành phần sau từng lần xóa: ${ans.reverse().join(", ")}.`;
  },
);

function matching(
  n: number,
  arcs: Edge[],
  onMatch?: (pairs: number[], u: number) => void,
) {
  const right = seq(n).map(() => -1);
  function augment(u: number, seen: Set<number>): boolean {
    for (const { to: v } of arcs.filter((e) => e.from === u)) {
      if (seen.has(v)) continue;
      seen.add(v);
      if (right[v] < 0 || augment(right[v], seen)) {
        right[v] = u;
        return true;
      }
    }
    return false;
  }
  for (const u of seq(n)) if (augment(u, new Set())) onMatch?.(right, u);
  return right;
}

const pathCover = lab(
  "icpc-do-thi-dag-phu-duong-di",
  "Phủ các đỉnh của DAG bằng ít đường đi nhất",
  "Tách đầu và cuối đỉnh thành hai phía, ghép để nối các đường.",
  { directed: true },
  [
    "Kiểm tra DAG và tách bản sao mỗi đỉnh",
    "Tìm đường tăng ghép cặp",
    "Khôi phục đường từ các đỉnh không có cạnh vào được ghép",
  ],
  [dag, "4;1 2;2 3;3 4", "4"],
  (g, step, view) => {
    topo(g);
    step(0, "Cạnh u → v nối bản sao trái của u với bản sao phải của v.");
    const right = matching(g.n, g.edges, (pairs, u) =>
      step(1, `Tăng ghép từ bản sao trái ${u + 1}.`, {
        values: pairs.map((x) => (x < 0 ? null : x + 1)),
        graph: {
          ...view,
          activeEdges: g.edges
            .filter((e) => pairs[e.to] === e.from)
            .map((e) => e.id),
        },
      }),
    );
    const next = new Map(
      right.flatMap((u, v) => (u >= 0 ? [[u, v] as const] : [])),
    );
    const paths = right.flatMap((prev, start) => {
      if (prev >= 0) return [];
      const path = [start];
      while (next.has(path.at(-1)!)) path.push(next.get(path.at(-1)!)!);
      step(2, `Mở đường từ đỉnh ${start + 1}.`, {
        values: path.map((x) => x + 1),
        graph: { ...view, activeNodes: path },
      });
      return [names(path)];
    });
    return `${paths.length} đường: ${paths.join(" · ")}.`;
  },
);

const konig = lab(
  "icpc-phu-dinh-hai-phia-konig",
  "Tìm tập phủ đỉnh nhỏ nhất bằng định lý König",
  "Từ matching cực đại, duyệt đường xen kẽ để chọn tập phủ đỉnh tối thiểu.",
  { directed: true, args: "số đỉnh phía trái" },
  [
    "Tìm một ghép cặp cực đại",
    "Duyệt cạnh chưa ghép trái → phải, cạnh ghép phải → trái",
    "Chọn trái không thăm và phải đã thăm",
  ],
  ["6;1 4;1 5;2 4;2 6;3 4|3", "5;1 4;2 4;3 5|3", "4;1 3;2 4|2"],
  (g, step, view) => {
    const [split] = g.args;
    if (
      g.args.length !== 1 ||
      split < 1 ||
      split >= g.n ||
      g.edges.some((e) => e.from >= split || e.to < split)
    )
      throw Error(
        "Cạnh phải đi từ phía trái sang phía phải; | ghi số đỉnh trái.",
      );
    const right = matching(g.n, g.edges, (pairs, u) =>
      step(0, `Tăng ghép từ đỉnh ${u + 1}.`, {
        values: pairs.map((x) => (x < 0 ? null : x + 1)),
        graph: {
          ...view,
          activeEdges: g.edges
            .filter((e) => pairs[e.to] === e.from)
            .map((e) => e.id),
        },
      }),
    );
    const queue = seq(split).filter((u) => !right.includes(u));
    const seen = new Set(queue);
    for (const u of queue) {
      const neighbors =
        u < split
          ? g.adj[u].filter((e) => right[e.to] !== u).map((e) => e.to)
          : right[u] >= 0
            ? [right[u]]
            : [];
      for (const v of neighbors)
        if (!seen.has(v)) {
          seen.add(v);
          queue.push(v);
        }
      step(1, `Duyệt từ đỉnh ${u + 1} trong đồ thị xen kẽ.`, {
        graph: { ...view, activeNodes: [u], doneNodes: [...seen] },
      });
    }
    const cover = seq(g.n).filter((u) =>
      u < split ? !seen.has(u) : seen.has(u),
    );
    step(2, "Chọn tập phủ có số đỉnh bằng kích thước matching.", {
      values: cover.map((x) => x + 1),
      graph: { ...view, activeNodes: cover },
    });
    return `Tập phủ ${cover.length} đỉnh: ${cover.map((x) => x + 1).join(", ") || "∅"}.`;
  },
);

const dominator = lab(
  "icpc-dominator-dag-tu-lca",
  "Tìm đỉnh chi phối trên DAG bằng LCA (Dominator)",
  "Các tiền nhiệm tới được quyết định cha trực tiếp trong cây dominator.",
  { directed: true, args: "đỉnh nguồn" },
  [
    "Lấy thứ tự tô pô và các đỉnh tới được",
    "Gộp LCA của các tiền nhiệm tới được",
    "Nối đỉnh vào cây dominator",
  ],
  [dag + "|1", "5;1 2;1 3;2 4;3 4;4 5|1", "5;2 3;3 4;1 4|2"],
  (g, step, view) => {
    const [s] = vertices(g, 1),
      order = topo(g);
    const visited = walk(g.adj, s);
    const parent = seq(g.n).map(() => -1),
      depth = [...parent];
    depth[s] = 0;
    step(0, `Nguồn ${s + 1} tới được ${visited.length} đỉnh.`, {
      values: order.map((u) => u + 1),
      graph: { ...view, doneNodes: visited },
    });
    for (const u of order) {
      if (u === s || !visited.includes(u)) continue;
      const preds = g.edges
        .filter((e) => e.to === u && depth[e.from] >= 0)
        .map((e) => e.from);
      let p = preds[0];
      for (const v of preds.slice(1)) {
        let a = p,
          b = v;
        while (depth[a] > depth[b]) a = parent[a];
        while (depth[b] > depth[a]) b = parent[b];
        while (a !== b) {
          a = parent[a];
          b = parent[b];
        }
        p = a;
        step(
          1,
          `Gộp nhánh của đỉnh ${v + 1}: tổ tiên chung hiện tại là ${p + 1}.`,
          { graph: { ...view, activeNodes: [u, v, p] } },
        );
      }
      parent[u] = p;
      depth[u] = depth[p] + 1;
      step(2, `Dominator trực tiếp của ${u + 1} là ${p + 1}.`, {
        values: parent.map((x) => (x < 0 ? null : x + 1)),
        active: [u],
      });
    }
    return parent
      .map(
        (p, u) => `${u + 1}: ${u === s ? "gốc" : p < 0 ? "không tới" : p + 1}`,
      )
      .join(" · ");
  },
);

const retrograde = lab(
  "icpc-ghong-thua-do-thi-co-chu-trinh",
  "Xác định trạng thái thắng, thua và hòa trên đồ thị",
  "Lan kết luận ngược từ các trạng thái hết nước đi.",
  { directed: true },
  [
    "Đưa trạng thái không có nước đi vào hàng đợi thua",
    "Có nước tới trạng thái thua thì thắng",
    "Mọi nước đều tới trạng thái thắng thì thua",
    "Giữ trạng thái chưa gán là hòa",
  ],
  ["6;1 2;2 3;3 2;3 4;5 6;6 5", "4;1 2;2 3;3 4", "3;1 2;2 3;3 1"],
  (g, step, view) => {
    const remaining = g.adj.map((a) => a.length);
    const queue = seq(g.n).filter((u) => remaining[u] === 0);
    const state: string[] = seq(g.n).map((u) =>
      queue.includes(u) ? "Thua" : "·",
    );
    step(0, "Đỉnh hết nước đi là trạng thái thua.", {
      values: [...state],
      active: [...queue],
    });
    for (const u of queue)
      for (const e of g.edges.filter((e) => e.to === u)) {
        const v = e.from;
        if (state[v] !== "·") continue;
        if (state[u] === "Thua") {
          state[v] = "Thắng";
          queue.push(v);
          step(1, `Đỉnh ${v + 1} có nước thắng qua ${u + 1}.`, {
            values: [...state],
            active: [v],
            graph: { ...view, activeEdges: [e.id] },
          });
        } else if (--remaining[v] === 0) {
          state[v] = "Thua";
          queue.push(v);
          step(
            2,
            `Mọi nước của ${v + 1} đều đưa đối thủ tới trạng thái thắng.`,
            { values: [...state], active: [v] },
          );
        }
      }
    const drawn = seq(g.n).filter((u) => state[u] === "·");
    for (const u of drawn) state[u] = "Hòa";
    step(3, "Các đỉnh chưa phân loại có thể kéo dài ván chơi.", {
      values: [...state],
      active: drawn,
    });
    return state.map((s, u) => `${u + 1}: ${s}`).join(" · ");
  },
);

const coloring = lab(
  "to-mau-do-thi-quay-lui",
  "Tô màu đồ thị bằng quay lui",
  "Tô từng đỉnh, kiểm xung đột và bỏ màu khi nhánh không hoàn thành được.",
  { args: "số màu, từ 1 đến 4" },
  [
    "Chọn đỉnh chưa tô",
    "Thử màu không trùng hàng xóm",
    "Hoàn tác lựa chọn khi quay lui",
  ],
  ["5;1 2;1 3;2 4;3 5;4 5|3", "3;1 2;2 3;3 1|2", "4;1 2;2 3;3 4;4 1|2"],
  (g, step, view) => {
    const [limit] = g.args;
    if (g.args.length !== 1 || limit < 1 || limit > 4 || g.n > 7)
      throw Error("Nhập tối đa 7 đỉnh và dùng từ 1 đến 4 màu.");
    if (g.edges.some((e) => e.from === e.to))
      return "Khuyên làm bài toán vô nghiệm.";
    const colors: (number | null)[] = seq(g.n).map(() => null);
    const order = seq(g.n).sort((a, b) => g.adj[b].length - g.adj[a].length);
    const record: Step = (line, detail, data) => {
      if (frames < 420) step(line, detail, data);
      frames++;
    };
    let frames = 0;
    function search(i: number): boolean {
      if (i === g.n) return true;
      const u = order[i];
      record(0, `Chọn đỉnh ${u + 1}.`, { values: [...colors], active: [u] });
      for (let c = 1; c <= limit; c++) {
        const conflict = g.adj[u].find((e) => colors[e.to] === c);
        if (conflict) {
          record(1, `Màu ${c} trùng hàng xóm ${conflict.to + 1}.`, {
            values: [...colors],
            active: [u],
            graph: { ...view, activeEdges: [conflict.id] },
          });
          continue;
        }
        colors[u] = c;
        record(1, `Gán màu ${c} cho đỉnh ${u + 1}.`, {
          values: [...colors],
          active: [u],
        });
        if (search(i + 1)) return true;
        colors[u] = null;
        record(2, `Bỏ màu của ${u + 1} để thử lựa chọn khác.`, {
          values: [...colors],
          active: [u],
        });
      }
      return false;
    }
    const solved = search(0);
    if (frames > 420)
      step(2, "Thu gọn các bước lặp cuối để giữ lượt chạy gọn.", {
        values: [...colors],
      });
    return solved
      ? `Màu theo thứ tự đỉnh: ${colors.join(", ")}.`
      : "Không thể tô với số màu đã cho.";
  },
);

const moTree = lab(
  "icpc-mo-tren-cay-doi-trang-thai",
  "Truy vấn đường đi trên cây bằng thuật toán Mo và Euler Tour",
  "Một đỉnh xuất hiện số lần lẻ trong cửa sổ Euler khi thuộc đường truy vấn.",
  { tree: true, args: "hai đầu đường đi" },
  [
    "Ghi mỗi đỉnh khi vào và khi rời cây con",
    "Tìm LCA và chọn khoảng Euler",
    "Đảo trạng thái mỗi lần đi qua một vị trí",
    "Thêm LCA nếu khoảng không chứa LCA",
  ],
  [fork + "|4 7", chain + "|2 5", star + "|1 4"],
  (g, step, view) => {
    let [a, b] = vertices(g, 2);
    const t = root(g);
    const enter: number[] = [],
      leave: number[] = [],
      tour: number[] = [];
    function dfs(u: number) {
      enter[u] = tour.length;
      tour.push(u);
      for (const v of t.children[u]) dfs(v);
      leave[u] = tour.length;
      tour.push(u);
    }
    dfs(0);
    if (enter[a] > enter[b]) [a, b] = [b, a];
    const p = lca(t, a, b),
      start = p === a ? enter[a] : leave[a],
      end = enter[b];
    const values = tour.map((u) => u + 1);
    step(0, "Dãy Euler có đúng hai lần xuất hiện cho mỗi đỉnh.", { values });
    step(
      1,
      `Chọn đoạn từ vị trí ${start + 1} đến ${end + 1}; LCA là ${p + 1}.`,
      { values, active: [start, end] },
    );
    const odd = new Set<number>();
    for (let i = start; i <= end; i++) {
      const u = tour[i];
      if (odd.has(u)) odd.delete(u);
      else odd.add(u);
      step(2, `Đảo tính chẵn lẻ của đỉnh ${u + 1}.`, {
        values,
        active: [i],
        graph: { ...view, activeNodes: [u], doneNodes: [...odd] },
      });
    }
    if (p !== a) {
      odd.add(p);
      step(3, `Thêm đỉnh LCA ${p + 1} nằm ngoài cửa sổ.`, {
        values: [...odd].map((u) => u + 1),
        graph: { ...view, activeNodes: [p] },
      });
    }
    return `Đỉnh thuộc đường: ${[...odd]
      .sort((a, b) => a - b)
      .map((u) => u + 1)
      .join(", ")}.`;
  },
);

const centroid = lab(
  "centroid-decomposition-truy-van-dinh-danh-dau-gan-nhat",
  "Tìm đỉnh đánh dấu gần nhất bằng phân rã trọng tâm",
  "Phân rã cây, cập nhật khoảng cách theo tổ tiên centroid rồi trả lời truy vấn.",
  { tree: true, args: "đỉnh hỏi rồi các đỉnh đánh dấu" },
  [
    "Chọn trọng tâm của từng mảnh cây",
    "Cập nhật best của tổ tiên centroid",
    "Tối thiểu hóa khoảng cách qua từng tổ tiên centroid",
  ],
  [fork + "|4 5 7", chain + "|5 1 3", star + "|4 4"],
  (g, step, view) => {
    const [query, ...marked] = vertices(g);
    if (query === undefined || !marked.length)
      throw Error("Cần một đỉnh hỏi và ít nhất một đỉnh đánh dấu.");
    const chains: number[][] = seq(g.n).map(() => []);
    function decompose(part: number[]) {
      if (!part.length) return;
      const keep = new Set(part);
      const adj = g.adj.map((arr) =>
        arr.filter((e) => keep.has(e.to) && keep.has(e.from)),
      );
      const c = part.find((u) =>
        adj[u].every((e) => walk(adj, e.to, u).length * 2 <= part.length),
      )!;
      for (const u of part) chains[u].push(c);
      step(0, `Đỉnh ${c + 1} là trọng tâm mảnh có ${part.length} đỉnh.`, {
        graph: { ...view, activeNodes: [c], doneNodes: part },
      });
      for (const { to: v } of adj[c]) decompose(walk(adj, v, c));
    }
    decompose(seq(g.n));
    const t = root(g);
    const dist = (a: number, b: number) =>
      t.depth[a] + t.depth[b] - 2 * t.depth[lca(t, a, b)];
    const best = seq(g.n).map(() => Infinity);
    for (const u of marked)
      for (const c of chains[u]) {
        best[c] = Math.min(best[c], dist(u, c));
        step(1, `Cập nhật best của ${c + 1} từ đỉnh đánh dấu ${u + 1}.`, {
          values: best.map(show),
          active: [c],
          graph: { ...view, activeNodes: [c, u] },
        });
      }
    let answer = Infinity;
    for (const c of chains[query]) {
      answer = Math.min(answer, dist(c, query) + best[c]);
      step(2, `Thử qua trọng tâm ${c + 1}; tốt nhất hiện là ${show(answer)}.`, {
        values: best.map(show),
        active: [c],
        graph: { ...view, activeNodes: [c, query] },
      });
    }
    return `Khoảng cách gần nhất là ${answer}.`;
  },
);

const stable: AdvancedLab = {
  slug: "ghep-cap-on-dinh-gale-shapley",
  lesson: "ghep-cap-on-dinh-gale-shapley",
  cheatsheet: "ghep-cap-on-dinh-gale-shapley",
  title: "Ghép cặp ổn định bằng thuật toán Gale–Shapley",
  summary:
    "Theo dõi bên nhận thay lựa chọn khi nhận được đề nghị ưa thích hơn.",
  category: "graph",
  inputLabel:
    "Dòng đầu n. Tiếp theo n dòng sở thích của bên A rồi n dòng của bên B (chỉ số 1 đến n).",
  examples: [
    {
      label: "Có đề nghị bị từ chối",
      input: "3;1 2 3;1 2 3;2 1 3;2 1 3;3 2 1;1 2 3",
    },
    { label: "Sở thích phân tán", input: "2;1 2;2 1;2 1;1 2" },
    { label: "Một cặp", input: "1;1;1" },
  ],
  code: [
    "Đưa mọi người bên A vào hàng đợi",
    "Người đầu hàng đề nghị lựa chọn tiếp theo",
    "B giữ người ưa thích hơn, đưa người bị từ chối trở lại hàng",
    "Trả kết quả ghép",
  ],
  run(input) {
    if (input.length > 1000) throw Error("Dữ liệu quá dài.");
    const [head, ...rows] = input.trim().split(/[;\n]+/);
    const n = Number(head);
    if (!/^\s*\d+\s*$/.test(head) || n < 1 || n > 5 || rows.length !== 2 * n)
      throw Error("Cần 1–5 cặp với đủ 2n dòng sở thích.");
    const prefs = rows.map((row) => {
      const cells = row.trim().split(/[ ,]+/),
        list = cells.map(Number);
      if (
        list.length !== n ||
        new Set(list).size !== n ||
        cells.some((x) => !/^[1-5]$/.test(x)) ||
        list.some((x) => x > n)
      )
        throw Error("Mỗi danh sách phải là một hoán vị từ 1 đến n.");
      return list.map((x) => x - 1);
    });
    const queue = seq(n),
      partner = seq(n).map(() => -1),
      next = seq(n).map(() => 0);
    const nodes = seq(2 * n).map((u) => ({
      label: (u < n ? "A" : "B") + ((u % n) + 1),
      x: u < n ? 20 : 80,
      y: 10 + (80 * (u % n)) / Math.max(n - 1, 1),
    }));
    const frame = (
      line: number,
      title: string,
      detail: string,
      active: number[] = [],
    ): AdvancedFrame => ({
      line,
      title,
      detail,
      values: partner.map((u) => (u < 0 ? null : "A" + (u + 1))),
      labels: seq(n).map((u) => "B" + (u + 1)),
      graph: {
        nodes,
        edges: partner.flatMap((u, v) =>
          u < 0 ? [] : [{ from: u, to: n + v }],
        ),
        activeNodes: active,
      },
    });
    const frames = [frame(0, "Bắt đầu", "Mọi người bên A chưa được ghép.")];
    for (const u of queue) {
      const v = prefs[u][next[u]++];
      const old = partner[v];
      frames.push(
        frame(1, "Gửi đề nghị", `A${u + 1} đề nghị B${v + 1}.`, [u, n + v]),
      );
      const rank = prefs[n + v];
      const accept = old < 0 || rank.indexOf(u) < rank.indexOf(old);
      if (accept) {
        partner[v] = u;
        if (old >= 0) queue.push(old);
      } else queue.push(u);
      frames.push(
        frame(
          2,
          accept ? "Giữ đề nghị" : "Từ chối",
          `B${v + 1} giữ A${partner[v] + 1}.`,
          [partner[v], n + v],
        ),
      );
    }
    frames.push({
      ...frame(3, "Ghép ổn định", "Mỗi bên đã có một người ghép."),
      output: partner.map((u, v) => `A${u + 1}–B${v + 1}`).join(", "),
    });
    return frames;
  },
};

const gridBfs: AdvancedLab = {
  slug: "bfs-duong-di-tren-luoi",
  lesson: "bfs-duong-di-tren-luoi",
  cheatsheet: "bfs-duong-di-tren-luoi",
  title: "BFS tìm đường đi ngắn nhất trên lưới",
  summary: "Các lớp hàng đợi lan qua ô trống và bỏ qua tường.",
  category: "graph",
  inputLabel:
    "Lưới tối đa 8×8. Dùng S cho nguồn, T cho đích, . cho ô trống và # cho tường.",
  examples: [
    { label: "Vòng qua tường", input: "S.#..\n..#..\n....T" },
    { label: "Có nhiều đường", input: "S..\n...\n..T" },
    { label: "Đích bị chặn", input: "S.#\n###\n#.T" },
  ],
  code: [
    "Đưa ô nguồn vào hàng đợi",
    "Lấy ô đầu hàng",
    "Xét bốn ô kề, ghi khoảng cách và cha",
    "Truy vết đường đi nếu có",
  ],
  run(input) {
    if (input.length > 120) throw Error("Dữ liệu quá dài.");
    const rows = input.trim().split(/\r?\n/),
      cols = rows[0].length;
    if (
      !cols ||
      rows.length > 8 ||
      cols > 8 ||
      rows.some((row) => row.length !== cols || /[^ST.#]/.test(row))
    )
      throw Error("Nhập lưới chữ nhật tối đa 8×8.");
    const cells = rows.join("").split(""),
      source = cells.indexOf("S"),
      target = cells.indexOf("T");
    if (
      source < 0 ||
      target < 0 ||
      source !== cells.lastIndexOf("S") ||
      target !== cells.lastIndexOf("T")
    )
      throw Error("Cần đúng một S và một T.");
    const d = cells.map(() => -1),
      parent = [...d],
      queue = [source];
    d[source] = 0;
    const snap = (
      line: number,
      title: string,
      detail: string,
      active: number[] = [],
    ): AdvancedFrame => ({
      line,
      title,
      detail,
      active,
      columns: cols,
      values: cells.map((c, i) => (c === "." ? (d[i] < 0 ? null : d[i]) : c)),
      done: d.flatMap((k, i) => (k >= 0 ? [i] : [])),
    });
    const frames = [
      snap(0, "Khởi tạo", "Khoảng cách ở nguồn bằng 0.", [source]),
    ];
    for (const u of queue) {
      frames.push(snap(1, "Xét ô đầu hàng", `Khoảng cách là ${d[u]}.`, [u]));
      if (u === target) break;
      const row = Math.floor(u / cols),
        col = u % cols;
      for (const [dr, dc] of [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ]) {
        const r = row + dr,
          c = col + dc,
          v = r * cols + c;
        if (
          r < 0 ||
          r >= rows.length ||
          c < 0 ||
          c >= cols ||
          cells[v] === "#" ||
          d[v] >= 0
        )
          continue;
        d[v] = d[u] + 1;
        parent[v] = u;
        queue.push(v);
        frames.push(
          snap(
            2,
            "Đưa ô mới vào hàng",
            `Ô (${r + 1}, ${c + 1}) cách nguồn ${d[v]} bước.`,
            [v],
          ),
        );
      }
    }
    const path: number[] = [];
    if (d[target] >= 0)
      for (let u = target; u >= 0; u = parent[u]) path.push(u);
    frames.push({
      ...snap(
        3,
        "Hoàn tất",
        path.length
          ? "Tô các ô trên một đường ngắn nhất."
          : "Không ghé được ô đích.",
        path,
      ),
      output: path.length
        ? `Đường ngắn nhất dài ${d[target]} bước.`
        : "Không có đường.",
    });
    return frames;
  },
};

export const treesExtraLabs: AdvancedLab[] = [
  heavyLight,
  virtualTree,
  tarjan,
  mapMerge,
  restore,
  dagShortest,
  shortestEdges,
  coupon,
  minimax,
  replacement,
  mandatory,
  reverseEdges,
  pathCover,
  konig,
  dominator,
  retrograde,
  coloring,
  moTree,
  centroid,
  stable,
  gridBfs,
];
