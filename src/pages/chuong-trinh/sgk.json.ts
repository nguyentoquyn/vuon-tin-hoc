import { primaryBooks } from "../../data/sgkPrimary";
import { middleBooks } from "../../data/sgkMiddle";
import { upperBooks } from "../../data/sgkUpper";
import { getResourceEntries } from "../../lib/resources";
import { grades, items, type Shelf, type ShelfLink } from "../../lib/schoolShelf";
import {practiceLinks} from "../../lib/studioPractice";
import { cabinets } from "../../components/contest/Cover";
import { games } from "../../components/contest/games";
import { contestUrl } from "../../lib/game/contest";

export async function GET(){
  const books=[...primaryBooks,...middleBooks,...upperBooks];
  const links:Shelf["links"]={};
  const catalog=await getResourceEntries();
  const byUrl=new Map(catalog.map(entry=>[entry.card.url,entry]));
  const related=new Map<string,ShelfLink[]>();
  function add(slug:string,link:ShelfLink){
    const rows=related.get(slug)??[];
    rows.push(link);
    related.set(slug,rows);
  }
  for(const {lesson,card:{url,title,kind}} of catalog)if(lesson)add(lesson,{url,title,kind});
  for(const [id,,title,subject] of cabinets)add(games[id].lesson,{url:contestUrl(id,0),title:title+" · "+subject,kind:"Game"});
  for(const grade of grades)if(!books.some(b=>b.grade===grade))throw Error("Thiếu sách lớp "+grade);
  const ids=new Set<string>();
  for(const book of books){
    if(ids.has(book.id)||!book.chapters.length||!book.source.startsWith("https://"))throw Error("Kiểm tra sách "+book.id);
    ids.add(book.id);
    const seen=new Set<string>();
    for(const {lesson,chapter} of items(book)){
      const key=book.id+" · "+chapter+" · "+lesson.number.toLowerCase();
      if(!lesson.title.trim()||seen.has(key)||lesson.page!==null&&
        (!Number.isInteger(lesson.page)||lesson.page<1||(lesson.endPage??lesson.page)<lesson.page))throw Error(key);
      seen.add(key);
      for(const slug of lesson.slugs){
        const entry=byUrl.get("/bai-hoc/"+slug+"/");
        if(!entry) throw Error(key+" thiếu bài "+slug);
        const {title,url,kind}=entry.card;
        const row=[{title,url,kind},...related.get(slug)??[]];
        for(const link of practiceLinks(slug,entry.entry?.body??"",title))row.push({url:link.url,title:link.title+" · "+title,kind:"Thực hành"});
        links[slug]=row;
      }
      for(const slug of lesson.sheets??[]){
        const entry=byUrl.get("/cheatsheet/"+slug+"/");
        if(!entry)throw Error(key+" thiếu phiếu "+slug);
        const {title,url,kind}=entry.card;
        links["sheet:"+slug]=[{title,url,kind}];
      }
    }
  }
  return Response.json({books,links});
}
