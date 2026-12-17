import type { AdvancedFrame, AdvancedLab } from "./advanced-types.ts";

type Edge = { from: number; to: number; weight: number };
type Graph = { n: number; edges: Edge[]; adj: { to: number; id: number }[][] };
type Emit = (
  line: number,
  title: string,
  detail: string,
  state?: Partial<AdvancedFrame>,
) => void;
const names = (vertices: number[]) =>
  vertices.map((vertex) => vertex + 1).join(", ");
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function parse(raw: string, directed = false, weighted = false): Graph {
  const rows = raw
    .trim()
    .split(/\n/)
    .map((row) => row.trim())
    .filter(Boolean);
  if (!/^\d+$/.test(rows[0] ?? ""))
    throw new Error("Dòng đầu phải là số đỉnh.");
  const n = Number(rows.shift());
  if (n < 1 || n > 12 || rows.length > 30)
    throw new Error("Dùng 1–12 đỉnh và tối đa 30 cạnh.");
  const adj: Graph["adj"] = range(n).map(() => []);
  const edges = rows.map((row, id) => {
    if (!(weighted ? /^\d+\s+\d+\s+-?\d+$/ : /^\d+\s+\d+$/).test(row))
      throw new Error(
        weighted ? "Mỗi cạnh cần ba số u v w." : "Mỗi cạnh cần hai số u v.",
      );
    const [u, v, w = 1] = row.split(/\s+/).map(Number);
    if (u < 1 || u > n || v < 1 || v > n || Math.abs(w) > 99)
      throw new Error("Đỉnh ngoài phạm vi hoặc trọng số nằm ngoài −99 đến 99.");
    const from = u - 1,
      to = v - 1;
    adj[from].push({ to, id });
    if (!directed) adj[to].push({ to: from, id });
    return { from, to, weight: w };
  });
  return { n, edges, adj };
}

function diagram(
  graph: Graph,
  directed: boolean,
  weighted: boolean,
): NonNullable<AdvancedFrame["graph"]> {
  return {
    nodes: range(graph.n).map((index) => {
      const angle = (index / graph.n) * Math.PI * 2 - Math.PI / 2;
      return {
        label: String(index + 1),
        x: 50 + 43 * Math.cos(angle),
        y: 50 + 43 * Math.sin(angle),
      };
    }),
    edges: graph.edges.map(({ from, to, weight }) => ({
      from,
      to,
      directed,
      label: weighted ? String(weight) : undefined,
    })),
  };
}

function rootTree(graph: Graph, root = 0) {
  if (graph.edges.length !== graph.n - 1)
    throw new Error("Cây n đỉnh phải có n − 1 cạnh.");
  const parent = Array(graph.n).fill(-1) as number[];
  const depth = Array(graph.n).fill(0) as number[];
  const order = [root];
  const children: number[][] = range(graph.n).map(() => []);
  parent[root] = root;
  for (const u of order)
    for (const { to } of graph.adj[u]) {
      if (parent[to] !== -1) continue;
      parent[to] = u;
      depth[to] = depth[u] + 1;
      children[u].push(to);
      order.push(to);
    }
  if (order.length !== graph.n) throw new Error("Cây phải liên thông.");
  return { parent, depth, order, children };
}

function query(raw: string, n: number, count: number) {
  const values = raw.trim().split(/\s+/).map(Number);
  if (
    values.length !== count ||
    values.some((v) => !Number.isInteger(v) || v < 1 || v > n)
  )
    throw new Error(`Sau dấu | cần ${count} chỉ số đỉnh từ 1 đến ${n}.`);
  return values.map((v) => v - 1);
}

const fork = "7\n1 2\n1 3\n2 4\n2 5\n3 6\n6 7";
const chain = "5\n1 2\n2 3\n3 4\n4 5";
const star = "5\n1 2\n1 3\n1 4\n1 5";
const trees = [fork, chain, star];

function lab(
  slug: string,
  title: string,
  summary: string,
  code: string[],
  presets: string[],
  run: (
    g: Graph,
    extra: string,
    step: Emit,
    show: NonNullable<AdvancedFrame["graph"]>,
  ) => string,
  options: {
    directed?: boolean;
    weighted?: boolean;
    suffix?: string;
    labels?: string[];
  } = {},
): AdvancedLab {
  const {
    directed = false,
    weighted = false,
    suffix = "",
    labels = ["Ví dụ chính", "Trường hợp khác", "Trường hợp biên"],
  } = options;
  return {
    slug,
    title,
    summary,
    category: "graph",
    lesson: slug,
    cheatsheet: slug,
    code,
    inputLabel: `Dòng đầu ghi số đỉnh. Mỗi dòng tiếp theo ghi một cạnh ${weighted ? "u v w" : "u v"}.${suffix}`,
    examples: presets.map((input, index) => ({ label: labels[index], input })),
    run(raw) {
      const pieces = raw.split("|");
      if (pieces.length > (suffix ? 2 : 1))
        throw new Error("Dữ liệu có dấu | thừa.");
      const graph = parse(pieces[0], directed, weighted);
      const show = diagram(graph, directed, weighted);
      const frames: AdvancedFrame[] = [
        { line: 0, title: "Dữ liệu ban đầu", detail: summary, graph: show },
      ];
      const step: Emit = (line, title, detail, state = {}) => {
        if (frames.length >= 750)
          throw new Error(
            "Ví dụ sinh quá nhiều bước. Hãy giảm số đỉnh hoặc số cạnh.",
          );
        frames.push({ line, title, detail, graph: show, ...state });
      };
      const output = run(graph, pieces[1] ?? "", step, show);
      step(code.length - 1, "Hoàn tất", output, { output });
      return frames;
    },
  };
}

