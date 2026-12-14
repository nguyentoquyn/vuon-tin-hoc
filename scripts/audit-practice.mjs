import { largeTests } from "../src/lib/largeTests.ts";
import { loadPyodide } from "pyodide";
import { readFile, readdir } from "node:fs/promises";
import {practiceMissions as missions,contestProblems} from "../src/lib/contestBank.ts";
import { exercises } from "../src/lib/pythonMissions.ts";

const fixes = {
  square:["n + n","n * n"], teams:[", 0",", n % 4"], even:["n > 0","n % 2 == 0"],
  steps:["1, n)","1, n+1)"], digits:["n = 0","n //= 10"], peak:["best = 0","best = a[0]"],
  find:["pos = i","pos = i\n        break"], window:["best, a[i]","best, a[i-1]+a[i]"]
};
const answers = new Map(exercises.map(row=>[row[0],row[6]]));
for(const row of contestProblems) answers.set(row[0],row[5]);
const lessons = new Set(await readdir("src/content/lessons"));
const python = await loadPyodide();
python.runPython(await readFile("src/lib/pythonTrace.py","utf8"));
python.runPython(await readFile("src/lib/pythonJudge.py","utf8"));
function judge(source,input,expected) {
  python.globals.set("_program",source);
  python.globals.set("_data",input);
  python.globals.set("_expected",expected);
  return JSON.parse(python.runPython("judge_python(_program, _data, _expected)")).passed;
}
function passes(source,input,expected) {
  python.globals.set("_program",source);
  python.globals.set("_data",input);
  const result = JSON.parse(python.runPython("trace_python(_program, stdin=_data)"));
  const frame = result.frames.at(-1);
  return frame && !result.error && !result.truncated && !frame.outputClipped && frame.output.trim()===expected;
}
const ids = new Set(), names = new Set(), errors = [];
let count = 0, advanced = 0, extra = 0;
for(const {id,name,code,tests,hint,lesson,prompt,topic,level} of missions) {
  const solution = answers.get(id) ?? code.replace(...fixes[id]);
  if(ids.has(id)||names.has(name)||!/^[-a-z0-9]+$/.test(id)||!lessons.has(lesson+".md")||
    ![name,prompt,hint,topic].every(s=>s.trim())||new Set(tests.map(t=>t[0])).size<4) errors.push(id+" metadata");
  ids.add(id); names.add(name);
  const bonus = largeTests(id);
  if(level==="HSG" || level==="ICPC") {
    advanced++;
    if(!bonus.length) errors.push(id+" missing stress tests");
  }
  extra+=bonus.length;
  const all = tests.concat(bonus);
  if(new Set(all.map(t=>t[0])).size!==all.length) errors.push(id+" duplicate input");
  for(const [i,[input,expected]] of all.entries()) {
    if(!judge(solution,input,expected)) errors.push(id+" judge case "+i);
  }
  if(!code) {
    count+=tests.length;
    if(tests.length<5 || !bonus.length) errors.push(id+" insufficient contest coverage");
    continue;
  }
  let detected = false;
  for(const [input,expected] of tests) {
    count++;
    if(!passes(solution,input,expected)) errors.push(id+" solution "+JSON.stringify(input));
    if(!passes(code,input,expected) && !judge(code,input,expected)) detected=true;
  }
  if(!detected) errors.push(id+" undetected bug");
}
console.log({advanced,extra,missions:ids.size,tests:count,lessons:new Set(missions.map(m=>m.lesson)).size,
  topics:new Set(missions.map(m=>m.topic)).size,
  levels:Object.fromEntries(Object.entries(Object.groupBy(missions,m=>m.level)).map(([key,items])=>[key,items.length]))});
if(errors.length) throw Error(errors.join("\n"));
