import type { Challenge, ContestGame } from "./types";

export const planCards = [
  ["lcs",9,"Chòm sao đôi","Dãy con chung dài nhất","Nối các cặp chữ giống nhau mà vẫn giữ thứ tự ở cả hai dãy."],
  ["edit",9,"Bàn sửa chữ","Khoảng cách chỉnh sửa","Biến đổi dải chữ bằng ít lần chèn, xóa và thay nhất."],
  ["cat-guong",9,"Tiệm cắt gương","DP tách chuỗi đối xứng","Dùng ít nhát cắt nhất để mỗi mảnh là chuỗi đối xứng."],
  ["tach-tu",9,"Thợ ghép từ","DP tiền tố","Tìm lối ghép qua từ điển để viết đúng cả thông điệp."],
  ["chia-day",9,"Cân đoàn tàu","DP phân đoạn","Tách các toa thành k nhóm sao cho tổng bình phương tải nhỏ nhất."],
  ["lich-diem",9,"Sân khấu nhỏ","Lịch trọng số","Xếp các tiết mục không trùng giờ để đạt nhiều điểm nhất."],
  ["phi-doi",9,"Đường ray kép","DP chuyển trạng thái","Chọn tuyến từng ngày để tiết kiệm cả vé và phí chuyển tuyến."],
  ["khu-vuon",9,"Vườn xanh","Hình chữ nhật toàn 1","Khoanh luống chữ nhật toàn ô 1 có diện tích lớn nhất."],
  ["balo-gia",9,"Hành lý nhẹ","ICPC · Ba lô theo giá trị","Đóng gói nhẹ nhất để đạt đúng số điểm yêu cầu."],
  ["tranh-mau",9,"Cổng tín hiệu","ICPC · Aho–Corasick và DP","Mở đúng các nhánh nhị phân không sinh mẫu cấm."],
] as const;

const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const game=(lesson:string,levels:Challenge[]):ContestGame=>({lesson,simulation:lesson,sheet:lesson,levels});
const result=(correct:boolean,message:string)=>({correct,message:correct?"Đúng mục tiêu!":message});
const toggle=(a:number[],x:number)=>a.includes(x)?a.filter(i=>i!==x):[...a,x];
const valid=(a:number[],n:number)=>a.every(i=>Number.isInteger(i)&&i>=0&&i<n);
const subset=(a:number[],n:number)=>valid(a,n)&&new Set(a).size===a.length;
const sum=(a:number[])=>a.reduce((s,x)=>s+x,0);
// Tiny boards let us score every admissible arrangement, including ties.
function best(n:number,cost:(a:number[])=>number) {
  let solution:number[]=[],opt=Infinity;
  for(let mask=0;mask<2**n;mask++) {
    const a=range(n).filter(i=>mask&(1<<i));
    const score=cost(a);
    if(score<opt){solution=a;opt=score}
  }
  return {solution,opt};
}

function stars(a:string,b:string):Challenge {
  const w=b.length, h=a.length, x=(i:number)=>i%w,y=(i:number)=>Math.floor(i/w);
  const match=(i:number)=>a[y(i)]===b[x(i)];
  const follows=(i:number,j:number)=>x(i)>x(j)&&y(i)>y(j);
  const path:number[][]=[];
  for(const i of range(w*h)) {
    const parent=path.filter((_,j)=>follows(i,j)).reduce((p,q)=>p.length>=q.length?p:q,[]);
    path.push(match(i)?[...parent,i]:[]);
  }
  const solution=path.reduce((p,q)=>p.length>=q.length?p:q);
  const spell=(m:number[])=>m.map(i=>a[y(i)]).join("");
  return {
    title:a+" và "+b,prompt:"Chạm các sao ghép hai chữ giống nhau. Mỗi sao mới phải ở hàng thấp hơn và cột xa hơn về bên phải. Tạo dãy dài nhất.",
    hint:"Đừng dừng ở sao gần nhất. Cân nhắc số sao còn có thể nối ở góc dưới phải.",
    solution,explain:"Một dãy tối ưu là "+spell(solution)+". Đi xuống và sang phải giữ nguyên thứ tự ký tự ở cả hai chuỗi.",
    check:m=>result(valid(m,w*h)&&m.length===solution.length&&m.every((i,j)=>match(i)&&(!j||follows(i,m[j-1]))),"Còn đường dài hơn. Thử lùi lại một sao."),
    Board:({moves:m,locked,edit})=><div className="pln">
      <strong>{spell(m)||"Chưa chọn sao"} · {m.length} chữ</strong>
      <div className="pln-grid" style={{gridTemplateColumns:"20px repeat("+w+",1fr)"}}>
        <span/>{[...b].map((c,j)=><b key={j}>{c}</b>)}
        {[...a].map((c,r)=><div className="pln-line" key={r}><b>{c}</b>{range(w).map(j=>{
          const i=r*w+j;
          return <button key={i} aria-label={c+" và "+b[j]+", hàng "+(r+1)+", cột "+(j+1)} aria-pressed={m.includes(i)} disabled={locked||!match(i)||!!m.length&&!follows(i,m[m.length-1])} onClick={()=>edit([...m,i])}>{m.includes(i)?m.indexOf(i)+1:match(i)?"★":"·"}</button>
        })}</div>)}
      </div>
    </div>
  };
}

