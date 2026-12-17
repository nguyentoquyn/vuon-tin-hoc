import { useDragAbort } from "../useDragAbort";
import { useRef, useState } from "react";
import type { Challenge, ContestGame } from "./types";

const toggle = (chosen: number[], i: number) =>
  chosen.includes(i) ? chosen.filter(x => x !== i) : [...chosen, i];
const distinct = (ids: number[], n: number) =>
  new Set(ids).size === ids.length && ids.every(i => Number.isInteger(i) && i >= 0 && i < n);
const letter = (i: number) => String.fromCharCode(65 + i);

function slide(title: string, a: number[], k: number, min = false): Challenge {
  const sums = [a.slice(0,k).reduce((x,y) => x + y)];
  for (let r = k; r < a.length; r++) sums.push(sums[r-k] - a[r-k] + a[r]);
  const best = (min ? Math.min : Math.max)(...sums);
  const goal = min ? "nhỏ nhất" : "lớn nhất";
  const start = sums.indexOf(best);
  const magnitude = Math.max(...a.map(Math.abs));
  const signed = a.some(v => v < 0);
  const term = (v: number) => v < 0 ? "(" + v + ")" : v;
  return {
    title, prompt: `Kéo khung chọn ${k} ô liên tiếp có tổng ${goal}.`,
    hint: "Khi trượt sang phải, trừ số ở mép trái cũ rồi cộng số mới bên phải. Trừ một số âm sẽ làm tổng tăng.",
    solution: [start],
    explain: `Các tổng từ trái sang phải là ${sums.join(", ")}. Đoạn ${start+1}–${start+k} đạt tổng ${goal} là ${best}.`,
    check(moves) {
      if (moves.length !== 1 || !distinct(moves, sums.length)) return { correct:false, message:"Hãy chọn một cửa sổ." };
      const total = sums[moves[0]];
      return total === best
        ? {correct:true, message:`Đúng! Tổng ${total} đạt cực trị cần tìm.`}
        : {correct:false, message:`Tổng hiện tại là ${total}. Còn một đoạn có tổng ${min ? "thấp" : "cao"} hơn ${Math.abs(best-total)} đơn vị.`};
    },
    Board({ moves, edit, locked }) {
      const saved = distinct(moves, sums.length) ? moves[0] ?? 0 : 0;
      const [preview, show] = useState<number>();
      const drag = useRef<{left:number; scale:number; offset:number; current:number} | null>(null);
      const pos = preview ?? saved;
      const pointer=useRef<number | undefined>(undefined);
      function resetDrag(){
        pointer.current=undefined;
        drag.current=null;
        show(undefined);
      }
      useDragAbort(()=>pointer.current,resetDrag);
      const total = sums[pos], last = sums.length - 1;
      const at = (cell:number, offset:number) => Math.max(0, Math.min(last, Math.floor(cell)-offset));
      return <div className="sq19 sq19-window">
        <div className="sq19-stat" aria-live="polite">
          <span>Ô <b>{pos+1}–{pos+k}</b></span><span>Tổng <b>{total}</b></span>
        </div>
        <div className="sq19-bars" aria-label="Dãy số" data-signed={signed} data-slide={!locked} data-moving={preview!==undefined}
          onPointerDown={e=>{
            if(locked||!e.isPrimary||e.button!==0)return;
            const box=e.currentTarget.getBoundingClientRect();
            // Measure once at lift. Only crossing a column changes the sum.
            const scale=a.length/box.width;
            const cell=Math.floor((e.clientX-box.left)*scale);
            const offset=cell>=saved&&cell<saved+k?cell-saved:Math.floor(k/2);
            const current=at(cell,offset);
            drag.current={left:box.left,scale,offset,current};
            e.currentTarget.setPointerCapture(e.pointerId);
            pointer.current=e.pointerId;
            show(current);
          }}
          onPointerMove={e=>{
            const d=drag.current;
            if(!d||!e.currentTarget.hasPointerCapture(e.pointerId))return;
            const next=at((e.clientX-d.left)*d.scale,d.offset);
            if(next!==d.current){d.current=next;show(next)}
          }}
          onPointerUp={e=>{
            const d=drag.current;
            if(!d||!e.currentTarget.hasPointerCapture(e.pointerId))return;
            const next=at((e.clientX-d.left)*d.scale,d.offset);
            drag.current=null;
            show(undefined);
            pointer.current=undefined;
            if(!locked&&e.currentTarget.contains(document.elementFromPoint(e.clientX,e.clientY))&&(next!==saved||!moves.length))edit([next]);
          }}
          onLostPointerCapture={resetDrag} onPointerCancel={resetDrag}>
          <i className="sq19-lens" style={{width:(100*k/a.length)+"%",transform:"translateX("+(100*pos/k)+"%)"}} />
          {a.map((v,i) => <span key={i} data-in={i>=pos && i<pos+k} data-neg={v<0}>
            <em>{i+1}</em><i style={{height:Math.abs(v)/magnitude*(signed?41:90)+"%"}}/><b>{v}</b>
          </span>)}
        </div>
        <div className="sq19-slide">
          <button aria-label="Trượt trái" type="button" disabled={locked || !pos} onClick={()=>edit([pos-1])}>←</button>
          <label className="sq19-rail">
            {sums.map((_,i)=><i key={i} aria-hidden="true" data-active={pos===i}/>)}
            <input aria-label="Ô đầu cửa sổ" aria-valuetext={`Ô ${pos+1} đến ${pos+k}, tổng ${total}`} type="range" min={1} max={last+1} value={pos+1} disabled={locked} onChange={e=>edit([e.currentTarget.valueAsNumber-1])}/>
          </label>
          <button aria-label="Trượt phải" type="button" disabled={locked || pos===last} onClick={()=>edit([pos+1])}>→</button>
        </div>
        <div className="sq19-note">{pos<last ? <>Sang phải <b>{total} − {term(a[pos])} + {term(a[pos+k])} = {sums[pos+1]}</b></>
          : <>Sang trái <b>{total} − {term(a[pos+k-1])} + {term(a[pos-1])} = {sums[pos-1]}</b></>}</div>
        {!locked && <button type="button" disabled={!!moves.length && pos===0} className="sq19-first" onClick={()=>edit([0])}>Chọn ô 1–{k}</button>}
      </div>;
    }
  };
}

