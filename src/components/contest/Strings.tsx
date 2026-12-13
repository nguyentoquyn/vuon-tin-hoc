import type { Challenge, ContestGame } from "./types";

export const stringCards = [
  ["kmp", 4, "Săn dấu chân", "Khớp mẫu KMP", "Đánh dấu cả những lần khớp mẫu chồng lên nhau."],
  ["period", 4, "Máy dệt", "Chu kỳ từ biên", "Cắt khối ngắn nhất dệt vừa cả dải chữ."],
  ["z-array", 4, "Đài cộng hưởng", "Mảng Z", "Đo độ dài tiếng vọng của tiền tố ở từng vị trí."],
  ["manacher", 4, "Gương đôi", "Bán kính Manacher", "Đặt tâm và mở gương để phủ đoạn đối xứng lẻ dài nhất."],
  ["booth", 4, "Vòng mật mã", "Phép xoay Booth", "Xoay vòng chữ để đọc được chuỗi nhỏ nhất theo thứ tự từ điển."],
  ["suffix-array", 4, "Kho đuôi chữ", "Suffix array", "Xếp các hậu tố theo thứ tự từ điển để tạo chỉ mục."],
  ["kasai", 4, "Gọt phần trùng", "LCP và Kasai", "Cắt phần trùng giữa các hậu tố để đếm chuỗi con phân biệt."],
  ["trie", 4, "Cành chữ", "Cây tiền tố Trie", "Đi theo các nhánh để tìm đúng nhóm từ trong từ điển."],
] as const;

function game(slug: string, ...levels: Challenge[]): ContestGame {
  return { lesson: slug, sheet: slug, simulation: slug, levels };
}

const range = (n: number) => Array.from({length:n}, (_,i)=>i);
const result = (correct:boolean, message:string) => ({correct,message});
const toggle = (moves:number[],i:number) => moves.includes(i) ? moves.filter(v=>v!==i) : [...moves,i];
function common(a:string,b:string) {
  let n=0;
  while (n<a.length && a[n]===b[n]) n++;
  return n;
}

function hunt(title:string, s:string, pattern:string):Challenge {
  const solution = range(s.length).filter(i=>s.startsWith(pattern,i));
  const border = range(pattern.length).reverse().find(i=>pattern.endsWith(pattern.slice(0,i)))!;
  return {
    title, solution,
    prompt: `Chạm vào từng ô bắt đầu của mẫu ${pattern}. Chạm lại để bỏ cờ.`,
    hint: "Sau mỗi lần khớp, thử dùng lại phần cuối của mẫu làm phần đầu cho lần tiếp theo.",
    explain: `Vị trí bắt đầu tính từ 0 là ${solution.join(", ")}. Sau mỗi lần khớp, KMP giữ biên “${pattern.slice(0,border)}” dài ${border} để dò tiếp mà không bỏ qua mẫu chồng lấn.`,
    check(moves) {
      const wrong=moves.find(i=>!solution.includes(i));
      if(wrong!==undefined) return result(false,`Từ ô ${wrong} đọc được ${s.slice(wrong,wrong+pattern.length)}, khác ${pattern}.`);
      return solution.every(i=>moves.includes(i)) && new Set(moves).size===moves.length
        ? result(true,"Đã đặt đủ cờ!") : result(false,"Vẫn còn dấu chân. Thử dò cả những ô nằm trong một mẫu đã tìm thấy.");
    },
    Board({moves,edit,locked}) {
      return <div className="st-box">
        <b>Mẫu · {pattern}</b>
        <div className="st-ribbon" style={{gridTemplateColumns:`repeat(${s.length},1fr)`}}>
          {[...s].map((ch,i)=><button key={i} disabled={locked} aria-pressed={moves.includes(i)} aria-label={`Ô ${i}, ${ch}`}
            onClick={()=>edit(toggle(moves,i))}><small>{i}</small>{ch}</button>)}
          {moves.map((i,k)=><span key={i} style={{gridColumn:`${i+1} / span ${Math.min(pattern.length,s.length-i)}`,gridRow:k+2}}>{s.slice(i,i+pattern.length)}</span>)}
        </div>
        <small>{moves.length} cờ · Mỗi thanh là một đoạn đã khoanh.</small>
      </div>;
    }
  };
}

