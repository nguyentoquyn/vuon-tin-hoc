import assert from "node:assert/strict";
import test from "node:test";
import {exportBackup,restoreBackup} from "../src/lib/studyBackup.ts";
import {clearLearningData} from "../src/lib/clearLearningData.ts";
import {practice,profile,paperFor} from "../src/lib/graduationPractice.ts";
import { papers } from "../src/data/graduation/index.ts";
import {
  examKey, deadline, filled, finalize, freshRun, grade, numberOf, offset, questions,
  readBook, topics, type Book,
} from "../src/lib/graduation.ts";
import { searchIntent } from "../src/lib/searchIntent.ts";
import { tools } from "../src/lib/searchTools.ts";

test("Đề 01 ICT · tính độc lập thời lượng, số khung và đoạn thiếu nhạc",()=>{
  const scene=papers.find(p=>p.id==="01")!.ict[0];
  const [fps,first,second,overlap,music,start]=Array.from(scene.ask.matchAll(/\d+/g),m=>Number(m[0]));
  const duration=first+second-overlap;
  const [seconds,frames,gap,rate]=scene.items;
  const numbers=(s:string)=>Array.from(s.matchAll(/\d+/g),m=>Number(m[0]));
  assert.match(gap.text,/Hai giây cuối/);
  const [newRate,claimed]=numbers(rate.text);
  assert.deepEqual(scene.items.map(item=>item.answer),[
    duration===numbers(seconds.text)[0],duration*fps===numbers(frames.text)[0],
    duration-(music+start)===2,duration*newRate===claimed
  ]);
});

test("Đề 01 CS · đối chiếu tổng tiền tố với cộng trực tiếp cho mọi đoạn đóng",()=>{
  const scene=papers.find(p=>p.id==="01")!.cs[0];
  const values=JSON.parse(scene.ask.match(/a = (\[[\d, ]+\])/)![1]) as number[];
  const prefix=[0];
  for(const value of values)prefix.push(prefix[prefix.length-1]+value);
  const [,end,start]=scene.ask.match(/print\(p\[(\d+)\] - p\[(\d+)\]\)/)!;
  let exclusiveWorks=true;
  for(let l=0;l<values.length;l++)for(let r=l;r<values.length;r++){
    const direct=values.slice(l,r+1).reduce((a,b)=>a+b,0);
    assert.equal(prefix[r+1]-prefix[l],direct);
    if(prefix[r]-prefix[l]!==direct)exclusiveWorks=false;
  }
  assert.deepEqual(scene.items.slice(0,3).map(item=>item.answer),[
    prefix.length===Number(scene.items[0].text.match(/\d+/)![0]),
    prefix[+end]-prefix[+start]===Number(scene.items[1].text.match(/\d+/)![0]),exclusiveWorks
  ]);
});

test("50 đề tốt nghiệp có đủ câu, đáp án, tình huống và lời giải riêng", () => {
  assert.deepEqual(papers.map(p => p.id).sort(), Array.from({length:50},(_,i)=>String(i+1).padStart(2,"0")));
  const prompts = new Set<string>();
  for (const p of papers) {
    assert.ok(p.title.trim());
    assert.equal(p.mc.length, 24);
    for (const group of [p.common, p.ict, p.cs]) assert.equal(group.length, 2);
    for (const q of [...p.mc, ...p.common, ...p.ict, ...p.cs]) {
      const prompt = q.ask.trim().replace(/\s+/g, " ");
      assert.ok(prompt && !prompts.has(prompt), prompt);
      prompts.add(prompt);
      assert.ok(Object.hasOwn(topics, q.topic), prompt);
      if ("items" in q) {
        assert.equal(q.items.length, 4);
        assert.equal(new Set(q.items.map(i => i.text.trim())).size, 4);
        for (const item of q.items) {
          assert.ok(item.text.trim() && item.why.trim());
          assert.equal(typeof item.answer, "boolean");
        }
      } else {
        assert.equal(q.options.length, 4);
        assert.equal(new Set(q.options.map(s => s.trim())).size, 4);
        assert.ok(q.options.every(s => s.trim()) && q.why.trim());
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
      }
    }
  }
});