const treeTour = lab(
  "danh-so-thoi-gian-trong-cay-de-tinh-cay-con",
  "Biểu diễn cây con bằng một đoạn trong thứ tự DFS",
  "Tô các đỉnh theo thứ tự vào cây để nhìn thấy vì sao một cây con chiếm một đoạn liên tiếp.",
  [
    "Khởi tạo đồng hồ = 0",
    "Vào u: tin[u] = đồng hồ, tăng đồng hồ",
    "Duyệt từng con của u",
    "Ra u: tout[u] = đồng hồ",
    "Trả các đoạn [tin, tout)",
  ],
  trees,
  (g, _, step, show) => {
    const { children } = rootTree(g);
    const entry = Array(g.n).fill("·") as (string | number)[];
    const exit = [...entry];
    const order: number[] = [];
    function visit(u: number) {
      entry[u] = order.length;
      order.push(u);
      step(1, `Vào đỉnh ${u + 1}`, "Gán vị trí kế tiếp trong thứ tự DFS.", {
        values: [...entry],
        graph: { ...show, activeNodes: [u] },
      });
      for (const v of children[u]) {
        step(2, "Đi xuống cây con", `Duyệt từ ${u + 1} xuống ${v + 1}.`, {
          graph: { ...show, activeNodes: [u, v] },
        });
        visit(v);
      }
      exit[u] = order.length;
      step(
        3,
        `Ra đỉnh ${u + 1}`,
        `Cây con chiếm đoạn [${entry[u]}, ${exit[u]}).`,
        { values: [...exit], graph: { ...show, activeNodes: [u] } },
      );
    }
    visit(0);
    return entry
      .map((value, i) => `${i + 1}: [${value}, ${exit[i]})`)
      .join(" · ");
  },
);

const diameter = lab(
  "tim-duong-kinh-cay-hai-luot-bfs",
  "Tìm đường kính cây bằng hai lượt BFS",
  "Tìm một đầu mút bằng BFS rồi đo khoảng cách lớn nhất từ đầu mút đó.",
  [
    "Kiểm tra đồ thị là cây",
    "BFS từ đỉnh 1 để tìm đầu mút a",
    "BFS từ a để tìm đầu mút b",
    "Trả khoảng cách từ a đến b",
  ],
  trees,
  (g, _, step, show) => {
    rootTree(g);
    function bfs(source: number, line: number) {
      const distance = Array(g.n).fill(-1) as number[];
      const queue = [source];
      distance[source] = 0;
      let far = source;
      for (const u of queue) {
        if (distance[u] > distance[far]) far = u;
        for (const { to } of g.adj[u])
          if (distance[to] < 0) {
            distance[to] = distance[u] + 1;
            queue.push(to);
          }
        step(
          line,
          `Xét đỉnh ${u + 1}`,
          `Đầu mút xa nhất đã xét là ${far + 1}.`,
          {
            values: distance.map((v) => (v < 0 ? "·" : v)),
            graph: { ...show, activeNodes: [u, far] },
          },
        );
      }
      return { far, distance: distance[far] };
    }
    const { far: a } = bfs(0, 1);
    const { far: b, distance } = bfs(a, 2);
    return `Đường kính ${distance} cạnh, từ ${a + 1} đến ${b + 1}.`;
  },
);

const lcaQueries = [fork + "|4 7", chain + "|2 5", star + "|3 4"];
const eulerLca = lab(
  "icpc-cay-lca-rmq-euler",
  "Tìm tổ tiên chung gần nhất (LCA) bằng Euler Tour và RMQ",
  "So sánh độ sâu giữa hai lần xuất hiện đầu tiên để tìm tổ tiên chung gần nhất.",
  [
    "Kiểm tra cây và đọc u, v",
    "Ghi đỉnh khi vào và khi trở lại từ mỗi con",
    "Lấy đoạn giữa hai lần xuất hiện đầu tiên",
    "RMQ lấy đỉnh có độ sâu nhỏ nhất",
    "Trả LCA",
  ],
  lcaQueries,
  (g, extra, step, show) => {
    const [a, b] = query(extra, g.n, 2);
    const { children, depth } = rootTree(g);
    const tour: number[] = [];
    const first = Array(g.n).fill(-1) as number[];
    function record(u: number) {
      if (first[u] === -1) first[u] = tour.length;
      tour.push(u);
      step(
        1,
        "Mở rộng hành trình",
        `Ghi đỉnh ${u + 1} có độ sâu ${depth[u]}.`,
        {
          values: tour.map((v) => v + 1),
          active: [tour.length - 1],
          graph: { ...show, activeNodes: [u] },
        },
      );
    }
    function visit(u: number) {
      record(u);
      for (const v of children[u]) {
        visit(v);
        record(u);
      }
    }
    visit(0);
    const l = Math.min(first[a], first[b]),
      r = Math.max(first[a], first[b]);
    const cells = range(r - l + 1).map((i) => i + l);
    step(2, "Khoanh đoạn truy vấn", `Xét các vị trí từ ${l} đến ${r}.`, {
      values: tour.map((v) => v + 1),
      active: cells,
    });
    const table = [tour];
    for (let width = 2, k = 1; width <= tour.length; width *= 2, k++) {
      const previous = table[k - 1];
      const row = range(tour.length - width + 1).map((index) => {
        const x = previous[index],
          y = previous[index + width / 2];
        return depth[x] <= depth[y] ? x : y;
      });
      table.push(row);
      step(
        3,
        `Bảng thưa với đoạn dài ${width}`,
        "Ghép hai đoạn độ dài bằng nhau và giữ đỉnh nông hơn.",
        { values: row.map((v) => v + 1) },
      );
    }
    const k = Math.floor(Math.log2(r - l + 1));
    const x = table[k][l],
      y = table[k][r - 2 ** k + 1];
    const best = depth[x] <= depth[y] ? x : y;
    step(3, "Gộp hai đoạn phủ truy vấn", `Ứng viên là ${x + 1} và ${y + 1}.`, {
      graph: { ...show, activeNodes: [best] },
    });
    return `LCA(${a + 1}, ${b + 1}) = ${best + 1}.`;
  },
  { suffix: " Sau dấu | nhập hai đỉnh truy vấn." },
);

