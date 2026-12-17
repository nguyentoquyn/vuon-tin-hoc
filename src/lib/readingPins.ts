export const pinKey="vt-reading-pins-v1";
import type {Anchor} from "./textMarks.ts";
export const colors=["yellow","mint","sky","pink","none"] as const;
export type Pin={path:string;section:string;title:string;label:string;note:string}
  & Partial<Anchor & {id:string;color:string;bold:boolean}>;
export type TextPin=Pin & Anchor & {id:string;color:string;bold:boolean};
export function isTextPin(p:Pin):p is TextPin {
  return typeof p.id==="string" && /^[a-z0-9-]{1,64}$/.test(p.id)
    && colors.some(color=>color===p.color) && typeof p.bold==="boolean"
    && typeof p.quote==="string" && !!p.quote.trim() && p.quote.length<=4000
    && [p.block,p.start,p.end].every(n=>Number.isSafeInteger(n) && n!>=0)
    && p.end! - p.start! === p.quote.length;
}
export function decodePins(raw:string|null):Pin[]{
  const data:unknown=JSON.parse(raw||"[]");
  if(!Array.isArray(data)) throw new Error("Invalid pins");
  return data.filter((p):p is Pin=>p && typeof p.path==="string" && /^\/bai-hoc\/[a-z0-9-]+\/$/.test(p.path)
    && [p.title,p.label].every(s=>typeof s==="string" && s.trim() && s.length<=1000)
    && typeof p.section==="string" && p.section.length<=1000
    && (p.id===undefined ? p.section.trim() && p.quote===undefined : isTextPin(p))
    && typeof p.note==="string" && p.note.length<=600);
}
export function samePin(a:Pin,b:Pin){
  return a.path===b.path && (a.id || b.id ? a.id===b.id : a.section===b.section);
}
export function updatePins(pins:Pin[],pin:Pin,remove=false){
  const others=pins.filter(item=>!samePin(item,pin));
  return remove?others:[pin,...others];
}

// Adding the first pin (or deleting the last) changes the shelf above the
// article. Keep the visible Markdown block in place, even without scroll anchoring.
export function notifyPinChange(block?:Element|null){
  const before=block?.getBoundingClientRect();
  window.dispatchEvent(new Event("vt-pins-change"));
  if(!block?.isConnected||!before||before.bottom<=0||before.top>=innerHeight)return;
  const delta=block.getBoundingClientRect().top-before.top;
  if(Math.abs(delta)>=1)window.scrollBy({top:delta,behavior:"instant"});
}
