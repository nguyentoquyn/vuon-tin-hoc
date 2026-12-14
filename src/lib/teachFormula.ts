type Check={state:"matched"|"missing"|"conflict"|"uncertain",label:string,hint:string};
type Formula={key:string,value:string,label:string,hint:string};

// Recognise bounded complete expressions. Do not execute drafts or infer
// equivalence from agreement on sample inputs.
function sum(expr:string) {
  const s=expr.replace(/^(?:S|sum|tong|T)=/i,"").replace(/n\(/g,"n*(")
    .replace(/\)n/g,")*n").replace(/n\^2/g,"n*n");
  for(const sign of ["+","-"]) {
    const x="(n"+sign+"1)";
    const forms=["n*"+x+"/2",x+"*n/2","(n*"+x+")/2","("+x+"*n)/2",
      "n/2*"+x,x+"/2*n","(n*n"+sign+"n)/2","n*n/2"+sign+"n/2"];
    if(forms.includes(s)) return sign;
  }
  if(["n*n","n*(n+1)","n*(n-1)"].includes(s)) return s;
}

function canonical(rhs:string):string|undefined {
  const fn=/^(min|max)\(([^,()]+),([^,()]+)\)$/.exec(rhs);
  if(fn) {
    const a=canonical(fn[2]),b=canonical(fn[3]);
    if(a && b) return fn[1]+"("+[a,b].sort().join(",")+")";
    return;
  }
  const atom=/(?:[A-Za-z]\w*(?:\[\w+(?:[+-]\w+)?\]){0,2}|\d+)/y;
  const parts:string[]=[];
  let pos=0;
  while(pos<rhs.length && parts.length<5) {
    atom.lastIndex=pos;
    const term=atom.exec(rhs);
    if(!term) return;
    parts.push(term[0]);
    pos=atom.lastIndex;
    if(pos===rhs.length) return parts.sort().join("+");
    if(rhs[pos++]!=="+") return;
  }
}

function parse(raw:string):Formula|undefined {
  const expr=raw.replace(/\s+/g,"");
  const total=sum(expr);
  if(total) return {key:"sum",value:total,label:"Công thức tổng",
    hint:"Thử viết từng số hạng với n = 3. Số hạng đầu và cuối có khớp với công thức của bạn?"};
  const range=/^(?:(?:sum(?:\(l,r\))?|ans|res|tong|s)=)?(pref(?:ix)?|p|s|ps)\[(r(?:[+-]1)?)\]([+-])\1\[(l(?:[+-]1)?)\]$/i.exec(expr);
  if(range) return {key:"range",value:range.slice(2).join("").toLowerCase(),label:"Tổng đoạn từ tổng tiền tố",
    hint:"Thử đoạn chỉ có một phần tử. Hai mốc tiền tố phải giữ lại đúng phần tử nào? Kiểm tra cả quy ước đánh số."};
  const build=/^(pref(?:ix)?|p|s|ps)\[i\]=(.+)$/i.exec(expr);
  if(build) {
    const rhs=build[2].replace(/^(a\[i(?:[+-]1)?\])\+(.+)$/i,"$2+$1");
    const update=/^(pref(?:ix)?|p|s|ps)\[i([+-]1)?\]([+-])a\[i([+-]1)?\]$/i.exec(rhs);
    if(update && update[1]===build[1]) return {key:"build",value:update.slice(2).join(":"),label:"Cập nhật tổng tiền tố",
      hint:"Từ tiền tố ngay trước, bạn cần thêm phần tử ở vị trí nào?"};
  }
  const dp=/^((?:dp|f)\[\w+\](?:\[\w+\])?)=(.+)$/i.exec(expr);
  if(dp) {
    const value=canonical(dp[2]);
    if(!value || !/^\d+$/.test(value) && !/(?:dp|f)\[/i.test(value)) return;
    const base=/^\d+$/.test(value);
    return {key:dp[1],value,label:(base?"Khởi tạo ":"Chuyển trạng thái ")+dp[1],
      hint:base?"Xét trường hợp nhỏ nhất. Có bao nhiêu cách hợp lệ khi chưa chọn gì?":
        "Thử tính một ô bằng tay. Kiểm tra các ô phụ thuộc và cách kết hợp chúng."};
  }
}

function extract(text:string) {
  const normalized=text.normalize("NFC").replace(/[−–]/g,"-").replace(/[×·]/g,"*")
    .replace(/²/g,"^2").replace(/\*\*/g,"^").replace(/\x60|\$/g,"")
    .replace(/\b(?:min|max)\([^()\n]{1,120}\)/g,x=>x.replace(/,/g,"@"))
    .replace(/\bsum\([lL],\s*[rR]\)/gi,x=>x.replace(",","@"));
  const formulas:Formula[]=[];
  for(const sentence of normalized.split(/[;?\n]|\.(?!\d)/)) {
    if(/(?:không|chưa|sai|thay vì|tránh|\b(?:khong|not)\b)/i.test(sentence)) continue;
    const pieces=sentence.replace(/[\p{L}\d_]+/gu,token=>
      /^(?:\d+|[a-z]|pref(?:ix)?|ps|dp|sum|tong|ans|res|min|max)$/i.test(token)?token:"|");
    for(const piece of pieces.split(/[|,:]/)) {
      if(!piece.trim() || piece.length>180) continue;
      const formula=parse(piece.replace(/@/g,","));
      if(formula) formulas.push(formula);
    }
  }
  return formulas;
}

export function formulaChecks(reference:string,reply:string):Check[] {
  if(reference.length>4000 || reply.length>2000) return [];
  const targets=extract(reference);
  if(!targets.length) return [];
  const given=extract(reply);
  const checks:Check[]=[];
  for(const {key,value,label,hint} of targets) {
    if(targets.filter(t=>t.key===key).length!==1) continue;
    const candidates=given.filter(t=>t.key===key);
    const state=candidates.length===1 ? candidates[0].value===value?"matched":"conflict"
      : candidates.length || /[\[\]=*/^²]/.test(reply) && !given.length?"uncertain":"missing";
    checks.push({state,label,hint});
    if(checks.length===4) break;
  }
  return checks;
}
