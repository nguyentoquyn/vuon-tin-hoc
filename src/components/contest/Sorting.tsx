import type { Challenge, ContestGame } from "./types";

export const sortingCards = [
  ["tron",7,"Hai dòng suối","Trộn ổn định","Đón từng giọt số từ đầu hai dòng đã sắp xếp."],
  ["chot",7,"Ba cửa chia","Quicksort ba phía","Phân luồng thẻ theo quan hệ với chốt."],
  ["radix",7,"Đường băng số","Radix sort LSD","Xếp các số theo từng hàng mà vẫn giữ thứ tự khi bằng chữ số."],
  ["hai-tro",7,"Gọng kìm","Hai con trỏ","Loại dần hai đầu dãy để bắt đúng cặp có tổng cần tìm."],
  ["nghich-the",7,"Đổi ngôi","Hoán vị k nghịch thế","Chèn từng số mới để tạo đúng số cặp ngược thứ tự."],
  ["nua-tong",7,"Điểm hẹn","Meet in the middle","Nối các tổng bù nhau của hai nửa để đếm tập con."],
  ["han-chot",7,"Chuyến cuối","Hạn chót sớm · EDD","Xếp lịch trên một máy để giảm độ trễ lớn nhất."],
  ["ngan-truoc",7,"Hàng chờ","Việc ngắn trước · SPT","Đổi chỗ các việc để giảm tổng thời điểm hoàn thành."],
  ["hai-may",7,"Xưởng song đôi","Chia việc trên hai máy","Điều phối việc đến máy rảnh sớm nhất và theo dõi tải."],
  ["chia-tui",7,"Kho hạt giống","Ba lô phân số","Chia nhỏ từng bao để mang về nhiều điểm nhất."],
] as const;

const ids=(n:number)=>Array.from({length:n},(_,i)=>i);
const letter=(i:number)=>"ABCDEFGH"[i];
const sum=(values:number[])=>values.reduce((a,b)=>a+b,0);
const distinct=(values:number[])=>new Set(values).size===values.length;
const toggle=(a:number[],i:number)=>a.includes(i)?a.filter(x=>x!==i):[...a,i];
const result=(correct:boolean,message:string)=>({correct,message:correct?"Đúng mục tiêu!":message});
const ordered=(moves:number[],solution:number[],reason:string)=>{
  const bad=moves.findIndex((m,i)=>m!==solution[i]);
  return result(bad<0&&moves.length===solution.length,bad<0?"Còn thiếu bước. Hãy hoàn tất lượt chơi.":"Xem lại bước "+(bad+1)+". "+reason);
};
function game(lesson:string,...levels:Challenge[]):ContestGame {
  return {lesson,sheet:lesson,simulation:lesson,levels};
}

function merge(title:string,left:number[],right:number[]):Challenge {
  const rows=[left,right], values=[...left,...right];
  const solution=ids(values.length).sort((a,b)=>values[a]-values[b]).map(i=>Number(i>=left.length));
  return {title,solution,
    prompt:"Bấm A hoặc B để lấy số đầu dòng. Trộn thành dãy không giảm. Nếu bằng nhau, lấy A trước.",
    hint:"Hai dòng đã có thứ tự. Số nhỏ nhất còn lại phải ở một trong hai đầu dòng.",
    explain:"Dãy đích là "+values.slice().sort((a,b)=>a-b).join(" · ")+". Ưu tiên nửa trái khi bằng nhau giúp phép trộn ổn định.",
    check:m=>ordered(m,solution,"So sánh hai đầu dòng, ưu tiên A khi hòa."),
    Board:({moves,edit,locked})=>{
      const used=[0,0];
      const out=moves.map(r=>letter(r)+rows[r][used[r]++]);
      return <div className="sx-board">
        {rows.map((row,i)=><button className="sx-lane" key={i} disabled={locked||used[i]>=row.length} onClick={()=>edit([...moves,i])}>
          {letter(i)} → {row.slice(used[i]).map((n,j)=><span key={j} className={j?"":"sx-lit"}>{n}</span>)}
        </button>)}
        <strong>{out.join(" · ")||"Chưa có số nào"}</strong>
      </div>
    }
  };
}

