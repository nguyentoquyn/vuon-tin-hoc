import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {pythonPractice} from "../src/lib/pythonPractice.ts";

function source(slug:string, folder="lessons"){
  const body=readFileSync("src/content/"+folder+"/"+slug+".md","utf8").split(/\r?\n---\r?\n/).at(-1)!;
  return pythonPractice(slug,body,"Mã nguồn");
}

test("Sân chơi nhận đoạn mã và dữ liệu nhập từ đúng ví dụ",()=>{
  const tickets=source("python-lap-trinh-co-ban")!;
  assert.match(tickets.code,/so_ve = int\(input/);
  assert.equal(tickets.input,"4");
  assert.match(tickets.task,/5/);
  assert.match(source("python-vong-lap-while")!.code,/^con_lai = 3\nwhile con_lai > 0:\n    print/);
  assert.match(source("python-kiem-tra-du-lieu-nhap","sheets")!.code,/^van_ban = input\(\)/);
  assert.equal(source("python-kiem-tra-du-lieu-nhap","sheets")!.input,"0");
});

test("Sân chơi ghép khai báo trước khi chạy phần phụ thuộc",()=>{
  const traversal=source("duyet-do-thi-bfs-dfs")!.code;
  assert.match(traversal,/do_thi = [\s\S]*def bfs[\s\S]*def dfs[\s\S]*assert bfs/);
  assert.match(source("python-chuoi-danh-sach","sheets")!.code,/diem = [\s\S]*diem.append/);
  assert.match(source("mo-phong-monte-carlo")!.code,/so_diem = 50\n/);
});

test("Không mời chạy mã khác ngôn ngữ, thiếu đầu vào hoặc phụ thuộc ngoài",()=>{
  for(const text of ["```js\n    print(42)\n```","```python\nimport sklearn\nprint(42)\n```","    print(input())","    print(open('data.txt'))"]){
    assert.equal(pythonPractice("x",text,"Ví dụ"),null);
  }
});