function lowest(a: number, b: number, rooted: ReturnType<typeof rootTree>) {
  const { parent, depth } = rooted;
  while (depth[a] > depth[b]) a = parent[a];
  while (depth[b] > depth[a]) b = parent[b];
  while (a !== b) {
    a = parent[a];
    b = parent[b];
  }
  return a;
}

const pathMembership = lab(
  "icpc-cay-moi-nhan-tu-lca",
  "Kiểm tra một đỉnh có nằm trên đường đi giữa hai đỉnh",
  "Dùng LCA tính ba khoảng cách. Đỉnh cần hỏi nằm trên đường khi hai đoạn qua đỉnh đó có tổng đúng bằng khoảng cách trực tiếp.",
  [
    "Cố định gốc tiền xử lý là đỉnh 1",
    "dist(a, b) = depth[a] + depth[b] − 2 × depth[LCA(a, b)]",
    "So sánh dist(u, x) + dist(x, v) với dist(u, v)",
    "Trả kết luận",
  ],
  [fork + "|4 7 3", chain + "|1 5 3", star + "|2 3 4"],
  (g, extra, step, show) => {
    const [u, v, x] = query(extra, g.n, 3);
    const rooted = rootTree(g);
    const [direct, first, second] = [
      [u, v],
      [u, x],
      [x, v],
    ].map(([a, b]) => {
      const ancestor = lowest(a, b, rooted);
      const distance =
        rooted.depth[a] + rooted.depth[b] - 2 * rooted.depth[ancestor];
      step(
        1,
        `Khoảng cách ${a + 1} → ${b + 1} là ${distance}`,
        `LCA là đỉnh ${ancestor + 1}.`,
        { graph: { ...show, activeNodes: [a, b, ancestor] } },
      );
      return distance;
    });
    const onPath = first + second === direct;
    step(
      2,
      "So sánh độ dài",
      `${first} + ${second} ${onPath ? "=" : ">"} ${direct}.`,
      {
        values: [direct, first + second],
        labels: ["Trực tiếp", "Qua đỉnh hỏi"],
        active: [0, 1],
      },
    );
    return `Đỉnh ${x + 1} ${onPath ? "nằm" : "không nằm"} trên đường từ ${u + 1} đến ${v + 1}.`;
  },
  { suffix: " Sau dấu | nhập u v x với x là đỉnh cần kiểm tra." },
);

const rerootSize = lab(
  "icpc-goc-dong-doi-cay-con",
  "Tính kích thước cây con khi đổi gốc",
  "Phân biệt trường hợp giữ nguyên, lấy toàn bộ cây và lấy phần bù của một nhánh.",
  [
    "Tính kích thước cây con theo gốc 1",
    "Nếu u = gốc mới thì lấy toàn bộ",
    "Nếu gốc mới ngoài cây con u thì giữ kích thước cũ",
    "Ngược lại bỏ nhánh con chứa gốc mới",
    "Trả kích thước",
  ],
  [fork + "|2 4", chain + "|4 2", star + "|4 4"],
  (g, extra, step, show) => {
    const [u, r] = query(extra, g.n, 2);
    const rooted = rootTree(g);
    const size = Array(g.n).fill(1) as number[];
    for (const x of [...rooted.order].reverse()) {
      if (x !== 0) size[rooted.parent[x]] += size[x];
      step(0, `Chốt kích thước của ${x + 1}`, `Cây con có ${size[x]} đỉnh.`, {
        values: [...size],
        active: [x],
      });
    }
    let answer: number;
    if (u === r) {
      answer = g.n;
      step(1, "Đỉnh hỏi cũng là gốc", "Cây con của gốc là toàn bộ cây.");
    } else if (lowest(u, r, rooted) !== u) {
      answer = size[u];
      step(2, "Gốc mới nằm ngoài", "Không có cạnh trong cây con đổi hướng.");
    } else {
      let child = r;
      while (rooted.parent[child] !== u) child = rooted.parent[child];
      answer = g.n - size[child];
      step(
        3,
        "Lấy phần bù",
        `Loại ${size[child]} đỉnh ở nhánh đi qua ${child + 1}.`,
        { graph: { ...show, activeNodes: [u, child, r] } },
      );
    }
    return `Kích thước cây con của ${u + 1} theo gốc ${r + 1} là ${answer}.`;
  },
  { suffix: " Sau dấu | nhập đỉnh cần hỏi và gốc mới." },
);

