import {quizBank} from "./classQuiz.ts";
export type ClassItem = {
  id: string;
  title: string;
  url: string;
  kind: string;
  grades: number[];
  lesson?: string;
};
export type Plan = { title: string; steps: { id: string; minutes: number }[]; quiz?:string[] };
export const draftKey = "vt-class-plan-1";
export const limit = 12;
export function encodePlan(plan: Plan) {
  const data = new URLSearchParams({ ten: plan.title });
  for (const s of plan.steps) data.append("buoc", s.id + "." + s.minutes);
  for(const id of plan.quiz??[])data.append("cau",id);
  return "#v1&" + data.toString();
}
export function decodePlan(
  hash: string,
  items: Map<string, ClassItem>,
): Plan | null {
  if (!hash.startsWith("#v1&") || hash.length > 6000) return null;
  const data = new URLSearchParams(hash.slice(4));
  const title = data.get("ten") || "";
  const entries = data.getAll("buoc");
  if (title.length > 80 || entries.length > limit) return null;
  const steps: Plan["steps"] = [];
  for (const raw of entries) {
    const match = /^([a-z0-9-]+)\.([1-9]\d?)$/.exec(raw);
    if (!match || !items.has(match[1]) || steps.some((s) => s.id === match[1]))
      return null;
    steps.push({ id: match[1], minutes: Number(match[2]) });
  }
  const quiz=data.getAll("cau");
  if(quiz.length>10||new Set(quiz).size!==quiz.length||quiz.some(id=>!quizBank.some(q=>q.id===id)))return null;
  return quiz.length?{title,steps,quiz}:{ title, steps };
}
