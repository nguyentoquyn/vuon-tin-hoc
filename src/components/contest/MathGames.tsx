import type { Challenge, ContestGame } from "./types";

export const mathCards = [
  ["phan-tich",6,"Lò tinh thể","Thừa số nguyên tố","Ghép các tinh thể nguyên tố cho đến khi tích vừa đủ."],
  ["phi",6,"Đảo nguyên tố","Hàm φ Euler","Thắp sáng các ô có ước chung lớn nhất với n bằng 1."],
  ["bezout",6,"Cân Bézout","Tổ hợp tuyến tính","Chỉnh hai hệ số để cân đúng bằng ước chung lớn nhất."],
  ["crt",6,"Đồng hồ kép","Số dư Trung Hoa","Đồng bộ hai mặt đồng hồ ở thời điểm sớm nhất."],
  ["gray",6,"Bước một bit","Mã Gray","Gạt công tắc để thăm mỗi trạng thái đúng một lần."],
  ["nim",6,"Kho đá","Nim và XOR","Lấy đá từ một đống để đưa đối thủ về tổng XOR bằng 0."],
  ["catalan",6,"Qua đèo","Đường Catalan","Vạch đường lên xuống qua các cờ mà không xuống dưới mốc 0."],
  ["bao-loi",6,"Vườn căng dây","Bao lồi","Nối các cọc ngoài cùng để bao trọn khu vườn."],
] as const;

const range = (n:number) => Array.from({length:n},(_,i)=>i);
const gcd = (a:number,b:number):number => b ? gcd(b,a%b) : a;
const verdict = (correct:boolean, message:string) => ({correct,message:correct?"Đạt mục tiêu!":message});
const toggle = (list:number[],x:number) => list.includes(x) ? list.filter(v=>v!==x) : [...list,x];
const unique = (list:number[]) => new Set(list).size === list.length;
const machine = (lesson:string,levels:Challenge[]):ContestGame => ({lesson,sheet:lesson,simulation:lesson,levels});

function factor(n:number):Challenge {
  const primes = [2,3,5,7,11,13];
  const product = (a:number[])=>a.reduce((x,y)=>x*y,1);
  const solution:number[]=[];
  let rest=n;
  for (const p of primes) while(rest%p===0) {solution.push(p);rest/=p}
  return {
    title:"Tinh thể " + n, prompt:"Chọn các số nguyên tố có tích bằng "+n+". Có thể dùng lại một số.",
    hint:"Thử chia phần còn lại cho số nhỏ nhất chia hết nó. Tiếp tục cho đến khi còn 1.",
    solution, explain:n+" = "+solution.join(" × ")+". Đổi thứ tự các thừa số vẫn cho cùng tích.",
    check:m=>verdict(m.every(p=>primes.includes(p)) && product(m)===n, n%product(m)===0?"Còn thiếu thừa số "+n/product(m)+".":"Tích hiện tại không chia hết mục tiêu. Hãy hoàn tác."),
    Board:({moves:m,edit,locked})=><div className="mt-panel">
      <strong>{m.join(" × ")||"1"} = {product(m)}</strong>
      <progress max={n} value={product(m)} aria-label="Tích hiện tại"/>
      <div className="mt-row">{primes.map(p=><button key={p} disabled={locked||product(m)>=n} onClick={()=>edit([...m,p])}>× {p}</button>)}</div>
    </div>
  };
}

function phi(n:number):Challenge {
  const options=range(n-1).map(i=>i+1);
  const solution=options.filter(i=>gcd(i,n)===1);
  return {
    title:"Đảo số "+n, prompt:"Chọn tất cả số nguyên dương nhỏ hơn "+n+" và nguyên tố cùng nhau với "+n+". Chạm lại để bỏ chọn.",
    hint:"Loại các bội của từng thừa số nguyên tố của "+n+". Đừng bỏ quên số 1.",
    solution,explain:"φ("+n+") = "+solution.length+". Các số còn lại đều có ước chung lớn hơn 1 với "+n+".",
    check:m=>{
      const bad=m.find(i=>!solution.includes(i));
      return verdict(bad===undefined && unique(m) && m.length===solution.length,bad?"Ô "+bad+" có ước chung "+gcd(bad,n)+" với "+n+".":"Vẫn còn ô hợp lệ chưa sáng.");
    },
    Board:({moves:m,edit,locked})=><div className="mt-panel"><strong>Đã sáng {m.length} ô</strong>
      <div className="mt-row">{options.map(i=><button key={i} disabled={locked} aria-pressed={m.includes(i)} onClick={()=>edit(toggle(m,i))}>{i}</button>)}</div></div>
  };
}

