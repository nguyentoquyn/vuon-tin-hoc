import type { SchoolBook, SchoolLesson } from "../data/schoolBook.ts";
import { normalize } from "./catalogFilters.ts";
import { searchVocabulary } from "./searchVocabulary.ts";

export type ShelfLink = {title:string; kind:string; url:string};
export type Shelf = {books:SchoolBook[]; links:Record<string,ShelfLink[]>};
export const bookPath="/chuong-trinh/sgk/";
export {shelfKey} from "./bookPosition.ts";
export const grades = [3,4,5,6,7,8,9,10,11,12];
let loading: Promise<Shelf>|undefined;
export function loadShelf(){
  return loading ??= fetch("/chuong-trinh/sgk.json").then(async response=>{
    if(!response.ok) throw Error();
    const data:Shelf=await response.json();
    if(!data.books?.length || !data.links) throw Error();
    return data;
  }).catch(err=>{loading=undefined;throw err});
}
export function templateKey(book:SchoolBook,lesson:SchoolLesson){
  const repeated=items(book).filter(row=>row.lesson.number===lesson.number).length>1;
  const chapter=book.chapters.findIndex(c=>c.lessons.includes(lesson))+1;
  return book.id+"-"+(repeated?"c"+chapter+"-":"")+lesson.number;
}
export function bookHash(book:SchoolBook,lesson:SchoolLesson) {
  const chapter=book.chapters.findIndex(c=>c.lessons.includes(lesson))+1;
  return "#"+new URLSearchParams({lop:String(book.grade),sach:book.id,chuong:String(chapter),bai:lesson.number});
}
export function pages(lesson:SchoolLesson){
  return lesson.page==null?"Chưa rõ trang":lesson.endPage && lesson.endPage!==lesson.page
    ? "Tr. "+lesson.page+"–"+lesson.endPage : "Tr. "+lesson.page;
}
export const onPage=(lesson:SchoolLesson,page:number)=>lesson.page!==null &&
  page>=lesson.page && page<=(lesson.endPage??lesson.page);
