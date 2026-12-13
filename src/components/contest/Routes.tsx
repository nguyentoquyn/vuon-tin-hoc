import Cable from "./Cable";
import type { Challenge, ContestGame } from "./types";

export const routeCards = [
  ["bfs",8,"Trạm phát sóng","Duyệt rộng BFS","Gọi tên các trạm theo đúng thứ tự ra khỏi hàng đợi."],
  ["khop",8,"Nút thắt","Đỉnh khớp","Khoanh các trạm mà nếu tháo riêng từng trạm, mạng sẽ bị chia cắt."],
  ["scc",8,"Vé khứ hồi","Kosaraju · Liên thông mạnh","Tìm cả nhóm trạm có thể đi và về theo chiều mũi tên."],
  ["phieu",8,"Chuyến nửa giá","Dijkstra hai trạng thái","Vạch đường và đặt phiếu giảm giá lên đúng một chặng."],
  ["duong-kinh",8,"Hai đầu rừng","Đường kính cây","Nối hai lá cách xa nhau nhất bằng một đường đơn."],
  ["lca",8,"Dấu chân trong rừng","LCA bằng Euler và RMQ","Đọc độ sâu trên hành trình DFS để chọn tổ tiên chung thấp nhất."],
  ["prufer",8,"Mật mã cành cây","Mã Prüfer","Tạo mã bốn ký tự để mọc một cây đúng dãy bậc."],
  ["konig",8,"Đội gác dây","Phủ đỉnh König","Đặt ít lính gác nhất để mọi dây đều có người trông."],
  ["dinic",8,"Trạm bơm","Luồng cực đại Dinic","Bơm từng đơn vị qua các đường cùng tầng để tăng luồng."],
  ["minimax",8,"Đèo mây","Đường đi minimax","Tới đích sao cho đỉnh đèo cao nhất trên đường thấp nhất có thể."],
] as const;

type Mode = typeof routeCards[number][0];
type Edge = [number,number];
const ABC="ABCDEF";
const nodes=[0,1,2,3,4,5];
const point=[[32,123],[100,38],[220,38],[288,123],[220,208],[100,208]];
const decode=(s:string)=>[...s].map(c=>ABC.indexOf(c));
const names=(v:number[])=>v.map(i=>ABC[i]).join(" → ");
const unique=(v:number[])=>new Set(v).size===v.length;
const ok=(message:string)=>({correct:true,message});
const fail=(message:string)=>({correct:false,message});
const toggle=(m:number[],i:number)=>m.includes(i)?m.filter(v=>v!==i):[...m,i];
const sum=(v:number[])=>v.reduce((s,k)=>s+k,0);

function Sprites({edges,arrows,labels,on,buttons,columns=false}:{
  edges:Edge[]; arrows?:boolean; labels?:string[]; on:(i:number)=>boolean;
  buttons:(i:number)=>React.ReactNode; columns?:boolean;
}){
  const xy=columns?[[64,37],[64,123],[64,209],[256,37],[256,123],[256,209]]:point;
  return <div className="rt-map">
    <svg viewBox="0 0 320 246" aria-hidden="true">
      {edges.map(([a,b],i)=>{
        const [x,y]=xy[a],[u,v]=xy[b],midX=(x+u)/2,midY=(y+v)/2;
        const stroke=on(i)?"#8dffcb":"#819bb8";
        return <g key={i}>
          <line x1={x} y1={y} x2={u} y2={v} stroke={stroke} strokeWidth={on(i)?6:3}/>
          {arrows&&!labels&&<path d="M-10 -9L10 0 -10 9Z" fill={stroke} transform={"translate("+midX+" "+midY+") rotate("+Math.atan2(v-y,u-x)*180/Math.PI+")"}/>}
        </g>;
      })}
      {labels&&edges.map(([a,b],i)=>{
        const [x,y]=xy[a],[u,v]=xy[b],w=labels[i].length*10+10;
        return <g key={i} transform={"translate("+(x+u)/2+" "+(y+v)/2+")"}>
          <rect x={-w/2} y="-13" width={w} height="26" rx="8" fill={on(i)?"#8dffcb":"#314863"}/>
          <text y="6" textAnchor="middle" fontWeight="800" fontSize="17" fill={on(i)?"#0d2631":"white"}>{labels[i]}</text>
        </g>;
      })}
    </svg>
    {nodes.map(i=><div key={i} className="rt-spot" style={{left:xy[i][0]/3.2+"%",top:xy[i][1]/2.46+"%"}}>{buttons(i)}</div>)}
  </div>;
}

