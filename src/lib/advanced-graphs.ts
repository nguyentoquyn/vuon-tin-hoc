import type { AdvancedFrame, AdvancedLab } from "./advanced-types";

type Edge = { from: number; to: number; weight: number; id: number };
type Graph = { size: number; start: number; edges: Edge[]; adj: Edge[][] };
type Options = {
  directed?: boolean;
  weighted?: boolean;
  min?: number;
  max?: number;
};
type Step = Omit<AdvancedFrame, "title" | "detail" | "line" | "graph"> & {
  nodes?: number[];
  edges?: number[];
  visited?: number[];
  reversed?: boolean;
};
type RecordStep = (
  line: number,
  title: string,
  detail: string,
  step?: Step,
) => void;

const vertex = (u: number) => String(u + 1);
const list = (nodes: number[]) =>
  nodes.length ? nodes.map(vertex).join(" → ") : "∅";
const distanceLabels = (dist: number[]) =>
  dist.map((d) => (Number.isFinite(d) ? d : "∞"));
const labels = (size: number) =>
  Array.from({ length: size }, (_, i) => vertex(i));

function parse(input: string, options: Options): Graph {
  if (input.length > 1500) throw Error("Dữ liệu quá dài.");
  const [header, ...rows] = input
    .trim()
    .split(/[;\n]+/)
    .map((row) => row.trim())
    .filter(Boolean);
  if (!header || rows.length > 25)
    throw Error("Nhập số đỉnh và tối đa 25 cạnh.");
  const ints = (row: string) =>
    row.split(/\s*,\s*|\s+/).map((token) => {
      if (!/^-?\d+$/.test(token)) throw Error("Mỗi giá trị phải là số nguyên.");
      return Number(token);
    });
  const [size, startLabel = 1, ...extra] = ints(header);
  if (
    extra.length ||
    size < 1 ||
    size > 8 ||
    startLabel < 1 ||
    startLabel > size
  )
    throw Error("Dòng đầu gồm số đỉnh (1–8), có thể thêm đỉnh xuất phát.");
  const adj: Edge[][] = Array.from({ length: size }, () => []);
  const edges = rows.map((row, id) => {
    const values = ints(row);
    if (values.length !== (options.weighted ? 3 : 2))
      throw Error(
        options.weighted
          ? "Mỗi cạnh cần hai đỉnh và trọng số."
          : "Mỗi cạnh chỉ gồm hai đỉnh.",
      );
    const [u, v, weight = 1] = values;
    if (u < 1 || v < 1 || u > size || v > size)
      throw Error(`Cạnh ${id + 1} cần hai đỉnh trong khoảng 1–${size}.`);
    if (
      options.weighted &&
      (weight < (options.min ?? -99) || weight > (options.max ?? 99))
    )
      throw Error(
        `Cạnh ${id + 1} cần trọng số từ ${options.min ?? -99} đến ${options.max ?? 99}.`,
      );
    const edge = { from: u - 1, to: v - 1, weight, id };
    adj[edge.from].push(edge);
    if (!options.directed)
      adj[edge.to].push({ ...edge, from: edge.to, to: edge.from });
    return edge;
  });
  return { size, start: startLabel - 1, edges, adj };
}

type Spec = Omit<
  AdvancedLab,
  "category" | "run" | "inputLabel" | "examples"
> & {
  options?: Options;
  presets: [string, string][];
  execute: (graph: Graph, add: RecordStep) => void;
};
function define({
  options = {},
  presets,
  execute,
  ...metadata
}: Spec): AdvancedLab {
  return {
    ...metadata,
    category: "graph",
    inputLabel: `Dòng đầu: số đỉnh và đỉnh xuất phát (tùy chọn). Mỗi dòng sau: ${options.weighted ? "u v trọng_số" : "u v"}. Cạnh ${options.directed ? "có hướng" : "vô hướng"}.`,
    examples: presets.map(([label, input]) => ({
      label,
      input: input.replaceAll(";", "\n"),
    })),
    run(input) {
      const graph = parse(input, options);
      const frames: AdvancedFrame[] = [];
      const nodes = labels(graph.size).map((label, i) => {
        const angle = (2 * Math.PI * i) / graph.size - Math.PI / 2;
        return {
          label,
          x: 50 + (graph.size > 1 ? 37 * Math.cos(angle) : 0),
          y: 50 + (graph.size > 1 ? 37 * Math.sin(angle) : 0),
        };
      });
      const edges = graph.edges.map((edge) => ({
        from: edge.from,
        to: edge.to,
        directed: options.directed,
        label: options.weighted ? String(edge.weight) : undefined,
      }));
      const reversedEdges = edges.map((edge) => ({
        ...edge,
        from: edge.to,
        to: edge.from,
      }));
      execute(
        graph,
        (
          line,
          title,
          detail,
          {
            nodes: activeNodes,
            edges: activeEdges,
            visited: doneNodes,
            reversed,
            ...state
          } = {},
        ) => {
          frames.push({
            line,
            title,
            detail,
            ...state,
            graph: {
              nodes,
              edges: reversed ? reversedEdges : edges,
              activeNodes: activeNodes?.slice(),
              activeEdges: activeEdges?.slice(),
              doneNodes: doneNodes?.slice(),
            },
            values: state.values?.slice(),
            active: state.active?.slice(),
            done: state.done?.slice(),
          });
        },
      );
      return frames;
    },
  };
}