function split(title:string,a:number[],pivot:number):Challenge {
  const labels=["<","=",">"];
  const solution=a.map(x=>Math.sign(x-pivot)+1);
  return {title,solution,
    prompt:"Đưa từng thẻ sáng vào cửa nhỏ hơn, bằng hoặc lớn hơn chốt "+pivot+".",
    hint:"Đối chiếu với chốt cố định. Tất cả bản sao của chốt đi qua cửa giữa.",
    explain:"Chỉ hai nhóm ngoài cần sắp xếp tiếp. Nhóm giữa đã có đủ "+solution.filter(x=>x===1).length+" thẻ bằng chốt.",
    check:m=>ordered(m,solution,"Xét dấu của hiệu giữa thẻ và chốt."),
    Board:({moves,edit,locked})=><div className="sx-board">
      <div className="sx-row">{a.map((v,i)=><span className={i===moves.length?"sx-lit":i<moves.length?"sx-past":""} key={i}>{v}</span>)}</div>
      <div className="sx-gates">{labels.map((op,i)=><button key={i} disabled={locked||moves.length===a.length} onClick={()=>edit([...moves,i])}>
        {op} {pivot}<small>{a.filter((_,j)=>moves[j]===i).join(" · ")||"—"}</small>
      </button>)}</div>
    </div>
  };
}

function digit(title:string,a:number[],place:number):Challenge {
  const key=(i:number)=>Math.floor(a[i]/place)%10;
  const solution=ids(a.length).sort((i,j)=>key(i)-key(j));
  const name=place===1?"đơn vị":place===10?"chục":"trăm";
  return {title,solution,
    prompt:"Ghép dãy sau một lượt LSD theo hàng "+name+". Bấm từng thẻ theo thứ tự đầu ra. Nếu cùng chữ số, giữ thứ tự ban đầu.",
    hint:"Chỉ nhìn hàng "+name+". Coi vị trí khuyết là 0. Đọc các ngăn từ 0 đến 9.",
    explain:"Kết quả là "+solution.map(i=>a[i]).join(" · ")+". Tính ổn định bảo toàn thứ tự đã có ở các hàng thấp hơn.",
    check:m=>ordered(m,solution,"Lấy thẻ còn lại có chữ số nhỏ nhất, từ trái sang phải."),
    Board:({moves,edit,locked})=><div className="sx-board">
      <div className="sx-row">{a.map((v,i)=><button key={i} disabled={locked||moves.includes(i)} onClick={()=>edit([...moves,i])}>
        {[...String(v).padStart(3,"0")].map((d,j)=><span key={j} className={10**(2-j)===place?"sx-digit":""}>{d}</span>)}
      </button>)}</div><strong>{moves.map(i=>a[i]).join(" → ")||"Chọn thẻ đầu tiên"}</strong>
    </div>
  };
}

