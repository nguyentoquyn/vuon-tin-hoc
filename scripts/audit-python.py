"""Check trusted repository examples. No network, filesystem or input APIs are exposed.
Run: python -I -X utf8 scripts/audit-python.py (CPython >= 3.10).
Not a sandbox for third-party uploads. Unsupported snippets are only compiled.
"""
import ast
import builtins
import collections
import csv
import functools
import heapq
import io
import itertools
import math
from pathlib import Path
import re
import sys
import warnings

ROOT = Path(__file__).resolve().parents[1]
FENCE = re.compile(r"^ {0,3}(`{3,}|~{3,})[ \t]*(python|py|python3)\b.*$", re.M | re.I)
SAFE = {x: getattr(builtins, x) for x in (
    "abs all any bool chr dict divmod enumerate filter float frozenset int isinstance "
    "iter len list map max min next ord pow range reversed round set slice sorted str "
    "sum tuple zip ValueError IndexError ZeroDivisionError KeyError TypeError repr"
).split()}
MODULES = {"collections": collections, "heapq": heapq, "itertools": itertools, "math": math}


def run_example(tree, path, outputs):
    # Only allow simple self-tests. Never provide __import__ or arbitrary modules.
    env = {"__builtins__": SAFE.copy()}
    if outputs:
        buffer = io.StringIO()
        env["__builtins__"]["print"] = lambda *args, **kw: print(*args, file=buffer, **kw)
    if not outputs and not any(isinstance(n, ast.Assert) for n in tree.body):
        return "no_assert"
    for n in ast.walk(tree):
        if isinstance(n, (ast.Import, ast.ClassDef, ast.AsyncFunctionDef, ast.AsyncFor)):
            return "context"
        if isinstance(n, ast.Attribute) and (n.attr.startswith("_") or n.attr in {"format", "format_map"}):
            return "context"
        if isinstance(n, ast.Name) and (n.id.startswith("__") or n.id in vars(builtins) and n.id not in env["__builtins__"]):
            return "context"
        if isinstance(n, ast.ImportFrom):
            if n.module == "functools" and n in tree.body and not n.level and all(a.name == "partial" and not a.asname for a in n.names):
                env["partial"] = functools.partial
                continue
            if n not in tree.body or n.level or n.module not in MODULES:
                return "context"
            for alias in n.names:
                if alias.name.startswith("_") or alias.name == "*" or (alias.asname or "").startswith("__"):
                    return "context"
                value = getattr(MODULES[n.module], alias.name)
                if not callable(value) and not (n.module == "math" and alias.name == "inf"):
                    return "context"
                env[alias.asname or alias.name] = value
    tree.body = [n for n in tree.body if not isinstance(n, ast.ImportFrom)]
    budget = 250000

    def limit(frame, event, arg):
        nonlocal budget
        budget -= 1
        if budget < 0:
            raise TimeoutError("Trace limit")
        return limit

    code = compile(tree, str(path), "exec", optimize=0)
    try:
        sys.settrace(limit)
        exec(code, env)
    finally:
        sys.settrace(None)
    if outputs and buffer.getvalue().splitlines() != outputs:
        raise AssertionError(f"expected {outputs!r}, got {buffer.getvalue()!r}")
    return "passed"


def main():
    counts = collections.Counter()
    pending = []
    verbose = "--verbose" in sys.argv
    for path in sorted((ROOT / "src/content").rglob("*.md")):
        text = path.read_text(encoding="utf-8-sig")
        prior = ""
        for match in FENCE.finditer(text):
            start = match.end() + 1
            line = text.count("\n", 0, start) + 1
            fence = match[1]
            end = re.compile(r"^ {0,3}" + fence[0] + "{%d,}" % len(fence) + r"[ \t]*$", re.M).search(text, start)
            location = f"{path.relative_to(ROOT)}:{line}"
            try:
                if not end:
                    raise SyntaxError("Missing closing fence")
                source = text[start:end.start()]
                with warnings.catch_warnings():
                    warnings.simplefilter("error", SyntaxWarning)
                    compile(source, str(path), "exec")
                    tree = ast.parse(source)
                try:
                    # Annotate all printed lines in order, e.g. print(2 + 3)  # → 5
                    outputs = re.findall(r"^\s*print\(.*\) +# → (.*)$", source, re.M)
                    result = run_example(tree, path, outputs)
                except NameError:
                    # A later example may refer to data defined earlier in the lesson.
                    result = run_example(ast.parse(prior + source), path, outputs)
                if outputs and result != "passed":
                    raise ValueError("Output example requires unsupported context")
                prior += source + "\n"
                counts[result] += 1
                if result != "passed":
                    pending.append((path.relative_to(ROOT).as_posix(), line, result))
                if verbose:
                    print(location, result)
            except Exception as exc:
                counts["errors"] += 1
                print(location, type(exc).__name__, str(exc))
    if "--review" in sys.argv and not counts["errors"] and counts["passed"]:
        with (ROOT / "docs/python-review.csv").open("w", newline="", encoding="utf-8") as report:
            writer = csv.writer(report)
            writer.writerow(("file", "line", "reason"))
            writer.writerows(pending)
    print("Python:", counts.total(), dict(counts))
    return int(bool(counts["errors"]) or not counts["passed"])


if __name__ == "__main__":
    sys.exit(main())
