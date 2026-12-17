import {normalize} from "./catalogFilters.ts";
import {searchVocabulary} from "./searchVocabulary.ts";
import {searchIntent} from "./searchIntent.ts";
import type {Row} from "./searchTools.ts";

// Preserve programming notation while treating punctuation as word breaks.
const clean=(s:string)=>normalize(s).replace(/[^a-z0-9+#]+/g," ").trim();
const dictionary=new Map<string,string[]>();
const labels=new Map<string,string>();
const spelling=new Map(["Python","Dijkstra","JavaScript","Kruskal","Floyd","Scratch","Excel","HTML","SQLite","Pascal","Huffman","Prim","Bellman","Knapsack","Linux","Windows","Ubuntu","Internet","PowerPoint","vòng","lặp","thuật","toán","kiếm","nhị","phân","hàng","đợi","xếp"].map(word=>[clean(word),word]));
let longest=1;
for(const group of searchVocabulary){
  for(const value of group)labels.set(clean(value),value);
  const aliases=[...new Set(group.map(clean).filter(Boolean))];
  for(const phrase of aliases){
    dictionary.set(phrase,aliases);
    longest=Math.max(longest,phrase.split(" ").length);
  }
  for(const term of group)for(const part of term.split(/\s+/)){
    const word=clean(part);
    if(word.length>=4&&!word.includes(" ")&&!spelling.has(word))spelling.set(word,part);
  }
}
function clauses(text:string){
  const words=text.split(" ").filter(Boolean);
  const result:string[][]=[];
  for(let i=0;i<words.length;){
    let n=Math.min(longest,words.length-i);
    while(n>1&&!dictionary.has(words.slice(i,i+n).join(" ")))n--;
    const term=words.slice(i,i+n).join(" ");
    result.push(dictionary.get(term)??[term]);
    i+=n;
  }
  return result;
}
// One insertion, deletion, replacement or neighbouring transposition.
function near(a:string,b:string){
  if(Math.abs(a.length-b.length)>1)return false;
  if(a.length>b.length)return near(b,a);
  let i=0;
  while(i<a.length&&a[i]===b[i])i++;
  if(a.length<b.length)return a.slice(i)===b.slice(i+1);
  return a.slice(i+1)===b.slice(i+1)||
    (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
}
export function prepareRows(rows:Row[]){
  return rows.map(row=>({row,title:" "+clean(row[1])+" ",body:" "+clean(row[4])+" "}));
}
export function smartSearch(index:ReturnType<typeof prepareRows>,raw:string,saved?:ReadonlySet<string>){
  const intent=searchIntent(raw.slice(0,300));
  const query=clean(intent.text);
  const reasons=new Map<string,string>();
  function rank(text:string){
    const groups=clauses(text);
    const ranked:{row:Row;score:number}[]=[];
    if(!text&&!intent.grade&&!intent.kind&&!intent.tool)return [];
    for(const {row,title,body} of index){
      const [url,,kind,grades]=row;
      if(intent.tool===url){
        reasons.set(url,"Đúng thao tác");
        ranked.push({row,score:1000});continue;
      }
      if(intent.grade&&!grades.split(", ").includes(intent.grade))continue;
      if(intent.kind&&kind!==intent.kind)continue;
      if(!text&&!intent.kind&&!intent.grade)continue;
      let score=0, weakest=100;
      let via="";
      for(const terms of groups){
        let best=0, match="";
        for(const term of terms){
          const phrase=" "+term+" ";
          const points=title===phrase?100:title.startsWith(phrase)?75:title.includes(phrase)?55:
            body.includes(phrase)?20:terms.length===1&&term.length>=3&&body.includes(" "+term)?5:0;
          if(points>best){best=points;match=term}
          if(best===100)break;
        }
        if(!best){score=-1;break}
        weakest=Math.min(weakest,best);
        if(!via&&terms.length>1&&! (" "+text+" ").includes(" "+match+" "))via=labels.get(match)??"";
        score+=best;
      }
      if(score<0)continue;
      // Keep the core topic ahead of variants with shorter titles.
      const topic=text&&url.endsWith("/"+text.replaceAll(" ","-")+"/")&&weakest>=55;
      if(topic)score+=25;
      if(text&&title.includes(" "+text+" "))score+=12;
      if(intent.kind==="Trò chơi"&&url.includes("&may="+text.replaceAll(" ","-")+"&"))score+=90;
      if(kind==="Công cụ"&&text.includes(" ")&&body.includes(" "+text+" "))score+=100;
      if(saved?.has(url))score++;
      reasons.set(url,!text?(intent.grade?"Theo lớp "+intent.grade:"Theo loại"):
        via?"Cùng nghĩa · "+via:weakest===5?"Khớp một phần":weakest===20?"Khớp từ khóa":
        title===" "+text+" "?"Đúng tên":"Khớp tiêu đề");
      ranked.push({row,score});
    }
    return ranked.sort((a,b)=>b.score-a.score||a.row[1].length-b.row[1].length).map(hit=>hit.row);
  }
  const hits=rank(query);
  const expanded=clauses(query).filter(group=>group.length>1).map(group=>group.find(s=>!query.includes(s))).filter(Boolean);
  const hint=expanded.length?"Tìm cả "+expanded.slice(0,2).map(term=>"“"+labels.get(term!)+"”").join(", "):"";
  if(hits.length||query.length>90||!query)return {hits,hint:hits.length?hint:"",intent,reasons};
  const words=query.split(" ");
  for(let i=0;i<words.length;i++){
    const w=words[i];
    if(w.length<3||w.length>24||spelling.has(w)||/\d/.test(w))continue;
    for(const [candidate,label] of spelling){
      if(!near(w,candidate)||(w.length===3&&candidate.length>3))continue;
      const fixed=words.slice();
      fixed[i]=candidate;
      const results=rank(fixed.join(" "));
      if(results.length)return {hits:results,hint:"Gợi ý “"+label+"” cho “"+w+"”",intent,reasons};
    }
  }
  return {hits,hint:"",intent,reasons};
}
