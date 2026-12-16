import type {Case} from "./counterCases.ts";

export function parseSequence(text:string,c:Case){
  const parts=text.trim().split(/[\s,]+/);
  if(parts.length>8||parts.some(s=>!/^[-+]?\d+$/.test(s)||+s<c.min||+s>c.max))return null;
  return parts.map(Number);
}
export function differs(c:Case,a:number[]){
  return c.wrong(a)!==c.right(a);
}
// Search short inputs first. Cap the work on slower phones and keep a
// verified example for cases whose first mismatch lies beyond this budget.
export function searchExample(c:Case){
  const values=Array.from({length:c.max-c.min+1},(_,i)=>c.min+i).sort((a,b)=>Math.abs(a)-Math.abs(b));
  let tested=0;
  for(let size=1;size<=4;size++){
    for(let i=0;i<values.length**size&&tested<2500;i++){
      const a=Array.from({length:size},(_,k)=>values[Math.floor(i/values.length**k)%values.length]);
      tested++;
      if(differs(c,a))return {a,tested,fallback:false};
    }
  }
  return {a:c.witness,tested,fallback:true};
}
// All nonempty subsequences, preserving order and values. At most 255.
export function shrink(c:Case,a:number[]){
  let best=a;
  for(let mask=1;mask<(1<<a.length);mask++){
    const candidate=a.filter((_,i)=>mask&(1<<i));
    if(candidate.length<best.length&&differs(c,candidate))best=candidate;
  }
  return best;
}
