import { useId } from "react";
import type { AdvancedFrame } from "../../lib/advanced-types";
import "./advanced.css";
import "./graph-art.css";

type Diagram = NonNullable<AdvancedFrame["graph"]>;
type Point = Diagram["nodes"][number];
type Props = {
  graph: Diagram;
  slug?: string;
  frame?: AdvancedFrame;
  previous?: AdvancedFrame;
  compact?: boolean;
};

const geometry =
  /giao-doan-thang|bao-loi|dien-tich-day-giay|pick-dem-diem|sap-goc-bang|khoang-cach-doan|diem-trong-da-giac/;
const tree =
  /cay-con|duong-kinh-cay|cay-lca|cay-moi-nhan|cay-tong-canh|cay-dp|heavy-light|cay-ao|tarjan-lca|mo-tren-cay|centroid-decomposition/;
const distances = /^(bfs|dijkstra|0-1-bfs|bellman-ford)$/;
const colors = [
  "#71d4fb",
  "#ffbd67",
  "#bb9dfa",
  "#79e6ae",
  "#ff91a0",
  "#e9df7a",
  "#80c6ac",
  "#eb9cde",
];

// Position each parent above its children. Use the input layout for forests or partial trees.
function treeLayout({ nodes, edges }: Diagram) {
  if (nodes.length < 2 || edges.length !== nodes.length - 1) return nodes;
  const neighbors = nodes.map(() => [] as number[]);
  for (const { from, to } of edges) {
    neighbors[from].push(to);
    neighbors[to].push(from);
  }
  const visited = new Set<number>();
  let leaves = 0,
    depth = 0;
  const layout = nodes.map((point) => ({ ...point }));
  function place(index: number, level: number) {
    visited.add(index);
    depth = Math.max(level, depth);
    const children = neighbors[index].filter((child) => !visited.has(child));
    const xs = children.map((child) => place(child, level + 1));
    const x: number = xs.length ? (xs[0] + xs[xs.length - 1]) / 2 : leaves++;
    layout[index].x = x;
    layout[index].y = level;
    return x;
  }
  place(0, 0);
  if (visited.size !== nodes.length) return nodes;
  return layout.map(({ x, y, label }) => ({
    label,
    x: leaves === 1 ? 50 : (100 * x) / (leaves - 1),
    y: (100 * y) / depth,
  }));
}

function edgeShape(
  a: Point,
  b: Point,
  radius: number,
  offset: number,
  directed: boolean,
) {
  const distance = Math.hypot(b.x - a.x, b.y - a.y);
  if (!distance) {
    const sign = a.y < 30 ? 1 : -1;
    const reach = sign * (radius + 11 + Math.abs(offset));
    return {
      d: `M${a.x - radius * 0.68} ${a.y + sign * radius * 0.7} c-12 ${reach} ${12 + radius * 1.36} ${reach} ${radius * 1.36} 0`,
      x: a.x,
      y: a.y + sign * radius * 0.7 + reach * 0.75,
    };
  }
  const ux = (b.x - a.x) / distance,
    uy = (b.y - a.y) / distance;
  const x = (a.x + b.x) / 2 - uy * offset * 2,
    y = (a.y + b.y) / 2 + ux * offset * 2;
  function trim(point: Point, amount: number) {
    const ratio = Math.min(0.8, amount / Math.hypot(x - point.x, y - point.y));
    return {
      x: point.x + (x - point.x) * ratio,
      y: point.y + (y - point.y) * ratio,
    };
  }
  const start = trim(a, radius),
    end = trim(b, radius + (directed ? 0.8 : 0));
  return {
    d: `M${start.x} ${start.y} Q${x} ${y} ${end.x} ${end.y}`,
    x: (start.x + end.x + 2 * x) / 4,
    y: (start.y + end.y + 2 * y) / 4,
  };
}

function GeometryGuides({ slug, nodes }: { slug: string; nodes: Point[] }) {
  if (slug.includes("khoang-cach-doan") && nodes.length >= 3) {
    const [a, b, p] = nodes;
    const dx = b.x - a.x,
      dy = b.y - a.y;
    const t = Math.min(
      1,
      Math.max(
        0,
        ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1),
      ),
    );
    return (
      <line
        className="ga-guide"
        x1={p.x}
        y1={p.y}
        x2={a.x + dx * t}
        y2={a.y + dy * t}
      />
    );
  }
  if (slug.includes("sap-goc"))
    return <path className="ga-axis" d="M0 50 H100 M50 0 V100" />;
  if (!/day-giay|pick-dem|diem-trong-da-giac/.test(slug)) return null;
  const polygon = nodes.slice(slug.includes("diem-trong") ? 1 : 0);
  return (
    <>
      <polygon
        className="ga-polygon"
        points={polygon.map((p) => `${p.x},${p.y}`).join(" ")}
      />
      {slug.endsWith("ban-tia") && (
        <path className="ga-guide" d={`M${nodes[0].x} ${nodes[0].y} H103`} />
      )}
    </>
  );
}

