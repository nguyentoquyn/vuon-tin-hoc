import { useDragAbort } from "../useDragAbort";
import { memo, useRef, useState } from "react";
import type { Challenge, ContestGame } from "./types";

type Pick = { score: number; path: number[] };
const empty: Pick = { score: 0, path: [] };
const append = (from: Pick, i: number, points: number): Pick => ({
  score: from.score + points,
  path: [...from.path, i],
});
const better = (a: Pick, b: Pick) => (b.score > a.score ? b : a);
const valid = (moves: number[], count: number) =>
  moves.every((i) => Number.isInteger(i) && i >= 0 && i < count) && new Set(moves).size === moves.length;

function Relic({ shape }: { shape: number }) {
  const gem = ["#7ee6d3", "#ffb773", "#a5b7ff", "#f699b7"][shape % 4];
  return (
    <svg viewBox="0 0 64 52" width="64" height="52" aria-hidden="true" fill={gem}>
      <ellipse cx="32" cy="46" rx="22" ry="4" fill="#020d18" opacity=".5" />
      {shape % 4 === 0 ? (
        <g>
          <path d="M10 14 32 4l22 10v22L32 46 10 36Z" />
          <path d="M32 24 54 14v22L32 46" fill="#123b50" opacity=".5" />
          <path d="M10 14 32 24 54 14 32 4" fill="white" opacity=".4" />
          <path d="m20 19 22-10M20 19v9" fill="none" stroke="#1d5a60" strokeWidth="5" />
        </g>
      ) : shape % 4 === 1 ? (
        <g>
          <path d="M12 17 23 5h18l11 12-20 29Z" />
          <path d="M12 17h40L32 46Z" fill="#9b371e" opacity=".4" />
          <path d="M23 17 32 5l9 12-9 29Z" fill="#ffdf91" />
        </g>
      ) : shape % 4 === 2 ? (
        <g>
          <rect x="16" y="4" width="32" height="40" rx="8" />
          <rect x="21" y="10" width="22" height="27" rx="4" fill="#333767" />
          <path d="m34 12-10 14h8l-2 9 10-15h-8Z" />
        </g>
      ) : (
        <g>
          <circle cx="32" cy="25" r="20" />
          <path d="M32 5v40a20 20 0 0 0 0-40" fill="#a84d83" />
          <ellipse
            cx="32"
            cy="25"
            rx="29"
            ry="7"
            transform="rotate(-25 32 25)"
            strokeWidth="3"
            stroke="#ffdeab"
            fill="none"
          />
        </g>
      )}
    </svg>
  );
}

