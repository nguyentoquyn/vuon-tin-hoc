import type { AdvancedFrame } from "../../lib/advanced-types";
import "./sequence-art.css";

type SceneProps = {
  slug: string;
  frame: AdvancedFrame;
  previous?: AdvancedFrame;
  compact: boolean;
};
type Cell = number | string | null;
type PlotProps = SceneProps & { values: Cell[] };

function short(value: Cell, limit = 6) {
  const text = String(value ?? "·");
  return text.length > limit ? text.slice(0, limit - 1) + "…" : text;
}

function status(frame: AdvancedFrame, index: number) {
  if (frame.active?.includes(index)) return "current";
  if (frame.done?.includes(index)) return "finished";
  return undefined;
}

function xy(x: number, y: number) {
  return { transform: `translate(${x}px,${y}px)` };
}

// Match repeated values by occurrence, so swapping two positions moves their marks.
function columnKey(values: Cell[], index: number) {
  const value = values[index];
  return `${value}-${values.slice(0, index).filter((item) => item === value).length}`;
}

function Columns({ frame, slug, values }: PlotProps) {
  const numbers = values.map(Number);
  const min = Math.min(0, ...numbers);
  const max = Math.max(0, ...numbers);
  const scale = 94 / (max - min || 1);
  const zero = 127 + min * scale;
  const width = Math.min(50, 334 / values.length);
  const x = (i: number) => 180 + (i - (values.length - 1) / 2) * width;
  const vars = frame.vars ?? {};
  const selected = frame.active ?? [];
  const counting = slug === "sap-xep-dem-tan-so" && !!frame.labels;
  const pivot = vars.pivot ?? vars.key;
  const merged = Number.isInteger(vars.left) && Number.isInteger(vars.right);
  return (
    <>
      <path d={`M11 ${zero} H349`} className="seq-base" />
      {pivot !== undefined && (
        <text x={180} y={13} className="seq-note">
          {vars.key !== undefined ? "Khóa" : "Chốt"} {pivot}
        </text>
      )}
      {values.map((value, i) => {
        const size = Math.max(3, Math.abs(numbers[i]) * scale);
        const top = numbers[i] >= 0 ? zero - size : zero;
        const label = counting ? frame.labels?.[i] : String(i);
        const shape = counting ? (
          <>
            {Array.from({ length: numbers[i] }, (_, j) => (
              <rect
                key={j}
                className="seq-chip"
                x={-width * 0.38}
                y={zero - (j + 1) * scale}
                width={width * 0.76}
                height={Math.max(1, scale - 2)}
                rx={3}
              />
            ))}
          </>
        ) : (
          <rect
            className="seq-chip"
            x={-width * 0.38}
            y={top}
            width={width * 0.76}
            height={size}
            rx={Math.min(width * 0.17, 6, size / 2)}
          />
        );
        return (
          <g
            key={counting ? i : columnKey(values, i)}
            style={xy(x(i), 0)}
            className="seq-moving"
            data-state={status(frame, i)}
          >
            {shape}
            <text
              y={numbers[i] < 0 ? top + size + 12 : top - 5}
              fontSize={Math.min(14, (width * 1.45) / String(value).length)}
            >
              {value}
            </text>
            <text
              y={159}
              className="seq-note"
              style={{
                fontSize: Math.min(11, (width * 1.42) / (label?.length || 1)),
              }}
            >
              {label}
            </text>
          </g>
        );
      })}
      {selected.length === 2 && (
        <path
          className="seq-route"
          d={`M${x(selected[0])} 166 v4 H${x(selected[1])} v-4`}
        />
      )}
      {merged && (
        <path
          className="seq-route"
          d={`M${x(+vars.left)} 166 v4 H${x(+vars.right - 1)} v-4`}
        />
      )}
    </>
  );
}