function letters(a:string,b:string):Challenge {
  const choices=["Giữ","Thay","Xóa","Chèn"];
  function trace(m:number[]){
    let i=0,j=0,cost=0;
    const allowed=()=>[i<a.length&&j<b.length&&a[i]===b[j],i<a.length&&j<b.length&&a[i]!==b[j],i<a.length,j<b.length];
    for(const op of m){
      if(!allowed()[op])return {i,j,cost:Infinity,allowed:allowed()};
      if(op!==3)i++;
      if(op!==2)j++;
      if(op)cost++;
    }
    return {i,j,cost,allowed:allowed()};
  }
  let opt=Infinity,solution:number[]=[];
  function search(path:number[]){
    const {cost,i,j,allowed}=trace(path);
    if(cost>=opt)return;
    if(i===a.length&&j===b.length){opt=cost;solution=path;return}
    allowed.forEach((yes,k)=>{if(yes)search([...path,k])});
  }
  search([]);
  return {
    title:a+" → "+b,prompt:"Đọc từ trái sang phải. Giữ chữ trùng miễn phí. Thay, xóa hoặc chèn chữ đích tốn 1 điểm. Dùng hết hai dải với ít điểm nhất.",
    hint:"Nếu xóa một chữ giúp cả đoạn sau khớp ngay, thử xóa thay vì thay liên tục.",
    solution,explain:"Chi phí nhỏ nhất là "+opt+". Giữ và thay tiến cả hai dải, xóa chỉ tiến dải nguồn, chèn chỉ tiến dải đích.",
    check:m=>{
      const {i,j,cost}=trace(m);
      return result(i===a.length&&j===b.length&&cost===opt,i<a.length||j<b.length?"Chưa đọc hết hai dải.":"Có lộ trình ít thao tác tốn điểm hơn.");
    },
    Board:({moves:m,edit,locked})=>{
      const {i,j,cost,allowed}=trace(m);
      return <div className="pln">
        <div>Nguồn · <b>{a.slice(i)||"✓"}</b></div>
        <div>Đích · <b>{b.slice(j)||"✓"}</b></div>
        <strong>Đã viết {b.slice(0,j)||"∅"} · Tốn {cost}</strong>
        <div className="pln-wrap">{choices.map((op,k)=><button key={k} disabled={locked||!allowed[k]} onClick={()=>edit([...m,k])}>{op} {allowed[k]?(k===2?a[i]:b[j]):""}</button>)}</div>
        <small>{m.map(k=>choices[k]).join(" → ")}</small>
      </div>;
    }
  };
}