const unweighted: [string, string][] = [
  ["Hai đường gặp nhau", "6 1;1 2;1 3;2 4;3 4;4 5;3 6"],
  ["Đỉnh cô lập", "6 1;1 2;2 3;4 5"],
  ["Chu trình", "5 2;1 2;2 3;3 1;3 4;4 5"],
];
const weighted: [string, string][] = [
  ["Đường vòng rẻ hơn", "5 1;1 2 8;1 3 2;3 2 1;2 4 2;3 4 9;4 5 1"],
  ["Có đỉnh không tới được", "5 1;1 2 3;1 3 5;2 3 1;4 5 2"],
  ["Nhiều đường bằng nhau", "4 1;1 2 2;1 3 2;2 4 2;3 4 2"],
];

function traversal(dfs: boolean): AdvancedLab {
  return define({
    slug: dfs ? "dfs" : "bfs",
    title: dfs ? "Duyệt đồ thị theo chiều sâu (DFS)" : "Duyệt đồ thị theo chiều rộng (BFS)",
    summary: dfs
      ? "Quan sát thứ tự vào đỉnh và quay lui qua ngăn xếp lời gọi."
      : "Dùng hàng đợi để lan theo từng lớp khoảng cách.",
    lesson: "duyet-do-thi-bfs-dfs",
    cheatsheet: "do-thi-bfs-dfs",
    presets: unweighted,
    code: dfs
      ? [
          "Thăm đỉnh nguồn và đặt lên ngăn xếp",
          "Xét cạnh kế tiếp của đỉnh trên đỉnh ngăn xếp",
          "Nếu đích mới: đánh dấu, đẩy lên ngăn xếp",
          "Hết cạnh: lấy đỉnh khỏi ngăn xếp",
          "Trả thứ tự thăm",
        ]
      : [
          "Đánh dấu nguồn, d[nguồn] = 0, đưa vào hàng đợi",
          "Lấy đỉnh đầu hàng đợi",
          "Xét từng cạnh đi từ đỉnh này",
          "Nếu đích mới: gán d[v] = d[u]+1, đưa vào cuối hàng",
          "Trả thứ tự lấy ra và khoảng cách",
        ],
    execute({ size, start, adj }, add) {
      const distance = Array<number>(size).fill(Infinity);
      const order: number[] = [];
      const pending = [start];
      const addMove = (
        line: number,
        title: string,
        detail: string,
        nodes: number[],
        edges: number[] = [],
      ) =>
        add(line, title, detail, {
          nodes,
          edges,
          visited: order,
          values: distanceLabels(distance),
          labels: labels(size),
          vars: { [dfs ? "Ngăn xếp" : "Hàng đợi"]: list(pending) },
        });
      distance[start] = 0;
      if (dfs) order.push(start);
      addMove(
        0,
        "Bắt đầu",
        `Đưa đỉnh ${vertex(start)} vào ${dfs ? "ngăn xếp" : "hàng đợi"}.`,
        [start],
      );
      if (dfs) {
        const next = Array<number>(size).fill(0);
        while (pending.length) {
          const u = pending.at(-1)!;
          const edge = adj[u][next[u]++];
          if (!edge) {
            pending.pop();
            addMove(3, "Quay lui", `Đã xét hết cạnh kề ${vertex(u)}.`, [u]);
          } else {
            const v = edge.to;
            addMove(
              1,
              "Xét cạnh",
              `${vertex(u)} → ${vertex(v)}.`,
              [u, v],
              [edge.id],
            );
            if (Number.isFinite(distance[v])) continue;
            pending.push(v);
            order.push(v);
            distance[v] = distance[u] + 1;
            addMove(
              2,
              "Đi sâu",
              `Độ sâu trong cây DFS của ${vertex(v)} là ${distance[v]}.`,
              [v],
              [edge.id],
            );
          }
        }
      } else {
        while (pending.length) {
          const u = pending.shift()!;
          order.push(u);
          addMove(1, "Mở rộng đỉnh", `Lấy ${vertex(u)} khỏi đầu hàng đợi.`, [
            u,
          ]);
          for (const edge of adj[u]) {
            const v = edge.to;
            addMove(
              2,
              "Xét cạnh",
              `${vertex(u)} → ${vertex(v)}.`,
              [u, v],
              [edge.id],
            );
            if (Number.isFinite(distance[v])) continue;
            distance[v] = distance[u] + 1;
            pending.push(v);
            addMove(
              3,
              "Khám phá lớp tiếp theo",
              `Đường ngắn nhất tới ${vertex(v)} có ${distance[v]} cạnh.`,
              [v],
              [edge.id],
            );
          }
        }
      }
      add(
        4,
        "Hoàn tất",
        dfs
          ? "Các giá trị là độ sâu trong cây DFS."
          : "∞ biểu thị đỉnh không tới được từ nguồn.",
        {
          visited: order,
          values: distanceLabels(distance),
          labels: labels(size),
          output: list(order),
        },
      );
    },
  });
}

