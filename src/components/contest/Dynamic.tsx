import type { Challenge, ContestGame } from "./types";

export const dynamicCards = [
  ["xu",5,"Két xu","Đổi tiền tối ưu","Trả đúng số tiền với ít đồng nhất."],
  ["hai-dau",5,"Đấu tay đôi","DP chênh lệch","Đón trước nước đi của Bíp để thắng thế ở hai đầu dãy."],
  ["ghep-viec",5,"Chia ca","DP bitmask","Phân công từng bạn để cả đội tốn ít công nhất."],
  ["gop-da",5,"Lò hợp nhất","DP đoạn · Knuth","Gộp các khối liền kề với tổng năng lượng nhỏ nhất."],
  ["vong-sao",5,"Quỹ đạo","DP trên vòng","Thắp các sao không kề nhau để gom nhiều điểm nhất."],
  ["ma-tran",5,"Xưởng ma trận","Nhân chuỗi ma trận","Đặt ngoặc bằng cách ghép cặp và tiết kiệm phép nhân."],
  ["domino",5,"Cầu lát gạch","DP biên","Lát kín bảng và đưa đúng các viên ngang qua vạch sáng."],
  ["sos",5,"Đài thu bit","SOS DP","Bắt trọn tín hiệu từ mọi mặt nạ con hợp lệ."],
] as const;

function game(lesson: string, levels: Challenge[], simulation = lesson): ContestGame {
  return {lesson, sheet:lesson, simulation, levels};
}
const range = (n:number) => Array.from({length:n},(_,i)=>i);
const sum = (a:number[]) => a.reduce((x,y)=>x+y,0);
const bits = (x:number,n:number) => x.toString(2).padStart(n,"0");
const valid = (a:number[],n:number) => a.every(i=>Number.isInteger(i)&&i>=0&&i<n);
const distinct = (a:number[]) => new Set(a).size===a.length;
const toggle = (a:number[],i:number) => a.includes(i)?a.filter(x=>x!==i):[...a,i];
const no = (message:string) => ({correct:false,message});
const yes = (message:string) => ({correct:true,message});

function wallet(title:string, coins:number[], target:number):Challenge {
  const dp:number[][] = [[]];
  for (let t=1;t<=target;t++) {
    for (const c of coins) {
      if (dp[t-c] && (!dp[t] || dp[t].length>dp[t-c].length+1)) dp[t]=[...dp[t-c],c];
    }
  }
  const solution=dp[target];
  return {
    title, solution, prompt:`Nộp đúng ${target} với ít xu nhất. Chạm mỗi mệnh giá bao nhiêu lần cũng được, chạm xu đã nộp để lấy lại.`,
    hint:"Thử từng mệnh giá làm đồng cuối. Phần còn lại có thể đổi gọn hơn không?",
    explain:`Một cách tối ưu là ${solution.join(" + ")}. Mỗi tổng t lấy số xu nhỏ nhất của t − c cộng 1, với c là đồng cuối.`,
    check(a){
      if (!a.every(x=>coins.includes(x))||sum(a)!==target) return no("Cần khớp chính xác số tiền trên két.");
      return a.length===solution.length?yes(`Vừa đủ với ${a.length} xu!`):no("Đủ tiền rồi, thử đổi một xu lớn và các đồng lẻ thành ít xu hơn.");
    },
    Board({moves:a,edit,locked}){
      const left=target-sum(a);
      return <div className="dyn">
        <b>{sum(a)} / {target} · {a.length} xu</b>
        <progress value={sum(a)} max={target}/>
        <div className="dyn-row">{coins.map(c=><button className="dyn-coin" key={c} disabled={locked||left<c} onClick={()=>edit([...a,c])}>+{c}</button>)}</div>
        <div className="dyn-row dyn-slot">{a.map((c,i)=><button key={i} aria-label={"Lấy lại "+c} disabled={locked} onClick={()=>edit(a.filter((_,j)=>j!==i))}>{c} ×</button>)}
          {left>0&&<span>Còn thiếu {left}</span>}</div>
      </div>;
    }
  };
}