function cuts(data:string|number[],k=0):Challenge {
  const a=Array.from(typeof data==="string"?data.split(""):data.map(String));
  const mirror=typeof data==="string";
  const parts=(m:number[])=>[...m,a.length-1].map((end,i)=>a.slice(i?m[i-1]+1:0,end+1));
  const values=(m:number[])=>parts(m).map(p=>sum(p.map(Number))**2);
  const pal=(p:string[])=>p.join("")===[...p].reverse().join("");
  function cost(m:number[]){
    return mirror?(parts(m).every(pal)?m.length:Infinity):m.length===k-1?sum(values(m)):Infinity;
  }
  const {solution,opt}=best(a.length-1,cost);
  return {
    title:mirror?"Gương "+data:a.length+" toa · "+k+" nhóm",
    prompt:mirror?"Chạm một chữ để cắt ngay sau chữ đó. Dùng ít nhát nhất để mọi đoạn đọc xuôi và ngược giống nhau.":"Chạm một toa để cắt sau nó. Chia thành "+k+" nhóm liên tiếp sao cho tổng bình phương tổng tải mỗi nhóm nhỏ nhất.",
    hint:mirror?"Thử từng đoạn đối xứng ở cuối, rồi tìm cách cắt tốt nhất cho phần đầu còn lại.":"Thử thay đổi điểm bắt đầu của nhóm cuối để cân lại tải. Một nhóm quá nặng sẽ làm chi phí tăng nhanh.",
    solution,explain:mirror?"Cần ít nhất "+opt+" nhát. Số đoạn bằng số nhát cắt cộng một.":"Chi phí nhỏ nhất là "+values(solution).join(" + ")+" = "+opt+".",
    check:m=>result(subset(m,a.length-1)&&cost([...m].sort((x,y)=>x-y))===opt,mirror?(parts(m).every(pal)?"Có thể cắt ít hơn.":"Còn đoạn chưa đối xứng."):m.length+1===k?"Có cách giảm tổng bình phương.":"Số nhóm chưa đúng."),
    Board:({moves:m,edit,locked})=><div className="pln">
      <div className="pln-wrap">{a.map((v,i)=><button key={i} disabled={locked||i===a.length-1} aria-label={"Cắt sau vị trí "+(i+1)} aria-pressed={m.includes(i)} onClick={()=>edit(toggle(m,i).sort((x,y)=>x-y))}>{v}{m.includes(i)?" ✂":""}</button>)}</div>
      <div className="pln-wrap">{parts(m).map((part,j)=><span key={j} className="pln-piece" data-bad={mirror&&!pal(part)}>{part.join(mirror?"":" + ")} {mirror?(pal(part)?"✓":"×"):"→ "+values(m)[j]}</span>)}</div>
      <strong>{mirror?m.length+" nhát cắt":m.length+1+" nhóm · Chi phí "+sum(values(m))}</strong>
    </div>
  };
}

function words(target:string,dict:string[]):Challenge {
  const written=(m:number[])=>m.map(i=>dict[i]).join("");
  function solve(s:string):number[]|undefined {
    if(!s)return [];
    for(const [i,word] of dict.entries())if(s.startsWith(word)){
      const tail=solve(s.slice(word.length));
      if(tail)return [i,...tail];
    }
  }
  const solution=solve(target)!;
  return {
    title:"Mật thư "+target,prompt:"Ghép các thẻ từ trái sang phải để tạo đúng thông điệp. Mỗi thẻ có thể dùng nhiều lần. Nếu hết lối đi, hãy hoàn tác.",
    hint:"Một tiền tố khớp chưa chắc đưa tới đích. Kiểm tra cả phần đuôi còn lại trước khi lấy từ dài.",
    solution,explain:"Có thể đi qua các tiền tố "+solution.map((_,i)=>written(solution.slice(0,i+1))).join(" → ")+". Mỗi bước nối thêm một từ hợp lệ.",
    check:m=>result(valid(m,dict.length)&&written(m)===target,"Chuỗi chưa hoàn chỉnh. Nếu bị kẹt, hãy thử tách từ sớm hơn hoặc muộn hơn."),
    Board:({moves:m,edit,locked})=><div className="pln">
      <strong><b>{written(m)}</b>{target.slice(written(m).length)}</strong>
      <progress aria-label="Số chữ đã ghép" value={written(m).length} max={target.length}/>
      <div className="pln-wrap">{dict.map((word,i)=><button key={i} disabled={locked||!target.startsWith(written(m)+word)} onClick={()=>edit([...m,i])}>{word}</button>)}</div>
      <span>{m.map(i=>dict[i]).join(" · ")||"Chọn thẻ đầu tiên"}</span>
    </div>
  };
}