const components = define({
  slug: "thanh-phan-lien-thong",
  title: "Tìm các thành phần liên thông",
  summary:
    "Duyệt mỗi vùng liên thông và gán chung một nhãn cho các đỉnh trong vùng.",
  lesson: "thanh-phan-lien-thong-do-thi",
  cheatsheet: "thanh-phan-lien-thong-do-thi",
  presets: [unweighted[1], unweighted[0], ["Toàn đỉnh cô lập", "5"]],
  code: [
    "Tìm đỉnh chưa được gán nhãn",
    "Mở thành phần mới và đưa đỉnh gốc vào hàng đợi",
    "Duyệt cạnh kề, gán nhãn cho các đỉnh mới",
    "Đếm số thành phần",
  ],
  execute({ size, adj }, add) {
    const comp = Array<number | null>(size).fill(null);
    let count = 0;
    const step = (
      line: number,
      title: string,
      detail: string,
      nodes: number[],
      edges?: number[],
    ) =>
      add(line, title, detail, {
        nodes,
        edges,
        labels: labels(size),
        values: comp,
        vars: { "Số thành phần": count },
      });
    step(0, "Chưa có nhãn", "Duyệt lần lượt các đỉnh theo số hiệu.", []);
    for (let u = 0; u < size; u++) {
      if (comp[u] !== null) continue;
      comp[u] = ++count;
      const queue = [u];
      step(
        1,
        "Mở thành phần mới",
        `Đỉnh ${vertex(u)} mở thành phần ${count}.`,
        [u],
      );
      for (let i = 0; i < queue.length; i++) {
        for (const edge of adj[queue[i]]) {
          if (comp[edge.to] !== null) continue;
          comp[edge.to] = count;
          queue.push(edge.to);
          step(
            2,
            "Mở rộng thành phần",
            `Gán nhãn ${count} cho đỉnh ${vertex(edge.to)}.`,
            [edge.from, edge.to],
            [edge.id],
          );
        }
      }
    }
    add(
      3,
      "Đã gán nhãn mọi đỉnh",
      "Hai đỉnh liên thông khi chúng có cùng nhãn.",
      { labels: labels(size), values: comp, output: `${count} thành phần` },
    );
  },
});

const bipartite = define({
  slug: "do-thi-hai-phan",
  title: "Kiểm tra đồ thị hai phía bằng cách tô màu",
  lesson: "do-thi-hai-phan",
  cheatsheet: "do-thi-hai-phan",
  summary: "Tô xen kẽ qua các cạnh và phát hiện cạnh có hai đầu cùng màu.",
  presets: [
    unweighted[0],
    unweighted[2],
    ["Chu trình chẵn", "4;1 2;2 3;3 4;4 1"],
  ],
  code: [
    "Mọi đỉnh chưa tô màu",
    "Tô màu A cho gốc vùng tiếp theo",
    "Tô màu đối lập khi gặp đỉnh mới",
    "Nếu hai đầu cùng màu: kết luận thất bại",
    "Tô xong mọi cạnh: đồ thị hai phần",
  ],
  execute({ size, adj }, add) {
    const colors = Array<string | null>(size).fill(null);
    const view = { labels: labels(size), values: colors };
    add(0, "Chưa tô màu", "Xử lý cả những vùng tách rời.", view);
    for (let root = 0; root < size; root++) {
      if (colors[root] !== null) continue;
      colors[root] = "A";
      const q = [root];
      add(1, "Mở vùng mới", `Tô A cho đỉnh ${vertex(root)}.`, {
        ...view,
        nodes: [root],
      });
      for (let i = 0; i < q.length; i++) {
        for (const { from, to, id } of adj[q[i]]) {
          const highlight = { ...view, nodes: [from, to], edges: [id] };
          if (colors[from] === colors[to]) {
            add(
              3,
              "Xung đột màu",
              `Cả hai đầu ${vertex(from)} và ${vertex(to)} mang màu ${colors[from]}.`,
              { ...highlight, output: "Không phải đồ thị hai phần" },
            );
            return;
          }
          if (colors[to] !== null) continue;
          colors[to] = colors[from] === "A" ? "B" : "A";
          q.push(to);
          add(
            2,
            "Tô màu đối lập",
            `Tô ${colors[to]} cho đỉnh ${vertex(to)}.`,
            highlight,
          );
        }
      }
    }
    add(4, "Tô thành công", "Mỗi cạnh nối hai đỉnh khác màu.", {
      ...view,
      output: "Đồ thị hai phần",
    });
  },
});