test("Mỗi nhánh chỉ chấm 24 câu lựa chọn, 2 tình huống chung và 2 tình huống riêng", () => {
  assert.deepEqual([23, 24, 25, 26, 27, 28].map(i=>offset(i)), [23, 24, 28, 32, 36, 40]);
  for (const p of papers) for (const branch of ["ict", "cs"] as const) {
    const cases = [...p.common, ...p[branch]];
    assert.deepEqual(questions(p, branch), [...p.mc, ...cases]);
    const numbers = [24, 25, 26, 27].map(i => numberOf(i, branch));
    assert.deepEqual(numbers, (branch === "ict" ? [1, 2, 3, 4] : [1, 2, 5, 6]).map(n => "II · " + n));
    const run = freshRun(p.id, branch, false);
    const empty = grade(p, run);
    assert.deepEqual([empty.total, empty.blank], [0, 40]);
    run.answers = [
      ...p.mc.map(q => q.answer),
      ...cases.flatMap(q => q.items.map(item => Number(item.answer))),
    ];
    const score = grade(p, run);
    assert.deepEqual([score.mc, score.tf, score.total, score.blank], [600, 400, 1000, 0]);
    assert.equal(score.skills.reduce((sum, s) => sum + s.correct, 0), 40);
    assert.ok(score.skills.every(s => s.total === s.correct && s.blank === 0));
  }
  assert.throws(() => grade(papers[0], freshRun(papers[1].id, "cs", true)));
});

test("Điểm đúng sai tăng theo số ý đúng, phân biệt chọn Sai với bỏ trống", () => {
  const p = papers[0];
  const run = freshRun(p.id, "ict", true);
  run.answers[0] = p.mc[0].answer;
  run.answers[1] = (p.mc[1].answer + 1) % 4;
  for (const [count, points] of [0, 10, 25, 50, 100].entries()) {
    if (count) run.answers[23 + count] = Number(p.common[0].items[count - 1].answer);
    assert.equal(filled(run, 24), count);
    const score = grade(p, run);
    assert.deepEqual([score.mc, score.tf, score.total, score.blank], [25, points, 25 + points, 38 - count]);
    assert.equal(score.skills.reduce((sum, s) => sum + s.blank, 0), score.blank);
    assert.equal(score.skills.reduce((sum, s) => sum + s.correct, 0), count + 1);
    for (const [i, s] of score.skills.entries()) {
      const prev = score.skills[i - 1];
      if (prev) assert.ok(prev.correct / prev.total <= s.correct / s.total);
    }
  }
  run.answers[24] = Number(!p.common[0].items[0].answer);
  assert.equal(grade(p, run).tf, 50);
  assert.equal(grade(p, run).results[24].blank, 0);
});

test("Thi 50 phút, nộp sớm hoặc quá hạn, luyện tự do và giới hạn 12 lượt gần nhất", () => {
  const active = freshRun("01", "cs", true, 100);
  const limit = 100 + 50 * 60_000;
  assert.equal(deadline(active), limit);
  for (const [now, expected] of [[0, 100], [250, 250], [limit, limit], [limit + 1, limit]]) {
    const done = finalize({active, history: []}, now);
    assert.equal(done.active, null);
    assert.deepEqual(done.history, [{...active, end: expected}]);
    assert.deepEqual(finalize(done, now + 100), done);
  }
  let book: Book = readBook(null);
  for (let i = 0; i < 13; i++) {
    const free = freshRun("02", "ict", false, i);
    assert.equal(deadline(free), Infinity);
    book = finalize({...book, active: free}, limit + i);
  }
  assert.equal(book.history.length, 12);
  assert.equal(book.history[0].end, limit + 12);
  assert.equal(book.history[11].start, 1);
  assert.deepEqual(readBook(JSON.stringify(book)), book);
});

test("Đọc lại bài đang làm và loại dữ liệu hỏng trong cả bài làm lẫn lịch sử", () => {
  assert.deepEqual(readBook(null), {active: null, history: []});
  const active = freshRun("03", "cs", true, 100);
  active.answers[23] = 3;
  active.answers[39] = 0;
  active.flags = [0, 27];
  active.index = 27;
  const done = {...active, end: deadline(active)};
  const book = {active, history: [done]};
  assert.deepEqual(readBook(JSON.stringify(book)), book);
  assert.throws(() => readBook("{"));
  for (const patch of [
    {id: "51"}, {branch: "both"}, {start: -1}, {timed: 1}, {end: 100}, {index: 28},
    {flags: [1, 1]}, {flags: [28]}, {answers: active.answers.slice(1)},
    {answers: active.answers.map((a, i) => i === 23 ? 4 : a)},
    {answers: active.answers.map((a, i) => i === 24 ? 2 : a)},
  ]) assert.throws(() => readBook(JSON.stringify({...book, active: {...active, ...patch}})));
  for (const history of [[active], [{...done, end: 99}], [{...done, end: done.end + 1}], Array(13).fill(done)]) {
    assert.throws(() => readBook(JSON.stringify({...book, history})));
  }
});