function Buckets({ frame, values }: PlotProps) {
  const groups = values.map((value) =>
    value ? String(value).split(", ") : [],
  );
  const stride = 336 / values.length;
  const rows = Math.max(4, ...groups.map((group) => group.length));
  const height = 110 / rows;
  return (
    <>
      <text x={180} y={17} className="seq-note">
        {frame.vars?.place
          ? `Hàng ${frame.vars.place}`
          : `Chốt ${frame.vars?.pivot}`}
      </text>
      {groups.map((group, i) => (
        <g
          key={i}
          style={xy(12 + (i + 0.5) * stride, 0)}
          data-state={status(frame, i)}
        >
          <path
            d={`M${-stride * 0.46} 30 V145 h${stride * 0.92} V30`}
            className="seq-base"
          />
          {group.map((value, j) => (
            <g className="seq-drop" key={j}>
              <rect
                className="seq-chip"
                x={-stride * 0.4}
                y={142 - (j + 1) * height}
                width={stride * 0.8}
                height={height - 1}
                rx={3}
              />
              <text
                y={142 - (j + 0.48) * height}
                dominantBaseline="central"
                style={{ fontSize: Math.min(13, height * 0.76) }}
              >
                {value}
              </text>
            </g>
          ))}
          <text y={162}>{frame.labels?.[i]}</text>
        </g>
      ))}
    </>
  );
}

function BinaryTree({ frame, values }: PlotProps) {
  const levels = Math.floor(Math.log2(values.length)) + 1;
  const points = values.map((_, i) => {
    const depth = Math.floor(Math.log2(i + 1));
    const count = 2 ** depth;
    return {
      x: 10 + (340 * (i + 1 - count + 0.5)) / count,
      y: levels === 1 ? 90 : 22 + (132 * depth) / (levels - 1),
    };
  });
  const radius = Math.min(16, 143 / 2 ** (levels - 1));
  return (
    <>
      {points.map(({ x, y }, i) => {
        if (!i) return null;
        const parent = points[Math.floor((i - 1) / 2)];
        return (
          <path
            key={i}
            className={frame.active?.includes(i) ? "seq-route" : "seq-base"}
            d={`M${parent.x} ${parent.y} L${x} ${y}`}
          />
        );
      })}
      {points.map(({ x, y }, i) => (
        <g
          key={i}
          style={xy(x, y)}
          className="seq-moving"
          data-state={status(frame, i)}
        >
          <circle r={radius} className="seq-chip" />
          <text
            dominantBaseline="central"
            fontSize={Math.min(13, (2.5 * radius) / String(values[i]).length)}
          >
            {values[i]}
          </text>
        </g>
      ))}
    </>
  );
}

function Forest({ frame, values }: PlotProps) {
  const parents = values.map(Number);
  const depth = (node: number) => {
    let level = 0;
    while (parents[node] !== node && level < parents.length) {
      node = parents[node];
      level++;
    }
    return level;
  };
  const depths = parents.map((_, i) => depth(i));
  const maxDepth = Math.max(1, ...depths);
  const radius = Math.min(15, 140 / parents.length);
  const positions = depths.map((d, i) => ({
    x: 9 + (342 * (i + 0.5)) / parents.length,
    y: 36 + (112 * d) / maxDepth,
  }));
  return (
    <>
      {positions.map(({ x, y }, i) => {
        if (parents[i] === i) return null;
        const parent = positions[parents[i]];
        if (!parent) return null;
        return (
          <path
            className="seq-route"
            key={i + "-" + parents[i]}
            d={`M${x} ${y} Q${x} ${parent.y} ${parent.x} ${parent.y}`}
          />
        );
      })}
      {positions.map(({ x, y }, i) => (
        <g
          key={i}
          style={xy(x, y)}
          className="seq-moving"
          data-state={
            status(frame, i) ?? (depths[i] === 0 ? "finished" : undefined)
          }
        >
          <circle className="seq-chip" r={radius} />
          <text dominantBaseline="central" fontSize={Math.min(radius, 14)}>
            {i}
          </text>
        </g>
      ))}
    </>
  );
}

