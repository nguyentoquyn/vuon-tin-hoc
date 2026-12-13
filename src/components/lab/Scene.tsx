import { useState } from "react";
import type { Run } from "../../lib/lab";
export default function Scene({ run, index, choose }: { run: Run; index: number; choose?:(value:number)=>void }) {
  const [marker,mark]=useState<{x:number;y:number;over?:number}>();
  const dropIndex=(x:number,y:number,el:Element)=>{
    const cell=document.elementFromPoint(x,y)?.closest<HTMLElement>("[data-search-cell]");
    return cell&&el.closest(".lab-array")?.contains(cell)?Number(cell.dataset.searchCell):undefined;
  };
  const f = run.frames[index],
    s = f.search;
  if (s)
    return (
      <div className="lab-array">
        <div className="lab-row">
          {choose&&s.values.length?<><span className="vt-target"
            onPointerDown={e=>{
              if(e.button!==0||!e.isPrimary)return;
              e.currentTarget.setPointerCapture(e.pointerId);
              mark({x:e.clientX,y:e.clientY});
            }}
            onPointerMove={e=>{if(marker)mark({x:e.clientX,y:e.clientY,over:dropIndex(e.clientX,e.clientY,e.currentTarget)})}}
            onPointerUp={e=>{
              const i=dropIndex(e.clientX,e.clientY,e.currentTarget);
              if(i!==undefined)choose(s.values[i]);
              mark(undefined);
            }} onLostPointerCapture={()=>mark(undefined)}>◎ Đích {s.target}</span>
            <small>Kéo đích vào một ô hoặc chạm số cần tìm.</small>
            {marker&&<span className="vt-marker" style={{top:marker.y,left:marker.x}}>◎</span>}
          </>:<b>Đích {s.target}</b>}
          <span>Đã xét {s.checked.length} ô</span>
          <span>
            {s.low > s.high ? "Khoảng rỗng" : `Khoảng [${s.low}, ${s.high}]`}
          </span>
        </div>
        <div className="lab-cells">
          {s.values.map((v, i) => {
            const label =
              s.found === i
                ? "✓"
                : s.current === i
                  ? s.method === "linear"
                    ? "i"
                    : "giữa"
                  : s.checked.includes(i)
                    ? "•"
                    : "";
            return (
              <div
                key={i}
                data-search-cell={i}
                data-hover={marker?.over===i}
                data-out={i < s.low || i > s.high}
                data-now={s.current === i}
                data-hit={s.found === i}
              >
                <small>{label}</small>
                {choose?<strong role="button" tabIndex={0} aria-label={"Tìm "+v} onClick={()=>choose(v)} onKeyDown={e=>{
                  if(e.key==="Enter"||e.key===" "){e.preventDefault();choose(v)}
                }}>{v}</strong>:<strong>{v}</strong>}
                <small>{i}</small>
                <small>
                  {s.method === "binary" &&
                    [i === s.low ? "T" : "", i === s.high ? "P" : ""].join("")}
                </small>
              </div>
            );
          })}
        </div>
        <div>
          {!s.values.length
            ? "Dãy rỗng"
            : s.method === "binary"
              ? "T / P · Biên trái và phải"
              : "i · Chỉ số đang xét"}
          　• Đã xét
        </div>
      </div>
    );
  if (f.point) {
    const grid = run.mode === "grid";
    const pts = run.frames.map((frame) => frame.point!);
    const xs = pts.map((p) => p.x),
      ys = pts.map((p) => p.y);
    const scale = grid
      ? 44
      : 200 /
        Math.max(
          1,
          Math.max(...xs) - Math.min(...xs),
          Math.max(...ys) - Math.min(...ys),
        );
    const x = (v: number) =>
      160 + scale * (v - (grid ? 2 : (Math.max(...xs) + Math.min(...xs)) / 2));
    const y = (v: number) =>
      128 + scale * (v - (grid ? 2 : (Math.max(...ys) + Math.min(...ys)) / 2));
    const { heading } = f.point;
    return (
      <svg
        className="lab-plane"
        viewBox="0 0 320 256"
        role="img"
        aria-label={`Vị trí ${f.variables.x}, ${f.variables.y}. Góc ${heading} độ.`}
      >
        {grid &&
          Array.from({ length: 25 }, (_, i) => (
            <rect
              key={i}
              x={x(i % 5) - 22}
              y={y(Math.floor(i / 5)) - 22}
              width="44"
              height="44"
              fill="none"
              stroke="var(--outline)"
            />
          ))}
        <circle cx={x(pts[0].x)} cy={y(pts[0].y)} r="5" fill="var(--focus)" />
        {pts.slice(1, index + 1).map((p, i) => (
          <line
            key={i}
            x1={x(pts[i].x)}
            y1={y(pts[i].y)}
            x2={x(p.x)}
            y2={y(p.y)}
            pathLength="1"
            className="lab-trail"
          />
        ))}
        <path
          d="M 13 0 L -9 -9 L -5 0 L -9 9 Z"
          fill="var(--action)"
          stroke="var(--on-action)"
          strokeWidth="1.5"
          style={{
            transform: `translate(${x(f.point.x)}px,${y(f.point.y)}px) rotate(${heading}deg)`,
            transition: "transform .32s ease",
          }}
        />
      </svg>
    );
  }
  if (run.mode === "score" || run.mode === "quiz")
    return (
      <div className="lab-flow">
        <b>{run.code[0][1]}</b>
        <svg viewBox="0 0 300 46" aria-hidden="true">
          {["if", "else"].map((b, i) => (
            <path
              key={b}
              d={`M150 0 V12 Q150 22 ${i ? 160 : 140} 22 H${i ? 215 : 85} Q${i ? 225 : 75} 22 ${i ? 225 : 75} 32 V46`}
              stroke="var(--line)"
              fill="none"
              className={f.branch === b ? "lab-trail" : ""}
              pathLength="1"
            />
          ))}
        </svg>
        <div className="lab-fork">
          {["if", "else"].map((b, i) => (
            <div key={b} data-now={f.branch === b}>
              <strong>
                {f.branch === b ? "✓ " : ""}
                {i ? "Sai" : "Đúng"}
              </strong>
              <br />
              {run.code[0][i ? 4 : 2]}
            </div>
          ))}
        </div>
      </div>
    );
  if (run.mode === "sum")
    return (
      <div className="lab-array">
        <b>Tổng tạm　{f.variables.tong ?? "—"}</b>
        <div className="lab-terms">
          {run.frames.map(
            (step, i) =>
              step.work && (
                <span key={i} data-now={index === i - 1} data-hit={index >= i}>
                  {index >= i ? "✓ " : ""}
                  {step.variables.so}
                </span>
              ),
          )}
        </div>
        {run.frames.length === 3 && "Khoảng rỗng · Không có lượt cộng"}
      </div>
    );
  return (
    <div className="lab-points">
      {run.frames.slice(1, 4).map((step, i) => (
        <div key={i} data-now={index === i + 1}>
          <small>{run.code[0][i]}</small>
          <strong>{index > i ? step.variables.diem : "?"}</strong>
        </div>
      ))}
    </div>
  );
}
