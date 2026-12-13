import Cable from "./Cable";
import type { Challenge, ContestGame } from "./types";

export const networkCards = [
  ["euler",3,"Một nét mực","Đường đi Euler","Đi hết mọi cạnh mà không tô lại nét nào."],
  ["hamilton",3,"Hộ chiếu sao","Hamilton và bitmask","Ghé mỗi trạm một lần và thắp sáng sáu bit."],
  ["topo",3,"Bệ phóng","Sắp xếp topo","Kích hoạt trạm theo chiều phụ thuộc của mũi tên."],
  ["to-mau",3,"Đèn hội","Tô màu đồ thị","Đổi màu đèn để hai đầu mỗi dây khác màu."],
  ["cau",3,"Mạch sống","Cầu của đồ thị","Đánh dấu các dây mà nếu đứt sẽ chia cắt mạng."],
  ["cay-doc-lap",3,"Vườn đom đóm","DP cây · Tập độc lập","Chọn các đỉnh không kề nhau để thu nhiều điểm nhất."],
  ["cay-ghep",3,"Song hành","DP cây · Ghép cạnh","Ghép các cặp đỉnh rời nhau sao cho tổng điểm lớn nhất."],
  ["goc-dong",3,"Rễ dịch chuyển","Cây con khi đổi gốc","Xác định nhánh con sau khi cây đổi gốc."],
] as const;

type Mode = typeof networkCards[number][0];
type Edge = [number,number];
const letters = "ABCDEF";
const vertices = [0,1,2,3,4,5];
const points = [[14,26],[14,74],[50,18],[50,82],[86,26],[86,74]];
const names = (values:number[]) => values.map(v=>letters[v]).join(" → ");
const decode = (line:string) => [...line].map(s=>letters.indexOf(s));
const unique = (values:number[]) => new Set(values).size === values.length;
const toggle = (values:number[],v:number) => values.includes(v)?values.filter(x=>x!==v):[...values,v];
const sum = (selected:number[], weights:number[]) => selected.reduce((a,i)=>a+weights[i],0);
const hues = ["chưa tô","bạc hà","cam","tím"];