const topo = define({
  slug: "sap-xep-topo",
  title: "Sắp xếp topo bằng thuật toán Kahn",
  summary:
    "Mô phỏng thứ tự làm việc theo các công việc tiên quyết và phát hiện chu trình.",
  lesson: "sap-xep-to-po-do-thi",
  cheatsheet: "sap-xep-to-po-do-thi",
  options: { directed: true },
  presets: [
    ["Nhiều thứ tự hợp lệ", "6;1 3;2 3;3 4;3 5;4 6;5 6"],
    ["Có chu trình", "5;1 2;2 3;3 2;3 4"],
    ["Không có ràng buộc", "4"],
  ],
  code: [
    "Đếm bậc vào và xếp các đỉnh bậc vào 0",
    "Lấy một đỉnh từ hàng đợi, thêm vào thứ tự",
    "Giảm bậc vào của mọi đỉnh kế tiếp",
    "Đưa đỉnh vừa đạt bậc vào 0 vào hàng đợi",
    "So số đỉnh đã lấy với số đỉnh ban đầu",
  ],
  execute({ size, edges, adj }, add) {
    const degree = Array<number>(size).fill(0);
    for (const e of edges) degree[e.to]++;
    const q = degree.flatMap((d, u) => (d === 0 ? [u] : []));
    const order: number[] = [];
    const view = () => ({
      labels: labels(size),
      values: degree,
      visited: order,
      vars: { "Hàng đợi": list(q), "Thứ tự": list(order) },
    });
    add(
      0,
      "Bậc vào ban đầu",
      "Đỉnh có bậc vào 0 không còn điều kiện tiên quyết.",
      view(),
    );
    while (q.length) {
      const u = q.shift()!;
      order.push(u);
      add(1, "Thêm đỉnh vào thứ tự", `Xử lý đỉnh ${vertex(u)}.`, {
        ...view(),
        nodes: [u],
      });
      for (const e of adj[u]) {
        const frame = () => ({
          ...view(),
          nodes: [e.from, e.to],
          edges: [e.id],
        });
        degree[e.to]--;
        add(
          2,
          "Xóa một ràng buộc",
          `Bậc vào của ${vertex(e.to)} còn ${degree[e.to]}.`,
          frame(),
        );
        if (degree[e.to] === 0) {
          q.push(e.to);
          add(3, "Đã sẵn sàng", `Đưa ${vertex(e.to)} vào hàng đợi.`, frame());
        }
      }
    }
    add(4, "Kiểm tra số đỉnh", `Đã lấy ${order.length}/${size} đỉnh.`, {
      ...view(),
      output: order.length === size ? list(order) : "Có chu trình có hướng",
    });
  },
});

const shortestView = (dist: number[]) => ({
  labels: labels(dist.length),
  values: distanceLabels(dist),
});
const shortestOutput = (dist: number[]) => distanceLabels(dist).join(", ");

function shortestPath(zeroOne: boolean): AdvancedLab {
  return define({
    slug: zeroOne ? "0-1-bfs" : "dijkstra",
    title: zeroOne
      ? "0–1 BFS cho đồ thị có trọng số 0 hoặc 1"
      : "Dijkstra tìm đường đi ngắn nhất",
    summary: zeroOne
      ? "Cạnh 0 đi vào đầu deque, cạnh 1 đi vào cuối."
      : "Chốt đỉnh có khoảng cách nhỏ nhất rồi thử cải thiện các đỉnh kề.",
    lesson: zeroOne ? "duyet-do-thi-0-1-bfs" : "duong-di-ngan-nhat-dijkstra",
    cheatsheet: zeroOne
      ? "duyet-do-thi-0-1-bfs"
      : "duong-di-ngan-nhat-dijkstra",
    options: { directed: true, weighted: true, min: 0, max: zeroOne ? 1 : 99 },
    presets: zeroOne
      ? [
          ["Đi vòng miễn phí", "5;1 2 1;1 3 0;3 2 0;2 4 1;4 5 0"],
          ["Đỉnh không thể tới", "5;1 3 1;3 2 1;4 5 0"],
          ["Chỉ có cạnh 0", "4;1 2 0;2 3 0;3 1 0;3 4 0"],
        ]
      : weighted,
    code: [
      "Gán d[nguồn] = 0 và các khoảng cách còn lại bằng ∞",
      zeroOne
        ? "Lấy cặp ở đầu deque; bỏ bản ghi cũ"
        : "Chọn đỉnh chưa chốt có d nhỏ nhất",
      "Tính ứng viên d[u] + w(u, v)",
      zeroOne
        ? "Nếu tốt hơn: cập nhật d[v], đưa bản ghi vào đầu nếu w = 0, cuối nếu w = 1"
        : "Nếu tốt hơn: cập nhật d[v]",
      "Trả các khoảng cách",
    ],
    execute({ size, start, adj }, add) {
      const dist = Array<number>(size).fill(Infinity);
      const fixed = new Set<number>();
      const queue: { node: number; distance: number }[] = [
        { node: start, distance: 0 },
      ];
      const view = () => ({
        ...shortestView(dist),
        visited: [...fixed],
        vars: zeroOne
          ? {
              Deque:
                queue
                  .map(({ node, distance }) => `${vertex(node)}:${distance}`)
                  .join(" · ") || "∅",
            }
          : undefined,
      });
      dist[start] = 0;
      add(0, "Khoảng cách ban đầu", `Đỉnh nguồn là ${vertex(start)}.`, {
        ...view(),
        nodes: [start],
      });
      while (true) {
        let u: number;
        if (zeroOne) {
          const first = queue.shift();
          if (!first) break;
          u = first.node;
          if (first.distance !== dist[u]) {
            add(
              1,
              "Bỏ bản ghi cũ",
              `Deque ghi ${first.distance}, nhưng d[${vertex(u)}] hiện là ${dist[u]}.`,
              { ...view(), nodes: [u] },
            );
            continue;
          }
        } else {
          u = -1;
          for (let i = 0; i < size; i++)
            if (
              !fixed.has(i) &&
              Number.isFinite(dist[i]) &&
              (u === -1 || dist[i] < dist[u])
            )
              u = i;
          if (u === -1) break;
        }
        fixed.add(u);
        add(1, "Chốt khoảng cách", `d[${vertex(u)}] = ${dist[u]}.`, {
          ...view(),
          nodes: [u],
        });
        for (const e of adj[u]) {
          const candidate = dist[u] + e.weight;
          const state = () => ({
            ...view(),
            nodes: [e.from, e.to],
            edges: [e.id],
          });
          add(
            2,
            "Thử nới lỏng",
            `${dist[u]} + ${e.weight} = ${candidate}. Khoảng cách cũ: ${distanceLabels([dist[e.to]])[0]}.`,
            state(),
          );
          if (candidate >= dist[e.to]) continue;
          dist[e.to] = candidate;
          if (zeroOne) {
            const entry = { node: e.to, distance: candidate };
            if (e.weight === 0) queue.unshift(entry);
            else queue.push(entry);
          }
          add(
            3,
            "Cập nhật đường ngắn hơn",
            `d[${vertex(e.to)}] = ${candidate}.`,
            state(),
          );
        }
      }
      add(4, "Khoảng cách ngắn nhất", "∞ là đỉnh không tới được từ nguồn.", {
        ...view(),
        output: shortestOutput(dist),
      });
    },
  });
}