function pair(title:string,a:number[],target:number):Challenge {
  const solution:number[]=[];
  let l=0,r=a.length-1;
  while(l<r&&a[l]+a[r]!==target){
    if(a[l]+a[r]<target){l++;solution.push(0)}
    else {r--;solution.push(1)}
  }
  if(l>=r||!solution.length) throw Error(title);
  return {title,solution,
    prompt:"Tìm hai ô khác nhau có tổng "+target+". Dịch từng con trỏ theo quy tắc loại trừ và bấm Kiểm tra khi vừa gặp cặp đúng.",
    hint:"Tổng nhỏ quá thì bỏ ô trái. Nếu tổng lớn quá, mọi cặp chứa ô phải trong đoạn đều quá lớn.",
    explain:a[l]+" + "+a[r]+" = "+target+". Mỗi bước loại một đầu nên tổng số bước nhỏ hơn số ô.",
    check:m=>ordered(m,solution,"Không dịch thêm nếu tổng đã bằng đích. Tổng nhỏ cần tăng đầu trái, tổng lớn cần giảm đầu phải."),
    Board:({moves,edit,locked})=>{
      const lo=moves.filter(x=>!x).length,hi=a.length-1-(moves.length-lo);
      return <div className="sx-board">
        <div className="sx-row">{a.map((v,i)=><span key={i} className={i===lo||i===hi?"sx-lit":i<lo||i>hi?"sx-past":""}>{v}</span>)}</div>
        <strong>{a[lo]} + ({a[hi]}) = {a[lo]+a[hi]} · Đích {target}</strong>
        <div className="sx-row">{["Trái →","← Phải"].map((v,i)=><button key={v} disabled={locked||hi-lo<=1} onClick={()=>edit([...moves,i])}>{v}</button>)}</div>
      </div>
    }
  };
}

function insert(title:string,n:number,k:number):Challenge {
  const solution:number[]=[];
  let rest=k;
  for(let i=n-1;i>0;i--){
    const take=Math.min(i,rest);
    solution.unshift(i-take);
    rest-=take;
  }
  const count=(m:number[])=>sum(m.map((x,i)=>i+1-x));
  return {title,solution,
    prompt:"Chạm dấu + để chèn lần lượt từ 2 đến "+n+". Tạo đúng "+k+" nghịch thế, mỗi cặp số lớn đứng trước số nhỏ tính một lần.",
    hint:"Số mới lớn nhất tạo một nghịch thế cho mỗi số nằm bên phải nó. Để dành đủ chỗ cho lần chèn cuối.",
    explain:"Chèn số i tạo từ 0 đến i − 1 nghịch thế. Vị trí tương đối của các số cũ không thay đổi.",
    check:m=>result(m.length===n-1&&m.every((x,i)=>Number.isInteger(x)&&x>=0&&x<=i+1)&&count(m)===k,"Hiện có "+count(m)+" nghịch thế. Chèn đủ "+n+" số và đối chiếu đích "+k+"."),
    Board:({moves,edit,locked})=>{
      const order=[1];
      moves.forEach((p,i)=>order.splice(p,0,i+2));
      return <div className="sx-board">
        <strong>{count(moves)} / {k} nghịch thế</strong>
        <div className="sx-row">{order.map(v=><span key={v}>{v}</span>)}</div>
        {order.length<n&&<>Chèn {order.length+1} vào vị trí
          <div className="sx-row">{ids(order.length+1).map(i=><button key={i} disabled={locked} onClick={()=>edit([...moves,i])}>+ {i+1}</button>)}</div>
        </>}
      </div>
    }
  };
}

function meet(title:string,a:number[],target:number):Challenge {
  const subsets=(v:number[])=>[0,v[0],v[1],v[0]+v[1]];
  const left=subsets(a),right=subsets(a.slice(2));
  const total=(i:number)=>left[i>>2]+right[i%4];
  const solution=ids(16).filter(i=>total(i)===target);
  return {title,solution,
    prompt:"Hai nửa ["+a.slice(0,2).join(", ")+"] và ["+a.slice(2).join(", ")+"] đã được liệt kê tổng tập con. Bật mọi giao điểm mà tổng hàng và cột bằng "+target+". Chạm lại để bỏ.",
    hint:"Mỗi nửa có bốn lựa chọn theo thứ tự rỗng, phần tử đầu, phần tử sau, cả hai. Các lựa chọn cùng tổng vẫn được tính riêng.",
    explain:"Có "+solution.length+" tập con. Mỗi ô ứng với đúng một cặp tập con, kể cả khi tổng hàng hoặc cột bị lặp.",
    check:m=>result(distinct(m)&&m.length===solution.length&&m.every(i=>solution.includes(i)),
      m.some(i=>!solution.includes(i))?"Có ô không đạt tổng đích. Kiểm tra từng hàng.":"Vẫn còn một cách ghép, hãy tìm cả những tổng trùng nhau."),
    Board:({moves,edit,locked})=><div className="sx-board">
      <strong>Đích {target} · Đã chọn {moves.length}</strong>
      <div className="sx-matrix"><b>+</b>{right.map((v,i)=><b key={i}>{v}</b>)}
        {left.map((v,j)=><div key={j}><b>{v}</b>{right.map((w,i)=>{
          const pos=j*4+i;
          return <button key={i} aria-label={"Hàng "+(j+1)+", cột "+(i+1)+", "+v+" cộng "+w} disabled={locked} aria-pressed={moves.includes(pos)} onClick={()=>edit(toggle(moves,pos))}>{moves.includes(pos)?total(pos):"·"}</button>
        })}</div>)}
      </div>
    </div>
  };
}

