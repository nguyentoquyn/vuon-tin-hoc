import assert from "node:assert/strict";
import test from "node:test";
import {dayIndex} from "../src/lib/lessonSchedule.ts";
import {decodeCards,updateCards,type Card} from "../src/lib/recallDeck.ts";
import {weeklyReport} from "../src/lib/weeklyReport.ts";

const card=(title:string,reviews:number[],topic?:string):Card=>({
  slug:"bfs",title,question:"Duyệt thế nào?",answer:"Theo chiều rộng",reviews,topic
});

test("Tổng kết chuyển tuần vào thứ Hai theo ngày địa phương, kể cả khi đổi năm",()=>{
  const sunday=dayIndex(new Date(2027,0,3,23,59));
  const rows=[card("BFS",[sunday-6,-sunday,sunday+1])];
  assert.equal(weeklyReport(rows,sunday).activeDays,0);
  const report=weeklyReport(rows,dayIndex(new Date(2027,0,4,0,0)));
  assert.equal(report.start,sunday-6);
  assert.equal(report.end,sunday);
  assert.equal(report.activeDays,2);
  assert.deepEqual(weeklyReport(rows,sunday+7),report);
  assert.equal(weeklyReport(rows,sunday+8).activeDays,1);
});

test("Đối chiếu cùng chuyên đề, mỗi câu một lần mỗi ngày, ưu tiên phần còn quên",()=>{
  const rows=[
    card("Sắp xếp",[95,96,96]),
    card("BFS",[-87,88,-94,95,-95,-95,101,102]," Đồ thị "),
    card("DFS",[-95,100,109],"Đồ thị"),
    card("Cây",[95,-96]," "),
    card("Kỳ trước",[-94]),
  ];
  const before=structuredClone(rows);
  assert.deepEqual(weeklyReport(rows,102),{
    start:95,end:101,activeDays:4,
    topics:[
      {topic:"Đồ thị",remembered:2,missed:2,previousRemembered:1,previousMissed:1},
      {topic:"Cây",remembered:1,missed:1,previousRemembered:0,previousMissed:0},
      {topic:"Sắp xếp",remembered:2,missed:0,previousRemembered:0,previousMissed:0}
    ]
  });
  assert.deepEqual(rows,before);
  assert.deepEqual(weeklyReport([],102),{start:95,end:101,activeDays:0,topics:[]});
});

test("Sổ giữ đủ hai tuần đã kết thúc đến hết Chủ nhật, kể cả sau tải lại và sai lại",()=>{
  const a=card("BFS",[]);
  let rows=[a];
  for(let day=80;day<=108;day++) rows=updateCards(rows,a,day<95?"later":"remember",day,true);
  rows=updateCards(rows,a,"miss",108);
  const loaded=decodeCards(JSON.stringify(rows));
  assert.equal(loaded[0].reviews?.length,21);
  assert.deepEqual(weeklyReport(loaded,108).topics,[
    {topic:"BFS",remembered:7,missed:0,previousRemembered:0,previousMissed:7}
  ]);
  assert.equal(decodeCards(JSON.stringify([card("BFS",Array(22).fill(100))]))[0].reviews,undefined);
});