export default function Graph({
  graph,
  slug = "",
  frame,
  previous,
  compact = false,
}: Props) {
  const id = useId().replaceAll(":", "");
  const isGeometry = geometry.test(slug);
  const isTree = tree.test(slug);
  const isFlow = /luong|dinic/.test(slug);
  const isColoring =
    slug === "do-thi-hai-phan" || slug === "to-mau-do-thi-quay-lui";
  const nodes = isTree ? treeLayout(graph) : graph.nodes;
  const active = graph.activeNodes ?? (isColoring ? frame?.active : []) ?? [];
  const radius = isGeometry
    ? 1.65
    : isTree
      ? Math.min(6.3, 43 / Math.max(nodes.length - 1, 1))
      : 6.6;
  const links = graph.edges
    .map(({ from, to, directed, label }, index) => {
      const siblings = graph.edges.flatMap((edge, i) =>
        (edge.from === from && edge.to === to) ||
        (edge.from === to && edge.to === from)
          ? [i]
          : [],
      );
      const offset =
        (siblings.indexOf(index) - (siblings.length - 1) / 2) *
        8 *
        (from <= to ? 1 : -1);
      const shape = edgeShape(
        nodes[from],
        nodes[to],
        radius,
        offset,
        !!directed,
      );
      const selected = graph.activeEdges?.includes(index) ?? false;
      return { ...shape, from, to, index, directed, label, selected };
    })
    .sort((a, b) => Number(a.selected) - Number(b.selected));
  const describe = active
    .map((index) => nodes[index]?.label)
    .filter(Boolean)
    .join(", ");
  return (
    <svg
      className="advanced-graph graph-art"
      viewBox="-12 -12 124 124"
      role="img"
      data-mode={
        isGeometry ? "geometry" : isTree ? "tree" : isFlow ? "flow" : "network"
      }
      data-compact={compact}
      aria-label={`${isGeometry ? "Hình học" : isTree ? "Cây" : "Đồ thị"} · ${frame?.title ?? "Bước hiện tại"}${describe ? " · Đang xét " + describe : ""}`}
    >
      <defs>
        <marker
          id={id + "arrow"}
          markerWidth="4"
          markerHeight="4"
          refX="3.8"
          refY="2"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M0 0 4 2 0 4 .8 2Z" fill="context-stroke" />
        </marker>
        <pattern
          id={id + "grid"}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 10V0H10" className="ga-axis" />
        </pattern>
      </defs>
      {isGeometry && (
        <>
          <rect x="0" y="0" width="100" height="100" fill={`url(#${id}grid)`} />
          <GeometryGuides slug={slug} nodes={nodes} />
        </>
      )}
      {links.map(({ index, selected, d, from, to, directed, label }) => (
        <g key={index} className={selected ? "ga-link ga-current" : "ga-link"}>
          <title>
            {[nodes[from].label, directed ? "→" : "–", nodes[to].label, label]
              .join(" ")
              .trim()}
          </title>
          {selected && <path className="ga-glow" d={d} />}
          <path
            className="ga-path"
            d={d}
            markerEnd={directed ? `url(#${id}arrow)` : undefined}
          />
          {selected && <path className="ga-motion" d={d} pathLength="100" />}
        </g>
      ))}
      {links.map(({ index, label, x, y, selected }) =>
        label === undefined ? null : (
          <g
            key={index}
            className={selected ? "ga-weight ga-current" : "ga-weight"}
            transform={`translate(${x} ${y})`}
          >
            <rect
              width={label.length * 3.2 + 3.4}
              x={-(label.length * 3.2 + 3.4) / 2}
              height="7"
              y="-3.5"
              rx="2.1"
            />
            <text dy=".34em">{label}</text>
          </g>
        ),
      )}
      {nodes.map(({ x, y, label }, i) => {
        const current = active.includes(i),
          done = graph.doneNodes?.includes(i);
        const value = frame?.values?.[i];
        const tint =
          isColoring && value != null
            ? colors[value === "A" ? 0 : value === "B" ? 1 : Number(value) - 1]
            : undefined;
        const distance = distances.test(slug) && value != null && !compact;
        const changed = previous && previous.values?.[i] !== value;
        return (
          <g
            key={i}
            transform={`translate(${x} ${y})`}
            className="ga-node"
            data-state={current ? "current" : done ? "visited" : "idle"}
          >
            {current && <circle className="ga-wave" r={radius + 1.9} />}
            <circle
              className="ga-core"
              r={radius}
              style={tint ? { fill: tint } : undefined}
            />
            <text
              className="ga-name"
              style={tint ? { fill: "#101623" } : undefined}
              y={isGeometry ? (y < 15 ? 7 : -4) : 0}
              dy=".34em"
            >
              {label}
            </text>
            {distance && (
              <g
                key={String(value)}
                className={changed ? "ga-distance ga-updated" : "ga-distance"}
                transform={`translate(0 ${y < 50 ? -10.5 : 10.5})`}
              >
                <rect x="-7" y="-3.5" width="14" height="7" rx="2" />
                <text dy=".34em">{value}</text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