function weave(title:string,s:string):Challenge {
  const widths=range(s.length).map(i=>i+1);
  const tiled=(p:number)=>s.slice(0,p).repeat(Math.ceil(s.length/p));
  const p=widths.find(w=>tiled(w)===s)!;
  const border=range(s.length).reverse().find(i=>s.endsWith(s.slice(0,i)))!;
  return {
    title, solution:[p],
    prompt:"Chọn chiều dài khối đầu ngắn nhất sao cho lặp nguyên khối sẽ được đúng dải trên. Có thể dùng cả dải một lần.",
    hint:"Lấy độ dài dải trừ độ dài phần đầu cũng là phần cuối dài nhất, ngắn hơn cả dải. Nhớ kiểm tra phép chia hết.",
    explain:`Biên dài nhất dài ${border}. Chu kỳ ứng viên là ${s.length} − ${border} = ${s.length-border}. ${s.length%(s.length-border)?"Có khúc dư, phải dùng cả dải.":"Chia hết, dùng khối "+s.slice(0,p)+"."}`,
    check(moves){
      const [w]=moves;
      if(moves.length!==1||!widths.includes(w))return result(false,"Hãy chọn độ dài khối dệt.");
      if(s.length%w)return result(false,`Khối dài ${w} để lại ${s.length%w} ô lẻ.`);
      if(tiled(w)!==s)return result(false,"Dải dệt lại có chữ khác bản gốc.");
      return result(w===p,w===p?"Dệt khít với khối ngắn nhất!":"Khớp rồi, nhưng còn khối ngắn hơn.");
    },
    Board({moves:[w],edit,locked}){
      return <div className="st-box">
        <b>Dải gốc · {s.length} chữ</b>
        <div className="st-loom">{[...s].map((ch,i)=><span key={i} data-lit={i<w}>{ch}</span>)}</div>
        <b>Dệt lại</b>
        <div className="st-loom">{[...s].map((_,i)=><span key={i} data-lit={!!w && Math.floor(i/w)%2===0}>{w?s[i%w]:"·"}</span>)}</div>
        <div className="st-pad">{widths.map(n=><button disabled={locked} key={n} aria-pressed={w===n} onClick={()=>edit([n])}>{n}</button>)}</div>
      </div>;
    }
  };
}

function echo(title:string,s:string):Challenge {
  const solution=range(s.length-1).map(i=>common(s,s.slice(i+1)));
  return {
    title,solution,
    prompt:`Điền Z[1] đến Z[${s.length-1}]. Hai hàng giống nhau liên tiếp bao nhiêu chữ kể từ bên trái?`,
    hint:"Dừng ngay khi gặp cặp khác nhau hoặc khi hết một hàng. Nếu chữ đầu khác thì điền 0.",
    explain:`Bỏ qua Z[0], các độ dài là ${solution.join(", ")}. Mảng Z ghi số chữ trùng tiền tố, không cộng phần khớp rời phía sau.`,
    check(moves){
      const i=solution.findIndex((n,i)=>moves[i]!==n);
      return i<0 && moves.length===solution.length ? result(true,"Đã thu đủ tiếng vọng!") :
        result(false,`Kiểm tra lại Z[${i+1}] bằng cách so ${s.slice(i+1)} với đầu dải. Có thể chạm vào ô đã điền để sửa từ đó.`);
    },
    Board({moves,edit,locked}){
      const i=Math.min(s.length-1,moves.length+1);
      return <div className="st-box">
        <b>So tại i = {i}</b>
        <div className="st-echo">{s}<br/>{s.slice(i)}</div>
        <div className="st-ribbon" style={{gridTemplateColumns:`repeat(${solution.length},1fr)`}}>
          {solution.map((_,j)=><button key={j} disabled={locked||j>=moves.length} aria-pressed={j===moves.length}
            onClick={()=>edit(moves.slice(0,j))}><small>Z[{j+1}]</small>{moves[j]??"?"}</button>)}
        </div>
        {moves.length<solution.length?<div className="st-pad">{range(s.length-i+1).map(n=>
          <button key={n} disabled={locked} onClick={()=>edit([...moves,n])}>{n}</button>)}</div>:<small>Chạm ô Z để sửa từ vị trí đó.</small>}
      </div>;
    }
  };
}

