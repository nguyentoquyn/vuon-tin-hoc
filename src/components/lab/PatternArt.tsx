import type { AdvancedFrame } from "../../lib/advanced-types";
import { advancedBySlug } from "../../lib/advanced";
import "./pattern-art.css";

type Props = {
  slug: string;
  frame: AdvancedFrame;
  previous?: AdvancedFrame;
  compact: boolean;
};
type Cell = string | number | null;

function label(value: Cell, max = 6) {
  if (value == null) return "·";
  const text = String(value);
  return text.length <= max ? text : text.slice(0, max - 1) + "…";
}

function status({ frame, previous }: Props, index: number) {
  const current = frame.values?.[index];
  if (frame.active?.includes(index)) return "active";
  if (current === "×" || current === "#" || current === "Cấm") return "blocked";
  if (current == null || current === "·") return "empty";
  if (
    previous?.values?.length === frame.values?.length &&
    previous?.values?.[index] !== current
  )
    return "updated";
  return "known";
}

function visibleStart(size: number, count: number, focus: number) {
  return Math.max(0, Math.min(size - count, focus - Math.floor(count / 2)));
}

function Matrix({ props, cells }: { props: Props; cells: Cell[] }) {
  const { slug, frame, compact } = props;
  const pascal = slug.includes("pascal");
  const sieve = slug.includes("sang-");
  const width =
    frame.columns || Math.min(10, Math.ceil(Math.sqrt(cells.length * 2)));
  const rows = Math.ceil(cells.length / width);
  const first = frame.active?.[0] ?? 0;
  const sources = new Set<number>();
  if (
    frame.active?.length &&
    frame.line >= 2 &&
    /dai-nhat-lcs|khoang-cach-chinh-sua/.test(slug)
  ) {
    if (frame.line === 2 || slug.includes("chinh-sua"))
      sources.add(first - width - 1);
    if (frame.line === 3) {
      sources.add(first - width);
      sources.add(first - 1);
    }
  }
  if (slug === "quy-hoach-dong-duong-di-luoi" && cells[first] !== "#") {
    if (first >= width) sources.add(first - width);
    if (first % width) sources.add(first - 1);
  }
  const colsShown = Math.min(width, compact ? 10 : 15);
  const rowsShown = Math.min(rows, compact ? 6 : 10);
  const left = visibleStart(width, colsShown, first % width);
  const top = visibleStart(rows, rowsShown, Math.floor(first / width));
  const dx = Math.min(49, 300 / colsShown),
    dy = Math.min(42, 142 / rowsShown);
  const x0 = 160 - ((colsShown - 1) * dx) / 2,
    y0 = 78 - ((rowsShown - 1) * dy) / 2;
  const centered = pascal && colsShown === width;
  return (
    <>
      {cells.map((v, index) => {
        const col = index % width,
          row = Math.floor(index / width);
        if (
          row < top ||
          row >= top + rowsShown ||
          col < left ||
          col >= left + colsShown ||
          (pascal && col > row)
        )
          return null;
        const x = centered
          ? 160 + (col - row / 2) * dx
          : x0 + (col - left) * dx;
        const y = y0 + (row - top) * dy;
        const marker =
          sources.has(index) && v !== "#" ? "source" : status(props, index);
        const text = label(v, Math.max(2, Math.floor(dx / 7)));
        const cutoff = v === "×" || v === "#" || v === "Cấm";
        return (
          <g key={index} data-state={marker} transform={`translate(${x} ${y})`}>
            {centered && row > top && (
              <>
                {col > 0 && (
                  <path
                    className="pattern-guide"
                    d={`M${-dx / 5} ${-dy * 0.4} l${-dx / 10} ${-dy * 0.2}`}
                  />
                )}
                {col < row && (
                  <path
                    className="pattern-guide"
                    d={`M${dx / 5} ${-dy * 0.4} l${dx / 10} ${-dy * 0.2}`}
                  />
                )}
              </>
            )}
            {sieve ? (
              <circle className="pattern-tile" r={Math.min(dx, dy) * 0.44} />
            ) : (
              <rect
                className="pattern-tile"
                x={-(dx - 3) / 2}
                y={-(dy - 3) / 2}
                width={dx - 3}
                height={dy - 3}
                rx={Math.min(6, dy / 4)}
              />
            )}
            <text
              className="pattern-value"
              dy=".34em"
              fontSize={Math.min(
                15,
                dy * 0.57,
                (dx - 6) / (text.length * 0.63),
              )}
            >
              {text}
            </text>
            {marker === "active" && !cutoff && (
              <path
                className="pattern-tick"
                d={`M${-dx * 0.2} ${dy * 0.4} h${dx * 0.4}`}
              />
            )}
          </g>
        );
      })}
    </>
  );
}

