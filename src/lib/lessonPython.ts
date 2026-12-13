export function lessonLoopExample(code: string) {
  const args = '[+-]?\\d+(?:\\s*,\\s*[+-]?\\d+){0,2}';
  const loop = new RegExp('^for (\\w+) in range\\((' + args + ')\\):$');
  const lines = code.trim().split('\n');
  const sum = /^(\w+) = ([+-]?\d+)$/.exec(lines[0]);
  const list = /^(\w+) = \[\]$/.exec(lines[0]);
  const first = loop.exec(lines[sum || list ? 1 : 0] ?? '');
  if (!first) return null;
  const body = lines.slice(sum || list ? 2 : 1);
  if (sum && body.length === 1 && body[0] === '    ' + sum[1] + ' += ' + first[1]) {
    return { initialRange: first[2], variable: first[1], accumulator: sum[1], initialTotal: sum[2] };
  }
  if (list && body.length === 1 && body[0] === '    ' + list[1] + '.append(' + first[1] + ' * ' + first[1] + ')') {
    return { initialRange: first[2], variable: first[1], squaresList: list[1] };
  }
  if (!sum && !list && body.length === 1 && body[0] === '    print(' + first[1] + ')') {
    return { initialRange: first[2], variable: first[1], outputOnly: true };
  }
  const inner = loop.exec(body[0]?.slice(4) ?? '');
  if (!sum && !list && inner && first[1] !== inner[1] && body.length === 2 && body[1] === '        print(' + first[1] + ', ' + inner[1] + ')') {
    return { initialRange: first[2], variable: first[1], nested: { initialRange: inner[2], variable: inner[1] } };
  }
  return null;
}

/** Recognise Python loop examples without presenting other languages as Python. */
export function isLessonLoopCandidate(source: string, language = "plaintext") {
  if (!["python", "py", "plaintext", "text"].includes(language.toLowerCase())) return false;
  const code = source.trim();
  if (!code || code.length > 12000) return false;
  const lines = code.split(/\r?\n/).filter((line) => !/^\s*#/.test(line));
  const uncommented = lines.join("\n");
  const statement = /(?:^|\n)[ \t]*(?:async[ \t]+)?(?:for[ \t]+[^\n]+[ \t]+in[ \t]+[^\n]+|while[ \t]+[^\n]+):(?:[ \t]*(?:#[^\n]*)?(?:\n|$)|[ \t]+\S)/.test(uncommented);
  const comprehension = /[\[({][\s\S]{0,2000}?\bfor\s+[A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*\s+in\s+[^\n]+[\])}]/.test(uncommented);
  return statement || comprehension;
}