const pathCounts = lab(
  "icpc-cay-tong-canh-qua-duong",
  "Đếm số đường đi qua từng cạnh của cây",
  "Đánh dấu hai đầu và LCA, rồi cộng dồn từ lá lên để biết tải trên từng cạnh.",
  [
    "Khởi tạo hiệu của các đỉnh bằng 0",
    "Hiệu[u]++, hiệu[v]++, hiệu[LCA] −= 2",
    "Duyệt hậu thứ tự và cộng hiệu con vào cha",
    "Trả số đường đi qua mỗi cạnh",
  ],
  [fork + "|4 7 5 6 4 5", chain + "|1 5 2 4", star + "|2 3 2 3 4 4"],
  (g, extra, step) => {
    const tokens = extra.trim().split(/\s+/);
    if (tokens.length < 2 || tokens.length > 24 || tokens.length % 2)
      throw new Error("Nhập từ 1 đến 12 cặp đỉnh sau dấu |.");
    const queries = query(extra, g.n, tokens.length);
    const tree = rootTree(g);
    const count = Array(g.n).fill(0) as number[];
    for (let i = 0; i < queries.length; i += 2) {
      const [u, v] = queries.slice(i, i + 2),
        ancestor = lowest(u, v, tree);
      count[u]++;
      count[v]++;
      count[ancestor] -= 2;
      step(
        1,
        `Đánh dấu đường ${u + 1} → ${v + 1}`,
        `Cộng tại hai đầu và trừ 2 tại LCA ${ancestor + 1}.`,
        { values: [...count], active: [u, v, ancestor] },
      );
    }
    for (const u of tree.order.slice(1).reverse()) {
      const p = tree.parent[u];
      count[p] += count[u];
      step(2, `Chốt cạnh ${p + 1}–${u + 1}`, `Có ${count[u]} đường qua cạnh.`, {
        values: [...count],
        active: [u, p],
      });
    }
    return (
      g.edges
        .map(
          ({ from, to }) =>
            `${from + 1}–${to + 1}: ${count[tree.parent[to] === from ? to : from]}`,
        )
        .join(" · ") || "Không có cạnh."
    );
  },
  { suffix: " Sau dấu | nhập các cặp đỉnh của những đường cần đếm." },
);

const independent = lab(
  "icpc-cay-dp-chon-dinh-khong-ke",
  "Tập độc lập có tổng trọng số lớn nhất trên cây",
  "Tính hai trạng thái cho mỗi đỉnh để tối đa hóa tổng trọng số của những đỉnh không kề nhau.",
  [
    "Gốc cây tại đỉnh 1",
    "Lấy u: w[u] + tổng Không lấy[v]",
    "Bỏ u: tổng max(Lấy[v], Không lấy[v])",
    "Trả max của hai trạng thái tại gốc",
  ],
  [fork + "|5 3 4 2 2 6 1", chain + "|1 8 2 6 2", star + "|-1 -2 -3 -4 -5"],
  (g, extra, step, show) => {
    const weights = extra.trim().split(/\s+/).map(Number);
    if (
      !extra.trim() ||
      weights.length !== g.n ||
      weights.some((w) => !Number.isInteger(w) || Math.abs(w) > 99)
    )
      throw new Error(
        "Nhập đúng một trọng số nguyên từ −99 đến 99 cho mỗi đỉnh.",
      );
    const { order, children } = rootTree(g);
    const take = Array(g.n).fill(0) as number[];
    const skip = [...take];
    for (const u of [...order].reverse()) {
      take[u] =
        weights[u] + children[u].reduce((total, v) => total + skip[v], 0);
      const values = () => take.flatMap((v, i) => [v, skip[i]]);
      const labels = range(g.n).flatMap((v) => [`Lấy ${v + 1}`, `Bỏ ${v + 1}`]);
      step(1, `Lấy đỉnh ${u + 1}`, "Các con trực tiếp phải bỏ.", {
        values: values(),
        labels,
        columns: 2,
        active: [u * 2],
        graph: { ...show, activeNodes: [u] },
      });
      skip[u] = children[u].reduce(
        (total, v) => total + Math.max(take[v], skip[v]),
        0,
      );
      step(2, `Bỏ đỉnh ${u + 1}`, "Mỗi con chọn trạng thái có lợi hơn.", {
        values: values(),
        labels,
        columns: 2,
        active: [u * 2 + 1],
      });
    }
    return `Tổng trọng số lớn nhất là ${Math.max(take[0], skip[0])}.`;
  },
  { suffix: " Sau dấu | ghi trọng số các đỉnh theo thứ tự." },
);

const treeMatching = lab(
  "icpc-cay-dp-ghep-canh",
  "Ghép cặp có tổng trọng số lớn nhất trên cây",
  "Thử ghép đỉnh cha với đúng một con và đo phần lợi so với để cha tự do.",
  [
    "Gốc cây tại đỉnh 1",
    "Free[u] = tổng Best[v] của các con",
    "Thử gain(v) = Free[v] + w(u, v) − Best[v]",
    "Best[u] = Free[u] + max(0, các gain)",
    "Trả Best tại gốc",
  ],
  ["4\n1 2 5\n1 3 4\n2 4 6", "5\n1 2 3\n2 3 7\n3 4 7\n4 5 3", "1"],
  (g, _, step, show) => {
    const { order, children } = rootTree(g);
    const free = Array(g.n).fill(0) as number[];
    const best = [...free];
    const table = () => free.flatMap((v, i) => [v, best[i]]);
    for (const u of [...order].reverse()) {
      free[u] = children[u].reduce((total, v) => total + best[v], 0);
      step(
        1,
        `Giữ đỉnh ${u + 1} tự do`,
        `Tổng tốt nhất từ các con là ${free[u]}.`,
        { values: table(), columns: 2, active: [u * 2] },
      );
      let gain = 0;
      for (const v of children[u]) {
        const edge = g.adj[u].find((e) => e.to === v)!.id;
        const score = free[v] + g.edges[edge].weight - best[v];
        gain = Math.max(gain, score);
        step(2, `Thử ghép ${u + 1} và ${v + 1}`, `Chênh lệch là ${score}.`, {
          graph: { ...show, activeEdges: [edge] },
        });
      }
      best[u] = free[u] + gain;
      step(3, `Chốt Best[${u + 1}]`, `Giá trị tốt nhất là ${best[u]}.`, {
        values: table(),
        columns: 2,
        active: [u * 2 + 1],
      });
    }
    return `Tổng trọng số ghép lớn nhất là ${best[0]}.`;
  },
  { weighted: true },
);

