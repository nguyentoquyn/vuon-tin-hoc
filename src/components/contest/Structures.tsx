import Cable from "./Cable";
import type { Challenge, ContestGame } from "./types";

export const structureCards = [
  ["stack",10,"Tháp tín hiệu","Ngăn xếp đơn điệu","Gỡ đúng các cột vừa gặp tín hiệu cao hơn."],
  ["deque",10,"Đỉnh di động","Cực đại cửa sổ","Theo cửa sổ và chạm cột cực đại của mỗi lượt."],
  ["heap",10,"Sửa kim tự tháp","Min heap","Đưa phần tử vừa thay gốc xuống đúng tầng."],
  ["fenwick",10,"Nhịp lowbit","Fenwick · Tổng tiền tố","Lần theo các nút cần đọc khi tính tổng tiền tố."],
  ["tan-suat",10,"Vé thứ k","Fenwick · Tìm theo tần suất","Nhảy qua những nhóm vé chưa chạm thứ hạng cần tìm."],
  ["dsu",10,"Gom đảo","Disjoint set union","Tìm những đảo cùng nhóm sau các lượt nối."],
  ["rollback",10,"Tua ngược","DSU rollback","Phục hồi một thành phần liên thông tại mốc đã lưu."],
  ["sparse",10,"Hai mái vòm","Sparse table · RMQ","Phủ truy vấn bằng hai khối lũy thừa hai."],
  ["roi",10,"Đường ráp","Disjoint sparse table","Ghép hai dải không chồng nhau để tính tổng đoạn."],
  ["xor",10,"Tách nhánh","Trie nhị phân","Dựng đường đi theo bit để đạt XOR lớn nhất."],
  ["phien-ban",10,"Dòng thời gian","Persistent stack","Lần ngược các nút cha để đọc đúng bản lưu."],
  ["hai-ngan",10,"Trạm chuyển thư","Queue hai ngăn xếp","Chuyển thẻ giữa hai ngăn để lấy thư đúng thứ tự."],
] as const;

const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const sum=(a:number[])=>a.reduce((x,y)=>x+y,0);
const same=(a:number[],b:number[])=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const toggle=(m:number[],i:number)=>m.includes(i)?m.filter(x=>x!==i):[...m,i];
const label=(i:number)=>"ABCDEFGH"[i];
const machine=(lesson:string,levels:Challenge[]):ContestGame=>({lesson,sheet:lesson,simulation:lesson,levels});
function task(title:string,prompt:string,hint:string,solution:number[],explain:string,Board:Challenge["Board"],wrong:string,accept=(m:number[])=>same(m,solution)):Challenge {
  return {title,prompt,hint,solution,explain,Board,check:m=>accept(m)?{correct:true,message:"Đã khớp mục tiêu!"}:{correct:false,message:wrong}};
}
function Path({moves,format=String}:{moves:number[],format?:(i:number)=>string}) {
  return <strong aria-live="polite">{moves.map(format).join(" → ")||"Chưa chọn bước nào"}</strong>;
}

function towers(a:number[],k:number):Challenge {
  const stack=k===0;
  const next=a[a.length-1];
  const solution=stack?range(a.length-1).reverse().filter(i=>a[i]<next):
    range(a.length-k+1).map(i=>a.indexOf(Math.max(...a.slice(i,i+k)),i));
  return task(stack?"Tín hiệu "+next:"Cửa sổ rộng "+k,
    stack?"Ngăn xếp có đỉnh bên phải. Chạm lần lượt các cột cần lấy ra khi tín hiệu "+next+" đến. Dừng trước cột cao bằng hoặc cao hơn.":
    "Chạm một cột cao nhất trong mỗi khung sáng, từ trái sang phải. Một cột có thể thắng nhiều lượt.",
    stack?"Chỉ lấy đỉnh thấp hơn tín hiệu mới.":"Hãy để ý khi cột cao nhất trượt ra ngoài khung.",
    solution,stack?"Mỗi cột vừa lấy ra gặp giá trị lớn hơn đầu tiên là "+next+". Cột bằng nhau vẫn ở lại.":
    "Dãy cực đại là "+solution.map(i=>a[i]).join(", ")+". Deque giữ các ứng viên theo thứ tự giảm dần.",
    ({moves:m,edit,locked})=><Cable bin locked={locked} hint="Kéo cột vào đây để ghi giá trị"><div className="vtds-box">
      <div className="vtds-bars">{a.map((v,i)=>{
        const enabled=stack?i===a.length-2-m.length:m.length<solution.length&&i>=m.length&&i<m.length+k;
        return <button data-pin={1} key={i} style={{height:44+v*11}} disabled={locked||!enabled} data-signal={stack&&i===a.length-1} data-gone={stack&&m.includes(i)} onClick={()=>edit([...m,i])}>{v}</button>
      })}</div>
      <Path moves={m} format={i=>String(a[i])}/>
    </div></Cable>,
    stack?"Thử so đỉnh còn lại với tín hiệu mới. Không lấy cột bằng tín hiệu.":"So lại từng giá trị đã ghi với cực đại trong cửa sổ tương ứng.",
    m=>stack?same(m,solution):m.length===solution.length&&m.every((v,i)=>v>=i&&v<i+k&&a[v]===a[solution[i]]));
}

