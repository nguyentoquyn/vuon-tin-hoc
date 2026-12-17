import test from "node:test";
import assert from "node:assert/strict";
import {readdirSync} from "node:fs";
import {logicPractice,dataPractice} from "../src/lib/logicDataPractice.ts";
import {validLogic,truth} from "../src/lib/logicModel.ts";
import {validData,statistics} from "../src/lib/dataModel.ts";

test("Các mạch và bảng bài học đều hợp lệ sau tuần tự hóa",()=>{
  const slugs=new Set(["lessons","sheets"].flatMap(dir=>readdirSync("src/content/"+dir).map(file=>file.replace(/\.md$/,""))));
  let logic=0,data=0;
  for(const slug of slugs){
    const circuit=logicPractice(slug,"","");
    if(circuit){logic++;assert(validLogic(JSON.parse(JSON.stringify(circuit.model))),slug)}
    const example=dataPractice(slug,"","");
    if(example){
      data++;assert(validData(JSON.parse(JSON.stringify(example.sheet))),slug);
      assert(example.measure<example.sheet.headers.length,slug);
    }
  }
  assert(logic>=7);assert(data>=24);
  assert.equal(logicPractice("unknown","",""),null);
  assert.equal(dataPractice("unknown","",""),null);
});
test("Mạch báo cháy, mưa và ba điều kiện khớp bảng chân trị",()=>{
  const outputs=(slug:string)=>truth(logicPractice(slug,"","")!.model).map(row=>row.at(-1));
  assert.deepEqual(outputs("bang-chan-tri-cong-logic"),[0,0,1,0]);
  assert.deepEqual(outputs("a6-g10-du-lieu-logic-bang-chan-tri"),[0,1,1,1]);
  assert.deepEqual(outputs("kiem-thu-ba-dieu-kien"),[0,0,0,0,0,0,1,0]);
});
test("Dữ liệu lớp 12 và trạng thái biểu đồ khớp bài học",()=>{
  const sample=dataPractice("phan-tich-du-lieu-csv","","")!;
  assert.deepEqual(sample.sheet.headers,["ma_ban","so_trang"]);
  assert.deepEqual(statistics(sample.sheet.rows.map(r=>Number(r[sample.measure]))),[30,10,10,8,12]);
  const line=dataPractice("truc-quan-hoa-du-lieu-matplotlib","","")!;
  assert(line.line);assert.deepEqual(line.sheet.rows.map(r=>Number(r[line.measure])),[20,30,25]);
});