const bellmanFord = define({
  slug: "bellman-ford",
  title: "Bellman–Ford tìm đường đi ngắn nhất",
  summary:
    "Thử nới lỏng mọi cạnh qua từng lượt và kiểm tra chu trình âm đi được từ nguồn.",
  lesson: "bellman-ford-duong-di-am",
  cheatsheet: "bellman-ford-duong-di-am",
  options: { directed: true, weighted: true },
  presets: [
    ["Cạnh âm nhưng không có chu trình âm", "5;3 4 2;1 2 4;1 3 8;2 3 -3;4 5 1"],
    ["Chu trình âm đi được", "4;1 2 1;2 3 -4;3 2 2;3 4 1"],
    ["Chu trình âm ngoài vùng tới được", "5;1 2 3;3 4 -2;4 3 1"],
  ],
  code: [
    "Gán d[nguồn] = 0 và các khoảng cách còn lại bằng ∞",
    "Quét toàn bộ cạnh tối đa V − 1 lượt",
    "Nếu d[u] hữu hạn và d[u] + w < d[v]: cập nhật",
    "Dừng sớm nếu hết một lượt không đổi",
    "Quét thêm một lần để phát hiện chu trình âm",
    "Trả khoảng cách nếu không có chu trình âm đi được",
  ],
  execute({ size, start, edges }, add) {
    const dist = Array<number>(size).fill(Infinity);
    dist[start] = 0;
    add(
      0,
      "Khoảng cách ban đầu",
      `Đỉnh nguồn là ${vertex(start)}.`,
      shortestView(dist),
    );
    for (let pass = 1; pass < size; pass++) {
      let changed = false;
      add(
        1,
        `Lượt ${pass}`,
        "Đọc cạnh theo đúng thứ tự nhập.",
        shortestView(dist),
      );
      for (const e of edges) {
        const next = dist[e.from] + e.weight;
        const update = next < dist[e.to];
        if (update) {
          dist[e.to] = next;
          changed = true;
        }
        add(
          2,
          update ? "Cập nhật khoảng cách" : "Giữ nguyên",
          `${vertex(e.from)} → ${vertex(e.to)}, ứng viên ${distanceLabels([next])[0]}.`,
          {
            ...shortestView(dist),
            nodes: [e.from, e.to],
            edges: [e.id],
            vars: { Lượt: pass },
          },
        );
      }
      if (!changed) {
        add(
          3,
          "Ổn định",
          "Một lượt quét không còn cập nhật.",
          shortestView(dist),
        );
        break;
      }
    }
    const improvingEdge = edges.find(
      (e) => dist[e.from] + e.weight < dist[e.to],
    );
    if (improvingEdge) {
      const { from, to, id } = improvingEdge;
      add(
        4,
        "Phát hiện chu trình âm đi được",
        `Sau V − 1 lượt, cạnh ${vertex(from)} → ${vertex(to)} vẫn có thể làm giảm khoảng cách.`,
        {
          ...shortestView(dist),
          nodes: [from, to],
          edges: [id],
          output: "Có chu trình âm đi được từ nguồn",
        },
      );
      return;
    }
    add(
      4,
      "Đã kiểm tra lượt bổ sung",
      "Không cạnh nào làm giảm khoảng cách.",
      shortestView(dist),
    );
    add(5, "Hoàn tất", "∞ là đỉnh không tới được từ nguồn.", {
      ...shortestView(dist),
      output: shortestOutput(dist),
    });
  },
});

