// Build-time only. Each studio embeds its own starters, so a shared link also
// works when the original lesson hasn't been opened in this browser.
import {webPractice} from "./webPractice.ts";
import {logicPractice,dataPractice} from "./logicDataPractice.ts";
import {pythonPractice} from "./pythonPractice.ts";
import {lessonSql,libraryLesson} from "./sqlLessons.ts";
import {practiceUrl,type Studio} from "./loadPractice.ts";

export const studioNames={python:"Sân chơi Python",sql:"SQL Studio",web:"Web Studio",logic:"Logic Studio",data:"Data Studio"};
export function sqlPractice(slug:string,body:string){
  const sql=lessonSql(body);
  if(slug===libraryLesson)return {sql:"SELECT ma_sach FROM Sach WHERE so_trang > 200;",task:"Đổi > thành >= và tìm mã sách vừa xuất hiện."};
  if(!sql)return null;
  const question=body.match(/^## (?:Thực hành|Tự kiểm tra|Nhiệm vụ luyện tập|Luyện tập)\s+([^\n]+)/im)?.[1];
  return {sql,task:question?.replace(/^\d+\.\s*/,"").replaceAll("`","").trim()||
    "Chạy truy vấn, thay một giá trị trong dữ liệu mẫu rồi so sánh hai kết quả."};
}
const builders={web:webPractice,sql:sqlPractice,logic:logicPractice,data:dataPractice,python:pythonPractice};
export function practiceFor(studio:Studio,slug:string,body:string,title:string){

  return builders[studio](slug,body,title);
}
export function practiceLinks(slug:string,body:string,title:string,sheet=false){
  return (Object.keys(builders) as Studio[]).flatMap(studio=>{
    const data=practiceFor(studio,slug,body,title);
    return data?[{studio,title:studioNames[studio],url:practiceUrl(studio,slug,sheet),task:data.task}]:[];
  });
}
