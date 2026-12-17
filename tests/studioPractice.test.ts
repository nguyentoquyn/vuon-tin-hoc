import test from "node:test";
import assert from "node:assert/strict";
import initSqlJs from "sql.js";
import {readdirSync,readFileSync} from "node:fs";
import {practiceUrl,resolvePractice} from "../src/lib/loadPractice.ts";
import {sqlPractice} from "../src/lib/studioPractice.ts";
import {libraryLesson} from "../src/lib/sqlLessons.ts";
import {databases} from "../src/lib/sqlSamples.ts";

test("Giữ đúng loại nguồn, từ chối mã và địa chỉ lạ trong liên kết",()=>{
  const sheet={id:"phieu/test",title:"Phiếu",source:"/cheatsheet/test/",data:{task:"Thử"}};
  const url=new URL(practiceUrl("python","test",true),"https://example.invalid");
  assert.equal(resolvePractice("python",url.hash,[sheet]),sheet);
  for(const hash of ["#hoc=test","#hoc=phieu/test&code=print(1)","#hoc=../test","#du-an","#hoc=constructor"])
    assert.equal(resolvePractice("python",hash,[sheet]),null);
});

test("Chạy SQL của từng bài và phiếu trong cơ sở dữ liệu riêng",async()=>{
  const SQL=await initSqlJs();
  let count=0;
  for(const dir of ["lessons","sheets"]){
    const path="src/content/"+dir+"/";
    for(const file of readdirSync(path).filter(f=>f.endsWith(".md"))){
      const slug=file.slice(0,-3);
      const example=sqlPractice(slug,readFileSync(path+file,"utf8"));
      if(!example)continue;
      const db=new SQL.Database();
      try{
        if(slug===libraryLesson)db.exec(databases[1].setup);
        const grids=db.exec(example.sql);
        if(slug===libraryLesson)assert.deepEqual(grids[0].values,[[2],[4],[6]]);
        assert.ok(example.task&&example.sql.length<=12000,file);
        count++;
      }finally{db.close()}
    }
  }
  assert.ok(count>=42);
});