function heap(a:number[]):Challenge {
  function state(m:number[]){
    const b=a.slice();let at=0;
    for(const i of m){[b[i],b[at]]=[b[at],b[i]];at=i}
    return b;
  }
  const child=([,l,r]:number[])=>l<=r?1:2;
  const first=child(a);
  const second=first*2+1;
  const solution=[first,a[second]<=a[second+1]?second:second+1];
  return task("Gốc mới "+a[0],"Chạm con nhỏ hơn để đổi chỗ với nút vàng. Khôi phục min heap.",
    "Mỗi cha phải nhỏ hơn hoặc bằng cả hai con.",solution,
    "Mảng theo từng tầng là "+state(solution).join(", ")+". Mỗi lần đổi chỗ đi xuống đúng một tầng.",
    ({moves:m,edit,locked})=>{
      const at=m.at(-1)??0,b=state(m);
      return <Cable locked={locked} hint="Kéo nút con lên nút vàng để đổi chỗ"><div className="vtds-box vtds-tree">
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 0 25 50 12.5 100M25 50 37.5 100M50 0 75 50 62.5 100M75 50 87.5 100" stroke="#528099" strokeWidth="3" vectorEffect="non-scaling-stroke" fill="none"/></svg>
        {[0,1,2].map(d=><div key={d}>{range(2**d).map(j=>{
          const i=2**d-1+j;
          return <button data-pin={i} data-dock={i===at?at:undefined} key={i} disabled={locked||Math.floor((i-1)/2)!==at} data-signal={i===at} onClick={()=>edit([...m,i])}>{b[i]}</button>
        })}</div>)}
      </div></Cable>
    },"Còn cha lớn hơn con. Hoàn tác và so sánh cả hai nhánh.");
}

function fenwick(t:number,a?:number[]):Challenge {
  const solution:number[]=[];
  if(a){
    let at=0;
    for(const jump of [8,4,2,1]) if(at+jump<=8 && sum(a.slice(0,at+jump))<t){at+=jump;solution.push(at)}
    solution.push(at+1);
  } else for(let i=t;i>0;i-=i&-i) solution.push(i);
  return task(a?"Tấm vé "+t:"Tiền tố 1…"+t,a?
    "Hàng trên là chỉ số, hàng dưới là số vé. Tìm vé thứ "+t+". Thử bước 8, 4, 2, 1 từ vị trí 0, chạm từng điểm nhảy được chấp nhận rồi chạm ô chứa vé.":
    "Chọn các nút Fenwick theo thứ tự đọc khi tính tổng từ 1 đến "+t+". Dừng trước 0.",
    a?"Chỉ nhảy khi tổng tiền tố mới vẫn nhỏ hơn k. Sau cùng tiến thêm một ô.":"Bắt đầu tại đích. Trừ bit 1 thấp nhất để đến nút tiếp theo.",
    solution,a?"Tiền tố đầu tiên đạt "+t+" nằm ở ô "+solution.at(-1)+".":"Các đoạn rời nhau ghép thành tiền tố, mỗi bước xóa một bit 1.",
    ({moves:m,locked,edit})=><Cable bin locked={locked} hint="Kéo ô vào đây để ghi bước nhảy"><div className="vtds-box">
      <div className="vtds-grid">{range(a?8:16).map(j=><button data-pin={1} key={j} disabled={locked} aria-pressed={m.includes(j+1)} onClick={()=>edit([...m,j+1])}>
        {j+1}<small>{a?a[j]:(j+1).toString(2)}</small></button>)}</div>
      <Path moves={m}/>
    </div></Cable>,a?"Đừng nhảy đến tổng bằng k trước bước cuối.":"Kiểm tra lại các bit 1 từ phải sang trái.");
}

