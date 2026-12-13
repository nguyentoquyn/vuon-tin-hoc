import Cable from "./Cable";
import { useState } from "react";
import type { Challenge, ContestGame } from "./types";

type Edge = [number, number, number];
type Point = [number, number];
const name = (v: number) => String.fromCharCode(65 + v);
const layouts: Point[][] = [
  [[48,135],[210,43],[210,227],[372,135]],
  [[48,135],[160,43],[160,227],[313,227],[372,50]],
  [[46,135],[153,43],[153,227],[267,43],[267,227],[374,135]],
];
const connections = [
  ["AB","AC","BC","BD","CD"],
  ["AB","AC","BC","BE","CD","BD","DE"],
  ["AB","AC","BC","BD","CE","DE","DF","EF","CD"]
];

function forest(n: number, edges: Edge[], selected: number[]) {
  let group = Array.from({length:n}, (_, i) => i);
  let cycle = "";
  let cost = 0;
  const used: number[] = [];
  for (const index of selected) {
    const [u, v, weight] = edges[index];
    cost += weight;
    if (group[u] === group[v]) {
      if (!cycle) cycle = name(u) + name(v);
    } else {
      group = group.map(g => g === group[v] ? group[u] : g);
      used.push(index);
    }
  }
  return { groups: n - used.length, cost, cycle, used };
}

function shortest(n: number, edges: Edge[]) {
  const dist = Array<number>(n).fill(Infinity);
  const prev = Array<number>(n).fill(-1);
  const seen = new Set<number>();
  dist[0] = 0;
  while (seen.size < n) {
    let u = -1;
    for (let i = 0; i < n; i++) if (!seen.has(i) && (u < 0 || dist[i] < dist[u])) u = i;
    if (!Number.isFinite(dist[u])) throw Error("Đồ thị chưa liên thông");
    seen.add(u);
    for (const [a,b,w] of edges) {
      if (a !== u && b !== u) continue;
      const v = a === u ? b : a;
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        prev[v] = u;
      }
    }
  }
  const nodes = [];
  for (let v = n - 1; v > 0; v = prev[v]) nodes.unshift(v);
  return nodes;
}