function Fenwick({ frame, values }: PlotProps) {
  const size = 336 / values.length;
  return (
    <>
      {values.map((value, index) => {
        const i = index + 1,
          low = i & -i;
        const start = 12 + size * (i - low);
        const y = 119 - 24 * Math.log2(low);
        return (
          <g key={i} data-state={status(frame, index)}>
            <path
              className="seq-base"
              strokeDasharray="3 4"
              d={`M${start + size * (low - 0.5)} ${y} V143`}
            />
            <rect
              x={start + 1}
              y={y - 11}
              width={size * low - 2}
              height={21}
              rx={5}
              className="seq-chip"
            />
            <text
              x={start + (size * low) / 2}
              y={y}
              dominantBaseline="central"
              fontSize={Math.min(
                13,
                (size * low * 1.45) / String(value).length,
              )}
            >
              {value}
            </text>
            <text className="seq-note" x={start + size * (low - 0.5)} y={158}>
              {i}
            </text>
          </g>
        );
      })}
    </>
  );
}

function Schedule({ values, frame, slug }: PlotProps) {
  const parallel = slug.endsWith("hai-may");
  const durations = values.map((v) => Number(String(v).match(/\d+/)?.[0] ?? 0));
  const total = parallel
    ? Math.max(...durations)
    : durations.reduce((sum, v) => sum + v, 0);
  const scale = 270 / Math.max(total, 1);
  return (
    <>
      {durations.map((duration, i) => {
        const before = parallel
          ? 0
          : durations.slice(0, i).reduce((sum, v) => sum + v, 0);
        const x = parallel ? 65 : 45 + before * scale;
        const y = parallel ? 46 + 60 * i : 66;
        const width = duration * scale;
        return (
          <g key={i} data-state={status(frame, i)}>
            {parallel && (
              <rect
                x={65}
                y={y}
                width={270}
                height={32}
                className="seq-track"
                rx={8}
              />
            )}
            <rect
              x={x}
              y={y}
              width={Math.max(2, width - 2)}
              height={32}
              rx={Math.min(7, width / 2)}
              className="seq-chip"
            />
            {(parallel || width > 16) && (
              <text
                x={parallel ? 35 : x + width / 2}
                y={parallel ? y + 21 : y - 9}
                fontSize={11}
              >
                {frame.labels?.[i]?.replace("Việc ", "V")}
              </text>
            )}
            {width > 22 && (
              <text x={x + width / 2} y={y + 21}>
                {duration}
              </text>
            )}
            {!parallel && (width > 28 || i === durations.length - 1) && (
              <text className="seq-note" x={x + width} y={117}>
                {before + duration}
              </text>
            )}
          </g>
        );
      })}
    </>
  );
}

function PrefixTree({ frame, values }: PlotProps) {
  const paths = values.map((value, index) =>
    index ? String(value).split(" · ")[0] : "",
  );
  const depths = paths.map((path) => Array.from(path).length);
  const maxDepth = Math.max(1, ...depths);
  // A parent sits halfway between its outermost leaves, including empty branches.
  const leaves = paths
    .filter(
      (p) =>
        !paths.some((other) => other.length > p.length && other.startsWith(p)),
    )
    .sort();
  const points = paths.map((path, index) => {
    const first = leaves.findIndex((leaf) => leaf.startsWith(path));
    const count = leaves.filter((leaf) => leaf.startsWith(path)).length;
    return {
      x: 24 + (312 * depths[index]) / maxDepth,
      y: 7 + ((first + count / 2) * 166) / leaves.length,
    };
  });
  const radius = Math.min(14, 74 / leaves.length);
  return (
    <>
      {points.map(({ x, y }, index) => {
        if (index === 0) return null;
        const parent =
          points[paths.indexOf(Array.from(paths[index]).slice(0, -1).join(""))];
        if (!parent) return null;
        const middle = (x + parent.x) / 2;
        return (
          <path
            key={index}
            className={frame.active?.includes(index) ? "seq-route" : "seq-base"}
            d={`M${parent.x} ${parent.y} C${middle} ${parent.y} ${middle} ${y} ${x} ${y}`}
          />
        );
      })}
      {points.map(({ x, y }, index) => (
        <g
          key={index}
          style={xy(x, y)}
          className="seq-moving"
          data-state={status(frame, index)}
        >
          <circle className="seq-chip" r={radius} />
          <text
            dominantBaseline="central"
            fontSize={Math.min(14, radius * 1.25)}
          >
            {Array.from(paths[index]).at(-1) ?? "∅"}
          </text>
        </g>
      ))}
    </>
  );
}

