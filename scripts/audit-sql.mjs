// Run from the repository root on trusted lesson content with Node 26.
import assert from "node:assert/strict";
import {readFileSync, readdirSync} from "node:fs";
import init from "sql.js";
import {databases} from "../src/lib/sqlSamples.ts";
import {lessonSql, libraryLesson} from "../src/lib/sqlLessons.ts";

const SQL = await init();
function run(label, sql, setup="") {
  const db = new SQL.Database();
  try {
    db.run("PRAGMA foreign_keys=ON;" + setup);
    assert(sql.length <= 12000, "Vượt giới hạn trình soạn SQL");
    const output = [];
    let count = 0;
    for (const statement of db.iterateStatements(sql)) {
      assert(++count <= 20, "Vượt giới hạn số câu lệnh");
      const rows = [];
      while (statement.step()) {
        rows.push(statement.get());
        assert(rows.length <= 100, "Kết quả bị cắt");
      }
      if (rows.length) output.push(rows);
    }
    assert(output.length, "Ví dụ chưa hiển thị dữ liệu");
    assert.deepEqual(db.exec("PRAGMA foreign_key_check"), []);
    return output;
  } catch (error) {
    throw Error(label + " — " + error.message, {cause:error});
  } finally { db.close(); }
}

let lessons = 0, tasks = 0;
const dir = "src/content/lessons/";
for (const file of readdirSync(dir).filter(name=>name.endsWith(".md"))) {
  const body = readFileSync(dir+file,"utf8");
  const sql = lessonSql(body);
  if (sql) {
    const rows = run(file, sql);
    if (file==="sql-phan-trang-bang-con-tro.md") assert.deepEqual(rows[0], [["A04",90],["A02",85]]);
    if (file==="sql-noi-bang-theo-khoang-hieu-luc.md") assert.deepEqual(rows[0], [[1,"Tây"],[2,"Đông"]]);
    if (file==="sql-cte-de-quy-cay.md") assert(rows[0].some(([id,parent,depth])=>id===12 && parent===10 && depth===1));
    lessons++;
  }
}
assert(lessons>=32);
let sheets = 0;
for (const file of readdirSync("src/content/sheets").filter(name=>name.endsWith(".md"))) {
  const sql = lessonSql(readFileSync("src/content/sheets/"+file,"utf8"));
  if(sql){run(file,sql);sheets++}
}
assert(sheets>=8);
const library = readFileSync(dir+libraryLesson+".md","utf8");
const queries = [...library.matchAll(/`(SELECT [^`]*;)`/gi)].map(match=>match[1]);
assert.equal(queries.length,2);
assert.deepEqual(run(libraryLesson,queries[0],databases[1].setup)[0].sort(), [[2],[4],[6]]);
assert.deepEqual(run(libraryLesson,queries[1],databases[1].setup)[0], [["Phương"],["Linh"]]);
assert.equal(queries[1],databases[1].tasks.at(-1).sql);

const counts = [[6,2,3,3,3,9],[6,2,3,3,4,2,2],[5,3,5,2,3,1]];
for (const [i,data] of databases.entries()) {
  assert.deepEqual(data.tasks.map(task=>{
    tasks++;
    return run(task.title, task.sql, data.setup)[0].length;
  }), counts[i], data.name);
}
console.log(`SQL — ${lessons} bài có khối SQL, ${sheets} phiếu, 2 truy vấn Thư viện xanh và ${tasks} đáp án Studio đã chạy thành công.`);