function duel(title:string, values:number[]):Challenge {
  // Advantage for the side to move. Bíp takes the left tile on ties.
  function best(v:number[]):number {
    if(!v.length) return 0;
    return Math.max(v[0]-best(v.slice(1)), v[v.length-1]-best(v.slice(0,-1)));
  }
  function pick(v:number[]){
    return best(v)===v[0]-best(v.slice(1))?0:1;
  }
  const score=best(values);
  function run(a:number[],demo=false){
    const row=values.slice(), mine:number[]=[], bot:number[]=[], path:number[]=[];
    const take=(i:number)=>(i?row.pop():row.shift())!;
    while(row.length&&(demo||mine.length<a.length)){
      const side=demo?pick(row):a[mine.length];
      path.push(side);
      mine.push(take(side));
      if(row.length)bot.push(take(pick(row)));
    }
    return {row,mine,bot,path};
  }
  return {
    title,solution:run([],true).path,
    prompt:"Bấm Trái hoặc Phải để lấy điểm ở đầu dãy. Bíp lập tức lấy ở một đầu theo chiến lược tối ưu. Tối đa hóa điểm của em trừ điểm Bíp.",
    hint:"Lấy một số sẽ để lại phần còn lại cho đối thủ. Hãy so sánh lợi thế sau khi trừ lợi thế của Bíp.",
    explain:`Chênh lệch tốt nhất là ${score}. Ở mỗi đoạn, so sánh hai đầu sau khi trừ đi chênh lệch tốt nhất của đối thủ trên đoạn còn lại.`,
    check(a){
      if(!valid(a,2)||a.length!==Math.ceil(values.length/2))return no("Hãy lấy hết dãy.");
      const {mine,bot}=run(a);
      return sum(mine)-sum(bot)===score?yes("Bíp không thể ép em xuống thấp hơn!"):no("Có cách giữ lợi thế cao hơn. Thử tránh mở đường cho Bíp lấy số lớn.");
    },
    Board({moves,edit,locked}){
      const {row,mine,bot}=run(moves);
      return <div className="dyn">
        <b>Em {sum(mine)} · Bíp {sum(bot)}</b>
        <div className="dyn-row dyn-duel">{row.map((x,i)=><span key={i}>{x}</span>)}</div>
        <div className="dyn-row">{["← Trái","Phải →"].map((s,i)=><button key={s} disabled={locked||row.length<=i} onClick={()=>edit([...moves,i])}>{s} {row[i?row.length-1:0]}</button>)}</div>
        <div>Em lấy · {mine.join(" + ")||"…"}<br/>Bíp lấy · {bot.join(" + ")||"…"}</div>
      </div>;
    }
  };
}

function assign(title:string, cost:number[][]):Challenge {
  const n=cost.length, jobs=range(n);
  const price=(a:number[])=>sum(a.map((j,i)=>cost[i][j]));
  const plans:number[][]=[[]];
  for(let mask=0;mask<(1<<n);mask++) {
    for(const j of jobs) if(!(mask&(1<<j))){
      const next=mask|(1<<j),a=[...plans[mask],j];
      if(!plans[next]||price(a)<price(plans[next])) plans[next]=a;
    }
  }
  const solution=plans.at(-1)!;
  return {
    title,solution,prompt:"Mỗi hàng là một bạn, mỗi cột là một việc. Chạm chi phí ở hàng đang sáng để giao một việc chưa dùng. Giảm tổng chi phí xuống thấp nhất.",
    hint:"Cột có giá rẻ ở hàng này có thể còn quý hơn ở hàng sau. So sánh các cách dùng cùng tập cột.",
    explain:`Chi phí nhỏ nhất là ${price(solution)}. Mỗi bit 1 đánh dấu một việc đã giao. Với cùng mặt nạ chỉ cần giữ cách rẻ nhất.`,
    check(a){
      if(a.length!==n||!distinct(a)||!valid(a,n))return no("Mỗi bạn cần một việc riêng.");
      return price(a)===price(solution)?yes("Cả đội đã tiết kiệm tối đa!"):no("Còn cách rẻ hơn. Thử nhường việc có ít người làm rẻ cho bạn khác.");
    },
    Board({moves:a,edit,locked}){
      return <div className="dyn">
        <b>Chi phí {price(a)} · Mặt nạ {bits(sum(a.map(x=>1<<x)),n)}</b>
        <div className="dyn-table" style={{gridTemplateColumns:`24px repeat(${n},minmax(0,1fr))`}}>
          <span/>{jobs.map(j=><span key={j}>V{j}</span>)}
          {cost.map((line,i)=><div className="dyn-line" key={i}>
            <strong>{String.fromCharCode(65+i)}</strong>
            {line.map((x,j)=><button key={j} aria-label={`Bạn ${String.fromCharCode(65+i)}, việc ${j}, chi phí ${x}`} aria-pressed={a[i]===j} disabled={locked||a.length!==i||a.includes(j)} onClick={()=>edit([...a,j])}>{x}</button>)}
          </div>)}
        </div>
      </div>;
    }
  };
}