function festival(title:string,jobs:number[][]):Challenge {
  const limit=Math.max(...jobs.map(j=>j[1]));
  const overlap=(i:number,j:number)=>jobs[i][0]<jobs[j][1]&&jobs[j][0]<jobs[i][1];
  const conflicts=(m:number[])=>m.some(i=>m.some(j=>i!==j&&overlap(i,j)));
  const points=(m:number[])=>sum(m.map(i=>jobs[i][2]));
  const {solution,opt}=best(jobs.length,m=>conflicts(m)?Infinity:-points(m));
  return {
    title,prompt:"Bật các tiết mục không trùng giờ để tối đa điểm. Một tiết mục có thể bắt đầu ngay khi tiết mục khác kết thúc.",
    hint:"Thử bỏ tiết mục cuối hoặc lấy điểm của nó cộng với lịch tốt nhất kết thúc trước giờ bắt đầu.",
    solution,explain:"Điểm cao nhất là "+solution.map(i=>jobs[i][2]).join(" + ")+" = "+(-opt)+". Số tiết mục nhiều nhất chưa chắc cho nhiều điểm nhất.",
    check:m=>!subset(m,jobs.length)?result(false,"Lịch không hợp lệ."):result(!conflicts(m)&&points(m)===-opt,conflicts(m)?"Hai tiết mục đang trùng giờ.":"Thử đổi tiết mục để lấy thêm điểm."),
    Board:({moves:m,edit,locked})=><div className="pln">
      <strong>{points(m)} điểm {conflicts(m)?" · Trùng giờ":""}</strong>
      {jobs.map(([start,end,v],i)=><button key={i} className="pln-time" disabled={locked} aria-pressed={m.includes(i)} onClick={()=>edit(toggle(m,i))}>
        {start}–{end}h · {v} đ
        <span><i style={{marginLeft:start*100/limit+"%",width:(end-start)*100/limit+"%"}}/></span>
      </button>)}
    </div>
  };
}

function train(title:string,days:number[][],fee:number):Challenge {
  const cost=(m:number[])=>sum(m.map((v,i)=>days[i][v]+(i&&v!==m[i-1]?fee:0)));
  const route=(m:number[])=>days.map((_,i)=>Number(m.includes(i)));
  const {solution,opt}=best(days.length,m=>cost(route(m)));
  return {
    title,prompt:"Mỗi ngày chọn A hoặc B từ trái sang phải. Đổi tuyến giữa hai ngày tốn thêm "+fee+". Ngày đầu miễn phí chuyển. Hãy giảm tổng chi phí xuống thấp nhất.",
    hint:"So sánh cả phí đổi và phí quay lại. Với mỗi ngày, ghi hai tổng tốt nhất khi kết thúc tại A hoặc B.",
    solution:route(solution),explain:"Chi phí tối thiểu là "+opt+". Tuyến rẻ nhất hôm nay có thể khiến tổng phí cả hành trình cao hơn.",
    check:m=>result(m.length===days.length&&valid(m,2)&&cost(m)===opt,m.length<days.length?"Còn ngày chưa chọn.":"Có lộ trình rẻ hơn khi tính cả phí đổi."),
    Board:({moves:m,edit,locked})=><div className="pln">
      <div className="pln-grid" style={{gridTemplateColumns:"20px repeat("+days.length+", 1fr)"}}>
        <span/>{days.map((_,i)=><small key={i}>{i+1}</small>)}
        {[0,1].map(r=><div key={r} className="pln-line"><b>{"AB"[r]}</b>{days.map((prices,i)=><button key={i} aria-pressed={m[i]===r} aria-label={"Ngày "+(i+1)+", tuyến "+"AB"[r]+", giá "+prices[r]} disabled={locked||i!==m.length} onClick={()=>edit([...m,r])}>{prices[r]}</button>)}</div>)}
      </div>
      <strong>{m.map(x=>"AB"[x]).join(" → ")} · Tổng {cost(m)}</strong>
    </div>
  };
}