function due(title:string,times:number[],deadlines:number[]):Challenge {
  const solution=ids(times.length).sort((a,b)=>deadlines[a]-deadlines[b]);
  const lateness=(m:number[])=>{
    let t=0;
    return m.map(i=>(t+=times[i])-deadlines[i]);
  };
  const score=(m:number[])=>Math.max(...lateness(m));
  return {title,solution,
    prompt:"Chọn thứ tự chạy tất cả công việc trên một máy để tối thiểu hóa độ trễ lớn nhất. Độ trễ bằng thời điểm xong trừ hạn, có thể âm.",
    hint:"Thử hạn sớm nhất trước, kể cả khi việc đó kéo dài hơn. Các việc đều sẵn sàng lúc 0.",
    explain:"Xếp theo hạn "+solution.map(letter).join(" → ")+" đạt độ trễ lớn nhất "+score(solution)+". Mọi lịch đạt cùng mức đều được chấp nhận.",
    check:m=>result(m.length===times.length&&distinct(m)&&score(m)===score(solution),m.length===times.length?"Độ trễ lớn nhất vẫn giảm được. Xem việc nào có hạn sớm nhưng lại xếp sau.":"Cần xếp hết công việc."),
    Board:({moves,edit,locked})=><div className="sx-board">
      <div className="sx-row">{times.map((t,i)=><button key={i} disabled={locked||moves.includes(i)} onClick={()=>edit([...moves,i])}>{letter(i)} · dài {t}<small>Hạn {deadlines[i]}</small></button>)}</div>
      <div className="sx-row">{lateness(moves).map((v,j)=><span key={j}>{letter(moves[j])} · {v>0?"+":""}{v}</span>)}</div>
      <strong>Thời gian {sum(moves.map(i=>times[i]))} · Trễ lớn nhất {moves.length?score(moves):"—"}</strong>
    </div>
  };
}

function queue(title:string,times:number[]):Challenge {
  const solution:number[]=[];
  const order=ids(times.length);
  for(let i=1;i<times.length;i++){
    let j=i;
    while(j&&times[order[j-1]]>times[order[j]]){
      solution.push(j);
      [order[j-1],order[j]]=[order[j],order[j-1]];
      j--;
    }
  }
  function play(m:number[]){
    const row=times.slice();
    for(const i of m) [row[i-1],row[i]]=[row[i],row[i-1]];
    let t=0;
    return row.map(v=>({v,end:t+=v}));
  }
  const cost=(m:number[])=>sum(play(m).map(p=>p.end));
  return {title,solution,
    prompt:"Bấm một việc để đổi chỗ với việc ngay trước nó. Giảm tổng thời điểm hoàn thành xuống thấp nhất. Mỗi việc ghi thời lượng và lúc xong.",
    hint:"Khi việc dài đứng trước việc ngắn, đổi chỗ giúp việc ngắn xong sớm và không ảnh hưởng tới các việc phía sau.",
    explain:"Xếp việc ngắn trước đưa tổng từ "+cost([])+" xuống "+cost(solution)+". Thời điểm kết thúc việc cuối không đổi.",
    check:m=>result(m.length>0&&m.every(i=>Number.isInteger(i)&&i>=1&&i<times.length)&&cost(m)===cost(solution),"Vẫn còn việc ngắn phải đợi việc dài ngay phía trước."),
    Board:({moves,edit,locked})=><div className="sx-board">
      <strong>Tổng thời điểm hoàn thành {cost(moves)}</strong>
      {play(moves).map(({v,end},i)=><button className="sx-lane" key={i} disabled={locked||!i} onClick={()=>edit([...moves,i])}>
        {i?"↑":"·"} {v}<progress value={v} max={Math.max(...times)} aria-label={"Dài "+v}/> Xong {end}
      </button>)}
    </div>
  };
}

