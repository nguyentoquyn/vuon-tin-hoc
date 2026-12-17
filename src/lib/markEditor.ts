import {capture,currentBlock,isCurrent,paint,type Anchor} from "./textMarks";
import {decodePins,isTextPin,notifyPinChange,pinKey,updatePins,type TextPin} from "./readingPins";
import {readCards} from "./recallDeck";

export function mountMarks(article:HTMLElement) {
  const trigger=document.querySelector<HTMLButtonElement>("[data-annotate]")!;
  const dialog=document.querySelector<HTMLDialogElement>("#mark-editor")!;
  const note=dialog.querySelector("textarea")!;
  const bold=dialog.querySelector<HTMLInputElement>("[type=checkbox]")!;
  const radios=[...dialog.querySelectorAll<HTMLInputElement>("[type=radio]")];
  const erase=dialog.querySelector<HTMLButtonElement>("[data-erase]")!;
  const create=dialog.querySelector<HTMLButtonElement>("[data-save-card]")!;
  const error=dialog.querySelector("p")!;
  const message=document.querySelector<HTMLElement>(".mark-message")!;
  const read=()=>decodePins(localStorage.getItem(pinKey));
  const path=location.pathname;
  const title=document.querySelector("h1[data-grade]")!.textContent!.trim();
  let marks:TextPin[]=[];
  let pending:Anchor|null=null;
  let active:TextPin;
  let timer=0;
  function notify(text:string){
    message.textContent=text;
    clearTimeout(timer);
    timer=window.setTimeout(()=>message.textContent="",4200);
  }
  function refresh(){
    try {marks=read().filter(isTextPin).filter(p=>p.path===path)}
    catch {marks=[]}
    paint(article,marks);
  }
  function jump(){
    if(!location.hash.startsWith("#vt-mark-"))return;
    const target=document.getElementById(location.hash.slice(1));
    if(target){
      target.scrollIntoView({block:"center"});
      target.focus({preventScroll:true});
    } else notify("Đoạn đã thay đổi hoặc đã bị gỡ. Hãy xem lại trích dẫn trong mục đã ghim.");
  }
  // A selection can outlive a scroll or the expansion of an exercise above it.
  // Avoid covering an unrelated activity with the floating annotation button.
  function position(){
    const selection=getSelection();
    if(!pending||!selection?.rangeCount||selection.isCollapsed||document.querySelector("dialog[open]")){
      trigger.hidden=true;
      return;
    }
    const rect=selection.getRangeAt(0).getBoundingClientRect();
    trigger.hidden=rect.bottom<=0||rect.top>=innerHeight;
    trigger.classList.toggle("above",rect.bottom>innerHeight-150&&rect.top>150);
  }
  let frame=0;
  function track(){
    if(!pending||frame)return;
    frame=requestAnimationFrame(()=>{frame=0;position()});
  }
  function select(){
    pending=dialog.open||document.body.classList.contains("present")?null:capture(article);
    position();
  }
  function open(anchor:Anchor,existing?:TextPin){
    if(document.body.classList.contains("present") || dialog.open)return;
    if(anchor.quote.length>4000)return notify("Chọn tối đa 4.000 ký tự mỗi lần.");
    const overlap=marks.find(m=>m.block===anchor.block && m.start<anchor.end && m.end>anchor.start && isCurrent(article,m));
    if(!existing && overlap){
      if(overlap.start!==anchor.start || overlap.end!==anchor.end)return notify("Hãy chọn đoạn chưa tô hoặc chạm phần đã tô để sửa.");
      existing=overlap;
    }
    active=existing??{...anchor,title,path,note:"",bold:false,color:"yellow",
      id:Array.from(crypto.getRandomValues(new Uint32Array(3)),x=>x.toString(36)).join("-")};
    trigger.hidden=true;
    pending=null;
    getSelection()?.removeAllRanges();
    dialog.querySelector("blockquote")!.textContent=active.quote;
    note.value=active.note;
    bold.checked=active.bold;
    for(const radio of radios)radio.checked=radio.value===active.color;
    erase.hidden=!existing;
    create.hidden=!!existing && readCards().some(c=>c.origin==="vt-mark-"+existing.id && "/bai-hoc/"+c.slug+"/"===path);
    error.textContent="";
    dialog.showModal();
  }
  function save(remove:boolean,makeCard=false){
    const pin={...active,color:radios.find(r=>r.checked)!.value,bold:bold.checked,note:note.value.trim()};
    try{
      const all=read();
      const old=all.find(p=>p.id===pin.id && p.path===path);
      if((!erase.hidden && !old) || (old && (old.note!==active.note || old.color!==active.color || old.bold!==active.bold))){
        error.textContent="Đánh dấu đã đổi ở thẻ khác. Đóng và mở lại để xem bản mới.";return;
      }
      if(!remove && (!isCurrent(article,pin) || all.filter(isTextPin).some(m=>m.path===path && m.id!==pin.id &&
        m.block===pin.block && m.start<pin.end && m.end>pin.start && isCurrent(article,m)))){
        error.textContent="Vị trí đã thay đổi. Hãy chọn lại đoạn văn.";return;
      }
      const updated=updatePins(all,pin,remove);
      if(updated.length)localStorage.setItem(pinKey,JSON.stringify(updated));
      else localStorage.removeItem(pinKey);
    }catch{error.textContent="Không lưu được. Hãy kiểm tra dung lượng và quyền lưu của trình duyệt.";return}
    dialog.close();
    notifyPinChange(currentBlock(article,pin));
    document.getElementById("vt-mark-"+pin.id)?.focus({preventScroll:true});
    if(makeCard)window.dispatchEvent(new CustomEvent("vt-create-card",{detail:pin}));
    else notify(remove?"Đã gỡ đánh dấu.":"Đã lưu vào Mục đã ghim.");
  }
  dialog.querySelector("form")!.onsubmit=e=>{e.preventDefault();save(false)};
  erase.onclick=()=>save(true);
  create.onclick=()=>save(false,true);
  dialog.querySelector<HTMLButtonElement>("[data-dismiss]")!.onclick=()=>dialog.close();
  dialog.onclose=()=>{note.value="";dialog.querySelector("blockquote")!.textContent=""};
  trigger.onpointerdown=e=>e.preventDefault();
  trigger.onmousedown=e=>e.preventDefault();
  trigger.onclick=()=>{if(pending)open(pending)};
  document.addEventListener("selectionchange",select);
  window.addEventListener("scroll",track,{passive:true});
  window.addEventListener("resize",track);
  if("ResizeObserver" in window)new ResizeObserver(track).observe(article);
  document.addEventListener("keydown",e=>{
    if(e.altKey && e.shiftKey && e.code==="KeyM" && !document.querySelector("dialog[open]")){
      const anchor=capture(article);
      if(anchor){e.preventDefault();open(anchor)}
      else notify("Chọn chữ trong một đoạn văn, một mục danh sách hoặc một ô bảng.");
    }
    if(e.key==="Escape"){pending=null;trigger.hidden=true}
  });
  function edit(e:Event){
    if(!(e.target instanceof Element) || !getSelection()?.isCollapsed)return;
    const id=e.target.closest<HTMLElement>("mark[data-mark]")?.dataset.mark;
    const mark=marks.find(m=>m.id===id);
    if(mark){e.preventDefault();open(mark,mark)}
  }
  article.addEventListener("click",edit);
  article.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" ")edit(e)});
  window.addEventListener("storage",e=>{if(!e.key||e.key===pinKey)refresh()});
  window.addEventListener("vt-pins-change",refresh);
  window.addEventListener("hashchange",jump);
  window.addEventListener("pageshow",e=>{if(e.persisted)refresh()});
  refresh();
  requestAnimationFrame(jump);
}
