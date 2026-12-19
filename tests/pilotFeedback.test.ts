import test from "node:test";
import assert from "node:assert/strict";
import { teacherDemos } from "../src/data/teacherDemos.ts";
import { pilotChoices, pilotFields, pilotSummary, trialLessons, validPilotFeedback } from "../src/lib/pilotFeedback.ts";

const response = {
  version: 1, lesson: "tin-7-15", mode: "offline", time: "under15",
  participation: "most", blocker: "level", reuse: "maybe", interest: "skip",
};

test("Mỗi phiếu dẫn đúng tiết dạy mẫu và đọc được sau khi xuất JSON", () => {
  assert.equal(trialLessons.length,3);
  assert.deepEqual(trialLessons.map(l=>l.id), teacherDemos.map(l=>l.id));
  for (const {id,title} of teacherDemos) {
    const saved:unknown = JSON.parse(JSON.stringify({...response,lesson:id}));
    assert.ok(validPilotFeedback(saved));
    const text = pilotSummary(saved);
    for (const part of [title,"Ngoại tuyến","Bớt dưới 15 phút","Đa số","Độ khó","Cần chỉnh sửa","Bỏ qua"]) {
      assert.ok(text.includes(part));
    }
  }
});

test("Phiếu không chấp nhận trường nhận diện, câu trả lời tự do, phiên bản lạ hoặc khóa thừa", () => {
  const invalid = [null, undefined, [], 0, "tin-7-15", Object.create(response),
    ...[{version:2},{name:"Giáo viên"},{lesson:"/tiet-hoc/"},{mode:["online"]},{interest:null}]
      .map(fields=>({...response,...fields}))];
  for (const key of pilotFields) {
    for (const value of Object.keys(pilotChoices[key].options)) {
      assert.ok(validPilotFeedback({...response,[key]:value}));
    }
    for (const value of ["__proto__","constructor","toString","ghi chú",undefined]) {
      invalid.push({...response,[key]:value});
    }
  }
  for(const item of invalid)assert.equal(validPilotFeedback(item),false);
});
