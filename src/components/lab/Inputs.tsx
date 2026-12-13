import { useState } from "react";
import {
  defaults,
  modes,
  numbers,
  operators,
  pairs,
  simulate,
  type Config,
  type Mode,
} from "../../lib/lab";
import { SEARCH_DATASETS, type SimulationSlug } from "../../lib/activity";

export type Setup = { mode: Mode; config: Config };
export default function Inputs({
  slug,
  setup,
  apply,
}: {
  slug: SimulationSlug;
  setup: Setup;
  apply: (next: Setup) => void;
}) {
  const [c, set] = useState(setup.config);
  const [error, warn] = useState("");
  const [drag, setDrag] = useState<number>();
  const { mode } = setup;
  const field = (key: keyof Config, label: string) => (
    <label>
      {label}
      <input
        type="number"
        value={c[key]}
        onChange={(e) => set({ ...c, [key]: e.target.value })}
      />
    </label>
  );
  function commit(config: Config, nextMode = mode) {
    try {
      simulate(nextMode, config);
      warn("");
      apply({ mode: nextMode, config });
    } catch (e) {
      warn((e as Error).message);
    }
  }
  function reorder(i: number, j: number) {
    const list = [...c.moves];
    list.splice(j, 0, ...list.splice(i, 1));
    set({ ...c, moves: list.join("") });
  }
  const search = mode === "linear" || mode === "binary";
  const cells = c.array.trim() ? c.array.trim().split(/\s*,\s*|\s+/) : [];
  function swap(i: number, j: number) {
    const copy = [...cells];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    set({ ...c, array: copy.join(", ") });
  }
  return (
    <form
      className="lab-input" autoCorrect="off" autoCapitalize="none" spellCheck={false}
      onSubmit={(e) => {
        e.preventDefault();
        commit(c);
      }}
    >
      <div className="lab-row">
        <div className="lab-switch">
          {pairs[slug].map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => commit(c, m)}
            >
              {modes[m]}
            </button>
          ))}
        </div>
        {search && (
          <>
            <label className="lab-wide">
              Dãy số
              <input
                value={c.array}
                placeholder="Dãy rỗng"
                maxLength={600}
                onChange={(e) => set({ ...c, array: e.target.value })}
              />
            </label>
            {field("target", "Số cần tìm")}
          </>
        )}
        {mode === "points" && (
          <>
            {field("start", "Điểm đầu")}
            <label>
              Thứ tự
              <select
                value={c.reverse}
                onChange={(e) => set({ ...c, reverse: e.target.value })}
              >
                <option value="0">+ 3 rồi × 2</option>
                <option value="1">× 2 rồi + 3</option>
              </select>
            </label>
          </>
        )}
        {mode === "draw" && (
          <>
            {field("turns", "Số lượt")}
            {field("length", "Độ dài")}
            {field("angle", "Góc quay (°)")}
          </>
        )}
        {mode === "sum" && (
          <>
            {field("from", "Bắt đầu")}
            {field("stop", "Dừng trước")}
            {field("step", "Bước nhảy")}
          </>
        )}
        {mode === "quiz" && field("answer", "3 + 5 bằng bao nhiêu?")}
        {mode === "score" && (
          <>
            {field("score", "Điểm")}
            <label>
              So sánh
              <select
                value={c.op}
                onChange={(e) => set({ ...c, op: e.target.value })}
              >
                {Object.keys(operators).map((op) => (
                  <option key={op}>{op}</option>
                ))}
              </select>
            </label>
            {field("threshold", "Ngưỡng")}
          </>
        )}
        {mode === "grid" && (
          <>
            {["F", "T", "P"].map((cmd, i) => (
              <button
                type="button"
                key={cmd}
                disabled={c.moves.length >= 40}
                onClick={() => set({ ...c, moves: c.moves + cmd })}
              >
                + {["Tiến", "Trái", "Phải"][i]}
              </button>
            ))}
            <button type="button" onClick={() => set({ ...c, moves: "" })}>
              Xóa lệnh
            </button>
          </>
        )}
        <button className="lab-primary">Áp dụng</button>
        <button type="button" onClick={() => commit(defaults)}>
          Mẫu ban đầu
        </button>
      </div>
      {search && (
        <div className="lab-row">
          <button
            type="button"
            onClick={() =>
              set({
                ...c,
                array: Array.from(
                  { length: 8 },
                  () => Math.floor(Math.random() * 70) - 10,
                )
                  .sort((a, b) => a - b)
                  .join(", "),
              })
            }
          >
            Ngẫu nhiên
          </button>
          <button
            type="button"
            onClick={() =>
              set({ ...c, array: SEARCH_DATASETS.unsorted.join(", ") })
            }
          >
            Xáo trộn
          </button>
          <button type="button" onClick={() => set({ ...c, array: "" })}>
            Dãy rỗng
          </button>
          <button
            type="button"
            onClick={() => {
              try {
                commit({
                  ...c,
                  array: numbers(c.array)
                    .sort((a, b) => a - b)
                    .join(", "),
                });
              } catch (e) {
                warn((e as Error).message);
              }
            }}
          >
            Sắp xếp bản sao
          </button>
          <small>Chỉ số luôn theo dãy đã áp dụng.</small>
        </div>
      )}
      {search && (
        <details>
          <summary>Chỉnh từng ô và đổi vị trí</summary>
          <div className="lab-row">
            {cells.slice(0, 64).map((value, i) => (
              <div
                key={i}
                className="lab-move"
                draggable
                onDragStart={(event) => { event.dataTransfer.setData("text/plain", String(i)); setDrag(i); }}
                onDragEnd={() => setDrag(undefined)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (drag !== undefined) swap(drag, i);
                }}
              >
                <button
                  type="button"
                  aria-label={`Đổi ô ${i} với ô trái`}
                  disabled={!i}
                  onClick={() => swap(i, i - 1)}
                >
                  ‹
                </button>
                <input
                  aria-label={`Ô ${i}`}
                  style={{ width: "5em" }}
                  value={value}
                  onChange={(e) =>
                    set({
                      ...c,
                      array: cells
                        .map((v, j) => (i === j ? e.target.value : v))
                        .join(", "),
                    })
                  }
                />
                <button
                  type="button"
                  aria-label={`Xóa ô ${i}`}
                  onClick={() =>
                    set({
                      ...c,
                      array: cells.filter((_, j) => i !== j).join(", "),
                    })
                  }
                >
                  ×
                </button>
              </div>
            ))}
            <button
              disabled={cells.length >= 64}
              type="button"
              onClick={() => set({ ...c, array: [...cells, "0"].join(", ") })}
            >
              + Thêm ô
            </button>
          </div>
        </details>
      )}
      {mode === "grid" && (
        <div className="lab-row">
          {[...c.moves].map((cmd, i) => (
            <div
              className="lab-move"
              key={i}
              draggable
              onDragStart={(event) => { event.dataTransfer.setData("text/plain", String(i)); setDrag(i); }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (drag !== undefined) reorder(drag, i);
              }}
              onDragEnd={() => setDrag(undefined)}
            >
              <button
                type="button"
                aria-label={`Đưa lệnh ${i + 1} sang trái`}
                disabled={!i}
                onClick={() => reorder(i, i - 1)}
              >
                ‹
              </button>
              <button
                type="button"
                title="Bỏ lệnh"
                aria-label={`Bỏ lệnh ${i + 1} ${cmd}`}
                onClick={() =>
                  set({
                    ...c,
                    moves: c.moves.slice(0, i) + c.moves.slice(i + 1),
                  })
                }
              >
                {cmd === "F" ? "Tiến" : cmd === "T" ? "Trái" : "Phải"} ×
              </button>
              <button
                type="button"
                aria-label={`Đưa lệnh ${i + 1} sang phải`}
                disabled={i === c.moves.length - 1}
                onClick={() => reorder(i, i + 1)}
              >
                ›
              </button>
            </div>
          ))}
        </div>
      )}
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