test("Sao lưu, xóa tiến độ và khôi phục cả bài đang thi lẫn bài đã chấm",()=>{
  class Store {
    [key:string]:unknown;
    getItem(key:string){return this[key]??null}
    setItem(key:string,value:string){this[key]=value}
    removeItem(key:string){delete this[key]}
  }
  for(const key of ["localStorage","sessionStorage"])
    Object.defineProperty(globalThis,key,{value:new Store(),configurable:true});
  const done=finalize({active:freshRun("02","cs",true),history:[]},Date.now());
  const active=freshRun("01","ict",false);
  active.answers[24]=0;
  const data={...done,active};
  localStorage.setItem(examKey,JSON.stringify(data));
  const backup=exportBackup();
  clearLearningData(globalThis,new Set(["progress"]));
  assert.equal(localStorage.getItem(examKey),null);
  restoreBackup(backup);
  assert.deepEqual(readBook(localStorage.getItem(examKey)),data);
});

test("Bảy chuyên đề theo từng nhánh, khôi phục đúng thứ tự và chấm đủ từng ý",()=>{
  for(const branch of ["ict","cs"] as const)for(const topic of Object.keys(topics) as (keyof typeof topics)[]){
    const run=practice([],branch,topic,true)!;
    const p=paperFor(run);
    const bank=questions(p,branch);
    assert.equal(run.timed,false);
    assert.equal(p.mc.length,8);
    assert.ok(bank.every(q=>q.topic===topic));
    assert.equal(new Set(run.refs).size,bank.length);
    assert.deepEqual(paperFor(readBook(JSON.stringify({active:run,history:[]})).active!),p);
    run.answers=bank.flatMap(q=>"options" in q?[q.answer]:q.items.map(x=>+x.answer));
    const report=grade(p,run);
    assert.equal(report.skills[0].correct,run.answers.length);
    assert.equal(report.blank,0);
    assert.deepEqual(readBook(JSON.stringify(finalize({active:run,history:[]},Date.now()))).history[0].answers,run.answers);
  }
});

test("Bíp ưu tiên lỗi lặp lại, không tính bỏ trống và loại ý đã sửa đúng",()=>{
  const p=papers[49],bad=freshRun(p.id,"cs",false);
  assert.equal(practice([bad],"cs",null,true),null);
  bad.answers[0]=(p.mc[0].answer+1)%4;
  bad.answers[32]=+!p.cs[0].items[0].answer;
  const ref=49*30;
  const stats=profile([bad,bad],"cs");
  assert.ok(stats.mistakes.get(ref)!>1);
  assert.equal(stats.mistakes.size,2);
  assert.equal(profile([bad],"ict").mistakes.size,1);
  const custom=practice([bad],"cs",null,true)!;
  assert.ok(custom.refs!.includes(ref)&&custom.refs!.includes(ref+28));
  assert.equal(custom.timed,true);
  assert.equal(questions(paperFor(custom),"cs").length,28);
  const saved=JSON.stringify({active:custom,history:[]});
  assert.deepEqual(readBook(saved).active,custom);
  const wrongTrack=JSON.parse(saved);
  wrongTrack.active.refs[27]=26;
  assert.throws(()=>readBook(JSON.stringify(wrongTrack)));
  const fixed=structuredClone(bad);
  fixed.answers[0]=p.mc[0].answer;
  fixed.answers[32]=+p.cs[0].items[0].answer;
  assert.equal(practice([fixed,bad,bad],"cs",null,false),null);
  assert.equal(profile([bad,fixed],"cs").mistakes.size,2);
});

test("Tìm đề THPT dẫn đến phòng tốt nghiệp, giữ phòng thi HSG và ICPC riêng", () => {
  assert.equal(tools.filter(([url]) => url === "/tot-nghiep/").length, 1);
  for (const query of ["thi thử tốt nghiệp THPT", "ôn TNTHPT", "thi thu thpt", "đề thi TN THPT Tin học"]) {
    assert.equal(searchIntent(query).tool, "/tot-nghiep/", query);
  }
  for (const query of ["thi thử HSG", "đề thi ICPC"]) assert.equal(searchIntent(query).tool, "/thi-thu/");
});
