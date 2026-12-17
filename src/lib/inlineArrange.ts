import {exerciseBip} from "./bip.ts";
import {showFeedback,clearFeedback} from "./learningFeedback.ts";
import {arrangements} from "./inlineArrangeData.ts";
import "../styles/inline-arrange.css";
export const arrangeSlugs=[...arrangements.keys()];

function element<K extends keyof HTMLElementTagNameMap>(tag:K,cls:string,text=""){
  const node=document.createElement(tag);
  node.className="ia-"+cls;
  node.textContent=text;
  return node;
}

export function mountArrange(host:HTMLElement,slug:string):void{
  const item=arrangements.get(slug);
  if(!item)return;
  const {kind,question,slots,pieces,why}=item;
  const board=element("div","board");
  board.dataset.kind=kind;
  const prompt=element("div","prompt",question);
  const area=element("div","area");
  const tray=element("div","tray"),target=element("div","target");
  const note=element("div","note");
  note.setAttribute("role","status");
  note.setAttribute("aria-atomic","true");
  const progress=element("span","progress","0/3");
  prompt.append(progress);
  const help="Kéo thẻ hoặc chọn thẻ rồi chọn ô.";
  const focus=(button:HTMLButtonElement)=>button.focus({preventScroll:true});
  let selected=-1,score=0,lastMiss=-1;
  const chips=[1,2,0].map(id=>{
    const chip=element("button","chip",pieces[id]);
    chip.type="button";
    chip.setAttribute("aria-pressed","false");
    chip.onclick=()=>choose(selected===id?-1:id);
    chip.addEventListener("pointerdown",e=>{
      if(!e.isPrimary||e.button!==0||chip.disabled)return;
      chip.setPointerCapture(e.pointerId);
      const box=chip.getBoundingClientRect(), origin=board.getBoundingClientRect();
      let ghost:HTMLElement|undefined;
      const hovered=(ev:PointerEvent)=>holes.findIndex(h=>{
        const r=h.getBoundingClientRect();
        return !h.disabled&&ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom;
      });
      chip.onpointermove=ev=>{
        if(ev.pointerId!==e.pointerId)return;
        if(!ghost){
          if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<5)return;
          choose(id);
          ghost=element("div","ghost",pieces[id]);
          ghost.setAttribute("aria-hidden","true");
          ghost.style.width=box.width+"px";
          board.append(ghost);
        }
        ghost.style.transform="translate3d("+(ev.clientX-origin.left-box.width/2)+"px,"+(ev.clientY-origin.top-box.height/2)+"px,0)";
        const hit=hovered(ev);
        holes.forEach((h,i)=>h.classList.toggle("ia-over",hit===i));
      };
      function end(ev:PointerEvent){
        if(ev.pointerId!==e.pointerId)return;
        chip.onpointerup=chip.onpointercancel=chip.onlostpointercapture=chip.onpointermove=null;
        holes.forEach(h=>h.classList.remove("ia-over"));
        if(!ghost)return;
        ghost.remove();
        // A pointer capture can dispatch a compatibility click on the source.
        chip.addEventListener("click",suppress,true);
        function suppress(click:MouseEvent){click.stopImmediatePropagation()}
        setTimeout(()=>chip.removeEventListener("click",suppress,true),0);
        if(ev.type==="pointerup"&&hovered(ev)>=0)place(hovered(ev));
        else choose(-1);
      }
      chip.onpointerup=chip.onpointercancel=chip.onlostpointercapture=end;
    });
    tray.append(chip);
    return {chip,id};
  });
  function inform(message:string,state=""){
    exerciseBip(host,state==="miss"?"miss":state==="ok"?"place":state==="done"?"celebrate":selected>=0?"drag":"think");
    note.dataset.state=state;
    if(state)showFeedback(note,state==="miss"?"retry":lastMiss!==-1?"recovered":"correct",message);
    else{
      clearFeedback(note);
      note.textContent=message;
    }
  }
  function choose(id:number){
    selected=id;
    lastMiss=-1;
    for(const entry of chips)entry.chip.setAttribute("aria-pressed",String(entry.id===id));
    inform(id<0?help:"Đã chọn "+pieces[id]+". Chọn ô đích.");
  }
  const holes=slots.map((label,i)=>{
    const slot=element("button","slot");
    slot.type="button";
    slot.append(element("span","label",label),element("span","value",kind==="join"?"＋":"…"));
    slot.onclick=()=>place(i);
    target.append(slot);
    return slot;
  });
  function place(i:number){
    if(holes[i].disabled||i===lastMiss)return;
    if(selected<0){inform("Chọn một thẻ trước nhé.");return}
    if(i!==selected){
      const hint=kind==="join"?"So lại mã ở hai bảng.":kind==="html"?"Xem lại chức năng của thẻ.":"Bước này cần dữ liệu nào trước?";
      lastMiss=i;
      inform("Chưa khớp. "+hint,"miss");
      return;
    }
    const chip=chips.find(c=>c.id===i)!.chip;
    const slot=holes[i];
    const moveFocus=board.contains(document.activeElement);
    slot.disabled=chip.disabled=true;
    slot.lastElementChild!.textContent=kind==="join"?"✓ "+pieces[i].split(" · ")[0]:"✓ "+pieces[i];
    progress.textContent=(++score)+"/3";
    selected=-1;
    chip.setAttribute("aria-pressed","false");
    if(score===3){
      // Show the resolved pairs side by side only once all slots are full.
      if(kind==="join"){
        for(const {chip,id} of chips)chip.style.order=String(id);
        board.dataset.solved="true";
      }
      inform("Đúng rồi! "+why,"done");
      if(moveFocus)host.closest(".mini-lesson")?.querySelector<HTMLButtonElement>(".mini-head button")?.focus({preventScroll:true});
    }else{
      inform("Đã ghép "+pieces[i]+". Còn "+(3-score)+" thẻ.","ok");
      if(moveFocus)focus(chips.find(c=>!c.chip.disabled)!.chip);
    }
  }
  board.onkeydown=e=>{if(e.key==="Escape"&&selected>=0){choose(-1);e.stopPropagation()}};
  area.append(tray,target);
  inform(help);
  board.append(prompt,area,note);
  host.replaceChildren(board);
}