type Piece = {w:number; h:number; label:string};
function join(title:string, sizes:number[], matrix=false):Challenge {
  const start:Piece[]=range(sizes.length-Number(matrix)).map(i=>({
    h:sizes[i], w:matrix?sizes[i+1]:1, label:String.fromCharCode(65+i)
  }));
  function replay(a:number[]){
    const pieces=start.slice();
    const costs:number[]=[];
    for(const i of a){
      const x=pieces[i],y=pieces[i+1];
      if(!x||!y||!Number.isInteger(i))return;
      costs.push(matrix?x.h*x.w*y.w:x.h+y.h);
      pieces.splice(i,2,{h:matrix?x.h:x.h+y.h,w:y.w,label:"("+x.label+y.label+")"});
    }
    return {pieces,costs};
  }
  // Exhaustive search is small here (at most 5! orders) and independent of the student's DP.
  let optimum=Infinity,solution:number[]=[];
  function visit(a:number[]){
    const {pieces,costs}=replay(a)!;
    if(pieces.length===1 && sum(costs)<optimum){solution=a;optimum=sum(costs)}
    for(let i=0;i<pieces.length-1;i++)visit([...a,i]);
  }
  visit([]);
  const result=replay(solution)!;
  return {
    title,solution,
    prompt:matrix?"Chạm × giữa hai ma trận kề nhau. Ghép hết chuỗi với ít phép nhân số nhất. Nhân (a × b) với (b × c) tốn a·b·c.":"Chạm + để gộp hai đống kề nhau. Mỗi lần tốn năng lượng bằng tổng khối lượng hai đống. Gộp còn một đống với ít năng lượng nhất.",
    hint:matrix?"Thứ tự đặt ngoặc quyết định kích thước trung gian. Thử loại một chiều lớn sớm.":"Đống được gộp sớm có thể phải trả phí nhiều lần. Hãy nghĩ hai đoạn nào nên gặp nhau ở lần cuối.",
    explain:`${result.pieces[0].label} tốn ${result.costs.join(" + ")} = ${optimum}. `+(matrix?"Thử từng điểm chia cuối, cộng chi phí hai đoạn và giá nhân hai kết quả.":"Mỗi điểm chia cuối cộng cùng tổng khối lượng đoạn. Tối ưu Knuth giới hạn điểm chia bằng nghiệm của hai đoạn ngắn hơn kề nó."),
    check(a){
      const state=replay(a);
      if(!state||state.pieces.length!==1)return no("Hãy ghép tới khi còn đúng một khối.");
      return sum(state.costs)===optimum?yes("Chi phí đã chạm mức tối thiểu!"):no("Một thứ tự khác ít tốn hơn. Thử đổi cặp ghép đầu tiên hoặc điểm chia cuối.");
    },
    Board({moves,edit,locked}){
      const {pieces,costs}=replay(moves)!;
      return <div className="dyn">
        <b>{matrix?"Phép nhân":"Năng lượng"} · {costs.length?costs.join(" + ")+" = ":""}{sum(costs)}</b>
        <div className="dyn-stack">
          {pieces.map((x,i)=><div key={i}>
            <div className="dyn-piece">
              <span>{x.label}</span>
              {matrix?<span className="dyn-matrix" style={{width:15+x.w*2,height:10+x.h*2}}/>:<span className="dyn-rock" style={{width:Math.min(x.h*4,92)}}/>}
              <b>{x.h}{matrix&&" × "+x.w}</b>
            </div>
            {i+1<pieces.length&&<button disabled={locked} onClick={()=>edit([...moves,i])} aria-label={`Ghép ${x.label} và ${pieces[i+1].label}`}>{matrix?"×":"+"} · Tốn {replay([...moves,i])!.costs.at(-1)}</button>}
          </div>)}
        </div>
      </div>;
    }
  };
}

