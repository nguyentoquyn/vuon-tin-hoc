"""Record snapshots before each Python line, without replaying the learner's program."""
import ast
import builtins
from collections import deque
import io
import json
import sys
import types


class _TraceLimit(Exception):
    pass


def _clip(text, limit):
    return text if len(text) <= limit else text[:limit - 1] + "…"


class _Output(io.StringIO):
    limit = 6000
    clipped = False

    def write(self, text):
        remaining = max(0, self.limit - self.tell())
        super().write(text[:remaining])
        self.clipped = self.clipped or len(text) > remaining
        return len(text)


def _brief(value, depth=0):
    """Render built-in values without calling learner-defined __repr__ methods."""
    kind = type(value)
    if value is None or kind in (bool, float, complex):
        return repr(value)
    if kind is int:
        return repr(value) if value.bit_length() < 700 else "<số nguyên rất lớn>"
    if kind is str:
        return repr(value[:120] + ("…" if len(value) > 120 else ""))
    if kind is bytes:
        return repr(value[:60]) + ("…" if len(value) > 60 else "")
    if kind is range:
        return repr(value)
    if depth >= 2:
        return "…"
    if kind in (list, tuple, set, frozenset, deque):
        count = len(value)
        if kind in (list, tuple) and count > 6:
            items = [_brief(item, depth + 1) for item in value[:3]] + ["…"] + [_brief(item, depth + 1) for item in value[-2:]]
        else:
            items = []
            for index, item in enumerate(value):
                if index >= 6:
                    items.append("…")
                    break
                items.append(_brief(item, depth + 1))
        if kind is deque:
            text = "deque([" + ", ".join(items) + "])"
        elif kind is tuple:
            text = "(" + ", ".join(items) + ("," if count == 1 else "") + ")"
        elif kind in (set, frozenset):
            text = ("{" + ", ".join(items) + "}") if value else ("set()" if kind is set else "frozenset()")
        else:
            text = "[" + ", ".join(items) + "]"
        return text + (" · " + str(count) + " phần tử" if count > 6 else "")
    if kind is dict:
        items = []
        for index, (key, item) in enumerate(value.items()):
            if index >= 6:
                items.append("…")
                break
            items.append(_brief(key, depth + 1) + ": " + _brief(item, depth + 1))
        return "{" + ", ".join(items) + "}" + (" · " + str(len(value)) + " phần tử" if len(value) > 6 else "")
    return "<" + kind.__name__ + ">"


def trace_python(source, max_events=400, stdin=""):
    frames = []
    output = _Output()
    environment = {"__name__": "__main__"}
    allowed = dict(vars(builtins))

    previous_stdin = sys.stdin

    def read_input(prompt=""):
        if prompt:
            output.write(str(prompt))
        line = sys.stdin.readline()
        if not line:
            raise EOFError("Hãy thêm dữ liệu cho input(), mỗi lần nhập một dòng.") from None

        return line.removesuffix("\n")

    allowed["input"] = read_input
    environment["__builtins__"] = allowed

    def variables(mapping, scope):
        values = []
        for name, value in mapping.items():
            if not isinstance(name, str) or name.startswith(("_", ".")) or isinstance(value, (types.ModuleType, types.FunctionType, type)):
                continue
            # Even six nested entries per collection can produce very large
            # strings when repeated across all 400 snapshots.
            try:
                preview = _clip(_brief(value), 256)
            except Exception:
                preview = "…"
            values.append({"name": _clip(name, 96), "value": preview, "scope": scope})
            if len(values) == 24:
                break
        return values

    def snapshot(frame=None, line=None):
        values = variables(environment, "global")
        scope = ""
        if frame is not None:
            local = frame.f_locals
            if frame.f_code.co_name == "<module>":
                # Since Python 3.12 an inlined comprehension has temporary locals
                # even in a module; these are not present in the globals mapping.
                local = {name: value for name, value in local.items()
                         if name not in environment or environment[name] is not value}
                if local:
                    scope = "Biểu thức tạo dãy"
            else:
                scope = "Biểu thức tạo dãy" if frame.f_code.co_name in ("<listcomp>", "<setcomp>", "<dictcomp>", "<genexpr>") else frame.f_code.co_name + "()"
            values.extend(variables(local, "local"))
        return {"line": line, "scope": _clip(scope, 96), "values": values, "output": output.getvalue(), "outputClipped": output.clipped}

    def trace(frame, event, arg):
        if frame.f_code.co_filename != "<bai-hoc>":
            return None
        if event == "line":
            if len(frames) >= max_events:
                frames.append(snapshot(frame, frame.f_lineno))
                raise _TraceLimit()
            frames.append(snapshot(frame, frame.f_lineno))
        return trace

    previous_stdout, previous_stderr, previous_trace = sys.stdout, sys.stderr, sys.gettrace()
    result = {"frames": frames, "truncated": False, "outputClipped": False, "error": None, "loopNotVisited": False}
    loop_lines = set()
    try:
        tree = ast.parse(source, "<bai-hoc>", "exec")
        loop_lines = {node.lineno for node in ast.walk(tree) if isinstance(node, (ast.For, ast.While, ast.AsyncFor, ast.ListComp, ast.SetComp, ast.DictComp, ast.GeneratorExp))}
        program = compile(tree, "<bai-hoc>", "exec")
        sys.stdin = io.TextIOWrapper(io.BytesIO(stdin.encode()), encoding="utf-8")
        sys.stdout = sys.stderr = output
        sys.settrace(trace)
        exec(program, environment, environment)
        sys.settrace(None)
        frames.append(snapshot())
    except _TraceLimit:
        sys.settrace(None)
        result["truncated"] = True
    except BaseException as error:
        sys.settrace(None)
        last = error.__traceback__
        current = None
        while last is not None:
            if last.tb_frame.f_code.co_filename == "<bai-hoc>":
                current = last
            last = last.tb_next
        line = current.tb_lineno if current else getattr(error, "lineno", None)
        try:
            message = str(error)[:500]
        except Exception:
            message = ""
        result["error"] = {"line": line, "message": type(error).__name__ + (": " + message if message else "")}
        frames.append(snapshot(current.tb_frame if current else None, line))
    finally:
        sys.stdin = previous_stdin
        sys.settrace(previous_trace)
        sys.stdout, sys.stderr = previous_stdout, previous_stderr
    result["outputClipped"] = output.clipped
    result["loopNotVisited"] = bool(loop_lines and not result["error"] and not result["truncated"] and not loop_lines.intersection(frame["line"] for frame in frames))
    return json.dumps(result, ensure_ascii=False)