type Node = { lo: number; hi: number; total: number; depth: number };
function segment(title: string, a: number[], l: number, r: number): Challenge {
  const nodes: Node[] = [];
  const solution: number[] = [];
  function build(lo: number, hi: number, depth: number, covered: boolean) {
    const id = nodes.length;
    nodes.push({lo,hi,depth,total:a.slice(lo-1,hi).reduce((x,y)=>x+y)});
    const inside = lo>=l && hi<=r;
    if (!covered && inside) solution.push(id);
    if (lo === hi) return;
    const mid = Math.floor((lo+hi)/2);
    build(lo,mid,depth+1,covered || inside);
    build(mid+1,hi,depth+1,covered || inside);
  }
  build(1,a.length,0,false);
  const levels = Array.from({length:Math.log2(a.length)+1},(_,depth)=>nodes.filter(n=>n.depth===depth));
  const name = (n: Node) => n.lo === n.hi ? String(n.lo) : `[${n.lo},${n.hi}]`;
  const coverage = (ids: number[]) => a.map((_,i)=>ids.filter(j=>nodes[j].lo<=i+1 && nodes[j].hi>=i+1).length);
  const sum = (ids:number[]) => ids.reduce((s,i)=>s+nodes[i].total,0);
  return {
    title, prompt:`Chạm các nút để phủ đúng các ô từ ${l} đến ${r}, mỗi ô đúng một lần. Dùng ít nút nhất.`,
    hint:"Bắt đầu từ gốc. Nếu cả nút nằm trong đoạn cần lấy, chọn ngay nút đó. Nếu chỉ giao một phần, xét hai con.",
    solution,
    explain:`Chọn ${solution.map(i=>"nút "+name(nodes[i])).join(", ")} để được tổng ${sum(solution)}. Nếu thay bất kỳ nút nào bằng nút cha, bạn sẽ lấy thừa ô.`,
    check(ids) {
      if (!distinct(ids, nodes.length)) return {correct:false,message:"Chọn lại các nút trong cây."};
      const cells = coverage(ids);
      const wrong = cells.findIndex((v,i)=>v!==Number(i+1>=l && i+1<=r));
      if (wrong>=0) return {correct:false,message:`Ô ${wrong+1} ${!cells[wrong] ? "còn thiếu" : wrong+1<l || wrong+1>r ? "nằm ngoài đoạn cần lấy" : "bị tính nhiều lần"}.`};
      if (ids.length!==solution.length) return {correct:false,message:"Đã phủ đúng. Thử gộp hai nút anh em thành nút cha để giảm số nút."};
      return {correct:true,message:`Chính xác! Chỉ cần ${ids.length} nút, tổng là ${sum(ids)}.`};
    },
    Board({ moves, edit, locked }) {
      const ids = distinct(moves,nodes.length) ? moves : [];
      const cells = coverage(ids);
      return <div className="sq19 sq19-tree">
        <div className="sq19-stat" aria-live="polite"><span>Đoạn <b>[{l},{r}]</b></span><span>Nút <b>{ids.length}</b></span><span>Tổng <b>{sum(ids)}</b></span></div>
        {levels.map((row,d)=><div key={d} className="sq19-level">{row.map(n=>{
          const id = nodes.indexOf(n);
          return <button key={id} type="button" disabled={locked} aria-pressed={ids.includes(id)}
            aria-label={`Nút ${name(n)}, tổng ${n.total}`} onClick={()=>edit(toggle(ids,id))}>
            <small>{name(n)}</small><b>{n.total}</b>
          </button>;
        })}</div>)}
        <div className="sq19-cover">{cells.map((v,i)=>{
          const target = i+1>=l && i+1<=r;
          return <span key={i} data-target={target} data-error={v>1 || (!target && v>0)}
            aria-label={`Ô ${i+1}, đã phủ ${v} lần`}>{v ? target && v===1 ? "✓" : "×" : target ? "○" : "·"}</span>;
        })}</div>
        <div className="sq19-note">○ Còn thiếu　✓ Đủ　× Thừa</div>
      </div>;
    }
  };
}

