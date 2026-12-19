import test from "node:test";
import assert from "node:assert/strict";
import {readUsage,usageSummary,todayIndex} from "../src/lib/localUsage.ts";
import {teacherDemos} from "../src/data/teacherDemos.ts";
import {trialLessons} from "../src/lib/pilotFeedback.ts";

test("Phiếu dạy thử gắn đúng ba tiết thực tế",()=>{
  assert.deepEqual(trialLessons,teacherDemos.map(d=>({id:d.id,title:"Lớp "+d.id.split("-")[1]+" · "+d.title})));
});
test("Thống kê chỉ tính 28 ngày theo lịch địa phương và xuất số tổng",()=>{
  const end=todayIndex(new Date(2026,0,1,0,5));
  const start=todayIndex(new Date(2025,11,5,23,55));
  assert.equal(end-start,27);
  const rows=readUsage(JSON.stringify([
    {day:start-1,counts:{page:12}},
    {day:start,counts:{page:1,"arena-pass":1}},
    {day:end,counts:{page:2,"arena-miss":3}}
  ]),end)!;
  const report=usageSummary(rows);
  assert.equal(report["Ngày có hoạt động"],2);
  assert.equal(report["Lượt mở trang"],3);
  assert.equal(report["Lượt nộp Đấu trường"],4);
  assert.equal(report["Lượt nộp đúng"],1);
  assert(Object.values(report).every(Number.isSafeInteger));
});
test("Không tự bật khi chưa chọn, không đọc trường lạ hoặc dữ liệu hỏng",()=>{
  for(const raw of [null,"{","true",'[{"day":1,"counts":{"name":1}}]',
    '[{"day":2,"counts":{"page":-1}}]','[{"day":4,"counts":{}}]'])
    assert.equal(readUsage(raw,3),null);
});