function garden(title:string,rows:string[]):Challenge {
  const cells=rows.join(""),w=rows[0].length;
  const x=(i:number)=>i%w,y=(i:number)=>Math.floor(i/w);
  const inside=(i:number,[a,b=a]:number[])=>(x(i)-x(a))*(x(i)-x(b))<=0&&(y(i)-y(a))*(y(i)-y(b))<=0;
  const covered=(m:number[])=>range(cells.length).filter(i=>inside(i,m));
  const area=(m:number[])=>covered(m).some(i=>cells[i]==="0")?0:covered(m).length;
  let opt=0,solution:number[]=[];
  for(let a=0;a<cells.length;a++)for(let b=a;b<cells.length;b++)if(area([a,b])>opt){opt=area([a,b]);solution=[a,b]}
  return {
    title,prompt:"Chạm hai góc đối diện để khoanh hình chữ nhật chỉ chứa ô 1, diện tích lớn nhất. Chạm lần nữa để chọn lại.",
    hint:"Tại mỗi hàng, đếm chiều cao liên tiếp của các cột 1 tính lên trên. Thử đổi chiều rộng để tăng diện tích.",
    solution,explain:"Luống tốt nhất có "+opt+" ô. Chiều cao thấp nhất trong dải cột quyết định chiều cao dùng được.",
    check:m=>result(m.length===2&&valid(m,cells.length)&&area(m)===opt,m.length<2?"Cần hai góc.":!area(m)?"Luống chứa ô 0.":"Vẫn khoanh được vùng lớn hơn."),
    Board:({moves:m,edit,locked})=><div className="pln">
      <div className="pln-grid" style={{gridTemplateColumns:"repeat("+w+",1fr)"}}>
        {[...cells].map((c,i)=><button key={i} className={c==="0"?"pln-rock":""} disabled={locked} aria-label={"Hàng "+(y(i)+1)+", cột "+(x(i)+1)+", ô "+c} aria-pressed={!!m.length&&inside(i,m)} onClick={()=>edit(m.length===1?[...m,i]:[i])}>{c}</button>)}
      </div>
      <strong>{m.length!==2?"Đã chọn "+m.length+"/2 góc":area(m)?area(m)+" ô xanh":"Vướng ô 0"}</strong>
    </div>
  };
}

function light(target:number,items:number[][]):Challenge {
  const total=(m:number[],j:number)=>sum(m.map(i=>items[i][j]));
  const {solution,opt}=best(items.length,m=>total(m,1)===target?total(m,0):Infinity);
  return {
    title:"Kiện hàng "+target+" điểm",prompt:"Đạt đúng "+target+" điểm với ít kg nhất. Chạm để thêm hoặc bỏ từng món. Mỗi món chỉ có một bản.",
    hint:"Dùng điểm làm chỉ số. Để đạt v điểm khi thêm món g điểm, hãy xem kiện nhẹ nhất đạt v − g trước đó.",
    solution,explain:"Ô dp["+target+"] bằng "+opt+" kg. Khi thêm món, duyệt điểm giảm dần để tránh dùng lại chính nó.",
    check:m=>!subset(m,items.length)?result(false,"Kiện hàng không hợp lệ."):result(total(m,1)===target&&total(m,0)===opt,total(m,1)!==target?"Kiểm tra tổng điểm chính xác.":"Có thể giảm cân nặng mà vẫn giữ số điểm."),
    Board:({moves:m,edit,locked})=><div className="pln">
      <strong>{total(m,1)}/{target} điểm · {total(m,0)} kg</strong>
      <div className="pln-wrap">{items.map(([w,g],i)=><button key={i} disabled={locked} aria-pressed={m.includes(i)} onClick={()=>edit(toggle(m,i))}>{g} đ<br/>{w} kg</button>)}</div>
    </div>
  };
}

function avoid(n:number,banned:string[]):Challenge {
  const safe=(s:string)=>!banned.some(t=>s.includes(t));
  const prev=range(2**(n-1)).map(i=>i.toString(2).padStart(n-1,"0")).filter(safe);
  const next=prev.flatMap(p=>[p+"0",p+"1"]);
  const solution=range(next.length).filter(i=>safe(next[i]));
  return {
    title:"Chặn "+banned.join(" và "),prompt:"Mỗi hàng là một tiền tố hợp lệ. Bật mọi bit cuối sao cho chuỗi dài "+n+" không chứa "+banned.join(" hay ")+". Có thể bật cả hai hoặc bỏ cả hàng.",
    hint:"Tiền tố đã an toàn. Chỉ cần dò những mẫu cấm kết thúc ở bit mới thêm, kể cả mẫu ngắn hơn.",
    solution,explain:"Có "+solution.length+" chuỗi hợp lệ. Mỗi nhánh tốt đóng góp một cách. Tự động Aho–Corasick gộp tiền tố có cùng trạng thái để đếm nhanh hơn.",
    check:m=>{
      const bad=m.find(i=>!solution.includes(i));
      return result(subset(m,next.length)&&bad===undefined&&m.length===solution.length,bad!==undefined?"Chuỗi "+next[bad]+" chứa mẫu cấm.":"Còn nhánh hợp lệ chưa mở.");
    },
    Board:({moves:m,edit,locked})=><div className="pln">
      <strong>Đang mở {m.length} nhánh</strong>
      <div className="pln-grid" style={{gridTemplateColumns:"1fr 1fr 1fr"}}>
        {prev.map((p,i)=><div className="pln-line" key={p}><b>{p} →</b>{[2*i,2*i+1].map(j=><button key={j} aria-label={"Mở "+next[j]} disabled={locked} aria-pressed={m.includes(j)} onClick={()=>edit(toggle(m,j))}>{j%2}</button>)}</div>)}
      </div>
    </div>
  };
}