const floyd = define({
  slug: "floyd-warshall",
  title: "Floyd–Warshall tìm đường đi ngắn nhất giữa mọi cặp đỉnh",
  summary: "Cập nhật từng ô của ma trận khi mở thêm đỉnh trung gian.",
  lesson: "floyd-warshall-tat-ca-cap",
  cheatsheet: "floyd-warshall-tat-ca-cap",
  options: { directed: true, weighted: true },
  presets: [
    ["Qua đỉnh trung gian", weighted[0][1]],
    ["Cạnh âm không có chu trình âm", "4;1 2 3;2 3 -2;1 3 8;3 4 2"],
    ["Chu trình âm", "4;1 2 2;2 3 -4;3 1 1;3 4 1"],
  ],
  code: [
    "Dùng 0 trên đường chéo, ∞ nếu chưa có cạnh",
    "Với mỗi đỉnh k, cho phép dùng k làm trung gian",
    "Cập nhật d[i,j] = min(d[i,j], d[i,k] + d[k,j])",
    "Kiểm tra các ô đường chéo nhỏ hơn 0",
  ],
  execute({ size, edges }, add) {
    const dist = Array<number>(size * size).fill(Infinity);
    const cell = (i: number, j: number) => i * size + j;
    for (let i = 0; i < size; i++) dist[cell(i, i)] = 0;
    for (const { from, to, weight } of edges)
      dist[cell(from, to)] = Math.min(dist[cell(from, to)], weight);
    const cells = dist.map(
      (_, p) => `${vertex(Math.floor(p / size))} → ${vertex(p % size)}`,
    );
    const view = () => ({
      values: distanceLabels(dist),
      labels: cells,
      columns: size,
    });
    add(
      0,
      "Ma trận ban đầu",
      "Mỗi hàng biểu diễn đỉnh đi, mỗi cột biểu diễn đỉnh đến.",
      view(),
    );
    for (let k = 0; k < size; k++) {
      add(
        1,
        `Cho phép qua đỉnh ${vertex(k)}`,
        "Chỉ ghi từng ô thay đổi trong lượt này.",
        { ...view(), nodes: [k] },
      );
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          const dest = cell(i, j);
          const from = cell(i, k);
          const to = cell(k, j);
          const candidate = dist[from] + dist[to];
          if (candidate >= dist[dest]) continue;
          const prior = dist[dest];
          dist[dest] = candidate;
          add(
            2,
            "Đường đi ngắn hơn",
            `Ô ${cells[dest]} giảm từ ${distanceLabels([prior])[0]} xuống ${candidate} khi đi qua đỉnh ${vertex(k)}.`,
            {
              ...view(),
              nodes: [i, k, j],
              active: [from, to, dest],
              vars: { "Trung gian": vertex(k) },
            },
          );
        }
      }
    }
    const negative = labels(size).flatMap((_, i) =>
      dist[cell(i, i)] < 0 ? [i] : [],
    );
    add(
      3,
      "Kiểm tra đường chéo",
      negative.length
        ? "Các giá trị của cặp đi qua chu trình âm không phải khoảng cách ngắn nhất hữu hạn."
        : "Đường chéo không âm. Ô ∞ biểu thị cặp không có đường đi.",
      {
        ...view(),
        nodes: negative,
        active: negative.map((u) => cell(u, u)),
        output: negative.length
          ? "Có chu trình âm"
          : "Đã tính khoảng cách mọi cặp",
      },
    );
  },
});

const kruskal = define({
  slug: "kruskal",
  title: "Kruskal tìm cây khung nhỏ nhất",
  summary:
    "Xét cạnh nhẹ nhất trước, dùng hợp nhất tập hợp để tránh tạo chu trình.",
  lesson: "kruskal-cay-khung-nho-nhat",
  cheatsheet: "kruskal-cay-khung-nho-nhat",
  options: { weighted: true },
  presets: [
    ["Xét cạnh tạo chu trình", "5;1 2 1;1 3 2;2 3 2;2 4 6;3 4 4;4 5 5"],
    ["Rừng khung", "6;1 2 1;1 3 2;2 3 4;4 5 0"],
    ["Cạnh có trọng số âm", "4;1 2 -3;2 3 0;3 4 2;1 4 3"],
  ],
  code: [
    "Sắp xếp các cạnh theo trọng số, mỗi đỉnh là một tập riêng",
    "Tìm gốc đại diện của hai đầu cạnh",
    "Nếu cùng gốc: bỏ cạnh để tránh chu trình",
    "Nếu khác gốc: nhận cạnh và hợp nhất hai tập",
    "Trả cây khung hoặc rừng khung nhỏ nhất",
  ],
  execute({ size, edges }, add) {
    const ordered = [...edges].sort((a, b) => a.weight - b.weight);
    const parent = Array.from({ length: size }, (_, i) => i);
    const rank = Array<number>(size).fill(0);
    function root(u: number): number {
      if (parent[u] !== u) parent[u] = root(parent[u]);
      return parent[u];
    }
    let total = 0;
    const chosen: number[] = [];
    const view = () => ({
      values: parent.map((_, i) => vertex(root(i))),
      labels: labels(size),
      vars: { "Tổng trọng số": total, "Số cạnh nhận": chosen.length },
    });
    add(
      0,
      "Thứ tự xét cạnh",
      ordered
        .map((e) => `${vertex(e.from)}–${vertex(e.to)} (${e.weight})`)
        .join(" · ") || "Đồ thị không có cạnh.",
      view(),
    );
    for (const e of ordered) {
      let a = root(e.from);
      let b = root(e.to);
      const selection = { edges: [...chosen, e.id], nodes: [e.from, e.to] };
      add(
        1,
        "Tìm gốc hai đầu",
        `${vertex(e.from)} thuộc tập ${vertex(a)}, ${vertex(e.to)} thuộc tập ${vertex(b)}.`,
        { ...view(), ...selection },
      );
      if (a === b) {
        add(2, "Bỏ cạnh", "Hai đỉnh đã nối được qua các cạnh được chọn.", {
          ...view(),
          edges: [e.id],
          nodes: selection.nodes,
        });
      } else {
        if (rank[a] < rank[b]) [a, b] = [b, a];
        parent[b] = a;
        if (rank[a] === rank[b]) rank[a]++;
        chosen.push(e.id);
        total += e.weight;
        add(
          3,
          "Thêm cạnh vào khung",
          `Cộng ${e.weight}. Tổng mới là ${total}.`,
          { ...view(), ...selection },
        );
      }
    }
    const tree = chosen.length === size - 1;
    add(
      4,
      "Hoàn tất",
      tree
        ? "Đã nối tất cả đỉnh."
        : `Đồ thị có ${size - chosen.length} thành phần liên thông.`,
      {
        ...view(),
        edges: chosen,
        output: `${tree ? "Cây" : "Rừng"} khung, tổng trọng số ${total}`,
      },
    );
  },
});