function bezout(a:number,b:number,x:number,y:number):Challenge {
  const d=gcd(a,b);
  return {
    title:"Hai quả cân "+a+" và "+b, prompt:"Tìm hệ số nguyên x, y để "+a+"x + "+b+"y = ƯCLN("+a+", "+b+").",
    hint:"Thử thuật toán Euclid, sau đó thế ngược từng số dư. Hai hệ số có thể trái dấu.",
    solution:[x,y],explain:"Một cách cân là "+a+" × ("+x+") + "+b+" × ("+y+") = "+d+".",
    check:([u,v])=>verdict(a*u+b*v===d,"Hãy so sánh tổng hiện tại với ƯCLN là "+d+"."),
    Board:({moves:[u=0,v=0],edit,locked})=><div className="mt-panel">
      <strong>{a} × ({u}) + {b} × ({v}) = {a*u+b*v}</strong>
      {[u,v].map((k,i)=><div key={i} className="mt-row">
        {[-1,0,1].map(t=>t?<button disabled={locked} key={t} aria-label={(t>0?"Tăng ":"Giảm ")+(i?"y":"x")} onClick={()=>edit(i?[u,k+t]:[k+t,v])}>{t>0?"+":"−"}</button>:<b key={0}>{i?"y":"x"} = {k}</b>)}
      </div>)}
    </div>
  };
}

function clocks(a:number,b:number,t:number):Challenge {
  const r=t%a,s=t%b;
  return {
    title:"Nhịp "+a+" và "+b,prompt:"Tìm số nguyên không âm nhỏ nhất chia "+a+" dư "+r+", chia "+b+" dư "+s+".",
    hint:"Đi đến "+r+" rồi nhảy từng bước "+a+" để luôn giữ đúng số dư thứ nhất.",
    solution:[t],explain:"Hai chu kỳ nguyên tố cùng nhau, nên nghiệm lặp lại sau "+a*b+" nhịp. Nghiệm nhỏ nhất là "+t+".",
    check:([n])=>verdict(n===t,"Đối chiếu kim sáng với vạch vàng trên cả hai đồng hồ."),
    Board:({moves:[n=0],edit,locked})=><div className="mt-panel">
      <div className="mt-row">{[a,b].map(k=><svg viewBox="-54 -54 108 108" key={k} width="110" role="img" aria-label={"Dư "+n%k+", cần "+t%k}>
        <circle r="44" fill="#112639" stroke="#375575"/>
        {range(k).map(i=><circle key={i} cy="-44" r={i===t%k?7:3} fill={i===t%k?"#ffcf75":"#a2c1d9"} transform={"rotate("+360*i/k+")"}/>)}
        <path stroke="var(--beam)" strokeWidth="4" d="M0 -20V-40" transform={"rotate("+360*n/k+")"}/>
        <text y="6" textAnchor="middle" fontSize="15" fill="white">{n%k} / {k}</text>
      </svg>)}</div>
      <strong>Nhịp {n}</strong>
      <div className="mt-row">{[-a,-1,1,a].map(k=><button key={k} disabled={locked||n+k<0||n+k>=a*b} onClick={()=>edit([n+k])}>{k>0?"+":""}{k}</button>)}</div>
    </div>
  };
}

function gray(bits:number,start:number):Challenge {
  const count=2**bits;
  const binary=(n:number)=>n.toString(2).padStart(bits,"0");
  const solution=range(count).slice(1).map(i=>start^i^(i>>1));
  const adjacent=(a:number,b:number)=>a!==b && ((a^b)&((a^b)-1))===0;
  return {
    title:"Xuất phát ở "+binary(start), prompt:"Đổi đúng một bit mỗi lượt. Thăm đủ "+count+" trạng thái khác nhau, kể cả điểm đầu.",
    hint:"Phản chiếu đường đi của nhóm bit thấp sau khi lật bit cao nhất.",
    solution,explain:"Bắt đầu từ "+binary(start)+", có thể dùng công thức Gray i XOR (i >> 1) rồi XOR với trạng thái đầu.",
    check:m=>verdict(m.length===count-1 && unique([start,...m]) && m.every((v,i)=>v>=0&&v<count&&adjacent(v,i?m[i-1]:start)),"Hãy thăm đủ mọi mã. Nếu bị kẹt, lùi một bước và đổi bit khác."),
    Board:({moves:m,edit,locked})=>{
      const current=m.at(-1)??start;
      return <div className="mt-panel"><strong>{m.length+1}/{count} · {[start,...m].map(binary).join(" → ")}</strong>
        <div className="mt-row">{range(bits).reverse().map(i=>{
          const next=current^(1<<i);
          return <button key={i} aria-label={"Đảo bit "+i} aria-pressed={!!(current&(1<<i))} disabled={locked||next===start||m.includes(next)} onClick={()=>edit([...m,next])}>{(current>>i)&1}</button>;
        })}</div></div>
    }
  };
}

