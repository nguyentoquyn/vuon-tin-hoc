import { advancedBySlug } from "../../lib/advanced";
import type { AdvancedFrame } from "../../lib/advanced-types";
import Graph from "./Graph";
import PatternArt from "./PatternArt";
import SequenceArt from "./SequenceArt";
import "./algorithm-art.css";

type Props = {
  slug: string;
  frame: AdvancedFrame;
  previous?: AdvancedFrame;
  compact: boolean;
};

function Maze({ frame, previous }: Props) {
  const columns = frame.columns ?? 1;
  const rows = Math.ceil((frame.values?.length ?? 0) / columns);
  const path = frame.output ? [...(frame.active ?? [])].reverse() : [];
  return (
    <svg
      className="wave-maze"
      viewBox={`-2 -2 ${columns * 40 + 4} ${rows * 40 + 4}`}
    >
      {frame.values?.map((value, i) => (
        <g
          key={i}
          transform={`translate(${(i % columns) * 40} ${Math.floor(i / columns) * 40})`}
          data-cell={
            value === "#"
              ? "wall"
              : frame.active?.includes(i)
                ? "current"
                : frame.done?.includes(i)
                  ? "visited"
                  : "empty"
          }
        >
          <rect x="2" y="2" width="36" height="36" rx="7" />
          {value === "#" ? (
            <path d="M9 17h22M9 24h22M16 10v7m8 0v7m-8 0v6" />
          ) : (
            <text x="20" y="25">
              {value}
            </text>
          )}
          {previous &&
            frame.done?.includes(i) &&
            !previous.done?.includes(i) && (
              <circle cx="20" cy="20" r="16" className="wave-arrival" />
            )}
        </g>
      ))}
      {path.length > 1 && (
        <polyline
          pathLength="1"
          points={path
            .map(
              (i) =>
                `${(i % columns) * 40 + 20},${Math.floor(i / columns) * 40 + 32}`,
            )
            .join(" ")}
        />
      )}
    </svg>
  );
}

export default function AlgorithmArt(props: Props) {
  const { slug, frame } = props;
  const family = advancedBySlug.get(slug)!.category;
  if (
    frame.title === "Dữ liệu đầu vào" &&
    !props.previous &&
    frame.values?.length &&
    family === "structure"
  ) {
    return (
      <div className="input-tape">
        {frame.values.map((value, i) => (
          <span key={i}>{value}</span>
        ))}
      </div>
    );
  }
  if (frame.graph) return <Graph {...props} graph={frame.graph} />;
  if (slug === "bfs-duong-di-tren-luoi") return <Maze {...props} />;
  if (family === "dp" || family === "string" || family === "math")
    return <PatternArt {...props} />;
  return <SequenceArt {...props} />;
}