function orbit(title:string,points:number[]):Challenge {
  const n=points.length, stars=range(n);
  const score=(a:number[])=>sum(a.map(i=>points[i]));
  const adjacent=(a:number[])=>a.some(i=>a.includes((i+1)%n));
  let solution:number[]=[];
  for(let mask=1;mask<(1<<n);mask++){
    const a=stars.filter(i=>mask&(1<<i));
    if(!adjacent(a)&&score(a)>score(solution))solution=a;
  }
  return {
    title,solution,prompt:"Chạm để bật hoặc tắt sao. Gom nhiều điểm nhất nhưng không để hai sao kề nhau cùng sáng, kể cả qua đỉnh vòng.",
    hint:"Thử một lần tắt sao trên cùng và một lần tắt sao ngay bên trái nó. Mỗi lần chỉ còn một dãy thẳng.",
    explain:`Tổng tốt nhất là ${score(solution)}. Ít nhất một trong hai đầu dãy phải tắt. Với mỗi dãy còn lại, so sánh bỏ sao cuối với lấy nó rồi bỏ sao kế bên.`,
    check(a){
      if (!valid(a,n)||!distinct(a)||adjacent(a)) return no("Có cặp quá gần nhau. Tắt một trong hai sao kề.");
      return score(a)===score(solution)?yes("Quỹ đạo sáng nhất!"):no("Còn cách gom nhiều điểm hơn. Thử đổi một sao lấy hai sao hai bên.");
    },
    Board({moves,edit,locked}){
      return <div className="dyn">
        <div className="dyn-orbit">
          <b>{score(moves)} điểm<br/>{adjacent(moves)?"Kề nhau!":"★"}</b>
          {points.map((x,i)=>{
            const angle=2*Math.PI*i/n;
            return <button key={i} aria-label={`Sao ${i+1}, ${x} điểm`} aria-pressed={moves.includes(i)} disabled={locked}
              style={{left:50+50*Math.sin(angle)+"%",top:50-50*Math.cos(angle)+"%"}} onClick={()=>edit(toggle(moves,i))}>{x}</button>;
          })}
        </div>
      </div>;
    }
  };
}

function bridge(title:string,h:number,w:number,target:number):Challenge {
  // Index in column order, least significant bit at top.
  const cut=Math.floor(w/2), size=w*h;
  function replay(a:number[]){
    const cells=Array<number>(size).fill(0);
    let mask=0;
    const path:number[]=[];
    for(const d of a){
      const k=cells.indexOf(0), end=k+(d?h:1);
      if(k<0||end>=size||cells[end]||(!d&&(k+1)%h===0)||(d!==0&&d!==1))return;
      cells[k]=cells[end]=path.length+1;
      path.push(d);
      if(d&&Math.floor(k/h)===cut-1)mask|=1<<(k%h);
    }
    return {cells,mask};
  }
  function search(a:number[]):number[]|undefined{
    const state=replay(a);
    if(!state)return;
    if(a.length*2===size)return state.mask===target?a:undefined;
    return search([...a,0])??search([...a,1]);
  }
  const solution=search([])!;
  return {
    title,solution,prompt:`Lát từ ô ★ theo từng cột. Viên ngang bắc qua vạch vàng phải đúng ở hàng ${range(h).filter(i=>target&(1<<i)).map(i=>i+1).join(", ")} tính từ trên xuống.`,
    hint:"Bit thấp nhất ở hàng trên. Muốn bit bằng 1, hãy đặt ngang khi sao nằm ngay bên trái vạch ở hàng đó.",
    explain:`Mặt nạ ${bits(target,h)} ghi các ô ngay sau vạch đã có gạch. DP cộng số cách đạt cùng mặt nạ vì phần còn lại chỉ phụ thuộc các ô nhô sang.`,
    check(a){
      const state=replay(a);
      if(!state||state.cells.includes(0))return no("Bảng còn khoảng trống. Hoàn tác nếu đường lát bị kẹt.");
      return state.mask===target?yes("Cầu kín và khớp biên!"):no("Bảng đã kín nhưng viên qua vạch chưa đúng hàng. So sánh từng bit với đích.");
    },
    Board({moves:a,edit,locked}){
      const {cells,mask}=replay(a)!;
      return <div className="dyn">
        <b>Biên {bits(mask,h)} · Đích {bits(target,h)}</b>
        <div className="dyn-tiles" style={{gridTemplateColumns:`repeat(${w},1fr)`}}>
          {cells.map((num,i)=><span key={i} style={{gridRow:i%h+1,gridColumn:Math.floor(i/h)+1}} data-paint={num?num%3:""}>{num|| (cells.indexOf(0)===i?"★":"")}</span>)}
        </div>
        <div className="dyn-row">{["↕ Dọc","↔ Ngang"].map((s,i)=><button key={i} disabled={locked||!replay([...a,i])} onClick={()=>edit([...a,i])}>{s}</button>)}</div>
      </div>;
    }
  };
}