function mirror(title:string,s:string):Challenge {
  const radii=range(s.length).map(i=>common(s.slice(i),[...s.slice(0,i+1)].reverse().join("")));
  const max=Math.max(...radii), center=radii.indexOf(max);
  return {
    title,solution:[center,max],
    prompt:"Chọn chữ làm tâm, rồi chọn bán kính để lấy đoạn đối xứng lẻ dài nhất. Tính cả tâm vào bán kính.",
    hint:"Mở rộng đều sang hai phía. Có thể bỏ qua đoạn đã biết từ tâm gương nếu đoạn ấy chưa vượt mép phải.",
    explain:`Bán kính lớn nhất là ${max}. Độ dài đoạn bằng 2 × ${max} − 1 = ${2*max-1}.`,
    check(moves){
      const [i,r]=moves;
      if(moves.length!==2||!r||!radii[i])return result(false,"Cần chọn cả tâm lẫn bán kính.");
      if(r>radii[i])return result(false,"Có cặp chữ hai bên gương chưa giống nhau.");
      return result(r===max,r===max?"Hai nửa khớp trọn vẹn!":"Đoạn này đối xứng nhưng chưa dài nhất.");
    },
    Board({moves:[i,r],edit,locked}){
      return <div className="st-box">
        <b>Chạm tâm gương</b>
        <div className="st-ribbon" style={{gridTemplateColumns:`repeat(${s.length},1fr)`}}>{[...s].map((c,j)=>
          <button key={j} aria-label={`Tâm ${j}, ${c}`} data-lit={Math.abs(i-j)<r} aria-pressed={i===j} disabled={locked} onClick={()=>edit([j])}>{c}</button>)}</div>
        {i!==undefined&&<>
          <b>Bán kính</b>
          <div className="st-pad">{range(Math.min(i+1,s.length-i)).map(j=><button key={j} disabled={locked} aria-pressed={r===j+1} onClick={()=>edit([i,j+1])}>{j+1}</button>)}</div>
          {r&&<div className="st-echo">{s.slice(i-r+1,i)}<mark>{s[i]}</mark>{s.slice(i+1,i+r)}</div>}
        </>}
      </div>;
    }
  };
}

function rotate(title:string,s:string):Challenge {
  const rotations=range(s.length).map(i=>s.slice(i)+s.slice(0,i));
  const best=rotations.reduce((a,b)=>a<b?a:b);
  return {
    title,solution:[rotations.indexOf(best)],
    prompt:"Chạm một chữ trên vòng rồi đọc theo chiều kim đồng hồ. Tìm cách đọc nhỏ nhất theo thứ tự từ điển.",
    hint:"Giữ những điểm bắt đầu bằng chữ nhỏ nhất. Khi hai cách đọc lệch nhau, loại bên có chữ lớn hơn ở lần lệch đầu.",
    explain:`Cách đọc nhỏ nhất là ${best}. Booth bỏ cả nhóm điểm bắt đầu thua ở phép so sánh đầu tiên khác nhau.`,
    check(moves){
      const [i]=moves;
      if(moves.length!==1||!rotations[i])return result(false,"Chọn một điểm bắt đầu trên vòng.");
      const j=common(best,rotations[i]);
      return result(j===s.length,j===s.length?"Mở khóa thành công!":`Có cách xoay tốt hơn ngay ở chữ thứ ${j+1}. So từ trái sang phải nhé.`);
    },
    Board({moves:[i],edit,locked}){
      return <div className="st-box">
        <div className="st-ring"><span aria-hidden="true">↻</span>
          {[...s].map((c,j)=>{
            const angle=j*2*Math.PI/s.length;
            return <button key={j} aria-label={`Bắt đầu từ ${j}, ${c}`} disabled={locked} aria-pressed={i===j}
              style={{top:(50-41*Math.cos(angle))+"%",left:(50+41*Math.sin(angle))+"%"}} onClick={()=>edit([j])}>{c}</button>;
          })}
        </div>
        <div className="st-echo" aria-live="polite">{rotations[i]??"·".repeat(s.length)}</div>
      </div>;
    }
  };
}

const suffixes=(s:string)=>range(s.length).sort((i,j)=>i===j?0:s.slice(i)<s.slice(j)?-1:1);