function network(isTree: boolean, layout: number, weights: number[], title: string, hint: string): Challenge {
  const points = layouts[layout];
  const n = points.length;
  const end = name(n - 1);
  const edges: Edge[] = connections[layout].map(([a,b], i) => [a.charCodeAt(0)-65, b.charCodeAt(0)-65, weights[i]]);
  const stepIndex = (u: number, v: number) => edges.findIndex(([a,b]) => (u === a && v === b) || (u === b && v === a));
  const selected = (moves: number[]) => isTree ? moves : moves.map((v,i) => stepIndex(moves[i-1] ?? 0,v));
  const solution = isTree
    ? forest(n, edges, edges.map((_,i) => i).sort((i,j) => weights[i] - weights[j])).used
    : shortest(n, edges);
  const best = forest(n,edges,selected(solution)).cost;
  const valid = (moves: number[]) => moves.every(i => Number.isInteger(i) && i >= 0 && i < (isTree ? edges.length : n))
    && selected(moves).every(i => i >= 0);
  const route = (moves: number[]) => [0,...moves].map(name).join(" → ");
  const describe = (moves: number[]) => isTree ? moves.map(i => connections[layout][i]).join(", ") : route(moves);
  return {
    title, hint, solution,
    prompt: isTree ? "Chạm vào giá cạnh để nối tất cả trạm với tổng chi phí nhỏ nhất. Chạm lại để gỡ cạnh."
      : `Từ A, chạm từng trạm kề để đến ${end} với tổng độ dài nhỏ nhất. Chạm trạm đã qua để quay lại.`,
    explain: isTree
      ? `Kruskal xét cạnh từ nhẹ đến nặng và bỏ qua cạnh nối hai đỉnh đã cùng nhóm. Chọn ${describe(solution)}, tổng chi phí ${best}.`
      : `Dijkstra luôn chốt trạm có khoảng cách tạm thời nhỏ nhất từ A. Đường ${route(solution)} dài ${selected(solution).map(i=>weights[i]).join(" + ")} = ${best}.`,
    check(moves) {
      const fail = (message: string) => ({correct:false,message});
      if (!valid(moves)) return fail("Kiểm tra lại các trạm nối trực tiếp.");
      const {groups,cost,cycle} = forest(n,edges,selected(moves));
      if (isTree && cycle) return fail(`Cạnh ${cycle} khép kín một vòng. Có thể bỏ một cạnh trong vòng và vẫn giữ liên thông.`);
      if (isTree && groups > 1) return fail(`Còn ${groups} nhóm trạm tách rời. Thử tìm cạnh nhẹ nhất nối hai nhóm.`);
      if (!isTree && moves.at(-1) !== n-1) return fail(`Bạn đang ở ${name(moves.at(-1) ?? 0)}. Đích cần đến là ${end}.`);
      if (cost !== best) return fail(`Tổng là ${cost}. Bạn có thể tiết kiệm thêm ${cost-best} đơn vị. ${hint}`);
      return {correct:true,message:`${describe(moves)} đạt tổng tối ưu ${best}.`};
    },
    Board({moves,edit,locked}) {
      const path = valid(moves) ? moves : [];
      const chosen = selected(path);
      const {cost,groups,cycle} = forest(n,edges,chosen);
      const from = path.at(-1) ?? 0;
      const stops = [0,...path];
      return <Cable locked={locked} hint={isTree?"Kéo giữa hai trạm để nối hoặc gỡ cạnh":"Kéo từ "+name(from)+" đến trạm kế tiếp"}
        valid={(a,b)=>a!==b&&(isTree?stepIndex(a,b)>=0:a===from&&(stops.includes(b)||from!==n-1&&stepIndex(a,b)>=0))}
        connect={(a,b)=>{
          const i=stepIndex(a,b),back=stops.indexOf(b);
          edit(isTree?(path.includes(i)?path.filter(j=>j!==i):[...path,i]):back>=0?path.slice(0,back):[...path,b]);
        }}><div className="vt-network">
        <div className="vt-net-stats" role="status">
          <span>{isTree ? "Chi phí" : "Độ dài"} <b>{cost}</b></span>
          <span>{isTree ? "Nhóm trạm" : "Đích"} <b>{isTree ? groups : end}</b></span>
          <strong>{isTree ? cycle ? "Có vòng " + cycle : path.length + "/" + (n-1) + " cạnh" : route(path)}</strong>
        </div>
        <div className="vt-net-plot">
          <svg viewBox="0 0 420 270" aria-hidden="true">
            {edges.map(([u,v],i) => <line key={i} x1={points[u][0]} y1={points[u][1]} x2={points[v][0]} y2={points[v][1]}
              className={chosen.includes(i) ? "linked" : ""}/>)}
            {edges.map(([u,v,w],i) => {
              const x=(points[u][0]+points[v][0])/2, y=(points[u][1]+points[v][1])/2;
              const on = chosen.includes(i);
              return isTree ? null : <g key={i} transform={`translate(${x},${y})`}>
                <circle r="17" fill={on ? "#91efcf" : "#243b54"}/>
                <text y="7" fill={on ? "#112636" : "#f3faff"}>{w}</text>
              </g>;
            })}
            {isTree && points.map(([x,y],i) => <g key={i} transform={`translate(${x},${y})`}>
              <rect x="-22" y="-22" width="44" height="44" rx="12" stroke="#7fceff" strokeWidth="2" fill="#193950"/>
              <text y="7" fill="#e3f5ff">{name(i)}</text>
            </g>)}
          </svg>
          {isTree && points.map(([x,y],i)=><span key={"pin"+i} aria-hidden="true" data-pin={i} data-dock={i} style={{position:"absolute",left:x/4.2+"%",top:y/2.7+"%",width:42,height:42,transform:"translate(-50%,-50%)",borderRadius:10}}/>)}
          {isTree ? edges.map(([u,v,w],i) => <button key={i} type="button" className="vt-edge" disabled={locked}
            aria-label={`Cạnh ${name(u)} ${name(v)}, giá ${w}`} aria-pressed={path.includes(i)}
            style={{left:(points[u][0]+points[v][0])/8.4+"%",top:(points[u][1]+points[v][1])/5.4+"%"}}
            onClick={()=>edit(path.includes(i)?path.filter(j=>j!==i):[...path,i])}><span>{w}</span></button>)
          : points.map(([x,y],v)=>{
            const back = stops.indexOf(v);
            const weight = edges[stepIndex(from,v)]?.[2];
            const available = back >= 0 || (weight !== undefined && from !== n-1);
            return <button key={v} type="button" data-pin={from===v?v:undefined} data-dock={v} disabled={locked || !available}
              className="vt-stop" data-goal={v===n-1 || undefined} aria-current={from===v ? "step":undefined}
              aria-pressed={back>=0} aria-label={`Trạm ${name(v)}`+(back>=0 ? from===v ? ", đang đứng" : ", quay lại" : available ? ", độ dài " + weight : "")}
              style={{left:x/4.2+"%",top:y/2.7+"%"}} onClick={()=>from!==v&&edit(back>=0 ? path.slice(0,back):[...path,v])}>{name(v)}</button>
          })}
        </div>
        <div className="vt-net-foot">{isTree ? (path.length ? describe(path) : "Chưa nối cạnh nào") :
          edges.map(([u,v,w])=>name(u)+name(v)+" "+w).join(" · ")}</div>
      </div></Cable>;
    }
  };
}