function signal(title:string,n:number,mask:number):Challenge {
  const masks=range(1<<n),solution=masks.filter(i=>(i&mask)===i);
  const amount=(i:number)=>(i*7+mask)%13+1;
  const score=(a:number[])=>sum(a.map(amount));
  return {
    title,solution,prompt:`Đích ${bits(mask,n)}. Chọn mọi mặt nạ con để cộng tín hiệu, kể cả tập rỗng và chính đích. Chạm lần nữa để bỏ.`,
    hint:"Ở nơi đích có bit 0, mọi mặt nạ con cũng phải có bit 0. Các vị trí còn lại được chọn tự do.",
    explain:`Có ${solution.length} mặt nạ con, tổng tín hiệu ${score(solution)}. SOS DP lần lượt cộng từ trạng thái tắt một bit vào trạng thái bật bit ấy.`,
    check(a){
      if(!distinct(a)||a.some(i=>!solution.includes(i)))return no("Có tín hiệu bật bit ngoài đích. So từng cột bit.");
      return a.length===solution.length?yes(`Thu đủ ${score(a)} đơn vị!`):no("Còn thiếu mặt nạ. Mỗi bit 1 của đích cho hai lựa chọn.");
    },
    Board({moves:a,edit,locked}){
      return <div className="dyn">
        <b>Đã thu {a.length} · Tổng {score(a)}</b>
        <div className="dyn-signals">{masks.map(i=><button key={i} aria-pressed={a.includes(i)} disabled={locked} onClick={()=>edit(toggle(a,i))}>
          <code>{bits(i,n)}</code><small>+{amount(i)}</small>
        </button>)}</div>
      </div>;
    }
  };
}

const dynamic:Record<string,ContestGame>={
  xu:game("doi-tien-it-xu-nhat-khong-gioi-han",[
    wallet("Mở két đầu tiên",[1,3,4],6),wallet("Đổi vé tàu",[1,5,7],15),
    wallet("Két thiếu đồng lẻ",[3,5,8],17),wallet("Quầy cuối ngày",[2,7,9,12],28)
  ],"hsg11-dp-doi-tien-so-dong-xu-it-nhat"),
  "hai-dau":game("hsg11-dp-tro-choi-lay-hai-dau-doan",[
    duel("Miếng mồi lớn",[8,15,3,7]),duel("Kho báu ở giữa",[1,3,12,8,6]),
    duel("Đường lùi",[4,9,3,11,15,7]),duel("Ván quyết định",[7,5,2,13,1,9,4,6])
  ]),
  "ghep-viec":game("quy-hoach-dong-bitmask-ghep-viec",[
    assign("Chia ca trực",[[2,3,7],[1,8,5],[6,5,2]]),
    assign("Đội thu hoạch",[[3,6,2],[4,8,1],[5,9,7]]),
    assign("Tổ kỹ thuật",[[1,4,7,3],[1,7,6,8],[8,2,4,9],[7,5,3,2]]),
    assign("Ngày hội Tin",[[8,6,3,1,7],[4,9,7,5,2],[6,5,8,2,9],[4,2,6,1,8],[7,8,1,9,9]])
  ]),
  "gop-da":game("icpc-dp-knuth-gop-da",[
    join("Ba mảnh đá",[7,2,3]),join("Hai bờ lò",[5,4,4,6]),
    join("Tinh thể nhẹ",[2,9,4,7,1]),join("Mỏ sâu",[6,2,8,5,1,4])
  ]),
  "vong-sao":game("hsg11-dp-tren-vong-tron-khong-ke-nhau",[
    orbit("Hai đầu gặp nhau",[8,2,4,3,7]),orbit("Bán nguyệt",[6,5,7,8,2,4]),
    orbit("Sao mai",[3,7,4,6,9,4,8]),orbit("Vành thiên hà",[8,9,4,1,7,3,6,8])
  ]),
  "ma-tran":game("hsg11-dp-chuoi-ma-tran",[
    join("Ba khung hình",[5,2,8,3],true),join("Thu hẹp chiều",[2,8,3,9,7],true),
    join("Dải màu",[6,2,5,7,1,3],true),join("Máy chiếu lớn",[9,4,1,7,3,6,2],true)
  ]),
  domino:game("icpc-dp-profile-lat-domino",[
    bridge("Bắc nhịp trên",3,2,1),bridge("Ba nhịp song song",3,2,7),
    bridge("Hai hàng giữa",4,4,6),bridge("Qua suối rộng",4,6,9)
  ]),
  sos:game("icpc-sos-dp-tong-tap-con",[
    signal("Sóng ngắn",3,2),signal("Hai đèn",3,5),signal("Bit cao",4,12),signal("Chùm tín hiệu",4,11)
  ])
};
export default dynamic;