function sortTails(title:string,s:string):Challenge {
  const solution=suffixes(s);
  return {
    title,solution,
    prompt:`Sắp các hậu tố của ${s} theo thứ tự từ điển. Chạm thẻ nhỏ nhất còn lại để đưa vào chỉ mục.`,
    hint:"So từng chữ từ trái sang phải. Nếu một đuôi là tiền tố của đuôi kia, xếp đuôi ngắn hơn trước.",
    explain:`Mảng hậu tố tính từ 0 là [${solution.join(", ")}]. Các đuôi chung tiền tố giờ đứng cạnh nhau, thuận tiện cho tìm kiếm nhị phân.`,
    check(moves){
      const i=solution.findIndex((v,k)=>moves[k]!==v);
      if(i<0 && moves.length===solution.length)return result(true,"Kho đuôi chữ đã vào thứ tự!");
      return result(false,i>=moves.length?"Còn thẻ chưa xếp.":`Ở hàng ${i+1}, còn một đuôi đứng trước ${s.slice(moves[i])}. Chạm hàng để rút các thẻ từ đó.`);
    },
    Board({moves,edit,locked}){
      return <div className="st-box">
        <b>Thẻ còn lại · {s.length-moves.length}</b>
        <div className="st-pad">{range(s.length).filter(i=>!moves.includes(i)).map(i=>
          <button key={i} disabled={locked} onClick={()=>edit([...moves,i])}><small>{i} · </small>{s.slice(i)}</button>)}</div>
        <b>Chỉ mục · [{moves.join(", ")}]</b>
        <div className="st-index">{moves.map((i,k)=><button key={i} disabled={locked} onClick={()=>edit(moves.slice(0,k))}>
          <small>{k+1}. </small>{s.slice(i)} <small>↶</small></button>)}</div>
      </div>;
    }
  };
}

function trimTails(title:string,s:string):Challenge {
  const sorted=suffixes(s).map(i=>s.slice(i));
  const solution=sorted.slice(1).map((tail,i)=>common(sorted[i],tail));
  const total=s.length*(s.length+1)/2;
  const sum=(ns:number[])=>ns.reduce((a,b)=>a+b,0);
  return {
    title,solution,
    prompt:`Các hậu tố của ${s} đã xếp thứ tự. Chạm chữ cuối của phần đầu trùng với hàng ngay trên. Chọn 0 nếu không trùng.`,
    hint:"Tìm tiền tố chung dài nhất của từng cặp hàng liền nhau. Phần đã gạch vẫn được dùng để so với hàng dưới.",
    explain:`Mỗi tiền tố lặp lại đã được đếm trước đó. Còn ${total} − ${sum(solution)} = ${total-sum(solution)} chuỗi con phân biệt.`,
    check(moves){
      const i=solution.findIndex((n,i)=>n!==moves[i]);
      if(i<0 && moves.length===solution.length)return result(true,"Đã loại hết phần trùng!");
      return result(false,`So lại hai hàng ${sorted[i]} và ${sorted[i+1]}. Đừng bỏ qua chữ đầu tiên.`);
    },
    Board({moves,edit,locked}){
      return <div className="st-box">
        <b>Còn {total-sum(moves.filter(n=>n>0))} / {total} tiền tố</b>
        <div className="st-cut">{sorted.map((tail,k)=>{
          const pick=(n:number)=>edit(solution.map((_,i)=>i===k-1?n:moves[i]??-1));
          return <div key={tail}>{["0",...tail].map((c,j)=><button key={j} disabled={locked||k===0}
            aria-label={`Hàng ${k+1}, bỏ ${j} chữ`} aria-pressed={k>0&&moves[k-1]===j} data-cut={j>0&&j<=moves[k-1]} onClick={()=>pick(j)}>
            {k===0&&j===0?"·":c}</button>)}</div>;
        })}</div>
      </div>;
    }
  };
}