function nim(piles:number[]):Challenge {
  const xor=(a:number[])=>a.reduce((x,v)=>x^v,0);
  const sum=xor(piles);
  const idx=piles.findIndex(x=>(x^sum)<x);
  const left=piles[idx]^sum;
  const state=([i,r]:number[])=>piles.map((v,j)=>i===j?r:v);
  return {
    title:"Kho "+piles.join(" · "),prompt:"Nim thường, ai lấy viên cuối sẽ thắng. Chạm viên thấp nhất muốn lấy để dọn nó và mọi viên phía trên trong đúng một đống. Đưa XOR về 0.",
    hint:"Tìm đống có bit 1 ở vị trí bit cao nhất của XOR ban đầu. Lấy kích thước đống đó XOR với tổng để biết số cần giữ.",
    solution:[idx,left],explain:"XOR ban đầu là "+sum+". Để lại "+left+" viên ở đống "+(idx+1)+" là một nước thắng.",
    check:m=>verdict(m.length===2 && m[1]>=0 && m[1]<piles[m[0]] && xor(state(m))===0,"XOR sau nước đi vẫn khác 0. Thử chọn lại đống hoặc độ cao."),
    Board:({moves:m,edit,locked})=><div className="mt-panel"><strong>{state(m).join(" ⊕ ")} = {xor(state(m))}</strong>
      <div className="mt-piles">{piles.map((n,i)=><div key={i}>{range(n).reverse().map(j=><button key={j} aria-pressed={m[0]===i&&j>=m[1]} disabled={locked} onClick={()=>edit([i,j])} aria-label={"Đống "+(i+1)+", lấy "+(n-j)}>{j+1}</button>)}<b>{i+1}</b></div>)}</div></div>
  };
}

function catalan(route:string,gate:number):Challenge {
  const solution=[...route].map(c=>c==="U"?1:-1);
  const height=(m:number[])=>m.reduce((h,v)=>h+v,0);
  const target=height(solution.slice(0,gate));
  const size=route.length;
  return {
    title:"Đèo "+size+" bước",prompt:"Bắt đầu tại độ cao 0. Sau "+gate+" bước phải ở độ cao "+target+". Về 0 sau "+size+" bước, không lúc nào xuống dưới 0.",
    hint:"Số bước lên bằng số bước xuống. Tại mỗi bước, số lượt lên phải nhiều hơn hoặc bằng số lượt xuống.",
    solution,explain:"Đường đi Catalan luôn có số bước lên không ít hơn số bước xuống ở mọi tiền tố.",
    check:m=>verdict(m.length===size && height(m)===0 && height(m.slice(0,gate))===target && m.every((_,i)=>height(m.slice(0,i+1))>=0),"Kiểm tra lại độ cao tại cờ vàng và điểm cuối."),
    Board:({moves:m,edit,locked})=><div className="mt-panel">
      <svg viewBox="0 0 300 146" aria-hidden="true">
        {range(size+1).map(i=><path key={i} d={"M"+(10+i*280/size)+" 10v116"} stroke="#294057"/>)}
        <path d="M10 126H290" stroke="#81adc4"/>
        <circle cx={10+gate*280/size} cy={126-target*110/size} r="7" fill="#ffc874"/>
        <polyline fill="none" stroke="var(--beam)" strokeWidth="4" points={range(m.length+1).map(i=>[10+i*280/size,126-height(m.slice(0,i))*110/size].join(",")).join(" ")}/>
      </svg>
      <strong>Bước {m.length} · Cao {height(m)}</strong>
      <div className="mt-row">{[1,-1].map(v=><button key={v} disabled={locked||m.length>=size||height(m)+v<0} onClick={()=>edit([...m,v])}>{v>0?"↗ Lên":"↘ Xuống"}</button>)}</div>
    </div>
  };
}