function islands(s:string,target:string,limit?:number):Challenge {
  const links=s.split(" "), used=limit??links.length;
  const roots=range(7);
  for(const edge of links.slice(0,used)){
    const u=roots[edge.charCodeAt(0)-65],v=roots[edge.charCodeAt(1)-65];
    roots.forEach((r,i)=>{if(r===v)roots[i]=u});
  }
  const solution=range(7).filter(i=>roots[i]===roots[target.charCodeAt(0)-65]);
  return task((limit?"Mốc "+limit:"Nhóm")+" · "+target,
    (limit?"Quay lại ngay sau "+limit+" lệnh đầu tiên. ":"Thực hiện tất cả lệnh nối theo thứ tự. ")+"Chọn cả nhóm chứa "+target+", gồm cả chính nó.",
    limit?"Bỏ các lệnh sau mốc. Nối hai đảo đã cùng nhóm không đổi thành phần.":"Hai đảo có thể chung gốc dù không nối trực tiếp.",
    solution,"Nhóm tại thời điểm này là "+solution.map(label).join(", ")+".",
    ({moves:m,edit,locked})=><Cable bin locked={locked} hint="Kéo đảo vào đây để thêm hoặc bỏ khỏi nhóm"><div className="vtds-box">
      <div className="vtds-line">{links.map((edge,i)=><span key={i}>{i+1} · {edge}{i+1===limit?" ⚑":""}</span>)}</div>
      <div className="vtds-line">{range(7).map(i=><button data-pin={1} key={i} aria-pressed={m.includes(i)} disabled={locked} onClick={()=>edit(toggle(m,i))}>{label(i)}</button>)}</div>
    </div></Cable>,"Lần theo từng lệnh nối, tính cả các đảo nối gián tiếp.",m=>same([...m].sort(),solution));
}

function blocks(l:number,r:number,split=false):Challenge {
  const a=[5,2,7,4,1,8,3,6];
  const span=2**Math.floor(Math.log2(r-l+1));
  const mid=2**Math.floor(Math.log2(l^r));
  const cut=Math.floor(l/(2*mid))*2*mid+mid;
  const pair=split?[[l,cut-1],[cut,r]]:[[l,l+span-1],[r-span+1,r]];
  const options:number[][]=[];
  function add(u:number,v:number){if(!options.some(([x,y])=>x===u&&y===v))options.push([u,v])}
  for(const [x,y] of pair){
    add(x,y);
    if(split){if(x<y)add(x,y-1);if(y<7)add(x,y+1);if(x>0)add(x-1,y)}
    else {if(y<7)add(x+1,y+1);if(x>0)add(x-1,y-1);add(x,x+span/2-1)}
  }
  options.sort(([x,y],[p,q])=>x-p||y-q);
  const solution=pair.map(([x,y])=>options.findIndex(([u,v])=>x===u&&y===v));
  return task((split?"Ghép tổng":"Tìm min")+" ["+l+", "+r+"]",
    split?"Chọn hai đoạn rời nhau phủ đúng chỉ số "+l+"…"+r+". Tách tại ranh giới khối ứng với bit khác nhau cao nhất của hai đầu.":
    "Chọn hai đoạn dài bằng nhau, có độ dài lũy thừa hai lớn nhất không vượt độ dài truy vấn "+l+"…"+r+". Phủ vừa đủ, được chồng nhau.",
    split?"Viết hai chỉ số ở hệ nhị phân. Tìm nơi bit khác nhau cao nhất đổi từ 0 sang 1.":"Neo một đoạn bên trái, một đoạn bên phải.",
    solution, (split?"Hai nửa không đếm lặp. Tổng là "+sum(a.slice(l,r+1)):"Lấy min không sợ đếm lặp. Giá trị nhỏ nhất là "+Math.min(...a.slice(l,r+1)))+".",
    ({moves:m,edit,locked})=><Cable bin locked={locked} hint="Kéo đoạn vào đây để phủ hoặc gỡ"><div className="vtds-box">
      <div className="vtds-band">{a.map((v,i)=><span key={i} data-count={m.filter(j=>options[j][0]<=i&&i<=options[j][1]).length}><small>{i}</small>{v}</span>)}</div>
      <div className="vtds-line">{options.map(([x,y],i)=><button data-pin={1} key={i} aria-pressed={m.includes(i)} disabled={locked} onClick={()=>edit(toggle(m,i))}>[{x}, {y}]</button>)}</div>
    </div></Cable>,"Kiểm tra điểm bắt đầu, kết thúc và phần giao của hai khối.",m=>same([...m].sort(),[...solution].sort()));
}