const kosaraju = define({
  slug: "kosaraju",
  title: "Kosaraju tìm thành phần liên thông mạnh",
  summary:
    "Dùng hai lượt DFS, lượt sau trên đồ thị đảo cạnh theo thứ tự kết thúc giảm dần.",
  lesson: "thanh-phan-lien-thong-manh-kosaraju",
  cheatsheet: "thanh-phan-lien-thong-manh-kosaraju",
  options: { directed: true },
  presets: [
    ["Hai chu trình và một đỉnh lẻ", "6;1 2;2 3;3 1;3 4;4 5;5 4;5 6"],
    ["Đồ thị có hướng không chu trình", "4;1 2;1 3;2 4;3 4"],
    ["Mọi đỉnh cùng một thành phần", "4;1 2;2 3;3 4;4 1"],
  ],
  code: [
    "DFS trên đồ thị gốc từ mọi đỉnh chưa thăm",
    "Khi DFS hoàn tất ở u, thêm u vào danh sách kết thúc",
    "Đảo hướng toàn bộ cạnh",
    "Đọc danh sách kết thúc từ cuối về đầu",
    "DFS trên cạnh đảo để gán nhãn thành phần mới",
    "Trả số thành phần và nhãn từng đỉnh",
  ],
  execute({ size, adj, edges }, add) {
    const seen = new Set<number>();
    const order: number[] = [];
    const group = Array<number | null>(size).fill(null);
    const view = () => ({
      labels: labels(size),
      values: group,
      vars: { "Thứ tự kết thúc": list(order) },
    });
    function first(u: number) {
      seen.add(u);
      add(0, "Vào đỉnh ở lượt đầu", `Thăm đỉnh ${vertex(u)} trên đồ thị gốc.`, {
        ...view(),
        nodes: [u],
        visited: [...seen],
      });
      for (const e of adj[u]) if (!seen.has(e.to)) first(e.to);
      order.push(u);
      add(
        1,
        "Ghi thứ tự kết thúc",
        `DFS của đỉnh ${vertex(u)} đã duyệt hết cạnh kề.`,
        { ...view(), nodes: [u], visited: [...seen] },
      );
    }
    for (let u = 0; u < size; u++) if (!seen.has(u)) first(u);
    const reverse: Edge[][] = Array.from({ length: size }, () => []);
    for (const e of edges) reverse[e.to].push(e);
    add(2, "Đổi sang lượt đảo cạnh", "Mọi cạnh trên hình đã đổi chiều.", {
      ...view(),
      reversed: true,
    });
    let count = 0;
    function second(u: number, incoming?: Edge) {
      group[u] = count;
      add(
        4,
        "Gán nhãn thành phần",
        incoming
          ? `Theo hướng đảo ${vertex(incoming.to)} → ${vertex(u)} rồi gán nhãn ${count}.`
          : `Gán nhãn ${count} cho đỉnh gốc ${vertex(u)}.`,
        {
          ...view(),
          reversed: true,
          nodes: [u],
          edges: incoming ? [incoming.id] : undefined,
        },
      );
      for (const edge of reverse[u])
        if (group[edge.from] === null) second(edge.from, edge);
    }
    for (const u of order.slice().reverse()) {
      if (group[u] !== null) continue;
      count++;
      add(
        3,
        "Chọn đỉnh kết thúc muộn nhất chưa có nhãn",
        `Đỉnh ${vertex(u)} mở thành phần ${count}.`,
        { ...view(), reversed: true, nodes: [u] },
      );
      second(u);
    }
    add(
      5,
      "Hoàn tất hai lượt DFS",
      "Trong mỗi thành phần, mọi đỉnh đều đi được tới nhau.",
      {
        ...view(),
        reversed: true,
        output: `${count} thành phần liên thông mạnh`,
      },
    );
  },
});