const euler = lab(
  "duong-di-euler",
  "Hierholzer tìm đường đi Euler",
  "Dùng mỗi cạnh đúng một lần, dùng ngăn xếp để ghép các đoạn đường lúc quay lui.",
  [
    "Đếm đỉnh bậc lẻ và chọn đỉnh xuất phát",
    "Chọn cạnh chưa dùng và đẩy đỉnh đến lên ngăn xếp",
    "Hết cạnh tại đỉnh trên cùng: lấy đỉnh ra và ghi",
    "Đảo dãy đã ghi và kiểm tra đủ cạnh",
    "Trả đường đi Euler",
  ],
  ["5\n1 2\n2 3\n3 1\n1 4\n4 5", "4\n1 2\n2 3\n3 4\n4 1", "4\n1 2\n1 3\n1 4"],
  (g, _, step, show) => {
    const odd = range(g.n).filter((u) => g.adj[u].length % 2);
    if (odd.length !== 0 && odd.length !== 2) {
      step(0, "Không thể chọn hai đầu", `Có ${odd.length} đỉnh bậc lẻ.`, {
        graph: { ...show, activeNodes: odd },
      });
      return "Không có đường đi Euler.";
    }
    const used = new Set<number>();
    const path: number[] = [];
    const stack = [
      odd[0] ??
        Math.max(
          0,
          g.adj.findIndex((row) => row.length),
        ),
    ];
    while (stack.length) {
      const u = stack.at(-1)!;
      const edge = g.adj[u].find(({ id }) => !used.has(id));
      if (edge) {
        used.add(edge.id);
        stack.push(edge.to);
        step(
          1,
          `Đi từ ${u + 1} đến ${edge.to + 1}`,
          "Đánh dấu cạnh để không dùng lại.",
          {
            values: stack.map((v) => v + 1),
            graph: { ...show, activeEdges: [edge.id] },
          },
        );
      } else {
        path.push(stack.pop()!);
        step(
          2,
          `Đưa đỉnh ${u + 1} vào dãy đảo`,
          "Đỉnh trên cùng đã hết cạnh chưa dùng.",
          { values: path.map((v) => v + 1) },
        );
      }
    }
    if (used.size !== g.edges.length) {
      step(
        3,
        "Vẫn còn cạnh chưa đi qua",
        "Các cạnh thuộc nhiều thành phần liên thông.",
      );
      return "Không có đường đi Euler.";
    }
    path.reverse();
    step(3, "Đảo dãy đã ghi", "Dãy mới dùng đủ mỗi cạnh một lần.", {
      values: path.map((v) => v + 1),
    });
    return `Đường đi Euler: ${names(path)}.`;
  },
);

const hamilton = lab(
  "duong-di-hamilton-voi-bitmask",
  "Đường đi Hamilton bằng quy hoạch động bitmask",
  "Mỗi trạng thái lưu tập đỉnh đã qua và điểm cuối của đường đơn.",
  [
    "Đặt DP[1 << u][u] cho mỗi đường một đỉnh",
    "Từ (mask, u), thử cạnh đến v chưa dùng",
    "Đánh dấu DP[mask | (1 << v)][v] và lưu cha",
    "Truy ngược từ một trạng thái đủ đỉnh",
    "Trả đường Hamilton nếu có",
  ],
  [chain, "5\n1 2\n2 3\n3 4\n4 5\n5 1", star],
  (g, _, step, show) => {
    if (g.n > 8)
      throw new Error("Phòng thực hành Hamilton hỗ trợ tối đa 8 đỉnh.");
    const size = 1 << g.n;
    const dp = range(size).map(() => Array(g.n).fill(-2) as number[]);
    for (let u = 0; u < g.n; u++) dp[1 << u][u] = -1;
    for (let mask = 1; mask < size - 1; mask++) {
      let added = 0;
      const activeEdges = new Set<number>();
      for (let u = 0; u < g.n; u++)
        if (dp[mask][u] !== -2) {
          for (const { to: v, id } of g.adj[u])
            if (!(mask & (1 << v))) {
              const next = mask | (1 << v);
              if (dp[next][v] !== -2) continue;
              dp[next][v] = u;
              added++;
              activeEdges.add(id);
            }
        }
      if (added)
        step(
          2,
          `Mở rộng tập ${mask.toString(2).padStart(g.n, "0")}`,
          `Thêm ${added} trạng thái đường đơn mới.`,
          {
            values: dp[mask].map((v) => (v !== -2 ? "tới" : "·")),
            graph: {
              ...show,
              activeEdges: [...activeEdges],
              activeNodes: range(g.n).filter((u) => !!(mask & (1 << u))),
            },
          },
        );
    }
    let mask = size - 1;
    let u = dp[mask].findIndex((value) => value !== -2);
    if (u < 0) return "Không có đường đi Hamilton.";
    const path: number[] = [];
    while (u >= 0) {
      path.push(u);
      const previous = dp[mask][u];
      mask ^= 1 << u;
      u = previous;
    }
    path.reverse();
    step(
      3,
      "Dựng lại đường đi",
      "Theo các trạng thái cha để lấy thứ tự đỉnh.",
      { values: path.map((v) => v + 1) },
    );
    return `Đường đi Hamilton: ${names(path)}.`;
  },
);