function twin(title:string,a:number[]):Challenge {
  const solution:number[]=[],loads=[0,0];
  for(const v of a){
    const choice=Number(loads[0]>loads[1]);
    solution.push(choice);
    loads[choice]+=v;
  }
  return {title,solution,
    prompt:"Điều phối từ trái sang phải. Gửi việc đang sáng tới máy có tổng tải nhỏ hơn. Nếu hòa, chọn máy A.",
    hint:"Cộng thời lượng các việc đã giao cho từng máy. Hai máy hoạt động song song.",
    explain:"Máy A nhận "+loads[0]+", máy B nhận "+loads[1]+". Lịch này kết thúc lúc "+Math.max(...loads)+", cận dưới nguyên là "+Math.max(...a,Math.ceil(sum(a)/2))+".",
    check:m=>ordered(m,solution,"So sánh tải ngay trước lần giao đó, hòa chọn A."),
    Board:({moves,edit,locked})=><div className="sx-board">
      <div className="sx-row">{a.map((v,i)=><span key={i} className={i===moves.length?"sx-lit":i<moves.length?"sx-past":""}>{v}</span>)}</div>
      {[0,1].map(i=>{
        const jobs=a.filter((_,j)=>moves[j]===i);
        return <button key={i} disabled={locked||moves.length===a.length} onClick={()=>edit([...moves,i])}>
          Máy {letter(i)} · Tải {sum(jobs)}<small>{jobs.join(" + ")||"Trống"}</small></button>
      })}
    </div>
  };
}

function cargo(title:string,weights:number[],rates:number[],limit:number):Challenge {
  const solution:number[]=[];
  for(const i of ids(weights.length).sort((i,j)=>rates[j]-rates[i])){
    for(let k=0;k<weights[i]&&solution.length<limit;k++)solution.push(i);
  }
  const amount=(m:number[],i:number)=>m.filter(x=>x===i).length;
  const score=(m:number[])=>sum(m.map(i=>rates[i]));
  return {title,solution,
    prompt:"Mỗi lần chạm lấy 1 kg từ bao đã chọn. Có thể lấy một phần bao. Mang nhiều điểm nhất trong giới hạn "+limit+" kg.",
    hint:"Chia điểm cả bao cho số kg của bao để so sánh điểm trên mỗi kg. Ưu tiên mật độ cao nhất.",
    explain:"Một cách lấy là "+weights.map((_,i)=>letter(i)+" "+amount(solution,i)+" kg").join(", ")+". Vì sức chứa và khối lượng nguyên nên điểm cắt nằm đúng mốc kg.",
    check:m=>result(m.length===limit&&weights.every((v,i)=>amount(m,i)<=v)&&score(m)===score(solution),m.length<limit?"Túi vẫn còn chỗ.":"Hãy đổi bớt phần có điểm mỗi kg thấp lấy phần sinh lời cao hơn."),
    Board:({moves,edit,locked})=><div className="sx-board">
      <strong>{moves.length}/{limit} kg · {score(moves)} điểm</strong>
      <progress aria-label="Khối lượng" max={limit} value={moves.length}/>
      <div className="sx-row">{weights.map((v,i)=><button key={i} disabled={locked||moves.length===limit||amount(moves,i)===v} onClick={()=>edit([...moves,i])}>
        {letter(i)} · {v*rates[i]} điểm / {v} kg<small>Đã lấy {amount(moves,i)} kg</small></button>)}</div>
    </div>
  };
}