function cargo(title: string, limit: number, items: [number, number][], hint: string): Challenge {
  const best = Array<Pick>(limit + 1).fill(empty);
  items.forEach(([weight, points], i) => {
    for (let cap = limit; cap >= weight; cap--) {
      best[cap] = better(best[cap], append(best[cap - weight], i, points));
    }
  });
  const goal = best[limit];
  const tag = (i: number) => String.fromCharCode(65 + i);
  const sum = (moves: number[], field: 0 | 1) => moves.reduce((s, i) => s + items[i][field], 0);
  return {
    title,
    hint,
    prompt: "Chở nhiều điểm nhất trong " + limit + " kg. Mỗi kiện chỉ có một.",
    solution: goal.path,
    explain:
      "Có thể chọn " +
      goal.path.map(tag).join(" + ") +
      " (" +
      sum(goal.path, 0) +
      " kg) để lấy " +
      goal.score +
      " điểm. Với từng kiện, so sánh bỏ qua và lấy thêm từ phần sức chứa còn lại. Duyệt sức chứa giảm dần để tránh dùng lại kiện.",
    check(moves) {
      if (!valid(moves, items.length))
        return { correct: false, message: "Mỗi kiện chỉ được đưa lên tàu một lần." };
      const excess = sum(moves, 0) - limit;
      if (excess > 0)
        return { correct: false, message: "Tàu quá tải " + excess + " kg. Chạm lại kiện đã chọn để dỡ xuống." };
      const gap = goal.score - sum(moves, 1);
      return {
        correct: gap === 0,
        message: gap
          ? "Còn cách tối ưu " + gap + " điểm. Thử đổi một kiện lớn lấy vài kiện nhỏ hoặc ngược lại."
          : "Tàu đã chở được tối đa " + goal.score + " điểm!",
      };
    },
    Board({ moves, edit, locked }) {
      const load = sum(moves, 0);
      return (
        <div className="vt-opt cargo-console">
          <div className="vo-panel" aria-live="polite" data-over={load > limit}>
            <div className="vo-readout">
              <strong>
                {load} / {limit} kg
              </strong>
              <span>
                {load > limit ? "Quá tải " + (load - limit) + " kg" : "Còn " + (limit - load) + " kg"}
              </span>
              <b>{sum(moves, 1)} điểm</b>
            </div>
            <div className="vo-gauge" aria-hidden="true">
              {moves.map(i=><span key={i} style={{flex:items[i][0]}}>{tag(i)}</span>)}
              {load<limit&&<i style={{flex:limit-load}}/>}
              {load>limit&&<em style={{left:100*limit/load+"%"}}/>}
            </div>
          </div>
          <div className="vo-cargo">
            {items.map(([weight, value], i) => (
              <button
                type="button"
                key={i}
                disabled={locked}
                aria-pressed={moves.includes(i)}
                onClick={() => edit(moves.includes(i) ? moves.filter((n) => n !== i) : [...moves, i])}
              >
                <small>{tag(i)}</small>
                <Relic shape={i} />
                <strong>{value} điểm</strong>
                <span>{weight} kg</span>
              </button>
            ))}
          </div>
        </div>
      );
    },
  };
}

function wave(title: string, values: number[], hint: string): Challenge {
  const best: Pick[] = [];
  values.forEach((v, i) => {
    const prefix = best.reduce((max, item, j) => (values[j] < v ? better(max, item) : max), empty);
    best.push(append(prefix, i, 1));
  });
  const goal = best.reduce(better);
  const labels = (moves: number[]) => moves.map((i) => values[i]).join(" → ");
  const fault = (moves: number[]) =>
    moves.findIndex((i, j) => j > 0 && (i <= moves[j - 1] || values[i] <= values[moves[j - 1]]));
  return {
    title,
    hint,
    solution: goal.path,
    prompt:
      "Chọn từ trái sang phải để tạo dãy tăng nghiêm ngặt dài nhất. Có thể bỏ cột.",
    explain:
      "Một dãy tối ưu là " +
      labels(goal.path) +
      ". Độ dài tốt nhất kết thúc tại từng cột là " +
      best.map((b) => b.score).join(", ") +
      ". Chỉ nối từ cột phía trước có giá trị nhỏ hơn.",
    check(moves) {
      if (!valid(moves, values.length)) return { correct: false, message: "Mỗi vị trí chỉ dùng một lần." };
      const at = fault(moves);
      if (at >= 0)
        return {
          correct: false,
          message:
            moves[at] < moves[at - 1]
              ? "Cột " + (moves[at] + 1) + " nằm trước cột vừa chọn. Đi từ trái sang phải."
              : "Giá trị " + values[moves[at]] + " phải lớn hơn " + values[moves[at - 1]] + ".",
        };
      return {
        correct: moves.length === goal.score,
        message:
          moves.length === goal.score
            ? "Bạn đã nối được cả " + goal.score + " cột, đúng độ dài tối đa!"
            : "Dãy còn có thể dài thêm " +
              (goal.score - moves.length) +
              " cột. Hãy thử hạ một đỉnh cao ở giữa.",
      };
    },
    Board({ moves, edit, locked }) {
      const broken = fault(moves);
      return (
        <div className="vt-opt">
          <div className="vo-panel vo-readout" data-over={broken >= 0} aria-live="polite">
            <strong>{labels(moves) || "Chọn cột đầu tiên"}</strong>
            <b>{moves.length} cột</b>
          </div>
          <div
            className="vo-wave"
            style={{
              gridTemplateColumns:
                "repeat(" + (values.length > 6 ? values.length / 2 : values.length) + ",1fr)",
            }}
          >
            {values.map((v, i) => {
              const k = moves.indexOf(i);
              return (
                <button
                  key={i}
                  type="button"
                  disabled={locked}
                  aria-pressed={k >= 0}
                  data-broken={k >= 0 && broken === k}
                  aria-label={"Cột " + (i + 1) + ", giá trị " + v}
                  onClick={() => edit(k >= 0 ? moves.filter((n) => n !== i) : [...moves, i])}
                >
                  <small>{k >= 0 ? k + 1 : ""}</small>
                  <strong style={{ height: 31 + (66 * v) / Math.max(...values) + "%" }}>{v}</strong>
                  <span>#{i + 1}</span>
                </button>
              );
            })}
          </div>
          <p>
            {broken >= 0
              ? "Kiểm tra lại cột #" + (moves[broken] + 1) + ". Thứ tự vị trí và giá trị đều phải tăng."
              : "Chạm cột đã chọn để bỏ. Số phía trên cột là thứ tự chọn."}
          </p>
        </div>
      );
    },
  };
}