function lowLink(bridges: boolean): AdvancedLab {
  return define({
    slug: bridges ? "cau-do-thi" : "diem-khop-do-thi",
    title: bridges ? "Tìm cạnh cầu với DFS và low-link" : "Tìm đỉnh khớp với DFS và low-link",
    summary: bridges
      ? "Tìm cạnh mà bỏ đi sẽ làm tăng số thành phần liên thông."
      : "Tìm đỉnh mà bỏ đi sẽ làm tăng số thành phần liên thông.",
    lesson: bridges
      ? "tim-cau-do-thi-vo-huong"
      : "tim-diem-khop-trong-do-thi-vo-huong",
    cheatsheet: bridges
      ? "tim-cau-do-thi-vo-huong"
      : "tim-diem-khop-trong-do-thi-vo-huong",
    presets: [
      ["Hai chu trình nối bằng một cạnh", "6;1 2;2 3;3 1;3 4;4 5;5 6;6 4"],
      ["Hai cạnh song song", "4;1 2;1 2;2 3;2 4"],
      ["Sao có gốc là điểm khớp", "5;1 2;1 3;1 4;1 5"],
    ],
    code: [
      "DFS: đặt tin[u] = low[u] = thời điểm vào",
      "Bỏ qua đúng cạnh cha; với cạnh gặp đỉnh đã thăm, dùng tin[v]",
      "Sau khi DFS con v, hạ low[u] theo low[v]",
      bridges
        ? "Nếu low[v] > tin[u], cạnh cây u–v là cầu"
        : "Nếu u không phải gốc và low[v] ≥ tin[u], u là điểm khớp",
      bridges
        ? "Trả danh sách cầu"
        : "Nếu u là gốc và có ít nhất hai con DFS, u là điểm khớp",
      "Trả danh sách điểm khớp",
    ],
    execute({ size, edges, adj }, add) {
      const tin = Array<number>(size).fill(0);
      const low = Array<number>(size).fill(0);
      const marked = new Set<number>();
      const cutEdges = new Set<number>();
      let clock = 0;
      const view = () => ({
        columns: size,
        labels: [
          ...labels(size).map((u) => `tin[${u}]`),
          ...labels(size).map((u) => `low[${u}]`),
        ],
        values: [...tin, ...low].map((x) => x || null),
        visited: [...marked],
      });
      function dfs(u: number, parentEdge = -1) {
        tin[u] = low[u] = ++clock;
        let children = 0;
        add(
          0,
          "Ghi thời điểm vào",
          `tin[${vertex(u)}] = low[${vertex(u)}] = ${clock}.`,
          { ...view(), nodes: [u] },
        );
        for (const { to: v, id } of adj[u]) {
          if (id === parentEdge) continue;
          if (tin[v]) {
            const previous = low[u];
            low[u] = Math.min(low[u], tin[v]);
            add(
              1,
              "Cạnh tới đỉnh đã thăm",
              `low[${vertex(u)}] = min(${previous}, ${tin[v]}) = ${low[u]}.`,
              { ...view(), nodes: [u, v], edges: [id] },
            );
            continue;
          }
          children++;
          dfs(v, id);
          const previous = low[u];
          low[u] = Math.min(low[u], low[v]);
          add(
            2,
            "Kết hợp giá trị của con",
            `low[${vertex(u)}] = min(${previous}, ${low[v]}) = ${low[u]}.`,
            { ...view(), nodes: [u, v], edges: [id] },
          );
          if (bridges && low[v] > tin[u]) {
            cutEdges.add(id);
            add(
              3,
              "Tìm thấy cầu",
              `low[${vertex(v)}] = ${low[v]} > tin[${vertex(u)}] = ${tin[u]}.`,
              { ...view(), nodes: [u, v], edges: [id] },
            );
          }
          if (!bridges && parentEdge !== -1 && low[v] >= tin[u]) {
            marked.add(u);
            add(
              3,
              "Tìm thấy điểm khớp",
              `low[${vertex(v)}] = ${low[v]} ≥ tin[${vertex(u)}] = ${tin[u]}.`,
              { ...view(), nodes: [u], edges: [id] },
            );
          }
        }
        if (!bridges && parentEdge === -1 && children >= 2) {
          marked.add(u);
          add(
            4,
            "Gốc là điểm khớp",
            `Gốc ${vertex(u)} có ${children} con trong cây DFS.`,
            { ...view(), nodes: [u] },
          );
        }
      }
      for (let u = 0; u < size; u++) if (!tin[u]) dfs(u);
      const bridgeList = [...cutEdges].map(
        (id) => `${vertex(edges[id].from)}–${vertex(edges[id].to)}`,
      );
      const nodeList = [...marked].sort((a, b) => a - b).map(vertex);
      add(
        bridges ? 4 : 5,
        "Hoàn tất",
        "Đã duyệt tất cả các thành phần liên thông.",
        {
          ...view(),
          edges: [...cutEdges],
          output: bridges
            ? `Cầu: ${bridgeList.join(", ") || "không có"}`
            : `Điểm khớp: ${nodeList.join(", ") || "không có"}`,
        },
      );
    },
  });
}

export const graphLabs = [
  traversal(false),
  traversal(true),
  components,
  bipartite,
  topo,
  shortestPath(false),
  shortestPath(true),
  bellmanFord,
  floyd,
  kruskal,
  kosaraju,
  lowLink(true),
  lowLink(false),
];
