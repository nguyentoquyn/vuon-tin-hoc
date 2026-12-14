export type Attempt = {
  id: string;
  seconds: number;
  passed: number;
  total: number;
  problem?: string;
};

function validAttempt(a: Attempt) {
  return a && Number.isFinite(a.seconds) && a.seconds >= 0 &&
    Number.isSafeInteger(a.total) && a.total > 0 &&
    Number.isSafeInteger(a.passed) && a.passed >= 0 && a.passed <= a.total &&
    !(a.problem && a.passed === a.total);
}

const fraction = (a: Attempt) => a.passed / a.total;
const hundredths = (points: number) => Math.round(points * 100) / 100;

// Python reports compile errors before it can start the submitted program.
export function wrongRuns(submissions: Attempt[], accepted: Attempt) {
  return submissions.slice(0,submissions.indexOf(accepted))
    .filter(a=>!/(?:SyntaxError|IndentationError|TabError)\b/.test(a.problem??"")).length;
}

export function examScore(level: "HSG" | "ICPC", ids: readonly string[], attempts: readonly Attempt[]) {
  // Submissions may finish judging in a different order than they were sent.
  const ordered = attempts.filter(validAttempt).sort((a, b) => a.seconds - b.seconds);
  let solved = 0;
  let penalty = 0;
  let credit = 0;
  const rows = ids.map(id => {
    const submissions = ordered.filter(a => a.id === id);
    let best: Attempt | undefined;
    for (const attempt of submissions) {
      if (!best || fraction(attempt) > fraction(best)) best = attempt;
    }
    const accepted = !!best && best.passed === best.total;
    if (accepted && best) {
      solved++;
      if (level === "ICPC") {
        penalty += Math.floor(best.seconds / 60) + 20 * wrongRuns(submissions,best);
      }
    }
    const ratio = best ? fraction(best) : 0;
    credit += ratio;
    const points = level === "ICPC" ? Number(accepted) : hundredths(100 * ratio / ids.length);
    return {id, points, solved: accepted, tries: submissions.length, best};
  });
  // Round the total once so three fully solved tasks still yield 100.
  const points = level === "ICPC" ? solved : ids.length ? hundredths(100 * credit / ids.length) : 0;
  return {points, solved, penalty, rows};
}
