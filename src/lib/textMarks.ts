export type Anchor = {
  block:number;
  start:number;
  end:number;
  quote:string;
  section:string;
  label:string;
};
type Highlight = Anchor & {id:string;color:string;bold:boolean};

// Only index Markdown content. Injected review panels, Python examples and
// game stations can change position or be hydrated after the page opens.
function blocks(article:HTMLElement) {
  return [...article.querySelectorAll<HTMLElement>(
    ":scope > p, :scope > :is(ol,ul,blockquote) :is(p,li), :scope > table :is(td,th)"
  )];
}

function chapter(article:HTMLElement,block:HTMLElement) {
  let node:Element|null=block;
  while(node && node.parentElement!==article) node=node.parentElement;
  while(node && node.tagName!=="H2") node=node.previousElementSibling;
  return {section:node?.id??"",label:node?.textContent?.trim()||"Đầu bài"};
}

const excluded="a,button,input,select,textarea,pre,svg,img,script,style,[contenteditable],[role=button]:not(mark[data-mark])";

// Offsets use textContent, not innerText. This keeps them independent of
// viewport size, font scaling and any earlier marks wrapped around the text.
export function capture(article:HTMLElement):Anchor|null {
  const selection=article.ownerDocument.getSelection();
  if(!selection || selection.rangeCount!==1 || selection.isCollapsed) return null;
  const range=selection.getRangeAt(0);
  const ancestor=range.commonAncestorContainer;
  if(!article.contains(ancestor)) return null;
  const element=ancestor.nodeType===Node.ELEMENT_NODE?ancestor as Element:ancestor.parentElement;
  const host=element?.closest<HTMLElement>("p,li,td,th");
  if(!host) return null;
  const block=blocks(article).indexOf(host);
  if(block<0) return null;
  for(const node of host.querySelectorAll(excluded+",ol,ul,p")) {
    if(range.intersectsNode(node)) return null;
  }
  const raw=range.toString();
  const quote=raw.trim();
  if(!quote) return null;
  const prefix=range.cloneRange();
  prefix.selectNodeContents(host);
  prefix.setEnd(range.startContainer,range.startOffset);
  const start=prefix.toString().length+raw.indexOf(quote);
  return {block,start,end:start+quote.length,quote,...chapter(article,host)};
}

function exact(article:HTMLElement,host:HTMLElement|undefined,mark:Anchor) {
  return !!host && Number.isInteger(mark.start) && Number.isInteger(mark.end)
    && mark.start>=0 && mark.end>mark.start && typeof mark.quote==="string"
    && mark.end-mark.start===mark.quote.length
    && host.textContent?.slice(mark.start,mark.end)===mark.quote
    && chapter(article,host).section===mark.section;
}

export function currentBlock(article:HTMLElement,anchor:Anchor) {
  const host=blocks(article)[anchor.block];
  return exact(article,host,anchor)?host:null;
}

export function isCurrent(article:HTMLElement,anchor:Anchor):boolean {
  return !!currentBlock(article,anchor);
}

export function paint(article:HTMLElement,marks:Highlight[]):void {
  const dirty=new Set<Node>();
  for(const mark of article.querySelectorAll("mark[data-mark]")) {
    dirty.add(mark.parentNode!);
    mark.replaceWith(...mark.childNodes);
  }
  for(const node of dirty) node.normalize();
  if(!marks.length) return;

  const items=blocks(article);
  const groups=new Map<HTMLElement,Highlight[]>();
  for(const mark of marks) {
    const host=items[mark.block];
    if(!exact(article,host,mark)) continue;
    const group=groups.get(host)??[];
    if(group.some(other=>mark.start<other.end && mark.end>other.start)) continue;
    group.push(mark);
    groups.set(host,group);
  }

  for(const [host,group] of groups) {
    // Resolve all slices before editing any nodes. Wrapping each text run
    // separately preserves emphasis and never clones an ancestor or its id.
    const doc=article.ownerDocument;
    const walker=doc.createTreeWalker(host,NodeFilter.SHOW_TEXT);
    const runs:{text:Text;from:number;to:number}[]=[];
    let offset=0;
    for(let n=walker.nextNode();n;n=walker.nextNode()) {
      const text=n as Text;
      runs.push({text,from:offset,to:offset+text.length});
      offset+=text.length;
    }
    for(const mark of group.sort((a,b)=>b.start-a.start)) {
      const selected=runs.filter(r=>r.from<mark.end && r.to>mark.start && r.to>r.from);
      if(selected.some(({text})=>text.parentElement?.closest(excluded)
        || text.parentElement?.closest("p,li,td,th")!==host)) continue;
      for(const {text,from,to} of selected) {
        if(mark.end<to && mark.end-from<text.length) text.splitText(mark.end-from);
        const fragment=mark.start>from?text.splitText(mark.start-from):text;
        const span=doc.createElement("mark");
        span.dataset.mark=mark.id;
        span.dataset.color=mark.color;
        span.dataset.bold=String(mark.bold);
        if(text===selected[0].text) {
          span.id="vt-mark-"+mark.id;
          span.tabIndex=0;
          span.setAttribute("role","button");
          span.setAttribute("aria-label","Sửa đánh dấu · "+mark.quote);
        }
        fragment.replaceWith(span);
        span.append(fragment);
      }
    }
  }
}