function matching(title:string, links:number[][], hint:string):Challenge {
  // Each move identifies one bipartite edge. Rerouting replaces both conflicts.
  const pairs = links.flatMap((targets,l)=>targets.map(r=>({l,r})));
  const owners = new Map<number,number>();
  function augment(l:number, seen:Set<number>):boolean {
    for (const r of links[l]) {
      if (seen.has(r)) continue;
      seen.add(r);
      const old = owners.get(r);
      if (old === undefined || augment(old,seen)) {
        owners.set(r,l);
        return true;
      }
    }
    return false;
  }
  links.forEach((_,l)=>augment(l,new Set()));
  const solution = pairs.flatMap(({l,r},i)=>owners.get(r)===l?[i]:[]);
  const describe = (list:number[]) => list.map(i=>name(pairs[i].l)+"–"+pairs[i].r).join(", ");
  return {
    title, hint, solution,
    prompt:"Ghép nhiều đội với trạm nhất, mỗi bên chỉ dùng một lần. Chọn đội bên trái rồi chọn trạm sáng bên phải. Ghép lại để đổi hoặc tháo dây.",
    explain:`Một cách ghép tối đa là ${describe(solution)}. ${hint} Khi không còn đường tăng, không thể thêm cặp nữa.`,
    check(moves) {
      if (!moves.every(i=>Number.isInteger(i) && !!pairs[i]) ||
          new Set(moves.map(i=>pairs[i].l)).size!==moves.length ||
          new Set(moves.map(i=>pairs[i].r)).size!==moves.length)
        return {correct:false,message:"Mỗi đội và mỗi trạm chỉ được tham gia một cặp."};
      return moves.length === solution.length ?
        {correct:true,message:`Đã kết nối ${describe(moves)}. Không còn cách ghép thêm đội!`} :
        {correct:false,message:`Có thể ghép thêm ${solution.length-moves.length} đội. ${hint}`};
    },
    Board({moves,edit,locked}) {
      const [team, pick] = useState(0);
      const selected = moves.filter(i=>!!pairs[i]);
      const n = links.length;
      function wire(r:number,teamId=team) {
        const index=pairs.findIndex(p=>p.l===teamId && p.r===r);
        if (index<0) return;
        const kept=selected.filter(i=>pairs[i].l!==teamId && pairs[i].r!==r);
        const next=selected.includes(index) ? kept : [...kept,index];
        edit(next);
        const available=links.findIndex((_,l)=>!next.some(i=>pairs[i].l===l));
        if (available>=0) pick(available);
      }
      return <Cable locked={locked} hint="Kéo đội sang trạm bên phải" valid={(a,b)=>links[a].includes(b)} connect={(a,b)=>wire(b,a)}><div className="vt-network">
        <div className="vt-net-stats" role="status"><span>Đã ghép <b>{selected.length}</b></span>
          <strong>Đội {name(team)} → {links[team]?.join(" hoặc ")}</strong></div>
        <div className="vt-net-patch" style={{height:n*60}}>
          <svg width="100%" height="100%" aria-hidden="true">
            {[...pairs.keys()].sort((a,b)=>Number(selected.includes(a))-Number(selected.includes(b))).map(i=>{
              const {l,r}=pairs[i];
              return <line key={i} x1="0%" x2="100%" y1={l*60+30} y2={r*60-30}
                className={selected.includes(i)?"linked":team===l?"possible":""}/>;
            })}
          </svg>
          {links.map((targets,l)=>{
            const r=l+1;
            const owner=selected.find(i=>pairs[i].r===r);
            const target=selected.find(i=>pairs[i].l===l);
            return <div key={l}>
              <button type="button" data-pin={l} aria-pressed={team===l} disabled={locked} onClick={()=>pick(l)}
                aria-label={`Đội ${name(l)}, nối được trạm ${targets.join(", ")}`}>Đội {name(l)}{target!==undefined && <small> → {pairs[target].r}</small>}</button>
              <button type="button" data-dock={r} disabled={locked || !links[team]?.includes(r)} onClick={()=>wire(r)}
                data-used={owner!==undefined||undefined} aria-label={`Trạm ${r}`+(owner===undefined?" trống":" của đội "+name(pairs[owner].l))}>
                {owner!==undefined && <small>{name(pairs[owner].l)} → </small>}{r}</button>
            </div>;
          })}
        </div>
        <div className="vt-net-foot">Trạm đã có đội sẽ chuyển sang đội mới. Chọn lại đúng cặp để gỡ.</div>
      </div></Cable>;
    }
  };
}

