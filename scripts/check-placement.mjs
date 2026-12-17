// Recompute diagnostic answers from the actual options shown to the student.
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {questions, skills, evaluate} from "../src/lib/placement.ts";

assert.equal(questions.length, skills.length * 3);
assert(evaluate(questions.map(q => q.answer)).every(skill => skill.score === 3));
const result = spawnSync("python", ["-I", "-B", "-X", "utf8", "-c", String.raw`
import itertools, json, sys
sys.path.insert(0, "src/lib")
from pythonTrace import trace_python
items = json.load(sys.stdin)

def run(code, stdin=""):
    trace = json.loads(trace_python(code, max_events=64, stdin=stdin))
    if not trace["truncated"] and not trace["error"]:
        return trace["frames"][-1]["output"].removesuffix("\n")

def matches(i, q, candidate):
    option = q["choices"][int(candidate[0])]
    if i == 15:
        steps = [q["choices"][int(k)] for k in candidate]
        return steps == ["So với 5, giữ lại 7 và 9", "So với 7, giữ lại 9", "So với 9, tìm thấy"]
    if not q["code"]:
        code = "\n".join(q["choices"][int(k)] for k in candidate)
        return run(code) == {3:"12", 6:"-2", 9:"2\n4\n6", 12:"[5, 2]"}[i]
    if i == 13:
        return run(q["code"].replace("if x == 2:", "print(x)\n    if x == 2:")).count("\n")+1 == int(option)
    if "?" not in q["code"]:
        return run(q["code"]) == option
    code = q["code"].replace("?", option)
    if i == 2:
        return run(code, "7") == "8"
    if i == 5:
        return all(run(f"diem = {n}\n"+code) == ("Thưởng" if n >= 8 else "") for n in (7, 8, 9))
    if i == 8:
        return run(code) == "3\n2\n1"
    if i in (11, 14):
        return all(run(f"a = {a}\n"+code+("\nprint(best)" if i==14 else "")) ==
                   str(a[-1] if i==11 else max(a)) for a in ([-8],[-7,-2,-5],[3,0]))
    raise ValueError(i)

for i,q in enumerate(items, 1):
    ids = [str(k) for k in range(len(q["choices"]))]
    candidates = ids if q["code"] else map("".join, itertools.permutations(ids))
    correct = [c for c in candidates if matches(i, q, c)]
    assert correct == [q["answer"]], (i, q["prompt"], correct, q["answer"])
`], {input:JSON.stringify(questions), encoding:"utf8",timeout:15000});
assert.equal(result.status, 0, result.stderr || String(result.error));
console.log("PASS",questions.length,"diagnostic questions with unique answers");