function xor(a:number[],x:number):Challenge {
  const bits=(n:number)=>n.toString(2).padStart(4,"0");
  const best=a.reduce((u,v)=>(u^x)>(v^x)?u:v);
  const solution=[...bits(best)].map(Number);
  return task("Khóa "+bits(x),"Chọn từng bit từ trái qua phải để dựng một khóa trong kho sao cho XOR với "+bits(x)+" lớn nhất.",
    "Ưu tiên bit ngược với khóa đề bài khi nhánh đó còn tồn tại.",solution,
    bits(x)+" ⊕ "+bits(best)+" = "+bits(x^best)+" = "+(x^best)+". Bit cao quan trọng hơn tổng mọi bit thấp.",
    ({moves:m,locked,edit})=><Cable bin locked={locked} hint="Kéo bit vào đây để ghép khóa"><div className="vtds-box">
      <div className="vtds-line">{a.map(v=><span key={v} data-gone={!bits(v).startsWith(m.join(""))}>{bits(v)}</span>)}</div>
      <strong>{m.join("").padEnd(4,"·")} ⊕ {bits(x)}</strong>
      <div className="vtds-line">{[0,1].map(b=><button data-pin={1} key={b} disabled={locked||!a.some(v=>bits(v).startsWith(m.join("")+b))} onClick={()=>edit([...m,b])}>{b}</button>)}</div>
    </div></Cable>,"Nhìn lại từ bit cao nhất xem có thể chọn nhánh đối diện không.");
}

function versions(parents:number[],end:number):Challenge {
  const solution:number[]=[];
  for(let v=end;v;v=parents[v-1])solution.push(v);
  return task("Bản lưu v"+end,"Mỗi bản v tạo bằng cách đẩy thẻ v lên bản cha. Chạm các thẻ theo thứ tự lấy hết khỏi v"+end+".",
    "Thẻ trên cùng chính là số phiên bản. Theo mũi tên về cha, dừng tại v0 rỗng.",solution,
    "Các bản khác chia sẻ nút cha nhưng không sửa nội dung bản cũ.",
    ({moves:m,locked,edit})=><Cable bin locked={locked} hint="Kéo bản lưu vào đây để đọc"><div className="vtds-box">
      <div className="vtds-line">{parents.map((p,i)=><button data-pin={1} disabled={locked||m.includes(i+1)} key={i} onClick={()=>edit([...m,i+1])}>v{i+1} → v{p}</button>)}</div>
      <Path moves={m}/>
    </div></Cable>,"Theo đúng nút cha của bản đang đọc. Không nhất thiết là phiên bản ngay trước đó.");
}