export function items(book:SchoolBook){
  return book.chapters.flatMap((chapter,index)=>chapter.lessons.map(lesson=>({lesson,chapter:index})));
}
export function locate(books:SchoolBook[],hash:string) {
  const params=new URLSearchParams(hash.replace(/^#/,""));
  const branch=params.get("nhanh");
  const special=params.get("chuyende")==="1";
  const book=books.find(b=>b.id===params.get("sach")) ??
    books.find(b=>b.grade===Number(params.get("lop"))&&
      (!branch||b.id.endsWith("-"+branch))&&b.id.includes("-chuyen-de-")===special) ??
    books.find(b=>b.grade===Number(params.get("lop"))) ?? books.find(b=>b.grade===10) ?? books[0];
  const invalidBook=(params.has("sach")&&book.id!==params.get("sach"))||
    (params.has("lop")&&book.grade!==Number(params.get("lop")));
  const list=items(book);
  const number=params.get("bai")?.toLowerCase();
  const found=list.findIndex(({lesson,chapter})=>{
    if(params.has("chuong") && chapter+1!==Number(params.get("chuong")))return false;
    if(number&&lesson.number.toLowerCase()!==number)return false;
    return !params.has("trang")||onPage(lesson,Number(params.get("trang")));
  });
  return {book,index:invalidBook?0:Math.max(0,found),missing:invalidBook||found<0};
}
// Parse the coordinates separately. A typo in a keyword may be corrected,
// but a different grade, lesson, edition or printed page must never be inferred.
export function parseBookQuery(input:string) {
  let q=normalize(input).replace(/[^a-z0-9]+/g," ").trim()
    .replace(/\b(?:sach giao khoa|skg|sgk|sach tin hoc)\b/g,"sgk")
    .replace(/\b(?:bo )?(?:ket noi tri thuc(?: voi cuoc song)?|kntt(?:vcs)?)\b/g,"kntt")
    .replace(/\b(?:(?:dinh )?huong |nhanh )?(?:khoa hoc may tinh|khmt|cs)\b/g,"cs")
    .replace(/\b(?:(?:dinh )?huong |nhanh )?(?:tin hoc ung dung|thud|ict)\b/g,"ict")
    .replace(/\bchuyen de(?: hoc tap)?\b/g,"chuyende")
    .replace(/\bchu de\b/g,"chude")
    .replace(/\b(?:abi|bia|baii)(?= *\d)/g,"bai")
    .replace(/\b(?:trnag|trang|trg|tr)(?= *\d)/g,"trang")
    .replace(/\b(?:chuong|chude|chuyende) +[ivx]+\b/g, phrase=>{
      const [kind,roman]=phrase.split(/ +/);
      const number=["","i","ii","iii","iv","v","vi","vii","viii","ix","x"].indexOf(roman);
      return number>0?kind+" "+number:phrase;
    })
    .replace(/\b(bai|trang|lop|chuong|chude|chuyende) (?:thu|so) /g,"$1 ")
    .replace(/\b(bai *\d+) ([ab])\b/g,"$1$2");
  const edition=/\b(?:sgk|kntt)\b/.test(q);
  const special=/\bchuyende\b/.test(q);
  const branch=q.match(/\b(cs|ict)\b/)?.[1];
  const named=/\btin(?: hoc)? *(?:lop *)?\d/.test(q);
  const grade=q.match(/\b(?:lop|tin(?: hoc)?) *0*(\d+)\b/) ??
    q.match(/\b(?:sgk|kntt|cs|ict) *(1[012]|[3-9])\b|\bchuyende *(1[012])\b/);
  if(grade)q=q.replace(grade[0]," ");
  const lesson=q.match(/\bbai *0*(\d+[ab]?)\b/);
  const page=q.match(/\btrang *(\d+)\b/);
  const chapter=q.match(/\b(chuong|chude|chuyende) *(\d+)\b/);
  const intent=!!(edition||named||lesson||page||chapter||grade&&(branch||special));
  q=q.replace(lesson?.[0]??"","").replace(page?.[0]??"","").replace(chapter?.[0]??"","")
    .replace(/\b(?:sgk|kntt|cs|ict|chuyende|chude|tin hoc)\b/g," ");
  if(intent)q=q.replace(/\b(?:bai|trang) may\b/g," ").replace(/\s+/g," ").trim()
    .replace(/^(?:cho (?:em|minh|toi) |em |minh |toi )?(?:muon )?(?:tim(?! kiem)|mo|xem|tra cuu|hoc)(?: giup)?(?: |$)/,"")
    .replace(/\b(?:cua|sach|trong|mon|o|tai|voi|thuoc|la|gi|nao|bai|trang(?! web))\b/g," ");
  return {intent,branch,special,grade:grade?.[1]??grade?.[2],number:lesson?.[1],page:page?.[1],
    chapter:chapter?.[2],topic:chapter?.[1]==="chude",terms:q.trim().split(/\s+/).filter(Boolean)};
}

export const bookQuery=(query:string)=>parseBookQuery(query).intent;

/** Offer the table of contents, never a neighbouring lesson or an inferred page. */
export function bookRecovery(query:string, filter=""){
  const {grade,branch,special}=parseBookQuery(query);
  const level=Number(grade??filter);
  if(!grades.includes(level))return {href:bookPath,label:"Chọn lớp trong mục lục SGK"};
  const params=new URLSearchParams({lop:String(level)});
  if(branch&&level>=10)params.set("nhanh",branch);
  if(special&&level>=10)params.set("chuyende","1");
  return {href:bookPath+"#"+params,label:"Mở mục lục lớp "+level};
}

// Only expand a complete technical phrase. Coordinates are already removed,
// so aliases never relax grade, chapter, branch or printed-page constraints.
const bookAliases=new Map<string,string[]>();
for(const group of searchVocabulary){
  const phrases=group.map(term=>normalize(term).replace(/[^a-z0-9]+/g," ").trim()).filter(Boolean);
  for(const key of phrases)if(key.length>=2)bookAliases.set(key,phrases);
}

// One insertion, deletion, substitution or swap. Short terms (SQL, AI, …)
// only match literally. This is local and bounded by the word lengths.
function nearWord(a:string,b:string){
  if(a.length<4||Math.abs(a.length-b.length)>1||/\d/.test(a))return false;
  let i=0;
  while(i<a.length&&a[i]===b[i])i++;
  if(a.length!==b.length)return a.slice(i+Number(a.length>b.length))===b.slice(i+Number(b.length>a.length));
  return a.slice(i+1)===b.slice(i+1)||
    (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
}

export function searchBooks(books:SchoolBook[],input:string) {
  const q=parseBookQuery(input);
  const phrase=q.terms.join(" ");
  const aliases=bookAliases.get(phrase)??bookAliases.get(phrase.replace(/^thuat toan /,""));
  const results:{book:SchoolBook;lesson:SchoolLesson;score:number}[]=[];
  for(const book of books){
    if(q.grade&&book.grade!==Number(q.grade))continue;
    if(q.branch&&!book.id.endsWith("-"+q.branch))continue;
    if(q.special&&!book.id.includes("-chuyen-de-"))continue;
    if(q.topic&&book.id.includes("-chuyen-de-"))continue;
    for(const {lesson,chapter} of items(book)){
      if(q.chapter&&chapter+1!==Number(q.chapter))continue;
      if(q.number&&![q.number,q.number+"a",q.number+"b"].includes(lesson.number.toLowerCase()))continue;
      if(q.page&&!onPage(lesson,Number(q.page)))continue;
      const title=normalize(lesson.title);
      const text=title+" "+normalize(book.chapters[chapter].title);
      const fullWords=" "+text.replace(/[^a-z0-9]+/g," ")+" ";
      const alias=aliases?.some(term=>fullWords.includes(" "+term+" "));
      let score=0;
      let fuzzy=false;
      if(!q.terms.every(term=>{
        if(term.length<=3&&!fullWords.includes(" "+term+" "))return false;
        if(title.includes(term)){score+=2;return true}
        if(text.includes(term))return true;
        if(fuzzy||!text.split(/\W+/).some(word=>nearWord(term,word)))return false;
        fuzzy=true;
        score-=3;
        return true;
      })){
        if(!alias)continue;
        score=1;
      }else if(phrase&&title.includes(phrase))score+=4;
      results.push({book,lesson,score});
    }
  }
  return results.sort((a,b)=>b.score-a.score).map(({book,lesson})=>({book,lesson}));
}