export default {
  tron:game("sap-xep-tron",
    merge("Hai bờ",[1,4],[2,3]),merge("Gặp nhau",[2,5,7],[1,2,6]),
    merge("Đường hẹp",[-4,0,3],[-2,0,0,5]),merge("Đồng hạng",[1,1,4,8],[1,3,4,4,6])),
  chot:game("quicksort-phan-hoach",
    split("Thẻ giữa",[3,1,4,2],3),split("Chốt lặp",[5,2,5,8,5,1],5),
    split("Qua số không",[-2,0,3,1,0,-4],0),split("Cửa âm",[-3,-4,2,-2,-3,1,-5],-3)),
  radix:game("sap-xep-radix-lsd",
    digit("Hàng cuối",[12,41,33,24],1),digit("Hai số cùng đuôi",[32,15,22,7,45],1),
    digit("Giữ hàng đơn vị",[30,11,32,13,5,27],10),digit("Lên hàng trăm",[201,4,109,211,119,32,245],100)),
  "hai-tro":game("tim-cap-co-tong-hai-con-tro",
    pair("Bỏ đuôi",[1,3,5,9],6),pair("Hai phía",[1,2,5,7,10],9),
    pair("Số âm",[-9,-5,-2,0,4,8],-2),pair("Hai ô giống nhau",[-4,1,3,3,7,12],6)),
  "nghich-the":game("hsg11-xay-dung-hoan-vi-k-nghich-the",
    insert("Một lần vượt",3,1),insert("Xếp ngược",4,6),insert("Bảy cặp",5,7),insert("Nửa chặng",6,8)),
  "nua-tong":game("meet-in-the-middle-dem-tap-con-co-tong-muc-tieu",
    meet("Hai lối",[1,2,3,4],5),meet("Hai thẻ giống nhau",[2,2,1,3],5),
    meet("Bù số âm",[-1,3,2,4],5),meet("Có cả số không",[0,2,2,-2],2)),
  "han-chot":game("hsg11-tham-lam-han-chot-som",
    due("Chuyến sớm",[3,1,2],[6,1,3]),due("Về trước hạn",[2,2,1,1],[10,5,8,4]),
    due("Trùng hạn",[4,2,1,3],[6,3,3,7]),due("Ca gấp",[4,1,3,2,2],[12,4,6,3,9])),
  "ngan-truoc":game("hsg11-tham-lam-thoi-gian-xu-ly-ngan-truoc",
    queue("Ba khách",[4,1,3]),queue("Hai việc bằng nhau",[3,2,4,2]),
    queue("Hàng đảo chiều",[5,4,3,2,1]),queue("Ca chiều",[6,1,5,2,4,3])),
  "hai-may":game("hsg11-tham-lam-chia-viec-hai-may",
    twin("Mở xưởng",[4,3,2]),twin("Cân bằng",[4,4,3,2]),twin("Việc dài đến muộn",[2,2,2,2,8]),twin("Nhiều đợt",[5,3,4,2,1,6,3])),
  "chia-tui":game("hsg11-tham-lam-balo-phan-so",
    cargo("Chia đôi",[4,2],[3,5],4),cargo("Ba bao",[3,4,2],[6,4,5],6),
    cargo("Mật độ bằng nhau",[4,3,3],[5,2,5],5),cargo("Đủ tải",[5,2,3,4],[4,8,7,5],8))
} satisfies Record<string,ContestGame>;