function queue(first:string,second:string,n:number):Challenge {
  function state(m:number[]){
    const input=[...first],out=[...second],read:string[]=[];
    for(const op of m)if(op===0)out.push(input.pop()!);else read.push(out.pop()!);
    return [input,out,read];
  }
  const solution=[...range(second.length).fill(1),...range(first.length).fill(0),...range(n-second.length).fill(1)];
  return task("Nhận "+n+" thư","Đọc đúng "+n+" thư theo FIFO bằng ít thao tác nhất. Đỉnh mỗi ngăn ở bên phải. Chỉ đảo cả ngăn vào khi ngăn ra rỗng.",
    "Lấy hết ngăn ra trước. Khi cần, chuyển từng thẻ từ vào sang ra cho đến khi hết ngăn vào.",
    solution,"Chuỗi đọc là "+state(solution)[2].join("")+". Đảo một lần đưa thẻ cũ nhất lên đỉnh ngăn ra.",
    ({moves:m,locked,edit})=>{
      const [input,out,read]=state(m);
      return <Cable locked={locked} hint="Kéo thư ngoài cùng bên phải xuống ngăn kế tiếp" valid={(a,b)=>b===a+1} connect={a=>edit([...m,a])}><div className="vtds-box">
        {[input,out,read].map((line,i)=><div key={i} data-dock={i} className="vtds-line">{["Vào","Ra","Đã đọc"][i]} {line.map((c,j)=><span data-pin={i<2&&j===line.length-1?i:undefined} key={c}>{c}</span>)}</div>)}
        <div className="vtds-line"><button disabled={locked||!input.length} onClick={()=>edit([...m,0])}>Chuyển →</button>
        <button disabled={locked||!out.length} onClick={()=>edit([...m,1])}>Đọc thư</button></div>
      </div></Cable>
    },"Ngăn ra còn thư cũ thì phải đọc trước. Khi bắt đầu chuyển hãy chuyển trọn ngăn vào.");
}

const samples:[string,string,number][]=[["AB CD BC EF FG","A",2],["AC BD AC CE DF","C",3],["BG CF AE BC DE","B",3],["AE EG BF CD FG CE","D",5]];
export default {
  stack:machine("ngan-xep-don-dieu",[[8,5,2,4],[9,6,4,2,5],[7,6,6,3,2,6],[8,7,5,3,2,1,9]].map(a=>towers(a,0))),
  deque:machine("cua-so-truot-cuc-dai-bang-hang-doi",[[3,5,2,1,7],[6,2,2,4,7,1],[1,7,2,7,3,9],[8,2,4,1,7,3,9]].map((a,i)=>towers(a,[2,3,3,4][i]))),
  heap:machine("heap-hang-doi-uu-tien",[[9,2,3,4,5,6,7],[8,4,1,6,7,5,3],[12,3,6,9,4,8,7],[15,7,3,8,9,4,6]].map(heap)),
  fenwick:machine("cay-fenwick-tong-tich-luy",[6,11,13,15].map(t=>fenwick(t))),
  "tan-suat":machine("icpc-fenwick-tim-theo-tan-suat",[fenwick(4,[2,1,2,1,1,1,1,1]),fenwick(6,[1,0,2,2,1,1,2,1]),fenwick(9,[1,2,0,1,2,1,2,3]),fenwick(12,[1,0,2,1,2,1,3,2])]),
  dsu:machine("cau-truc-disjoint-set",samples.map(([s,t])=>islands(s,t))),
  rollback:machine("dsu-hoan-tac-ghep-nhom-ve-moc",samples.map(([s,t,n])=>islands(s,t,n))),
  sparse:machine("sparse-table-truy-van-tinh",[[0,2],[2,6],[1,6],[1,7]].map(([l,r])=>blocks(l,r))),
  roi:machine("icpc-sparse-table-phan-doan-roi",[[0,2],[2,5],[4,7],[1,6]].map(([l,r])=>blocks(l,r,true))),
  xor:machine("icpc-trie-bit-xor-tham-lam",[xor([1,3,6,8],5),xor([5,9,11,12],3),xor([2,7,10,13,14],9),xor([2,5,6,8,10,15],12)]),
  "phien-ban":machine("icpc-persistent-stack-duong-cha",[versions([0,1,1,3],4),versions([0,1,2,2,4,3],5),versions([0,1,0,3,2,5,4],7),versions([0,1,2,2,4,3,5,6],7)]),
  "hai-ngan":machine("icpc-queue-gop-bang-hai-ngan",[queue("ABC","",2),queue("CDE","BA",3),queue("DEF","CBA",5),queue("CDEFG","BA",6)]),
} satisfies Record<string,ContestGame>;