function network(mode:Exclude<Mode,"prufer"|"dinic">,title:string,links:string,query="A",weights:number[]=[]):Challenge{
  const edges=links.split(" ").map(s=>decode(s) as Edge);
  const [root,a,b]=decode(query);
  const directed=mode==="scc",cover=mode==="konig",coupon=mode==="phieu",high=mode==="minimax";
  const walk=high||coupon||mode==="duong-kinh";
  const index=(u:number,v:number)=>edges.findIndex(([x,y])=>x===u&&y===v||!directed&&x===v&&y===u);
  const neighbors=(u:number)=>nodes.filter(v=>index(u,v)>=0);
  const trace=(p:number[])=>p.slice(1).map((v,i)=>index(p[i],v));
  function bfs(start:number,skip=-1){
    const order=[start];
    for(const u of order)for(const v of neighbors(u))if(v!==skip&&!order.includes(v))order.push(v);
    return order;
  }
  const tour:number[]=[],depth:number[]=[];
  function dfs(u:number,parent=-1,d=0){
    depth[u]=d;
    tour.push(u);
    for(const v of neighbors(u))if(v!==parent){dfs(v,u,d+1);tour.push(u)}
  }
  if(mode==="lca")dfs(root);
  const first=Math.min(tour.indexOf(a),tour.indexOf(b)),last=Math.max(tour.indexOf(a),tour.indexOf(b));
  const segment=tour.slice(first,last+1);
  const path=(m:number[])=>m.filter(i=>i<6);
  const ticket=(m:number[])=>(m.find(i=>i>=6)??5)-6;
  function cost(m:number[]){
    const prices=trace(path(m)).map((e,i)=>i===ticket(m)?Math.floor(weights[e]/2):weights[e]);
    return high?Math.max(0,...prices):sum(prices);
  }
  function* paths(p:number[]):Generator<number[]>{
    if(mode==="duong-kinh")yield p;
    else if(p.at(-1)===3){
      if(high)yield p;
      else for(let i=0;i<p.length-1;i++)yield [...p,i+6];
      return;
    }
    for(const v of neighbors(p.at(-1)!))if(!p.includes(v))yield* paths([...p,v]);
  }
  function sample(){
    if(mode==="bfs")return bfs(root);
    if(mode==="khop")return nodes.filter(i=>bfs(i===0?1:0,i).length<5);
    if(directed)return bfs(root).filter(i=>bfs(i).includes(root));
    if(mode==="lca")return [segment.reduce((p,q)=>depth[p]<=depth[q]?p:q)];
    if(cover){
      let best=nodes;
      for(let mask=1;mask<64;mask++){
        const choice=nodes.filter(i=>mask&(1<<i));
        if(choice.length<best.length&&edges.every(([u,v])=>choice.includes(u)||choice.includes(v)))best=choice;
      }
      return best;
    }
    const all=(mode==="duong-kinh"?nodes:[0]).flatMap(i=>[...paths([i])]);
    return all.sort((x,y)=>mode==="duong-kinh"?y.length-x.length:cost(x)-cost(y))[0];
  }
  const solution=sample();
  const [prompt,hint,explain]={
    bfs:["Bắt đầu ở "+ABC[root]+". Chạm các trạm theo thứ tự lấy khỏi hàng đợi BFS. Đưa hàng xóm chưa gặp vào theo thứ tự chữ cái.",
      "Đánh dấu ngay khi đưa vào hàng đợi. Trạm vào trước được lấy ra trước.",
      "BFS duyệt từng lớp khoảng cách. Thứ tự lấy ra là "+names(solution)+"."],
    khop:["Chọn tất cả đỉnh khớp. Xét riêng việc tháo từng đỉnh và mọi cạnh kề nó. Chạm lại để bỏ chọn.",
      "Thử tìm một đường vòng giữa các nhánh mà không dùng đỉnh đang xét.",
      "Các đỉnh khớp là "+solution.map(v=>ABC[v]).join(", ")+". Bỏ riêng từng đỉnh này làm tăng số thành phần liên thông."],
    scc:["Chọn thành phần liên thông mạnh chứa "+ABC[root]+", kể cả chính nó. Mỗi mũi tên chỉ đi được một chiều.",
      "Tìm các đỉnh đi đến được từ "+ABC[root]+", rồi đảo mũi tên và lấy giao hai tập tới được.",
      "Có "+solution.length+" đỉnh vừa đi được từ "+ABC[root]+" vừa có đường trở về."],
    phieu:["Chạm các trạm từ A đến D, rồi chọn đúng một chặng để giảm nửa giá, làm tròn xuống. Hãy trả ít nhất.",
      "Trên cùng một đường, ưu tiên giảm chặng đắt nhất. So sánh cả những đường có giá gốc cao hơn.",
      "Giá thấp nhất là "+cost(solution)+". Hai lớp trạng thái phân biệt còn phiếu và đã dùng phiếu."],
    "duong-kinh":["Chọn liên tiếp các đỉnh trên đường dài nhất của cây. Mỗi đỉnh chỉ được qua một lần.",
      "Từ một đỉnh bất kỳ, tìm lá xa nhất. Bắt đầu lại từ lá đó để tìm đầu mút còn lại.",
      "Đường kính có "+(solution.length-1)+" cạnh. Hai lượt BFS đủ để tìm một cặp đầu mút."],
    lca:["Cây gốc "+ABC[root]+". Chọn tổ tiên chung thấp nhất của "+ABC[a]+" và "+ABC[b]+". Dải dưới ghi đỉnh và độ sâu khi đi DFS.",
      "Giữa hai lần xuất hiện đầu tiên được đánh dấu, tìm đỉnh có độ sâu nhỏ nhất. Một đỉnh cũng là tổ tiên của chính nó.",
      "Đoạn được đánh dấu đạt độ sâu nhỏ nhất ở "+ABC[solution[0]]+", nơi hai nhánh gặp nhau."],
    konig:["Chọn ít đỉnh nhất để mỗi cạnh có ít nhất một đầu được gác. Hai cột là hai phía của đồ thị.",
      "Mỗi cạnh trong một ghép cặp rời nhau cần một đỉnh gác riêng. Hãy thử chọn ở cả hai phía.",
      "Phủ nhỏ nhất có "+solution.length+" đỉnh, bằng kích thước ghép cặp lớn nhất theo định lý König."],
    minimax:["Đi từ A đến D qua các đỉnh khác nhau. Giảm thấp nhất độ cao lớn nhất của các đèo đã vượt.",
      "Thử đặt một ngưỡng, bỏ các cạnh cao hơn rồi xem còn đường đến D không.",
      "Ngưỡng nhỏ nhất là "+cost(solution)+". Đường trên cây khung nhỏ nhất cũng đạt ngưỡng này."],
  }[mode];
  const uncovered=(m:number[])=>edges.filter(([u,v])=>!m.includes(u)&&!m.includes(v));
  function check(m:number[]){
    if(!m.length||!unique(m)||!m.every(i=>Number.isInteger(i)&&i>=0&&(i<6||coupon)))return fail("Hãy chọn các trạm hợp lệ.");
    if(walk){
      const p=path(m);
      if(trace(p).includes(-1))return fail("Hai trạm liên tiếp cần có cạnh nối.");
      if(mode==="duong-kinh")return p.length===solution.length?ok("Đã nối hai đầu xa nhất."):fail("Còn đường dài hơn. Thử đổi lá xuất phát.");
      if(p[0]!==0||p.at(-1)!==3)return fail("Cần đi đủ từ A đến D.");
      if(coupon&&(ticket(m)<0||ticket(m)>=p.length-1||m.length!==p.length+1))return fail("Chọn một chặng để dùng phiếu.");
      return cost(m)===cost(solution)?ok("Đã đạt mức tối ưu."):fail(high?"Vẫn còn đường có đèo cao nhất thấp hơn.":"Còn cách đi hoặc đặt phiếu rẻ hơn.");
    }
    if(cover){
      const missed=uncovered(m);
      if(missed.length)return fail("Cạnh "+missed[0].map(i=>ABC[i]).join("–")+" còn trống.");
      if(m.length>solution.length)return fail("Đã phủ kín. Thử dùng ít đỉnh hơn.");
    }else if(mode==="bfs"){
      const wrong=m.findIndex((v,i)=>v!==solution[i]);
      if(wrong>=0)return fail("Xem lại hàng đợi trước bước "+(wrong+1)+".");
      if(m.length<solution.length)return fail("Vẫn còn trạm chưa lấy ra.");
    }else{
      const extra=m.find(v=>!solution.includes(v));
      if(extra!==undefined)return fail(mode==="lca"?"Tìm độ sâu nhỏ nhất trên đoạn sáng.":directed?"Kiểm tra lại đường khứ hồi của "+ABC[extra]+".":"Tháo "+ABC[extra]+" vẫn giữ mạng liên thông.");
      if(m.length<solution.length)return fail("Còn trạm thỏa mãn chưa được chọn.");
    }
    return ok("Đã chọn đúng các trạm.");
  }
  const Board:Challenge["Board"]=({moves:m,locked,edit})=>{
    const p=path(m),steps=trace(p),order=mode==="bfs"||walk;
    const seen=mode==="bfs"?new Set([root,...p.flatMap(neighbors)]):new Set<number>();
    const queue=[...seen].filter(i=>!p.includes(i));
    function allowed(i:number){
      if(!order)return true;
      if(p.includes(i))return false;
      if(!walk)return true;
      if(!p.length)return mode==="duong-kinh"||i===0;
      return (mode==="duong-kinh"||p.at(-1)!==3)&&index(p.at(-1)!,i)>=0;
    }
    const active=(i:number)=>walk?steps.includes(i):cover?edges[i].some(v=>p.includes(v)):edges[i].every(v=>p.includes(v));
    const labels=weights.length?weights.map((w,i)=>String(ticket(m)>=0&&steps[ticket(m)]===i?Math.floor(w/2):w)):undefined;
    return <Cable locked={locked} bin={!walk}
      hint={walk?"Kéo từ trạm hiện tại sang trạm kề":order?"Kéo trạm vào đây để ghi thứ tự":"Kéo trạm vào đây để chọn"}
      valid={(a,b)=>!walk||a!==b&&(p.length?allowed(b):index(a,b)>=0)}
      connect={(a,b)=>edit(walk?(p.length?[...p,b]:[a,b]):order?[...p,a]:mode==="lca"?[a]:toggle(p,a))}>
      <div className="rt-board">
      <div className="rt-info" role="status">{cover?"Chưa gác "+uncovered(p).length+" cạnh · "+p.length+" đỉnh đã chọn":
        mode==="bfs"?"Hàng đợi dự kiến   "+(queue.map(i=>ABC[i]).join("  ")||"∅"):
        high?"Đèo cao nhất   "+cost(m):coupon?"Chi phí   "+cost(m):mode==="duong-kinh"?steps.length+" cạnh":
        mode==="lca"?"★ Gốc "+ABC[root]:p.length+" đỉnh đã chọn"}</div>
      <Sprites edges={edges} arrows={directed} labels={labels} on={active} columns={cover} buttons={i=>
        <button type="button" data-pin={!walk||!p.length||p.at(-1)===i?i:undefined} data-dock={walk?i:undefined}
          disabled={locked||!allowed(i)&&!(walk&&p.at(-1)===i)} aria-pressed={p.includes(i)}
          aria-label={ABC[i]+(directed?", đi tới ":", kề ")+neighbors(i).map(j=>ABC[j]+(weights.length?" giá "+weights[index(i,j)]:"")).join(", ")}
          data-source={(directed||mode==="lca"||mode==="bfs")&&i===root}
          onClick={()=>allowed(i)&&edit(order?[...p,i]:mode==="lca"?[i]:toggle(p,i))}>
          {ABC[i]}{order&&p.includes(i)&&<small>#{p.indexOf(i)+1}</small>}
        </button>}/>
      {order&&<div className="rt-info">{names(p)||"Chọn điểm đầu"}</div>}
      {mode==="lca"&&<div className="rt-tour" aria-label="Hành trình Euler">{tour.map((v,i)=>
        <span key={i} data-lit={i>=first&&i<=last}>{ABC[v]}<b>{depth[v]}</b></span>)}</div>}
      {coupon&&p.at(-1)===3&&<div className="rt-row">{steps.map((e,i)=><button key={e} disabled={locked} aria-pressed={ticket(m)===i}
        onClick={()=>edit([...p,i+6])}>{ABC[p[i]]}{ABC[p[i+1]]} · {weights[e]} → {Math.floor(weights[e]/2)}</button>)}</div>}
    </div></Cable>;
  };
  return {title,prompt,hint,explain,solution,check,Board};
}

function prufer(title:string,code:string): Challenge {
  const solution=decode(code);
  const degrees=(m:number[])=>nodes.map(i=>1+m.filter(v=>v===i).length);
  const target=degrees(solution);
  const fact=[1,1,2,6,24];
  function build(m:number[]){
    const d=degrees(m),edges:Edge[]=[];
    for(const v of m){
      const leaf=d.indexOf(1);
      edges.push([leaf,v]);d[leaf]--;d[v]--;
    }
    edges.push(nodes.filter(i=>d[i]===1) as Edge);
    return edges;
  }
  return {
    title,solution,prompt:"Tạo mã Prüfer dài 4 bằng cách chạm các nhãn, được phép lặp. Mỗi nút hiện bậc hiện tại / bậc cần đạt. Khi đủ mã, cây sẽ hiện ra.",
    hint:"Mỗi đỉnh đã có một đơn vị bậc. Để đạt bậc d, gõ nhãn đó đúng d − 1 lần.",
    explain:"Đổi thứ tự mã vẫn giữ cùng dãy bậc. Có 4! chia cho tích các (d − 1)! nên được "+(24/target.reduce((v,d)=>v*fact[d-1],1))+" cây.",
    check:m=>m.length===4&&degrees(m).every((d,i)=>d===target[i])?ok("Dãy bậc đã khớp."):fail("Kiểm tra từng cặp bậc hiện tại và bậc mục tiêu."),
    Board:({moves:m,edit,locked})=><Cable locked={locked} bin hint="Kéo nhãn vào đây để nối mã"><div className="rt-board">
      <div className="rt-info">Mã · {m.map(v=>ABC[v]).join("  ")} {"_ ".repeat(4-m.length)}</div>
      <Sprites edges={m.length===4?build(m):[]} on={()=>true} buttons={i=>
        <button data-pin={i} aria-label={ABC[i]+" bậc "+degrees(m)[i]+" cần "+target[i]} disabled={locked||m.length===4}
          data-hit={degrees(m)[i]===target[i]} onClick={()=>edit([...m,i])}>{ABC[i]}<small>{degrees(m)[i]}/{target[i]}</small></button>}/>
    </div></Cable>
  };
}

function flow(title:string,cap:number[]):Challenge{
  const edges="AB AF BC BE FE CD ED".split(" ").map(s=>decode(s) as Edge);
  const routes=["ABCD","ABED","AFED"];
  const wires=[[0,2,5],[0,3,6],[1,4,6]];
  const load=(m:number[])=>edges.map((_,i)=>m.filter(v=>wires[v].includes(i)).length);
  const fits=(m:number[])=>load(m).every((v,i)=>v<=cap[i]);
  // Enumerate the three integer path flows, including competing paths through B and E.
  const solutions:number[][]=[];
  function expand(m:number[],start:number){
    solutions.push(m);
    for(let i=start;i<3;i++)if(fits([...m,i]))expand([...m,i],i);
  }
  expand([],0);
  const solution=solutions.sort((a,b)=>b.length-a.length)[0];
  return {
    title,solution,prompt:"Bơm nhiều nhất từ A sang D theo ba đường bên dưới, mỗi lần một đơn vị. Nước chỉ chảy từ trái sang phải. Cạnh ghi lượng đã bơm / sức chứa. Chạm − để rút lại một đơn vị trên đường đó.",
    hint:"Đường ABED dùng chung AB và ED với hai đường kia. Nếu bị kẹt, thử rút dòng giữa và chuyển sang hai nhánh ngoài.",
    explain:"Ba đường đều đi qua ba tầng cạnh. Luồng lớn nhất là "+solution.length+". Khi không còn đường tăng trong mạng dư, ta đã đạt cực đại.",
    check:m=>m.length===solution.length&&m.every(i=>wires[i])&&fits(m)?ok("Đã đạt luồng cực đại."):fail("Còn cách chuyển dòng để bơm được nhiều hơn."),
    Board:({moves:m,edit,locked})=><Cable locked={locked} hint="Kéo tên đường về + để bơm hoặc − để rút" valid={(a,b)=>a===b%3&&(b<3?m.includes(a):fits([...m,a]))} connect={(a,b)=>edit(b<3?m.filter((_,k)=>k!==m.lastIndexOf(a)):[...m,a])}><div className="rt-board">
      <div className="rt-info">Luồng hiện tại · {m.length}</div>
      <Sprites edges={edges} labels={load(m).map((v,i)=>v+"/"+cap[i])} on={i=>load(m)[i]===cap[i]} buttons={i=><span>{ABC[i]}</span>}/>
      {routes.map((s,i)=><div className="rt-row" key={s}>
        <button disabled={locked||!m.includes(i)} data-dock={i} aria-label={"Rút "+s} onClick={()=>edit(m.filter((_,k)=>k!==m.lastIndexOf(i)))}>−</button>
        <strong data-pin={i}>{s} × {m.filter(x=>x===i).length}</strong>
        <button disabled={locked||!fits([...m,i])} data-dock={i+3} aria-label={"Bơm "+s} onClick={()=>edit([...m,i])}>+</button>
      </div>)}
    </div></Cable>
  };
}

function game(lesson:string,levels:Challenge[],simulation=lesson,sheet=lesson):ContestGame {
  return {lesson,levels,simulation,sheet};
}
const ring="AB BC CD DE EF FA";
const split="AB BC CD DE EF FA BE";
const forest=["AB BC CD DE EF","AB BC BE ED EF","AF FB BC CD FE","AB AF BE BC CD"];
const roads=(mode:"phieu"|"minimax")=>[
  network(mode,"Hai sườn núi",ring,"A",[3,8,1,5,4,5]),
  network(mode,"Lối xuyên vườn",split,"A",[2,9,5,3,4,7,3]),
  network(mode,"Đường vòng qua hồ",ring+" CF","A",[9,7,2,10,9,8,3]),
  network(mode,"Cửa ngõ cuối",ring+" BF CE","A",mode==="phieu"?[8,2,9,8,9,2,2,6]:[8,5,9,3,8,2,2,1])
];
const routes:Record<string,ContestGame>={
  bfs:game("duyet-do-thi-bfs-dfs",[
    network("bfs","Hai cánh sóng",ring),
    network("bfs","Phát từ bờ đông",split,"D"),
    network("bfs","Nhiều đường tới",ring+" BF CE","F"),
    network("bfs","Ngã tư giữa rừng",forest[1],"B")
  ],"bfs","do-thi-bfs-dfs"),
  khop:game("tim-diem-khop-trong-do-thi-vo-huong",[
    network("khop","Đường dài",forest[0]),
    network("khop","Hai tam giác","AB AF FB BC CD DE EC"),
    network("khop","Trạm ngoài đảo","AB BF FA BC CE EF CD"),
    network("khop","Nhánh cụt","AF BF BC CD DE EC")
  ],"diem-khop-do-thi"),
  scc:game("thanh-phan-lien-thong-manh-kosaraju",[
    network("scc","Chuyến một chiều","AB BF FA BC CD DE EC"),
    network("scc","Vòng ở giữa","AB BC CE EF FB CD","E"),
    network("scc","Cả mạng đi về",split,"C"),
    network("scc","Chỉ một trạm","AB AF BF BC FE CD DE","F")
  ],"kosaraju"),
  phieu:game("icpc-duong-di-voi-tai-nguyen",roads("phieu")),
  "duong-kinh":game("tim-duong-kinh-cay-hai-luot-bfs",forest.map((s,i)=>network("duong-kinh",["Con đường ven rừng","Bốn lá","Xuyên thân cây","Một đầu nhiều nhánh"][i],s))),
  lca:game("icpc-cay-lca-rmq-euler",forest.map((s,i)=>network("lca",["Lên tới gốc","Hai lá chung nhánh","Về ngã ba","Tổ tiên ở ngay đây"][i],s,["CAF","ADF","ADC","FBD"][i]))),
  prufer:game("icpc-cay-tu-ma-prufer",[prufer("Tâm sao","CCCC"),prufer("Cặp thân chính","BBEE"),prufer("Ba điểm tựa","ACEA"),prufer("Cành nối dài","BEFC")]),
  konig:game("icpc-phu-dinh-hai-phia-konig",[
    network("konig","Tập trung ở giữa","BD BE BF"),
    network("konig","Hai vùng gác","AD AE AF BF CF"),
    network("konig","Chuỗi xen kẽ","AD BD BE CE CF"),
    network("konig","Hai cụm chung cổng","AD AE BD BE BF CF")
  ]),
  dinic:game("icpc-luong-dinic",[flow("Van hẹp",[2,1,1,1,1,1,2]),flow("Bẫy ở giữa",[2,2,2,2,2,2,2]),flow("Đổi nhánh",[3,2,1,2,2,1,3]),flow("Ba tầng áp lực",[4,3,2,3,3,3,4])]),
  minimax:game("icpc-nguong-duong-di-minimax-mst",roads("minimax"))
};
export default routes;