const bipartiteMatching = lab(
  "hien-thuc-bipartite-matching",
  "Ghép cặp lớn nhất trên đồ thị hai phía",
  "Thử chuyển chủ hiện tại của một đỉnh phía phải sang lựa chọn khác để tăng số cặp.",
  [
    "Đặt mọi đỉnh phía phải chưa có cặp",
    "Từ trái u, thử phải v chưa xét trong lượt",
    "Ghép nếu v rảnh hoặc chuyển được chủ hiện tại",
    "Trả ghép cặp lớn nhất",
  ],
  ["6\n1 4\n1 5\n2 4\n2 6\n3 5|3", "5\n1 4\n2 4\n3 4|3", "4\n1 3\n2 4|2"],
  (g, extra, step, show) => {
    const split = query(extra, g.n, 1)[0] + 1;
    if (
      split >= g.n ||
      g.edges.some(({ from, to }) => from >= split || to < split)
    )
      throw new Error(
        "Mỗi cạnh phải viết từ đỉnh phía trái đến phía phải. Hai phía đều phải có đỉnh.",
      );
    const matched = Array(g.n).fill(-1) as number[];
    const values = () => matched.slice(split).map((v) => (v < 0 ? "·" : v + 1));
    function augment(u: number, seen: Set<number>) {
      for (const { to: v, id } of g.adj[u]) {
        if (seen.has(v)) continue;
        seen.add(v);
        step(
          1,
          `Thử cạnh ${u + 1} → ${v + 1}`,
          matched[v] < 0
            ? "Đỉnh phải còn trống."
            : `Đỉnh phải đang ghép với ${matched[v] + 1}.`,
          {
            values: values(),
            active: [v - split],
            graph: { ...show, activeEdges: [id] },
          },
        );
        if (matched[v] !== -1 && !augment(matched[v], seen)) continue;
        matched[v] = u;
        step(
          2,
          `Ghép ${u + 1} với ${v + 1}`,
          "Cập nhật cạnh trên đường tăng khi quay lui.",
          { values: values(), active: [v - split] },
        );
        return true;
      }
      return false;
    }
    for (let u = 0; u < split; u++) augment(u, new Set());
    const pairs = matched.flatMap((u, v) =>
      u === -1 ? [] : [`${u + 1}–${v + 1}`],
    );
    return `Số cặp lớn nhất là ${pairs.length}${pairs.length ? `: ${pairs.join(", ")}` : ""}.`;
  },
  {
    directed: true,
    suffix: " Sau dấu | nhập số đỉnh phía trái, đánh số từ 1.",
  },
);

const longDag = lab(
  "hsg11-dp-tren-do-thi-phu-thuoc",
  "Đường đi dài nhất trên đồ thị có hướng không chu trình (DAG)",
  "Duyệt theo thứ tự tô pô để tối ưu khoảng cách lớn nhất từ nguồn, kể cả khi có cạnh âm.",
  [
    "Tính thứ tự tô pô và đặt d[nguồn] = 0",
    "Xét u đã tới được theo thứ tự tô pô",
    "d[v] = max(d[v], d[u] + w(u, v))",
    "Trả bảng khoảng cách lớn nhất",
  ],
  [
    "4\n1 2 3\n1 3 2\n2 3 1\n2 4 4\n3 4 5|1",
    "4\n1 2 -4\n1 3 -2\n3 2 -1|1",
    "3\n2 3 6|2",
  ],
  (g, extra, step, show) => {
    const [source] = query(extra, g.n, 1);
    const degree = Array(g.n).fill(0) as number[];
    for (const { to } of g.edges) degree[to]++;
    const order = range(g.n).filter((u) => degree[u] === 0);
    for (const u of order)
      for (const { to } of g.adj[u]) if (--degree[to] === 0) order.push(to);
    if (order.length !== g.n)
      throw new Error("Đồ thị có chu trình nên không phải DAG.");
    const dist = Array(g.n).fill(-Infinity) as number[];
    const values = () => dist.map((v) => (v === -Infinity ? "−∞" : v));
    dist[source] = 0;
    step(0, "Thứ tự tô pô", names(order), { values: order.map((u) => u + 1) });
    for (const u of order) {
      if (dist[u] === -Infinity) continue;
      step(1, `Xét đỉnh ${u + 1}`, "Mọi tiền nhiệm đã được xử lý.", {
        values: values(),
        active: [u],
      });
      for (const { to, id } of g.adj[u]) {
        const candidate = dist[u] + g.edges[id].weight;
        dist[to] = Math.max(dist[to], candidate);
        step(
          2,
          `Thử đường qua ${u + 1} đến ${to + 1}`,
          `Ứng viên ${candidate}, giá trị giữ lại ${dist[to]}.`,
          {
            values: values(),
            active: [to],
            graph: { ...show, activeEdges: [id] },
          },
        );
      }
    }
    return values()
      .map((v, u) => `${u + 1}: ${v}`)
      .join(" · ");
  },
  { directed: true, weighted: true, suffix: " Sau dấu | nhập đỉnh nguồn." },
);

