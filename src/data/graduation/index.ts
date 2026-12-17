import {paper1} from "./paper1.ts";
import {paper2} from "./paper2.ts";
import {paper3} from "./paper3.ts";

import {technical} from "./technical.ts";
import {applied} from "./applied.ts";
import {social} from "./social.ts";
import type {Paper} from "../../lib/graduation.ts";

// Stable order is part of the local history format. Never shuffle on render.
function generate(n:number):Paper{
  let state=n*7919;
  function shuffle<T>(source:T[]){
    const a=source.slice();
    for(let i=a.length-1;i>0;i--){
      state=(Math.imul(state,1664525)+1013904223)>>>0;
      const j=Math.floor(state/4294967296*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  const t=technical(n),a=applied(n),s=social(n);
  const order=shuffle(Array.from({length:24},(_,i)=>i%4));
  const mc=shuffle([...t.mc,...a.mc,...s.mc]).map((q,i)=>{
    const options=shuffle(q.options.filter((_,j)=>j!==q.answer));
    options.splice(order[i],0,q.options[q.answer]);
    return {...q,options,answer:order[i]};
  });
  const id=String(n).padStart(2,"0");
  return {id,title:"Đề tổng hợp "+id,mc,common:s.common,ict:a.ict,cs:t.cs};
}
export const papers=[paper1,paper2,paper3,...Array.from({length:47},(_,i)=>generate(i+4))];