// Tiny boards allow exhaustive scoring independent of the order of the player's moves.
function round(mode:Mode,title:string,links:string,weights:number[]=[],query=""): Challenge {
  const labels = links.split(" ");
  const edges = labels.map(s=>decode(s) as Edge);
  const [root,target] = decode(query);
  const euler = mode==="euler", walk = euler || mode==="hamilton";
  const topo = mode==="topo", paint = mode==="to-mau", reroot = mode==="goc-dong";
  const pairing = mode==="cay-ghep", bridge = mode==="cau", byEdge = pairing || bridge;
  const weighted = pairing || mode==="cay-doc-lap";
  const items = byEdge ? labels.map((_,i)=>i) : vertices;
  const palette = weights[0];
  const rank = (route:number[],i:number) => route.indexOf(i);
  const wire = (a:number,b:number) => edges.findIndex(([u,v])=>(u===a&&v===b)||(u===b&&v===a));
  const steps = (route:number[]) => route.slice(1).map((v,i)=>wire(route[i],v));
  function reach(start:number,skip=-1) {
    const seen = [start];
    for (const v of seen) edges.forEach(([a,b],i)=>{
      if (i===skip || (v!==a && v!==b)) return;
      const next = v===a ? b : a;
      if (!seen.includes(next)) seen.push(next);
    });
    return seen;
  }
  function conflict(m:number[],i:number) {
    const [a,b] = edges[i];
    if (topo) return m.includes(b)&&(!m.includes(a)||rank(m,a)>rank(m,b));
    if (paint) return !!m[a] && m[a]===m[b];
    if (pairing) return m.includes(i)&&m.some(j=>j!==i&&edges[j].some(v=>a===v||b===v));
    return mode==="cay-doc-lap"&&m.includes(a)&&m.includes(b);
  }
  function canAppend(route:number[],v:number) {
    if (topo) return !route.includes(v)&&edges.every(([a,b])=>b!==v||route.includes(a));
    if (!route.length) return true;
    const i = wire(route[route.length-1],v);
    return i>=0 && (euler?!steps(route).includes(i):!route.includes(v));
  }
  const length = euler ? edges.length+1 : vertices.length;
  function solve(m:number[]):number[] | undefined {
    if (m.length===length) return m;
    for (const v of paint ? vertices.slice(1,palette+1) : vertices) {
      const next = [...m,v];
      if (paint ? edges.some((_,i)=>conflict(next,i)) : !canAppend(m,v)) continue;
      const result = solve(next);
      if (result) return result;
    }
  }
  function sample():number[] {
    if (walk||topo||paint) return solve([]) ?? [];
    if (bridge) return items.filter(i=>reach(0,i).length<vertices.length);
    if (reroot) {
      if (root===target) return vertices;
      const parentEdge = edges.findIndex((edge,i)=>edge.includes(target)&&!reach(root,i).includes(target));
      return reach(target,parentEdge);
    }
    let best:number[]=[];
    for (let mask=1;mask<1<<items.length;mask++) {
      const subset = items.filter(i=>mask&(1<<i));
      if (!edges.some((_,i)=>conflict(subset,i))&&sum(subset,weights)>sum(best,weights)) best=subset;
    }
    return best;
  }
  const solution = sample();
  const optimum = weighted ? sum(solution,weights) : 0;
  const describe = (list:number[]) => list.map(i=>byEdge?labels[i]:letters[i]).join(", ") || "∅";
  const odd = vertices.filter(v=>edges.filter(edge=>edge.includes(v)).length%2);
  const [prompt,hint,explain] = {
    euler:["Chạm lần lượt các đỉnh để vẽ mỗi cạnh đúng một lần. Được ghé lại đỉnh.",
      odd.length?"Bắt đầu tại một trong hai đỉnh bậc lẻ.":"Mọi đỉnh có bậc chẵn. Hãy khép kín đường đi.",
      odd.length?"Hai đỉnh bậc lẻ "+describe(odd)+" là hai đầu đường đi.":"Mỗi lần vào có một lần ra. Nét cuối trở về nơi bắt đầu."],
    hamilton:["Chạm theo lộ trình đi qua mỗi đỉnh đúng một lần. Không cần đi hết cạnh.",
      "Đỉnh chỉ có một lối ra phải ở đầu hoặc cuối. Cẩn thận đừng cô lập một đỉnh chưa thăm.",
      "Mỗi bước bật thêm một bit. Sáu bit sáng và các bước đều nối nhau tạo thành đường Hamilton."],
    topo:["Chạm các trạm theo thứ tự khởi động. Với X → Y, phải bật X trước Y.",
      "Tìm đỉnh không có mũi tên đi vào, rồi bỏ qua các mũi tên xuất phát từ đỉnh đã bật.",
      "Khi bật mỗi trạm, mọi trạm dẫn vào nó đều đã hoạt động. Có thể có nhiều thứ tự đúng."],
    "to-mau":["Chạm nhiều lần để đổi màu mỗi đèn. Dùng tối đa "+palette+" màu, hai đèn nối dây phải khác màu.",
      palette===2?"Thử xen kẽ hai màu theo từng cạnh.":"Ba đèn tạo thành tam giác phải mang ba màu khác nhau.",
      "Mỗi dây nối hai số màu khác nhau. Khi hết màu hợp lệ, quay lại đổi màu đỉnh đã tô trước đó."],
    cau:["Chọn từng dây bên dưới để đánh dấu tất cả cạnh cầu. Xét việc ngắt từng dây riêng lẻ.",
      "Dây nằm trên một chu trình luôn có đường vòng, nên không phải cầu.",
      "Nếu cắt riêng một trong các dây "+describe(solution)+", hai đầu dây không còn đường nối khác."],
    "cay-doc-lap":["Chọn các đỉnh có tổng điểm lớn nhất. Không chọn hai đỉnh nối trực tiếp.",
      "So sánh lấy đỉnh cha và bỏ mọi con với bỏ cha và tối ưu riêng từng nhánh.",
      "Tối đa "+optimum+" điểm. Chọn một đỉnh chỉ buộc bỏ các đỉnh kề, vẫn có thể chọn các cháu."],
    "cay-ghep":["Chọn các dây bên dưới để tối đa tổng điểm. Mỗi đỉnh được ghép nhiều nhất một lần.",
      "Một dây điểm cao có thể chặn hai dây có tổng tốt hơn. So sánh cả hai phương án.",
      "Tối đa "+optimum+" điểm. Mỗi đỉnh ghép với tối đa một con nếu chưa ghép với cha."],
    "goc-dong":["Gốc mới là "+letters[root]+". Chọn toàn bộ cây con tại "+letters[target]+", kể cả chính đỉnh đó.",
      root===target?"Cây con của gốc có bỏ sót đỉnh nào không?":"Từ đỉnh cần xét, chặn cạnh đầu tiên hướng về gốc mới.",
      root===target?"Đỉnh cần xét là gốc nên cây con gồm mọi đỉnh.":"Sau khi chặn lối về gốc, miền còn lại từ "+letters[target]+" gồm "+describe(solution)+"."],
  }[mode];
  function check(m:number[]) {
    const fail = (message:string)=>({correct:false,message});
    if (!m.length) return fail("Bàn còn trống. Hãy thử một nước đi.");
    if (paint) {
      if (m.length!==vertices.length || vertices.some(i=>!Number.isInteger(m[i])||m[i]<1||m[i]>palette)) return fail("Vẫn còn đèn chưa được tô.");
    } else if (m.some(v=>!items.includes(v)) || (!euler&&!unique(m))) return fail("Kiểm tra lại các vị trí đã chọn trùng hoặc ngoài bàn.");
    if (walk||topo) {
      const wrong = m.findIndex((v,i)=>!canAppend(m.slice(0,i),v));
      if (wrong>=0) return fail("Tại "+letters[m[wrong]]+(topo?" còn điều kiện chưa thỏa.":" không có lối đi hợp lệ."));
      if (m.length!==length) return fail(m.length && !vertices.some(v=>canAppend(m,v))?"Đã hết lối đi. Hoàn tác để thử một nhánh khác.":"Hành trình chưa đủ. Thử thêm bước nữa.");
    }
    const bad = edges.findIndex((_,i)=>conflict(m,i));
    if (bad>=0) return fail(labels[bad]+(paint?" đang nối hai màu giống nhau.":pairing?" dùng chung đỉnh với dây khác.":" có cả hai đầu cùng được chọn."));
    if (weighted && sum(m,weights)!==optimum) return fail("Đúng quy tắc rồi, nhưng vẫn có thể tăng tổng điểm.");
    if (bridge||reroot) {
      const extra = m.find(i=>!solution.includes(i));
      if (extra!==undefined) return fail(bridge?labels[extra]+" có đường vòng nối hai đầu.":letters[extra]+" nằm ngoài nhánh cần lấy.");
      if (m.length!==solution.length) return fail(bridge?"Vẫn còn một dây không thể đi vòng.":"Chưa gom đủ mọi đỉnh trong nhánh.");
    }
    return {correct:true,message:walk||topo?names(m):paint?"Không còn hai đèn kề trùng màu.":"Đã chọn đúng "+describe(m)+"."};
  }
  const Board:Challenge["Board"] = ({moves:m,edit,locked})=>{
    const trail = steps(m);
    const active = (i:number)=>{
      const [a,b] = edges[i];
      if (walk) return trail.includes(i);
      if (byEdge) return m.includes(i);
      if (topo) return m.includes(a);
      if (paint) return m[a]&&m[b];
      return reroot && m.includes(a)&&m.includes(b);
    };
    const blocked = edges.filter((_,i)=>conflict(m,i)).length;
    function pick(v:number) {
      if (paint) {
        const colors = vertices.map(i=>m[i]||0);
        colors[v]=(colors[v]+1)%(palette+1);
        edit(colors);
      } else if (walk || topo) edit([...m,v]);
      else edit(toggle(m,v));
    }
    const counter = weighted ? sum(m,weights)+" điểm"
      : paint ? m.filter(Boolean).length+"/6 đèn"
      : euler ? trail.length+"/"+edges.length+" cạnh"
      : mode==="hamilton" ? "FEDCBA · "+vertices.map(v=>+m.includes(v)).reverse().join("")
      : m.length+(bridge?" dây":" đỉnh");
    const chain=walk||topo;
    return <Cable locked={locked} bin={!byEdge&&!chain}
      hint={byEdge?"Kéo giữa hai đầu dây để chọn hoặc bỏ":chain?"Kéo từ trạm hiện tại sang trạm tiếp theo":paint?"Kéo đèn vào đây để đổi màu":"Kéo trạm vào đây để chọn hoặc bỏ"}
      valid={(a,b)=>byEdge?wire(a,b)>=0:!chain||canAppend(m.length?m:[a],b)}
      connect={(a,b)=>byEdge?edit(toggle(m,wire(a,b))):chain?edit(m.length?[...m,b]:[a,b]):pick(a)}>
      <div className="net-puzzle">
      <div className="net-score" role="status">
        <b>{counter}</b>
        {blocked>0 ? <em>{blocked} dây xung đột</em>
          : reroot ? <span>★ Gốc {letters[root]} · Nhánh {letters[target]}</span>
          : paint ? <span>{palette} màu</span>
          : (walk||topo)&&m.length>0&&m.length<length&&!vertices.some(v=>canAppend(m,v)) ? <em>Hết lối · Hãy hoàn tác</em>
          : null}
      </div>
      <div className="net-grid">
        <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
          {edges.map(([a,b],i)=>{
            const [x,y]=points[a], [u,v]=points[b];
            const arrowAngle = Math.atan2((v-y)*2,(u-x)*3)*180/Math.PI;
            const color = conflict(m,i)?"#ff907d":active(i)?"#85ffcd":"#87a7c4";
            return <g key={i}>
              <line x1={x*3} y1={y*2} x2={u*3} y2={v*2} stroke={color} strokeWidth={active(i)?5:3} strokeDasharray={bridge&&active(i)?"6 4":undefined}/>
              {topo && <path d="M-8 -8 L7 0 -8 8Z" transform={"translate("+(x+u)*1.5+" "+(y+v)+") rotate("+arrowAngle+")"} fill={color}/>}
            </g>;
          })}
        </svg>
        {vertices.map(i=>{
          const colors = paint?m[i]||0:0;
          const selected = paint ? !!colors : byEdge ? m.some(j=>edges[j].includes(i)) : m.includes(i);
          const sub = paint ? colors||"·" : mode==="cay-doc-lap"?weights[i]:topo&&selected?"#"+(m.indexOf(i)+1):null;
          const content = <>{reroot&&i===root?"★":""}{letters[i]}{sub!==null&&<small>{sub}</small>}</>;
          const pos = {left:points[i][0]+"%",top:points[i][1]+"%"};
          if (byEdge) return <span data-pin={i} data-dock={i} key={i} style={pos} className="net-node" data-on={selected}>{content}</span>;
          const desc = paint ? hues[colors] : mode==="cay-doc-lap" ? weights[i]+" điểm"
            : topo ? "cần "+(edges.filter(([,b])=>b===i).map(([a])=>letters[a]).join(", ")||"không trạm nào")
            : "kề "+vertices.filter(v=>wire(i,v)!==-1).map(v=>letters[v]).join(", ");
          return <button key={i} className="net-node" data-on={selected} data-color={colors}
            data-current={(walk||topo)&&m.at(-1)===i} style={pos}
            aria-label={letters[i]+", "+desc} aria-pressed={selected}
            data-pin={!chain||!m.length||m.at(-1)===i?i:undefined} data-dock={chain?i:undefined}
            disabled={locked||chain&&m.at(-1)!==i&&!canAppend(m,i)}
            onClick={()=>{if(!chain||canAppend(m,i))pick(i)}}>{content}</button>;
        })}
      </div>
      {byEdge && <div className="net-wires">{labels.map((label,i)=>
        <button key={label} disabled={locked} aria-pressed={m.includes(i)} onClick={()=>edit(toggle(m,i))}>
          {label}{pairing&&<small>{weights[i]} đ</small>}
        </button>)}</div>}
      <div className="net-trace">{walk||topo? names(m)||"Chọn trạm bắt đầu" :
        paint?"· = tắt · 1 bạc hà · 2 cam"+(palette>2?" · 3 tím":"") :
        "Đã chọn · "+describe(m)}</div>
    </div></Cable>;
  };
  return {title,solution,hint,prompt,explain,Board,check};
}