export default {
  lcs:game("day-con-chung-dai-nhat-lcs",[
    stars("ABC","AC"),stars("BAN","ABN"),stars("CATAC","ACTA"),stars("ABCAB","BACBA")
  ]),
  edit:game("khoang-cach-chinh-sua-chuoi",[
    letters("TIN","TIM"),letters("BAN","BANG"),letters("ABCA","ACA"),letters("TRACE","RACES")
  ]),
  "cat-guong":game("hsg11-dp-cat-chuoi-thanh-doi-xung",[
    cuts("AAB"),cuts("ABACC"),cuts("ABBCBA"),cuts("AABABBA")
  ]),
  "tach-tu":game("hsg11-dp-tu-dien-tach-chuoi",[
    words("TINHOC",["TINH","TIN","HOC","HO"]),
    words("ABABAC",["ABA","AB","AC","B"]),
    words("BANANA",["BA","BANA","NAN","NA","BAN"]),
    words("CABCABAC",["C","AB","CA","CAB","BAC","B"])
  ]),
  "chia-day":game("hsg11-dp-phan-doan-day-thanh-k-nhom",[
    cuts([1,2,3],2),cuts([4,2,5,1,3],2),cuts([2,5,2,4,1,6],3),cuts([7,3,1,9,4,2,5],4)
  ]),
  "lich-diem":game("lich-trong-so-khong-chong-lan",[
    festival("Sân trường",[[0,2,3],[1,5,6],[2,5,4]]),
    festival("Trưa hè",[[0,2,2],[2,4,2],[0,4,7],[4,6,3]]),
    festival("Tuần lễ khoa học",[[0,3,5],[1,4,7],[3,6,4],[4,7,2],[6,9,6]]),
    festival("Đêm hội Tin",[[0,2,4],[0,4,8],[2,5,6],[4,7,7],[5,8,3],[7,9,4]])
  ]),
  "phi-doi":game("hsg11-dp-dong-tien-va-phi-chuyen-trang-thai",[
    train("Vé đầu tiên",[[3,5],[4,1],[2,6]],2),
    train("Qua sông",[[1,4],[2,6],[9,2],[5,1]],3),
    train("Chuyến đêm",[[1,6],[8,2],[5,3],[7,1],[1,5]],2),
    train("Giờ cao điểm",[[6,2],[2,7],[5,2],[1,7],[2,9],[7,3]],4)
  ]),
  "khu-vuon":game("hsg11-dp-ma-tran-nhi-phan-toan-o",[
    garden("Góc sân",["110","111","011"]),
    garden("Bờ suối",["1011","1111","0111","1101"]),
    garden("Vườn đá",["11011","11110","11111","01111"]),
    garden("Vòm lá",["011001","111111","111101","011111","100111"])
  ]),
  "balo-gia":game("icpc-dp-balo-theo-gia-tri",[
    light(3,[[6,3],[5,2],[2,1]]),light(5,[[8,5],[3,2],[4,3],[6,2]]),
    light(7,[[5,4],[2,2],[6,3],[7,5],[1,1]]),light(10,[[6,6],[5,4],[3,3],[4,5],[2,2],[1,1]])
  ]),
  "tranh-mau":game("icpc-aho-dp-tranh-mau-cam",[
    avoid(2,["11"]),avoid(3,["01"]),avoid(3,["00","111"]),avoid(4,["11","010"])
  ])
} satisfies Record<string,ContestGame>;
