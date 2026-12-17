export const studioPaths = {
  python:"/san-choi-python/", web:"/web-studio/", sql:"/sql-studio/",
  logic:"/logic-studio/", data:"/data-studio/"
} as const;
export type Studio = keyof typeof studioPaths;
export type Launch<T> = {id:string;title:string;source:string;data:T};

export function practiceUrl(studio:Studio, slug:string, sheet=false){
  return studioPaths[studio]+"#"+(studio==="sql"?"":"hoc=")+(sheet?"phieu/":"")+slug;
}

// Fragments identify published examples only. Code and data never come from the URL.
export function resolvePractice<T>(studio:Studio, hash:string, entries:Launch<T>[]){
  const prefix=studio==="sql"?"#":"#hoc=";
  if(!hash.startsWith(prefix))return null;
  const id=hash.slice(prefix.length);
  if(!/^(?:phieu\/)?[a-z0-9-]+$/.test(id))return null;
  return entries.find(e=>e.id===id)??null;
}
export async function loadPractice<T>(studio:Studio):Promise<Launch<T>|null>{
  if(!location.hash.startsWith(studio==="sql"?"#":"#hoc="))return null;
  const node=document.getElementById("practice-"+studio);
  if(!node)return null;
  return resolvePractice(studio,location.hash,JSON.parse(node.textContent||"[]"));
}
