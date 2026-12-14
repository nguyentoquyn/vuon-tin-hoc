"""Run a contest submission without tracing or recording per-line snapshots."""
import builtins
from functools import lru_cache
import io
import json
import sys
from types import ModuleType


class _OutputLimit(BaseException):
    pass


class _Sink(io.RawIOBase):
    """Cap UTF-8 bytes, including writes to sys.stdout.buffer."""
    def __init__(self):
        self.data = bytearray()
        self.clipped = False

    def writable(self):
        return True

    def write(self, data):
        if len(self.data) + len(data) > 1024 * 1024:
            self.clipped = True
            raise _OutputLimit
        self.data.extend(data)
        return len(data)


@lru_cache(maxsize=1)
def _compile_judge(source):
    return compile(source, "<bai-thi>", "exec", dont_inherit=True)


def _describe_error(error):
    line = getattr(error, "lineno", None)
    frame = error.__traceback__
    while frame:
        if frame.tb_frame.f_code.co_filename == "<bai-thi>":
            line = frame.tb_lineno
        frame = frame.tb_next
    label = ("Dòng " + str(line) + " · " if line else "") + type(error).__name__
    try:
        message = str(error)[:240]
    except BaseException:
        message = ""
    return label + (": " + message if message else "")


def judge_python(source, stdin, expected):
    # Only the compiled code is reused. Each test starts with a fresh namespace,
    # its own text and binary streams and a fresh copy of the built-in names.
    main = ModuleType("__main__")
    main.__builtins__ = vars(builtins).copy()
    output, diagnostics = _Sink(), _Sink()
    previous = sys.stdin, sys.stdout, sys.stderr, sys.modules["__main__"]
    depth = sys.getrecursionlimit()
    problem = ""
    try:
        sys.modules["__main__"] = main
        sys.stdin = io.TextIOWrapper(io.BytesIO(stdin.encode()), encoding="utf-8")
        sys.stdout = io.TextIOWrapper(output, encoding="utf-8", write_through=True, newline="\n")
        sys.stderr = io.TextIOWrapper(diagnostics, encoding="utf-8", write_through=True)
        exec(_compile_judge(source), vars(main))
    except SystemExit as error:
        if error.code not in (None, 0):
            problem = _describe_error(error)
    except _OutputLimit:
        pass
    except BaseException as error:
        problem = _describe_error(error)
    finally:
        sys.stdin, sys.stdout, sys.stderr, sys.modules["__main__"] = previous
        sys.setrecursionlimit(depth)
        # Break function -> globals -> function cycles, releasing large arrays
        # before the next case even when cyclic GC has not yet run.
        vars(main).clear()
    if output.clipped or diagnostics.clipped:
        problem = "Vượt giới hạn đầu ra"
    actual = output.data.decode("utf-8", errors="replace").strip()
    if not problem and actual == expected.strip():
        return json.dumps({"passed": True})
    return json.dumps({
        "passed": False,
        "problem": problem or "Sai kết quả",
        "actual": actual if len(actual) <= 500 else actual[:499] + "…",
    })