type Interval = [number, number];
function schedule(title: string, times: Interval[]): Challenge {
  const max = Math.max(...times.map(x=>x[1]));
  const solution: number[] = [];
  const order = times.map((_,i)=>i).sort((i,j)=>times[i][1]-times[j][1] || times[i][0]-times[j][0] || i-j);
  for (const i of order) if (!solution.length || times[i][0]>=times[solution[solution.length-1]][1]) solution.push(i);
  const clash = (i:number,j:number) => i!==j && times[i][0]<times[j][1] && times[j][0]<times[i][1];
  return {
    title, prompt:"Xếp nhiều hoạt động nhất vào một phòng. Chạm để đặt hoặc bỏ lịch. Hai ca có thể tiếp giáp tại cùng một mốc.",
    solution,
    hint:"Chọn hoạt động kết thúc sớm nhất, sau đó chỉ xét các hoạt động bắt đầu từ mốc kết thúc đó trở đi.",
    explain:`Một lịch tối ưu là ${solution.map(letter).join(" → ")}. Chốt ca kết thúc sớm nhất trong các ca còn phù hợp luôn để lại nhiều thời gian nhất cho phần sau.`,
    check(ids) {
      if (!ids.length || !distinct(ids,times.length)) return {correct:false,message:"Hãy đặt ít nhất một hoạt động."};
      for (const i of ids) {
        const j=ids.find(j=>clash(i,j));
        if (j!==undefined) return {correct:false,message:`${letter(i)} và ${letter(j)} trùng nhau từ mốc ${Math.max(times[i][0],times[j][0])} đến ${Math.min(times[i][1],times[j][1])}. Bỏ một trong hai ca này.`};
      }
      return ids.length===solution.length ? {correct:true,message:`Đã xếp đủ ${ids.length} hoạt động, không có ca trùng!`} :
        {correct:false,message:`Các ca tương thích. Có thể xếp thêm ${solution.length-ids.length} ca nếu thay đổi lịch.`};
    },
    Board({ moves, edit, locked }) {
      const ids = distinct(moves,times.length) ? moves : [];
      const conflicts=ids.filter(i=>ids.some(j=>clash(i,j)));
      return <div className="sq19 sq19-schedule">
        <div className="sq19-stat" aria-live="polite"><span>Đặt <b>{ids.length}/{times.length}</b></span>
          <span>Ca trùng <b>{conflicts.length ? conflicts.map(letter).join(", ") : "0"}</b></span></div>
        <div className="sq19-axis" aria-hidden="true">{Array.from({length:max+1},(_,i)=><span key={i}>{i}</span>)}</div>
        {times.map(([from,to],i)=><button type="button" key={i} disabled={locked} aria-pressed={ids.includes(i)} data-error={conflicts.includes(i)}
          aria-label={`Ca ${letter(i)}, từ ${from} đến ${to}${conflicts.includes(i) ? ", trùng lịch" : ""}`} onClick={()=>edit(toggle(ids,i))}>
          <b>{letter(i)}</b>
          <span style={{backgroundSize:(100/max)+"% 100%"}}><i style={{left:(100*from/max)+"%",width:(100*(to-from)/max)+"%"}}/></span>
          <small>{from}–{to} {conflicts.includes(i) ? "!" : ids.includes(i) ? "✓" : ""}</small>
        </button>)}
      </div>;
    }
  };
}