// Keep inactive squares out of the live path update. Clicks are delegated
// to the grid so a new trail does not replace a handler on every square.
const TrailSquare = memo(function TrailSquare({
  index, score, label, step, active, next, locked, symbol,
}: {
  index: number; score: number; label: string; step: number;
  active: boolean; next: boolean; locked: boolean; symbol: string;
}) {
  const visited = step >= 0;
  return (
    <button type="button"
      disabled={locked || (!visited && !next)}
      data-square={index} aria-disabled={active}
      data-visited={visited} data-next={next} data-pos={active}
      aria-label={visited ? label + ", bước " + step : label}>
      {score}
      <small aria-hidden="true">{symbol}</small>
    </button>
  );
});

function trail(title: string, rows: number[][], hint: string): Challenge {
  const cells = rows.flat(),
    cols = rows[0].length,
    end = cells.length - 1;
  const labels = cells.map((v,i) =>
    "Hàng " + (Math.floor(i/cols)+1) + ", cột " + (i%cols+1) + ", " + v + " điểm" + (i===end ? ", đích" : ""));
  // The starting cell is fixed; all stored moves are destinations.
  const best: Pick[] = [{ score: cells[0], path: [] }];
  for (let i = 1; i <= end; i++) {
    const prev = i < cols ? best[i - 1] : i % cols === 0 ? best[i - cols] : better(best[i - 1], best[i - cols]);
    best.push(append(prev, i, cells[i]));
  }
  const goal = best[end];
  const allowed = (a: number, b: number) => b === a + cols || (a % cols !== cols - 1 && b === a + 1);
  const sum = (moves: number[]) => moves.reduce((total, i) => total + cells[i], cells[0]);
  return {
    title,
    hint,
    solution: goal.path,
    prompt:
      "Từ góc trên trái, đi sang phải hoặc xuống để tới cờ ở góc dưới phải với tổng điểm lớn nhất. Tính cả ô đầu và cuối.",
    explain:
      "Thay phép cộng số đường trong bài lưới bằng việc lấy tổng lớn hơn giữa ô trên và ô trái, rồi cộng điểm ô hiện tại. Một đường đạt " +
      goal.score +
      " điểm là " +
      goal.path.map((i, j) => (i === (goal.path[j - 1] ?? 0) + 1 ? "→" : "↓")).join(" ") +
      ".",
    check(moves) {
      if (!valid(moves, cells.length) || moves.some((i, j) => !allowed(moves[j - 1] ?? 0, i)))
        return { correct: false, message: "Mỗi bước phải đi sang phải hoặc xuống đúng một ô." };
      if (moves.at(-1) !== end)
        return { correct: false, message: "Hãy tới cờ ở góc dưới phải trước khi chốt đường đi." };
      const gap = goal.score - sum(moves);
      const at = moves.findIndex((i, j) => sum(moves.slice(0, j + 1)) < best[i].score);
      return {
        correct: gap === 0,
        message: gap
          ? "Có đường nhiều hơn " +
            gap +
            " điểm. Tới hàng " +
            (Math.floor(moves[at] / cols) + 1) +
            ", cột " +
            ((moves[at] % cols) + 1) +
            " đã có cách đi tốt hơn."
          : "Đã về đích với tổng cao nhất, " + goal.score + " điểm!",
      };
    },
    Board({ moves: saved, edit, locked }) {
      const [trail,draw]=useState<number[]>();
      const path=useRef<number[]|null>(null);
      const pointer=useRef<number | undefined>(undefined);
      function resetDrag(){
        pointer.current=undefined;
        path.current=null;
        draw(undefined);
      }
      useDragAbort(()=>pointer.current,resetDrag);
      const moves=trail??saved;
      const pos = moves.at(-1) ?? 0;
      const steps = new Map<number,number>([[0,0]]);
      moves.forEach((cell, index) => steps.set(cell, index+1));
      return (
        <div className="vt-opt">
          <div className="vo-panel vo-readout" aria-live="polite">
            <strong>{sum(moves)} điểm</strong>
            <b>{pos === end ? "Đã tới cờ" : "Còn " + (goal.path.length - moves.length) + " bước"}</b>
          </div>
          <div className="vo-grid" data-drawing={!!trail}
            onClick={e=>{
              const cell=(e.target as Element).closest<HTMLButtonElement>("[data-square]");
              if(!cell||locked||cell.disabled)return;
              const i=Number(cell.dataset.square), step=steps.get(i);
              if(pos!==i)edit(step===undefined ? [...moves,i] : moves.slice(0,step));
            }}
            onPointerDown={e=>{
              if(locked||!e.isPrimary||e.button!==0||!(e.target as Element).closest('[data-pos="true"]'))return;
              e.stopPropagation();
              e.currentTarget.setPointerCapture(e.pointerId);
            pointer.current=e.pointerId;
              path.current=saved;
              draw(saved);
            }}
            onPointerMove={e=>{
              const current=path.current;
              if(!current||!e.currentTarget.hasPointerCapture(e.pointerId))return;
              const cell=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-square]");
              if(!cell||!e.currentTarget.contains(cell))return;
              const i=Number(cell.dataset.square), from=current.at(-1)??0;
              // Fast swipes can skip intermediate cells. Fill only straight segments;
              // a diagonal would require guessing which turn the player intended.
              const step=i%cols===from%cols?cols:Math.floor(i/cols)===Math.floor(from/cols)?1:0;
              if(!step||i===from)return;
              if(i>from){
                const next=current.slice();
                for(let j=from+step;j<=i;j+=step)next.push(j);
                path.current=next;
              }else{
                const keep=current.length-(from-i)/step;
                if(keep<0||(keep===0?0:current[keep-1])!==i)return;
                path.current=current.slice(0,keep);
              }
              draw(path.current);
            }}
            onPointerUp={e=>{
              if(!e.currentTarget.hasPointerCapture(e.pointerId))return;
              pointer.current=undefined;
              if(!locked&&path.current&&e.currentTarget.contains(document.elementFromPoint(e.clientX,e.clientY))&&path.current.join()!==saved.join())edit(path.current);
              path.current=null;
              draw(undefined);
            }}
            onLostPointerCapture={resetDrag} onPointerCancel={resetDrag}
            style={{ gridTemplateColumns: "repeat(" + cols + ",1fr)" }}>
            {cells.map((v, i) => {
              const step = steps.get(i) ?? -1, next = allowed(pos, i);
              const symbol = i === end ? "⚑" : pos === i ? "●"
                : step >= 0 ? (moves[step] === i + 1 ? "→" : "↓") : next ? "+" : "";
              return <TrailSquare key={i} index={i} score={v} label={labels[i]} step={step}
                active={pos===i} next={next} locked={locked} symbol={symbol}/>;
            })}
          </div>
          <p>Kéo từ ● hoặc chạm +. Chạm ô cũ để quay lại.</p>
        </div>
      );
    },
  };
}