function flowLab(dinic: boolean) {
  return lab(
    dinic ? "icpc-luong-dinic" : "luong-cuc-dai-edmonds-karp",
    dinic ? "Dinic tìm luồng cực đại" : "Edmonds–Karp tìm luồng cực đại",
    dinic
      ? "Dựng đồ thị phân tầng và đẩy luồng chặn trước khi phân tầng lại."
      : "BFS trên mạng dư để tìm đường tăng ngắn nhất theo số cạnh.",
    [
      "Tạo cạnh thuận và cạnh ngược trong mạng dư",
      dinic
        ? "BFS gán tầng cho mạng dư"
        : "BFS tìm đường tăng từ nguồn đến đích",
      dinic
        ? "DFS theo tầng để đẩy luồng chặn"
        : "Tăng luồng theo sức chứa dư nhỏ nhất trên đường",
      "Trả tổng luồng",
    ],
    [
      "5\n1 2 4\n1 3 3\n2 4 3\n2 5 1\n3 4 3\n4 5 5|1 5",
      "4\n1 2 1\n1 3 1\n2 3 1\n2 4 1\n3 4 1|1 4",
      "3\n1 2 8|1 3",
    ],
    (g, extra, step, show) => {
      const [source, sink] = query(extra, g.n, 2);
      if (source === sink) throw new Error("Nguồn và đích phải khác nhau.");
      if (g.edges.some(({ weight, from, to }) => weight < 0 || from === to))
        throw new Error(
          "Sức chứa phải không âm và mỗi cạnh nối hai đỉnh khác nhau.",
        );
      type Arc = { from: number; to: number; cap: number; id: number };
      const arcs: Arc[] = [];
      const adj: number[][] = range(g.n).map(() => []);
      for (const { from, to, weight } of g.edges) {
        const id = arcs.length / 2;
        adj[from].push(arcs.length);
        adj[to].push(arcs.length + 1);
        arcs.push(
          { from, to, cap: weight, id },
          { from: to, to: from, cap: 0, id },
        );
      }
      let total = 0;
      function push(path: number[], amount: number) {
        for (const index of path) {
          arcs[index].cap -= amount;
          arcs[index ^ 1].cap += amount;
        }
        total += amount;
        step(
          2,
          `Tăng ${amount} đơn vị`,
          `Đường dư: ${names([source, ...path.map((i) => arcs[i].to)])}. Tổng luồng ${total}.`,
          {
            vars: { "Tổng luồng": total, "Mức tăng": amount },
            graph: {
              ...show,
              edges: arcs.map(({ from, to, cap }) => ({
                from,
                to,
                label: String(cap),
                directed: true,
              })),
              activeEdges: path,
            },
          },
        );
      }
      for (;;) {
        const levels = Array(g.n).fill(-1) as number[];
        const parent = [...levels];
        levels[source] = 0;
        const queue = [source];
        for (const u of queue)
          for (const i of adj[u]) {
            const { to, cap } = arcs[i];
            if (cap <= 0 || levels[to] >= 0) continue;
            levels[to] = levels[u] + 1;
            parent[to] = i;
            queue.push(to);
          }
        step(
          1,
          dinic ? "Phân tầng mạng dư" : "Tìm đường tăng bằng BFS",
          levels[sink] < 0
            ? "Đích không còn tới được."
            : `Đích ở tầng ${levels[sink]}.`,
          {
            values: levels.map((v) => (v < 0 ? "·" : v)),
            graph: { ...show, doneNodes: queue },
          },
        );
        if (levels[sink] < 0) break;
        if (!dinic) {
          const path: number[] = [];
          for (let v = sink; v !== source; v = arcs[parent[v]].from)
            path.push(parent[v]);
          path.reverse();
          push(path, Math.min(...path.map((i) => arcs[i].cap)));
          continue;
        }
        const cursor = Array(g.n).fill(0) as number[];
        function find(u: number, amount: number, path: number[]): boolean {
          if (u === sink) {
            push(path, amount);
            return true;
          }
          while (cursor[u] < adj[u].length) {
            const i = adj[u][cursor[u]],
              { to, cap } = arcs[i];
            if (
              cap > 0 &&
              levels[to] === levels[u] + 1 &&
              find(to, Math.min(amount, cap), [...path, i])
            )
              return true;
            cursor[u]++;
          }
          return false;
        }
        while (find(source, Infinity, [])) {
          /* Cạnh đã đầy sẽ được bỏ qua ở lượt tiếp. */
        }
      }
      return `Luồng cực đại từ ${source + 1} tới ${sink + 1} là ${total}.`;
    },
    {
      weighted: true,
      directed: true,
      suffix: " w là sức chứa. Sau dấu | nhập nguồn và đích.",
    },
  );
}