export default {
  "cua-so": {
    lesson:"cua-so-truot", sheet:"cua-so-truot", simulation:"cua-so-truot",
    levels:[
      slide("Quét vườn", [1,2,6,4,3,2], 2),
      slide("Dải nắng", [2,5,1,4,7,2,1], 3),
      slide("Ít hao nhất", [6,2,4,1,5,7,3,4], 3, true),
      slide("Nạp và xả", [2,-5,7,-2,4,3,-8,6], 4),
      slide("Thung lũng âm", [-4,-1,-3,-8,-2,-5,-1,-9,-2], 4, true),
    ]
  },
  "cay-doan": {
    lesson:"cay-doan-truy-van-khoang",sheet:"cay-doan-truy-van-khoang",simulation:"cay-doan-truy-van-khoang",
    levels:[
      segment("Hai lá chung gốc",[4,6,5,3],1,2),
      segment("Nhánh bên phải",[8,1,4,3],2,4),
      segment("Bắc cầu giữa cây",[3,2,8,4,1,7,5,2],3,6),
      segment("Cắt mép trái",[2,-3,7,2,-4,8,2,6],2,8),
      segment("Hai biên lẻ",[5,-3,6,4,-2,1,-6,9],2,7),
    ]
  },
  "lich": {
    lesson:"cp10-greedy-activity-selection",sheet:"cp10-greedy-activity-selection",
    levels:[
      schedule("Hai ca tiếp sức",[[0,5],[0,2],[2,6]]),
      schedule("Đổi ca",[[1,4],[0,2],[4,7],[2,5],[5,8]]),
      schedule("Đường tắt",[[1,8],[0,2],[4,6],[2,4],[5,9],[6,9]]),
      schedule("Cùng giờ về",[[1,5],[0,3],[5,8],[3,5],[1,3],[8,10],[7,10]]),
      schedule("Kín sân",[[0,4],[1,2],[6,8],[2,5],[5,7],[7,9],[9,12],[1,11]]),
    ]
  }
} satisfies Record<string,ContestGame>;