function RunningTotals({ frame, values, slug }: PlotProps) {
  const offset = slug.endsWith("kadane") ? (frame.columns ?? 0) : 0;
  const totals = values.slice(offset);
  const numeric = totals.filter(
    (item): item is number => typeof item === "number",
  );
  const min = Math.min(0, ...numeric),
    max = Math.max(0, ...numeric);
  const x = (i: number) => 22 + (i * 316) / Math.max(1, totals.length - 1);
  const y = (value: number) => 134 - ((value - min) * 94) / (max - min || 1);
  const points = numeric.map((value, i) => x(i) + "," + y(value)).join(" ");
  return (
    <>
      <path className="seq-base" d={`M12 ${y(0)} H348`} />
      <polyline points={points} className="seq-route" />
      {totals.map((value, i) => (
        <g key={i} data-state={status(frame, i + offset)}>
          <text x={x(i)} y={163} className="seq-note">
            {i}
          </text>
          {typeof value === "number" && (
            <g className="seq-drop">
              <circle cx={x(i)} cy={y(value)} r={5} className="seq-chip" />
              <text
                x={x(i)}
                y={y(value) - 11}
                fontSize={Math.min(
                  13,
                  490 / (totals.length * String(value).length),
                )}
              >
                {value}
              </text>
            </g>
          )}
        </g>
      ))}
    </>
  );
}

function TraceRows({ frame, previous, slug, values }: PlotProps) {
  const mask = slug.includes("mask");
  const pointer = slug === "tim-cap-co-tong-hai-con-tro";
  const sliding = slug === "cua-so-truot";
  const columnCount = frame.columns || Math.min(values.length, 8);
  const rows = Math.ceil(values.length / columnCount);
  const active = frame.active?.[0] ?? 0;
  const start = Math.max(
    0,
    Math.min(rows - 5, Math.floor(active / columnCount) - 2),
  );
  const stepY = Math.min(42, 150 / Math.min(5, rows));
  const stepX = Math.min(92, 338 / columnCount);
  const x = (i: number) =>
    180 + ((i % columnCount) - (columnCount - 1) / 2) * stepX;
  const y = (i: number) =>
    86 +
    (Math.floor(i / columnCount) - start - (Math.min(5, rows) - 1) / 2) * stepY;
  const enabled = values.flatMap((v, i) =>
    v === "Trong" ? [i % columnCount] : [],
  );
  const deque = frame.vars?.["Deque chỉ số"] ?? frame.vars?.["Ngăn xếp chỉ số"];
  const bits = values.map((v, i) => {
    const row = Math.floor(i / columnCount);
    if (row < start || row >= start + 5) return null;
    const mark =
      (mask && v === "1") ||
      (sliding && enabled.includes(i)) ||
      (pointer && (v === "L" || v === "R"));
    const label = frame.labels?.[i];
    const text =
      sliding && v === "Trong"
        ? "◆"
        : short(v, Math.max(2, Math.floor(stepX / 8)));
    const changed =
      previous?.values?.[i] !== undefined && previous.values[i] !== v;
    return (
      <g
        key={i}
        style={xy(x(i), y(i))}
        className="seq-moving"
        data-state={mark ? "current" : status(frame, i)}
      >
        {rows === 1 && label && (
          <text className="seq-note" y={-26}>
            {short(label, Math.max(2, Math.floor(stepX / 7)))}
          </text>
        )}
        <rect
          className="seq-chip"
          x={-stepX * 0.44}
          width={stepX * 0.88}
          y={-stepY * 0.4}
          height={stepY * 0.8}
          rx={mask ? 14 : 6}
        />
        <text
          className={changed ? "seq-drop" : ""}
          key={String(v)}
          dominantBaseline="central"
          fontSize={Math.min(15, (stepX * 1.4) / Math.max(1, text.length))}
        >
          {text}
        </text>
      </g>
    );
  });
  return (
    <>
      {bits}
      {deque !== undefined && (
        <text x={180} y={148} className="seq-note">
          {slug.includes("hang-doi") ? "Deque" : "Ngăn xếp"} ·{" "}
          {short(deque, 34)}
        </text>
      )}
      {pointer &&
        values.map((v, i) =>
          v === "L" || v === "R" ? (
            <path
              key={v}
              className="seq-route seq-moving"
              style={xy(x(i), y(i))}
              d="M0 19 v12 m-5 -5 l5 5 5 -5"
            />
          ) : null,
        )}
      {rows > 5 && (
        <text x={180} y={175} className="seq-note">
          Hàng {start + 1}–{start + 5} / {rows}
        </text>
      )}
    </>
  );
}

