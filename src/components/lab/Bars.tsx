import type { AdvancedFrame } from "../../lib/advanced-types";
import "./bars.css";

export function Bars({ frame }: { frame: AdvancedFrame }) {
  const values = frame.values?.map(Number) ?? [];
  if (!values.length || values.some((value) => !Number.isFinite(value)))
    return null;
  const low = Math.min(0, ...values);
  const scale = Math.max(1, Math.max(...values) - low);
  return (
    <div className="sort-bars" aria-hidden="true">
      {values.map((value, i) => (
        <span
          key={i}
          data-active={frame.active?.includes(i)}
          data-done={frame.done?.includes(i)}
          style={{ height: 14 + (76 * (value - low)) / scale + "%" }}
        >
          <b>{value}</b>
        </span>
      ))}
    </div>
  );
}