const directedCycle = lab(
  "phat-hien-chu-trinh-trong-do-thi",
  "Dùng DFS ba màu để phát hiện chu trình có hướng",
  "Theo dõi ngăn xếp DFS. Một cạnh quay tới đỉnh vẫn đang trên ngăn xếp chứng minh có chu trình.",
  [
    "Mọi đỉnh màu trắng",
    "Vào u: tô xám và đưa u lên ngăn xếp",
    "Xét cạnh u → v. Gặp màu xám thì dựng lại chu trình",
    "Ra u: tô đen và rút u khỏi ngăn xếp",
    "Trả chu trình nếu có",
  ],
  ["5\n1 2\n2 3\n3 4\n4 2\n4 5", "4\n1 2\n1 3\n2 4\n3 4", "3\n2 2"],
  (g, _, step, show) => {
    const color = Array(g.n).fill(0) as number[];
    const stack: number[] = [];
    let result: number[] | undefined;
    const snapshot = () => color.map((c) => ["Trắng", "Xám", "Đen"][c]);
    function dfs(u: number) {
      color[u] = 1;
      stack.push(u);
      step(1, `Vào đỉnh ${u + 1}`, "Đỉnh còn trên ngăn xếp DFS.", {
        values: snapshot(),
        active: [u],
      });
      for (const { to, id } of g.adj[u]) {
        step(
          2,
          `Xét cạnh ${u + 1} → ${to + 1}`,
          `Đỉnh đến đang màu ${snapshot()[to].toLowerCase()}.`,
          {
            values: snapshot(),
            active: [to],
            graph: { ...show, activeEdges: [id] },
          },
        );
        if (color[to] === 1) {
          result = [...stack.slice(stack.indexOf(to)), to];
          return;
        }
        if (color[to] === 0) dfs(to);
        if (result) return;
      }
      stack.pop();
      color[u] = 2;
      step(3, `Ra đỉnh ${u + 1}`, "Mọi cạnh ra đã được xét.", {
        values: snapshot(),
        active: [u],
      });
    }
    for (let u = 0; u < g.n && !result; u++) if (color[u] === 0) dfs(u);
    return result
      ? `Chu trình: ${result.map((u) => u + 1).join(" → ")}.`
      : "Không có chu trình có hướng.";
  },
  { directed: true },
);

const prufer: AdvancedLab = {
  slug: "icpc-cay-tu-ma-prufer",
  title: "Khôi phục cây từ mã Prüfer",
  summary: "Lấy lá có nhãn nhỏ nhất ở mỗi bước rồi nối hai lá còn lại.",
  category: "graph",
  lesson: "icpc-cay-tu-ma-prufer",
  cheatsheet: "icpc-cay-tu-ma-prufer",
  inputLabel:
    "Nhập n rồi đến đúng n − 2 nhãn của mã Prüfer, cách nhau bằng khoảng trắng.",
  examples: [
    { label: "Có nhãn lặp", input: "6 4 4 2 5" },
    { label: "Cây hình sao", input: "5 2 2 2" },
    { label: "Chỉ một cạnh", input: "2" },
  ],
  code: [
    "Bậc[u] = 1 + số lần u xuất hiện",
    "Lấy lá nhỏ nhất u rồi nối u với nhãn v kế tiếp",
    "Giảm bậc hai đầu, bậc v = 1 thì v trở thành lá",
    "Nối hai lá còn lại",
    "Trả cây",
  ],
  run(input) {
    if (!/^\d+(\s+\d+)*$/.test(input.trim()))
      throw new Error("Dữ liệu chỉ gồm các số nguyên dương.");
    const [n, ...sequence] = input.trim().split(/\s+/).map(Number);
    if (
      n < 2 ||
      n > 12 ||
      sequence.length !== n - 2 ||
      sequence.some((u) => u < 1 || u > n)
    )
      throw new Error("Với 2 ≤ n ≤ 12, nhập n − 2 nhãn trong khoảng 1 đến n.");
    const degree = Array(n).fill(1) as number[];
    const edges: Edge[] = [];
    for (const u of sequence) degree[u - 1]++;
    const frames: AdvancedFrame[] = [];
    function add(
      line: number,
      title: string,
      detail: string,
      active: number[] = [],
      output?: string,
    ) {
      frames.push({
        line,
        title,
        detail,
        values: [...degree],
        active,
        graph: diagram({ n, edges, adj: [] }, false, false),
        output,
      });
    }
    add(0, "Bậc ban đầu", "Mỗi đỉnh có bậc bằng số lần xuất hiện cộng một.");
    for (const label of sequence) {
      const u = degree.indexOf(1),
        v = label - 1;
      edges.push({ from: u, to: v, weight: 1 });
      add(
        1,
        `Nối ${u + 1} với ${v + 1}`,
        `Đỉnh ${u + 1} là lá nhỏ nhất đang có.`,
        [u, v],
      );
      degree[u]--;
      degree[v]--;
      add(
        2,
        "Cập nhật bậc còn lại",
        degree[v] === 1
          ? `Đỉnh ${v + 1} vừa trở thành lá.`
          : "Đầu kia còn xuất hiện trong mã.",
        [u, v],
      );
    }
    const [a, b] = range(n).filter((u) => degree[u] === 1);
    edges.push({ from: a, to: b, weight: 1 });
    add(3, "Nối hai lá cuối", `Nối ${a + 1} và ${b + 1} để hoàn tất cây.`, [
      a,
      b,
    ]);
    const result = edges
      .map(({ from, to }) => `${from + 1}–${to + 1}`)
      .join(", ");
    add(
      4,
      "Hoàn tất",
      "Các cạnh mô tả cây ứng với mã Prüfer đã nhập.",
      [],
      result,
    );
    return frames;
  },
};

export const graphMoreLabs: AdvancedLab[] = [
  treeTour,
  diameter,
  eulerLca,
  pathMembership,
  rerootSize,
  pathCounts,
  independent,
  treeMatching,
  euler,
  hamilton,
  bipartiteMatching,
  longDag,
  flowLab(false),
  flowLab(true),
  directedCycle,
  prufer,
];