function hull(points:number[][]):Challenge {
  const cross=(a:number,b:number,c:number)=>(points[b][0]-points[a][0])*(points[c][1]-points[a][1])-(points[b][1]-points[a][1])*(points[c][0]-points[a][0]);
  const sorted=range(points.length).sort((a,b)=>points[a][0]-points[b][0]||points[a][1]-points[b][1]);
  function chain(order:number[]){
    const stack:number[]=[];
    for(const i of order) {
      while(stack.length>=2 && cross(stack.at(-2)!,stack.at(-1)!,i)<=0)stack.pop();
      stack.push(i);
    }
    return stack.slice(0,-1);
  }
  const solution=[...chain(sorted),...chain([...sorted].reverse())];
  const name=(i:number)=>String.fromCharCode(65+i);
  return {
    title:"Khu vườn "+points.length+" cọc",prompt:"Nối các đỉnh bao lồi theo thứ tự quanh vườn. Bỏ qua cọc nằm giữa một cạnh. Dây tự khép kín, chạm lại để bỏ cọc.",
    hint:"Bắt đầu từ cọc ngoài cùng bên trái. Luôn rẽ cùng chiều và đừng bỏ cọc nào bên ngoài.",
    solution,explain:"Đường bao có "+solution.length+" đỉnh. Các tích có hướng của ba đỉnh liên tiếp đều cùng dấu.",
    check:m=>{
      const k=solution.indexOf(m[0]),n=solution.length;
      return verdict(m.length===n && [1,-1].some(d=>m.every((v,i)=>solution[(k+d*i+n)%n]===v)),"Dây còn lõm, cắt nhau hoặc chưa đi qua đúng các góc ngoài.");
    },
    Board:({moves:m,edit,locked})=><div className="mt-panel"><div className="mt-field">
      <svg viewBox="0 0 100 100" aria-hidden="true"><polygon points={m.map(i=>points[i].join(",")).join(" ")} fill="#83f6bf26" stroke="var(--beam)" strokeWidth="1.4"/></svg>
      {points.map(([x,y],i)=><button key={i} style={{left:x+"%",top:y+"%"}} aria-pressed={m.includes(i)} disabled={locked} onClick={()=>edit(toggle(m,i))}>{name(i)}</button>)}
      </div><strong>{m.map(name).join(" → ")||"Chọn cọc đầu tiên"}</strong></div>
  };
}

export default {
  "phan-tich":machine("phan-tich-thua-so-nguyen-to",[42,84,225,1001].map(factor)),
  phi:machine("icpc-phi-euler-dem-nguyen-to-cung-nhau",[8,12,15,21].map(phi)),
  bezout:machine("hsg11-dang-bezout-cua-uoc-chung",[bezout(8,6,1,-1),bezout(15,9,-1,2),bezout(17,5,-2,7),bezout(26,16,-3,5)]),
  crt:machine("giai-he-dong-du-bang-so-du-trung-hoa",[clocks(3,4,7),clocks(4,5,14),clocks(5,7,23),clocks(7,9,48)]),
  gray:machine("hsg11-gray-code-duyet-tap-con-thay-mot-bit",[gray(2,0),gray(3,0),gray(3,5),gray(4,9)]),
  nim:machine("nim-va-xor-tong-trang-thai",[[2,3],[1,2,4],[3,4,5],[1,3,4,6,2]].map(nim)),
  catalan:machine("icpc-catalan-dem-duong-khong-vuot",[catalan("UUDD",2),catalan("UDUUDD",2),catalan("UUUDDUDD",3),catalan("UUDUUDDUDD",5)]),
  "bao-loi":machine("bao-loi-monotone-chain",[
    hull([[12,84],[50,12],[87,84],[50,57]]),
    hull([[10,32],[44,54],[84,18],[88,84],[18,88]]),
    hull([[50,90],[18,36],[85,40],[10,70],[50,10],[50,46],[90,72]]),
    hull([[10,12],[50,12],[90,12],[10,52],[48,46],[90,52],[26,86],[72,86]])
  ])
} satisfies Record<string,ContestGame>;
