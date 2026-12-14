type Check={state:"matched"|"missing"|"conflict"|"uncertain",label:string,hint:string};
type Role="time"|"space"|"general";
type Bound={role:Role,key?:string};

// A bounded grammar for sums and products of positive terms. Never evaluate
// learner input or infer relationships between distinct size parameters.
function growth(input:string) {
  if(input.length>96) return;
  const s=input.toLowerCase().replace(/²/g,"^2").replace(/³/g,"^3")
    .replace(/[×·⋅]/g,"*").replace(/\\(?:cdot|times)/g,"*")
    .replace(/\\(log|sqrt)/g,"$1").replace(/\^\{([a-z0-9])\}/g,"^$1")
    .replace(/\s+/g,"").replace(/log(?:₂|_?2|_?\{2\}|_?10)(?=[a-z(])/g,"log")
    .replace(/(?:ln|lg)(?=[a-z(])/g,"log").replace(/√/g,"sqrt");
  if(/^(?:[2-9]\^[a-z]|[a-z]!)$/.test(s)) return s;
  if(!s || /[a-z]{4,}/.test(s.replace(/log|sqrt/g,"#"))) return;
  let pos=0;
  // Products are multisets. A squared variable has two factors.
  function sum(depth:number):string[][]|undefined {
    if(depth>3) return;
    const terms:string[][]=[];
    do {
      if(terms.length) pos++;
      let product:string[][]=[[]];
      let first=true;
      while(pos<s.length && s[pos]!==")" && s[pos]!=="+") {
        if(!first && s[pos]==="*") pos++;
        first=false;
        let factors:string[][];
        if(s[pos]==="(") {
          pos++;
          const group=sum(depth+1);
          if(!group || s[pos++]!==")") return;
          factors=group;
        } else {
          const rest=s.slice(pos);
          const log=/^log(?:\^([23]))?(?:\(([a-z])\)|([a-z]))/.exec(rest);
          const root=/^sqrt(?:\(([a-z])\)|([a-z]))/.exec(rest);
          const variable=/^([a-z])(?:\^([1-9]))?/.exec(rest);
          const constant=/^[1-9]\d*/.exec(rest);
          if(log) {
            factors=[Array(Number(log[1]||1)).fill("log"+(log[2]||log[3]))];
            pos+=log[0].length;
          } else if(root) {
            factors=[["sqrt"+(root[1]||root[2])]];
            pos+=root[0].length;
          } else if(variable && !/^(?:log|sqrt)/.test(rest)) {
            factors=[Array(Number(variable[2]||1)).fill(variable[1])];
            pos+=variable[0].length;
          } else if(constant && (pos===0 || "(+*".includes(s[pos-1]))) {
            factors=[[]];
            pos+=constant[0].length;
          } else return;
        }
        if(product.length*factors.length>16) return;
        product=product.flatMap(a=>factors.map(b=>a.concat(b)));
      }
      if(first || terms.length+product.length>16) return;
      terms.push(...product);
    } while(s[pos]==="+");
    return terms;
  }
  const terms=sum(0);
  if(!terms || pos!==s.length) return;
  // Each parameter grows independently. Compare powers before logarithms
  // per parameter, so n² dominates n log n but does not dominate n log m.
  const unique=[...new Set(terms.map(t=>t.sort().join("*")||"1"))];
  const profiles=unique.map(term=>{
    const ranks=new Map<string,number>();
    for(const factor of term.split("*")) {
      if(factor==="1") continue;
      const name=factor.slice(-1);
      // A term has at most 96 factors, so half a power dominates every log.
      const rank=factor.startsWith("log")?1:factor.startsWith("sqrt")?100:200;
      ranks.set(name,(ranks.get(name)??0)+rank);
    }
    return [...ranks].sort().map(([v,r])=>v+r).join("*")||"1";
  });
  const classes=[...new Set(profiles)];
  const parts=classes.map(term=>new Map(term==="1"?[]:term.split("*").map(f=>[f[0],Number(f.slice(1))])));
  return classes.filter((_,i)=>!parts.some((b,j)=>i!==j && [...parts[i]].every(([v,r])=>(b.get(v)??0)>=r))).sort().join("+");
}

function read(text:string):Bound[]|undefined {
  const s=text.replace(/Ô/g,"ô").normalize("NFD").replace(/\p{M}/gu,"").replace(/[đĐ]/g,"d").replace(/[$\x60]/g,"");
  const marker=/(?:^|[^a-zA-Z0-9_])O\s*\(/g;
  const entries:{start:number,end:number,key?:string}[]=[];
  let m;
  while((m=marker.exec(s))) {
    const start=marker.lastIndex;
    let end=start, depth=1;
    while(end<s.length && depth && end-start<=96) {
      const ch=s[end++];
      if(ch==="(") depth++;
      if(ch===")") depth--;
    }
    if(depth || entries.length>=6) return;
    entries.push({start:m.index+m[0].indexOf("O"),end,key:growth(s.slice(start,end-1))});
    marker.lastIndex=end;
  }
  const sep=/[,.;\n]|\b(?:va|con|and|nhung)\b/i;
  return entries.map(({start,end,key},i)=>{
    const before=s.slice(entries[i-1]?.end??0,start).split(sep).pop()!;
    const after=s.slice(end,entries[i+1]?.start).split(sep)[0];
    const context=before+" "+after;
    const time=/\b(?:thoi gian|time|so phep tinh)\b/i.test(context);
    const space=/\b(?:bo nho|khong gian|space|memory)\b/i.test(context);
    if(/\b(?:khong phai|khong la|khong ton|khong can|thay vi|not|rather than)\b/i.test(before))
      key=undefined;
    return {role:time===space?"general":time?"time":"space",key};
  });
}

const hints={
  time:"Hãy đếm số lần lặp và chi phí mỗi lần. Các bước nối tiếp cần cộng hay nhân?",
  space:"Hãy đếm số ô cần lưu cùng lúc, kể cả ngăn xếp đệ quy nếu có.",
  general:"Khi kích thước đầu vào tăng gấp đôi, số bước tăng thế nào? Kiểm tra các biến và số mũ."
};
const labels={time:"Thời gian",space:"Bộ nhớ",general:"Độ phức tạp"};
const ambiguous:Check={state:"uncertain",label:labels.general,
  hint:"Hãy viết riêng thời gian và bộ nhớ bằng ký hiệu O(…), ghi rõ từng biến kích thước."};

export function complexityChecks(reference:string,reply:string):Check[] {
  if(reference.length>4096 || reply.length>4096) return [ambiguous];
  const expected=read(reference);
  if(!expected) return [ambiguous];
  if(!expected.length) return [];
  const actual=read(reply);
  if(!actual) return [ambiguous];
  if(!actual.length && expected.length===1 && /^[nmkvewNKMVEW0-9(√]/.test(reply.trim())) {
    const key=growth(reply);
    if(key) actual.push({role:"general",key});
  }
  for(const list of [expected,actual]) {
    if(list.length>1 && (list.some(b=>b.role==="general") || new Set(list.map(b=>b.role)).size<list.length))
      return [ambiguous];
  }
  if(expected.length>1 && actual[0]?.role==="general") return [ambiguous];
  if(expected[0].role==="general" && actual.length>1) return [ambiguous];
  return expected.map(({role,key})=>{
    const candidate=actual.find(b=>b.role===role || role==="general" || b.role==="general");
    if(!key || (candidate && !candidate.key)) return ambiguous;
    if(!candidate) return {state:"missing",label:labels[role],hint:hints[role]};
    if(candidate.key===key) return {state:"matched",label:labels[role],hint:"Hãy giải thích bước nào quyết định bậc tăng trưởng."};
    // Renaming a size variable may be valid, but cannot be verified locally.
    const vars=(expr:string)=>[...new Set(expr.replace(/log|sqrt/g,"").match(/[a-z]/g))].sort().join("");
    if(vars(key) && vars(candidate.key!) && vars(key)!==vars(candidate.key!)) return ambiguous;
    return {state:"conflict",label:labels[role],hint:hints[role]};
  });
}