function game(lesson:string,levels:Challenge[],simulation=lesson):ContestGame {
  return {lesson,sheet:lesson,simulation,levels};
}
const trees = ["AB AC CD CE EF","AB BC CD DE EF","AC BC CD DE DF","AB BD DC CE DF"];
const networks:Record<Mode,ContestGame> = {
  euler:game("duong-di-euler",[
    round("euler","Nét tròn đầu tiên","AB AC CE EF FD DB"),
    round("euler","Chốt ở giữa","AB AC CE EF FD DB CD"),
    round("euler","Hai cánh diều","AB AC BC CD DE EF FD"),
    round("euler","Đường chéo cuối phố","AB AC CD DB BC CE EF FD"),
  ]),
  hamilton:game("duong-di-hamilton-voi-bitmask",[
    round("hamilton","Con đường ngoằn ngoèo","AB BC CD DE EF"),
    round("hamilton","Hai ga cuối","AC BC BD CD DE EF"),
    round("hamilton","Từ tam giác sang tam giác","AB AC BC CD DE DF EF"),
    round("hamilton","Đừng quên trạm lá","AB BD DC BC CE DF DE"),
  ]),
  topo:game("sap-xep-to-po-do-thi",[
    round("topo","Hai luồng công việc","AC DB CE FD"),
    round("topo","Hội quân ở giữa","AC BC CD DE DF"),
    round("topo","Đếm ngược bên phải","EC FC CD DB CA BA"),
    round("topo","Giải mã liên hoàn","BA AC BD DC EC FE FD"),
  ],"sap-xep-topo"),
  "to-mau":game("to-mau-do-thi-quay-lui",[
    round("to-mau","Đêm hai sắc","AB BC CD DE EF",[2]),
    round("to-mau","Thắp cầu thang","AB BD AC CD CE DF EF",[2]),
    round("to-mau","Thêm sắc tím","AB BD DA AC CE DE EF",[3]),
    round("to-mau","Bốn tam giác","AB AC BC BD CD CE DE DF EF",[3]),
  ]),
  cau:game("tim-cau-do-thi-vo-huong",[
    round("cau","Hai hòn đảo","AB BC AC CD DE EF DF"),
    round("cau","Hai đuôi sao","AB BC CD BD DE EF"),
    round("cau","Quảng trường và ngõ cụt","AB AC CD BD CE DF"),
    round("cau","Một vòng ở cuối","AC BC CD CE DF EF"),
  ],"cau-do-thi"),
  "cay-doc-lap":game("icpc-cay-dp-chon-dinh-khong-ke",[
    round("cay-doc-lap","Chọn đèn ở lá",trees[0],[5,4,8,4,6,3]),
    round("cay-doc-lap","Dải sáng xen kẽ",trees[1],[4,7,5,3,4,8]),
    round("cay-doc-lap","Hai vùng lân cận",trees[2],[3,4,9,8,5,4]),
    round("cay-doc-lap","Ánh đèn hao pin",trees[3],[-2,4,3,9,6,-1]),
  ]),
  "cay-ghep":game("icpc-cay-dp-ghep-canh",[
    round("cay-ghep","Ba đôi bạn",trees[0],[4,5,6,2,4]),
    round("cay-ghep","Chia đội dọc đường",trees[1],[5,9,5,8,5]),
    round("cay-ghep","Hai phía cân bằng",trees[2],[7,3,9,6,5]),
    round("cay-ghep","Từ chối điểm âm",trees[3],[5,8,-2,4,7]),
  ]),
  "goc-dong":game("icpc-goc-dong-doi-cay-con",[
    round("goc-dong","Dời gốc ra lá",trees[0],[],"BE"),
    round("goc-dong","Đảo chiều thân cây",trees[1],[],"FD"),
    round("goc-dong","Cắt đúng phía",trees[2],[],"EC"),
    round("goc-dong","Trở về gốc",trees[3],[],"DD"),
  ]),
};
export default networks;