function Ring({ props, cells }: { props: Props; cells: Cell[] }) {
  const n = cells.length;
  const radius = Math.min(17, 148 / n);
  const active = props.frame.active?.[0];
  return (
    <>
      <ellipse className="pattern-guide" cx="160" cy="78" rx="118" ry="56" />
      {cells.map((cell, i) => {
        const angle = (i * 2 * Math.PI) / n - Math.PI / 2;
        const x = 160 + 118 * Math.cos(angle),
          y = 78 + 56 * Math.sin(angle);
        const state = status(props, i);
        return (
          <g key={i} data-state={state}>
            {state === "active" && (
              <path className="pattern-route" d={`M160 78 L${x} ${y}`} />
            )}
            <circle cx={x} cy={y} r={radius} className="pattern-tile" />
            <text
              className="pattern-value"
              x={x}
              y={y}
              dy=".34em"
              fontSize={Math.min(radius, 14)}
            >
              {label(cell, 3)}
            </text>
          </g>
        );
      })}
      <circle cx="160" cy="78" r="19" className="pattern-core" />
      <text className="pattern-value" x="160" y="83" fontSize="15">
        {active == null ? "↻" : label(cells[active], 4)}
      </text>
    </>
  );
}

function Tape({ props, cells }: { props: Props; cells: Cell[] }) {
  const { frame, slug } = props;
  const vars = frame.vars;
  const chars = Array.from(String(vars?.["chuỗi"] ?? ""));
  const focus = frame.active?.[0] ?? 0;
  const count = Math.min(12, cells.length);
  const left = visibleStart(cells.length, count, focus);
  const step = Math.min(49, 300 / count);
  const center = (i: number) => 160 + (i - left - (count - 1) / 2) * step;
  const inWindow = (i: number) => i >= left && i < left + count;
  const highlight = frame.active?.filter(inWindow) ?? [];
  const from = highlight[0],
    to = highlight[1];
  const z = slug.includes("z-array");
  const radius = slug.includes("manacher") ? Number(cells[focus]) : 0;
  const low = z ? Number(vars?.l) : focus - radius;
  const high = z ? Number(vars?.r) - 1 : focus + radius;
  const lo = Math.max(left, low),
    hi = Math.min(left + count - 1, high);
  return (
    <>
      {lo < hi && (
        <rect
          className="pattern-span"
          rx="7"
          x={center(lo) - step / 2}
          y="30"
          width={(hi - lo + 1) * step}
          height="88"
        />
      )}
      {from != null && to != null && (
        <path
          className="pattern-route"
          d={`M${center(from)} 55 Q${(center(from) + center(to)) / 2} -12 ${center(to)} 55`}
        />
      )}
      {cells.slice(left, left + count).map((v, j) => {
        const i = left + j;
        return (
          <g
            key={i}
            transform={`translate(${center(i)} 78)`}
            data-state={status(props, i)}
          >
            <text className="pattern-index" y="-30">
              {chars[i] ?? i}
            </text>
            <rect
              className="pattern-tile"
              rx="6"
              x={-(step - 3) / 2}
              y="-19"
              width={step - 3}
              height="38"
            />
            <text className="pattern-value" dy=".34em" fontSize="14">
              {label(v, 3)}
            </text>
            {highlight.includes(i) && (
              <path className="pattern-pointer" d="M0 22 l-6 9 h12 Z" />
            )}
          </g>
        );
      })}
      {vars && (
        <text x="160" y="136" className="pattern-index">
          {Object.entries(vars)
            .filter(([key]) => key !== "chuỗi")
            .map(([key, v]) => key + "=" + v)
            .join("   ")
            .slice(0, 40)}
        </text>
      )}
    </>
  );
}