function Illustration(props: PlotProps) {
  const { slug, frame, values } = props;
  if (!values.length)
    return (
      <text x={180} y={94} fontSize={13}>
        {short(frame.output ?? frame.title, 38)}
      </text>
    );
  if (slug === "cau-truc-disjoint-set" || slug.startsWith("dsu-"))
    return <Forest {...props} />;
  if (slug.includes("fenwick")) return <Fenwick {...props} />;
  if (
    (slug === "heap-hang-doi-uu-tien" &&
      frame.output === undefined &&
      frame.title !== "Bắt đầu") ||
    (slug === "cay-doan-truy-van-khoang" && frame.labels?.[0]?.startsWith("["))
  )
    return <BinaryTree {...props} />;
  if (slug === "cay-tien-to-trie") return <PrefixTree {...props} />;
  if (
    slug === "day-con-tong-lon-nhat-kadane" ||
    slug === "tong-doan-bang-mang-tien-to"
  )
    return <RunningTotals {...props} />;
  if (
    slug === "hsg11-tham-lam-han-chot-som" ||
    slug === "hsg11-tham-lam-thoi-gian-xu-ly-ngan-truoc" ||
    slug === "hsg11-tham-lam-chia-viec-hai-may"
  )
    return <Schedule {...props} />;
  if (
    (slug === "quicksort-phan-hoach" || slug === "sap-xep-radix-lsd") &&
    frame.labels &&
    frame.line === 1
  )
    return <Buckets {...props} />;
  if (
    (slug.startsWith("sap-xep-") ||
      slug === "quicksort-phan-hoach" ||
      slug === "hsg11-xay-dung-hoan-vi-k-nghich-the" ||
      slug === "hsg11-tham-lam-balo-phan-so") &&
    values.every((v) => typeof v === "number")
  )
    return <Columns {...props} />;
  return <TraceRows {...props} />;
}

export default function SequenceArt(props: SceneProps) {
  const { frame, compact } = props;
  const values = frame.values ?? Object.values(frame.vars ?? {});
  return (
    <svg
      className="sequence-art"
      viewBox="0 0 360 180"
      data-compact={compact}
      role="img"
      aria-label={frame.title}
    >
      <Illustration {...props} values={values} />
    </svg>
  );
}