function branch(title:string, words:string[], target:string):Challenge {
  const spell=(moves:number[])=>String.fromCharCode(...moves);
  const members=(prefix:string)=>words.filter(w=>w.startsWith(prefix));
  const wanted=members(target);
  return {
    title,solution:[...target].map(c=>c.charCodeAt(0)),
    prompt:`Đi từ gốc tới tiền tố ngắn nhất giữ đúng nhóm ${wanted.join(", ")}. Chạm một nút đã đi qua để lùi.`,
    hint:"Tìm đoạn đầu chung của các từ cần giữ. Dừng ngay khi nhánh không còn chứa từ ngoài nhóm.",
    explain:`Nhánh ${target} chứa đúng ${wanted.length} từ. Dấu ★ đánh dấu một từ hoàn chỉnh dù nhánh có thể còn đi tiếp.`,
    check(moves){
      const prefix=spell(moves);
      if(!target.startsWith(prefix)&&!prefix.startsWith(target))return result(false,"Đã rẽ sai nhánh. Lùi tới chỗ phân nhánh rồi nhìn chữ tiếp theo.");
      if(prefix.length>target.length)return result(false,"Đã đi quá sâu. Thử bỏ bớt chữ cuối.");
      return result(prefix===target,prefix===target?"Đã tìm đúng cành!":"Còn từ ngoài nhóm. Đi thêm một nhánh.");
    },
    Board({moves,edit,locked}){
      const prefix=spell(moves), kept=members(prefix);
      const choices=[...new Set(kept.map(w=>w[prefix.length]).filter(Boolean))].sort();
      return <div className="st-box">
        <div className="st-words">{words.map(w=><span key={w} data-lit={kept.includes(w)}>{w}</span>)}</div>
        <div className="st-pad">{range(moves.length+1).map(i=><button key={i} aria-pressed={i===moves.length}
          disabled={locked||i===moves.length} onClick={()=>edit(moves.slice(0,i))}>{i?prefix[i-1]:"Gốc"}</button>)}</div>
        <b>{prefix||"Gốc"} {words.includes(prefix)?"★":""} · {kept.length} từ</b>
        <div className="st-pad">{choices.map(c=><button key={c} disabled={locked} onClick={()=>edit([...moves,c.charCodeAt(0)])}>↳ {c}</button>)}</div>
      </div>;
    }
  };
}

export default {
  kmp: game("kmp-tim-chuoi",
    hunt("Dấu chân đầu tiên","ABACABA","ABA"),hunt("Hai vệt giao nhau","ABABA","ABA"),
    hunt("Đường tuyết","AAAAAA","AAA"),hunt("Vết mờ ở giữa","AABAABAA","AABAA")),
  period: game("icpc-tim-chu-ky-tu-bien-chuoi",
    weave("Hai sắc chỉ","ABABAB"),weave("Hoa văn lặp","ABAABA"),
    weave("Dải một màu","AAAAAAAA"),weave("Khúc dở cuối","ABCABCAB")),
  "z-array": game("icpc-z-array-doi-chieu-tien-to",
    echo("Vọng gần","ABAB"),echo("Thung lũng","AABAA"),
    echo("Nhịp liền","AAAABA"),echo("Sóng lồng","ABACABA")),
  manacher: game("icpc-manacher-ban-kinh-doi-xung",
    mirror("Chữ soi gương","XBABY"),mirror("Gương lệch","ABABAX"),
    mirror("Gương sinh đôi","ABACDC"),mirror("Gương lồng gương","ABACABAX")),
  booth: game("icpc-booth-xoay-tu-dien",
    rotate("Vòng đồng","DABC"),rotate("Hai cửa A","CABAA"),
    rotate("Ổ khóa kép","BCABCA"),rotate("Chữ cuối quyết định","BAAABAA")),
  "suffix-array": game("suffix-array-tim-mau-chuoi",
    sortTails("Bốn thẻ","CABA"),sortTails("Đuôi ngắn","ABABA"),
    sortTails("Đuôi lồng","BANANA"),sortTails("Cùng chữ đầu","BAAABA")),
  kasai: game("icpc-lcp-kasai-dem-chuoi-con",
    trimTails("Đuôi chung","ABA"),trimTails("Lớp xếp chồng","AAAA"),
    trimTails("Vạch xen kẽ","ABABA"),trimTails("Kho chuối","BANANA")),
  trie: game("cay-tien-to-trie",
    branch("Nhánh đầu",["AN","BA","BO","CAT"],"B"),branch("Ngã rẽ",["BA","BAN","BAT","BI","BO"],"BA"),
    branch("Từ ở giữa",["CA","CAN","CANG","CAT","CO"],"CAN"),branch("Nhánh sâu",["TIN","TINH","TINHOC","TIEU","TOAN"],"TINH")),
} satisfies Record<string,ContestGame>;