export default {
  kruskal: {
    lesson:"kruskal-cay-khung-nho-nhat",sheet:"kruskal-cay-khung-nho-nhat",simulation:"kruskal",
    levels:[
      network(true,0,[3,5,1,2,6],"Bốn trạm trên đồi","Xét cạnh BC trước vì giá chỉ là 1."),
      network(true,1,[3,2,1,6,4,7,2],"Đường vòng đắt giá","Nếu đã chọn BC và AC thì AB sẽ tạo chu trình."),
      network(true,2,[2,2,1,8,4,3,1,2,6],"Hai cụm tín hiệu","Thử nối hai cụm ABC và DEF bằng cạnh CE."),
      network(true,2,[4,4,4,3,3,2,2,2,3],"Đồng giá","Nhiều cạnh cùng giá có thể thay nhau. Bỏ qua cạnh khép vòng.")
    ]
  },
  dijkstra:{
    lesson:"duong-di-ngan-nhat-dijkstra",sheet:"duong-di-ngan-nhat-dijkstra",simulation:"dijkstra",
    levels:[
      network(false,0,[1,4,7,9,2],"Ngã rẽ đầu tiên","Cạnh đầu rẻ nhất chưa chắc cho tổng nhỏ nhất."),
      network(false,1,[3,6,1,9,1,5,2],"Đổi hướng ở B","So sánh đi thẳng từ B tới E với đi qua C và D."),
      network(false,2,[8,2,5,1,4,1,3,7,8],"Đường tắt qua E","Tính tổng từ A đến D qua từng trạm kề D."),
      network(false,2,[5,2,1,2,6,1,8,2,4],"Đi ngược để tiến","Đồ thị vô hướng. Từ C có thể quay lên B rồi đi sang D.")
    ]
  },
  matching:{
    lesson:"hien-thuc-bipartite-matching",sheet:"hien-thuc-bipartite-matching",simulation:"hien-thuc-bipartite-matching",
    levels:[
      matching("Chia ca",[[1,2],[1],[2,3]],"Đội B chỉ đến được trạm 1."),
      matching("Nhường chỗ",[[1,2],[2,3],[3,4],[1]],"D cần trạm 1. Dịch lần lượt A, B, C sang trạm khác."),
      matching("Nút thắt",[[1,2],[1,2],[1,2],[3,4]],"Ba đội A, B, C dùng chung hai trạm nên tối đa chỉ hai trong ba đội được ghép."),
      matching("Đổi dây chuyền",[[1,3],[1,2],[2,4],[4,5],[3]],"Bắt đầu từ E chỉ có trạm 3, rồi tìm trạm còn lại cho A.")
    ]
  }
} satisfies Record<string,ContestGame>;