function Histogram({ props, cells }: { props: Props; cells: Cell[] }) {
  const { frame, slug } = props;
  const stacks = /nim|doi-tien|dong-xu|grundy/.test(slug);
  const focus = frame.active?.[0] ?? 0;
  const count = Math.min(13, cells.length);
  const first = visibleStart(cells.length, count, focus);
  const step = Math.min(51, 296 / count);
  const x = (i: number) => 160 + (i - first - (count - 1) / 2) * step;
  const scale = Math.max(1, ...cells.map((v) => Math.abs(Number(v)) || 0));
  const links = frame.active?.slice(1) ?? [];
  if (slug.includes("fibonacci") && focus >= 2)
    links.push(focus - 1, focus - 2);
  if (typeof frame.vars?.parent === "number") links.push(frame.vars.parent);
  const barWidth = step * 0.7;
  return (
    <>
      <path className="pattern-guide" d="M10 119 H310" />
      {links
        .filter((i) => i !== focus && i >= first && i < first + count)
        .map((i, index) => (
          <path
            key={index}
            className="pattern-route"
            d={`M${x(i)} 33 Q${(x(i) + x(focus)) / 2} -12 ${x(focus)} 33`}
          />
        ))}
      {cells.slice(first, first + count).map((v, j) => {
        const i = first + j;
        const magnitude = Math.abs(Number(v)) || 0;
        const height = 6 + (54 * magnitude) / scale;
        const pieces =
          stacks &&
          magnitude > 0 &&
          magnitude <= 8 &&
          Number.isInteger(magnitude)
            ? magnitude
            : 1;
        return (
          <g
            key={i}
            transform={`translate(${x(i)} 118)`}
            data-state={status(props, i)}
          >
            {Array.from({ length: pieces }, (_, k) => (
              <rect
                key={k}
                className="pattern-tile pattern-bar"
                x={-barWidth / 2}
                y={(-(k + 1) * height) / pieces}
                width={barWidth}
                height={height / pieces - 1}
                rx={stacks ? 5 : 3}
              />
            ))}
            <text
              className="pattern-value pattern-caption"
              fontSize={Math.min(13, step / 2.3)}
              y={-height - 6}
            >
              {label(v, Math.max(2, Math.floor(step / 7)))}
            </text>
            <text className="pattern-index" y="18">
              {label(frame.labels?.[i] ?? i, Math.max(3, Math.floor(step / 6)))}
            </text>
          </g>
        );
      })}
    </>
  );
}

function Registers({ props, cells }: { props: Props; cells: Cell[] }) {
  const { previous, frame, slug } = props;
  const before = previous?.values;
  const paired = before?.length === cells.length;
  const euclid = slug === "ucln-euclid-vong-lap" && cells.length === 3;
  const count = cells.length;
  const pitch = Math.min(104, 304 / count);
  const size = Math.min(30, pitch * 0.39);
  return (
    <>
      {cells.map((v, i) => {
        const x = 160 + (i - (count - 1) / 2) * pitch;
        const y = paired ? 103 : 79;
        const text = label(v, 7);
        const changed = paired && before[i] !== v;
        const active = frame.active?.includes(i);
        const heading = euclid ? ["a", "b", "dư"][i] : frame.labels?.[i];
        return (
          <g
            key={i}
            transform={`translate(${x} ${y})`}
            data-state={status(props, i)}
          >
            {paired && (
              <>
                <text className="pattern-index" y="-76">
                  {label(before[i], Math.floor(pitch / 7))}
                </text>
                <path
                  className={changed ? "pattern-route" : "pattern-guide"}
                  d={`M0 -66 V${-size - 7}`}
                />
              </>
            )}
            <circle className="pattern-tile" r={size} />
            {active && <circle className="pattern-orbit" r={size + 4} />}
            <text
              key={text}
              className="pattern-value"
              dy=".34em"
              fontSize={Math.min(20, (2.4 * size) / text.length)}
            >
              {text}
            </text>
            {heading && (
              <text className="pattern-index" y={size + 17}>
                {label(heading, 8)}
              </text>
            )}
          </g>
        );
      })}
    </>
  );
}

export default function PatternArt(props: Props) {
  const { slug, frame, compact } = props;
  const category = advancedBySlug.get(slug)?.category;
  const cells = frame.values?.length
    ? frame.values
    : Object.values(frame.vars ?? {});
  if (!cells.length) return compact ? <strong>{frame.title}</strong> : null;
  const matrix =
    (!!frame.columns && cells.length > frame.columns) ||
    /sang-|profile-|sos-dp/.test(slug);
  const cyclic = /burnside|chu-ky-chu-so/.test(slug);
  const string = category === "string" || /gray-code|aho-dp/.test(slug);
  const Scene =
    cyclic && cells.length <= 20
      ? Ring
      : matrix
        ? Matrix
        : string
          ? Tape
          : category === "dp" ||
              /nim|grundy|stirling|so-bell/.test(slug) ||
              cells.length > 6
            ? Histogram
            : Registers;
  return (
    <svg
      viewBox="0 0 320 156"
      className="pattern-art"
      aria-hidden="true"
      data-compact={compact}
      data-category={category}
    >
      <Scene props={props} cells={cells} />
    </svg>
  );
}