function linked(slug: string, levels: Challenge[]): ContestGame {
  return { lesson: slug, sheet: slug, simulation: slug, levels };
}

export default {
  balo: linked("balo-0-1-quy-hoach-dong", [
    cargo(
      "Chuyến bay đầu",
      6,
      [
        [4, 8],
        [2, 5],
        [3, 5],
        [1, 1],
      ],
      "Thử ghép hai kiện có tổng đúng 6 kg.",
    ),
    cargo(
      "Quặng hay pin?",
      8,
      [
        [3, 7],
        [4, 10],
        [4, 10],
        [2, 4],
        [5, 11],
      ],
      "Kiện có điểm cao nhất chưa chắc thuộc nhóm tối ưu.",
    ),
    cargo(
      "Chừa một chỗ",
      10,
      [
        [6, 15],
        [4, 7],
        [3, 9],
        [8, 19],
        [5, 10],
        [2, 4],
      ],
      "Đôi khi không dùng hết sức chứa lại tốt hơn.",
    ),
    cargo(
      "Giới hạn nhiên liệu",
      13,
      [
        [7, 16],
        [4, 9],
        [4, 10],
        [3, 7],
        [6, 17],
        [5, 12],
        [2, 4],
        [8, 20],
      ],
      "So sánh các lựa chọn ở sức chứa 7 kg sau khi lấy kiện E.",
    ),
    cargo(
      "Kiện hàng hội thi",
      17,
      [
        [5, 15],
        [6, 16],
        [3, 7],
        [9, 24],
        [4, 10],
        [7, 19],
        [2, 4],
        [11, 30],
      ],
      "Nếu đã lấy H, bạn còn 6 kg. Thử cả trường hợp bỏ qua H.",
    ),
  ]),
  lis: linked("day-con-tang-dai-nhat", [
    wave("Bắt sóng", [2, 6, 3, 5, 7], "Sau số 2, thử bỏ qua số 6."),
    wave("Sóng đôi", [3, 1, 4, 4, 5, 6], "Hai giá trị bằng nhau không nối được với nhau."),
    wave("Bước nhảy", [5, 1, 7, 2, 6, 3, 4, 9], "Cột thấp ở vị trí sau đôi khi mở ra nhiều cách nối hơn."),
    wave("Nút giao", [6, 2, 5, 1, 7, 4, 4, 8, 9, 3], "Đếm số cột có thể nối trước cột mang giá trị 8."),
    wave(
      "Đường truyền cuối",
      [3, 8, 4, 1, 5, 9, 2, 6, 7, 8],
      "Với cùng độ dài, giữ đuôi càng nhỏ càng dễ nối tiếp.",
    ),
  ]),
  luoi: linked("quy-hoach-dong-duong-di-luoi", [
    trail(
      "Mầm sáng",
      [
        [2, 4, 1],
        [3, 2, 2],
        [9, 5, 1],
      ],
      "Hãy so sánh tổng điểm hai đường men theo biên.",
    ),
    trail(
      "Lối xuyên vườn",
      [
        [1, 6, 2, 1],
        [5, 1, 8, 2],
        [7, 4, 3, 2],
      ],
      "Tại từng ô, so sánh tổng từ phía trên với tổng từ bên trái.",
    ),
    trail(
      "Ô mất điện",
      [
        [1, 4, -5, 8],
        [3, -3, 2, 5],
        [-2, 9, -2, 1],
        [3, 6, 1, 2],
      ],
      "Ô âm trừ điểm nhưng đôi khi mở đường tới ô nhiều điểm hơn.",
    ),
    trail(
      "Sương tím",
      [
        [1, 6, 1, 3, 5],
        [2, -3, 5, 1, 9],
        [5, 4, -3, 9, 1],
        [4, -2, 6, 2, 2],
      ],
      "Từ cờ, lần ngược về ô có tổng tốt hơn.",
    ),
    trail(
      "Đích thiên hà",
      [
        [3, 7, -3, 1, 6],
        [4, -2, 4, 6, -1],
        [-3, 8, 1, -5, 3],
        [1, -1, 5, 3, 6],
        [9, 4, -1, 7, 2],
      ],
      "Mỗi ô chỉ cần nhớ tổng lớn nhất có thể đạt khi đi tới đó.",
    ),
  ]),
} satisfies Record<string, ContestGame>;
