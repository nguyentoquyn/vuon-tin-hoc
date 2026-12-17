import { useEffect, useRef, useState } from "react";
import { templateKey, bookHash, grades, items, loadShelf, locate, onPage, pages, searchBooks, shelfKey, type Shelf } from "../lib/schoolShelf";
import type { SchoolBook, SchoolLesson } from "../data/schoolBook";

const read=(key:string)=>{try{return localStorage.getItem(key)}catch{return null}};
export default function SchoolShelf(){
  const [shelf,setShelf]=useState<Shelf>();
  const [failed,fail]=useState(false);
  function load(){fail(false);loadShelf().then(setShelf).catch(()=>fail(true))}
  useEffect(load,[]);
  if(failed)return <p role="alert">Chưa tải được mục lục. <button onClick={load}>Thử lại</button></p>;
  if(!shelf)return <p role="status">Đang mở mục lục…</p>;
  return <Reader {...shelf}/>;
}

function Reader({books,links}:Shelf){
  const [hash,setHash]=useState(()=>location.hash || read(shelfKey) || "#lop=10");
  const {book,index,missing}=locate(books,hash);
  const list=items(book);
  const {lesson,chapter}=list[index];
  const position=bookHash(book,lesson);
  const [open,expand]=useState(chapter);
  const [query,find]=useState("");
  const [page,typePage]=useState("");
  const [message,tell]=useState("");
  const [copied,copy]=useState("");
  const [,refresh]=useState(0);
  const panel=useRef<HTMLElement>(null);
  const scroll=useRef(/(?:bai|trang)=/.test(hash)&&matchMedia("(max-width:760px)").matches);
  const toc=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=toc.current;
    const current=el?.querySelector<HTMLElement>("[aria-current]");
    if(el&&current&&!query){
      el.scrollTop+=current.getBoundingClientRect().top-el.getBoundingClientRect().top-el.clientHeight/3;
    }else if(el&&query)el.scrollTop=0;
  },[open,position,query]);
  const sameGrade=books.filter(b=>b.grade===book.grade);
  const results=query.trim()?searchBooks([book],query):null;
  const completed=(l:SchoolLesson)=>l.slugs.some(slug=>read("vt-path:lesson:"+slug)==="done");
  const done=list.filter(row=>completed(row.lesson)).length;
  const resources=[...new Map([...lesson.slugs,...(lesson.sheets??[]).map(s=>"sheet:"+s)]
    .flatMap(key=>links[key]??[]).map(row=>[row.url,row])).values()];
  const readings=resources.filter(r=>r.kind==="Bài học");
  const practice=resources.filter(r=>r.kind!=="Bài học"&&r.kind!=="Cheatsheet");
  const sheets=resources.filter(r=>r.kind==="Cheatsheet");
  useEffect(()=>{
    const sync=()=>{
      if(matchMedia("(max-width:760px)").matches&&/(?:bai|trang)=/.test(location.hash))scroll.current=true;
      setHash(location.hash||"#lop=10");
    };
    const update=()=>refresh(n=>n+1);
    window.addEventListener("hashchange",sync);
    window.addEventListener("storage",update);
    window.addEventListener("pageshow",update);
    return ()=>{
      window.removeEventListener("hashchange",sync);
      window.removeEventListener("storage",update);
      window.removeEventListener("pageshow",update);
    }
  },[]);
  useEffect(()=>{
    expand(chapter);find("");typePage("");copy("");
    tell(missing?"Chưa tìm thấy vị trí này. Đang mở đầu sách.":"");
    if(!missing){
      try{localStorage.setItem(shelfKey,position)}catch{}
      if(location.hash!==position)history.replaceState(null,"",position);
    }
    if(scroll.current){
      panel.current?.focus({preventScroll:true});
      panel.current?.scrollIntoView({block:"start"});
      scroll.current=false;
    }
  },[hash,chapter,position,missing]);
  function go(b:SchoolBook,l=b.chapters[0].lessons[0],jump=false){
    const next=bookHash(b,l);
    if(next===location.hash&&!missing){
      find("");expand(chapter);tell("");typePage("");
      if(jump){panel.current?.focus({preventScroll:true});panel.current?.scrollIntoView({block:"start"})}
      return;
    }
    scroll.current=jump;
    history.pushState(null,"",next);
    setHash(next);
  }
  function jumpToPage(){
    const n=Number(page);
    const match=list.find(({lesson})=>onPage(lesson,n));
    if(!match||!Number.isInteger(n)||n<1){
      tell("Chưa xác định được bài ở trang này. Hãy kiểm tra sách và số trang in.");return;
    }
    go(book,match.lesson,true);
  }
  const label=(l:SchoolLesson)=> <button type="button" className="sgk-row" key={bookHash(book,l)}
      aria-current={l===lesson?"page":undefined} onClick={()=>go(book,l,true)}>
      <b>{l.number}</b><span>{l.title}{completed(l)&&<small> ✓ Đã học tài liệu</small>}</span><small>{pages(l)}</small></button>;
  return <>
    <nav className="sgk-grades" aria-label="Chọn lớp theo SGK">
      {grades.map(g=><button key={g} aria-label={"Lớp "+g} aria-pressed={g===book.grade}
        onClick={()=>{if(missing||g!==book.grade)go(books.find(b=>b.grade===g)!)}}><span>Lớp </span>{g}</button>)}
    </nav>
    <div className="sgk-select">
      <label>Sách đang học<select value={book.id} onChange={e=>go(books.find(b=>b.id===e.target.value)!)}>
        {sameGrade.map(b=><option value={b.id} key={b.id}>{b.title}</option>)}
      </select></label>
      <form onSubmit={e=>{e.preventDefault();jumpToPage()}}>
        <label>Trang in<input type="number" inputMode="numeric" required min="1" max="999" value={page}
          placeholder={String(lesson.page??"")} onChange={e=>{typePage(e.target.value);tell("")}}/></label>
        <button className="sgk-primary">Mở trang →</button>
      </form>
    </div>
    <div role="status" className="sgk-alert">{message}</div>
    <div className="sgk-spread">
      <section id="sgk-toc" className="sgk-toc" aria-label="Mục lục">
        <div className="sgk-top"><h2>Mục lục</h2><small>{list.length} bài</small></div>
        <input type="search" placeholder="Tên chủ đề, bài 5, từ khóa…" aria-label="Tìm trong sách" value={query} onChange={e=>find(e.target.value)}/>
        <div ref={toc} className="sgk-list">
          {results ? <>
            <small role="status">{results.length?results.length+" bài phù hợp":"Không có bài phù hợp trong sách này."}</small>
            {results.map(r=>label(r.lesson))}
          </>:book.chapters.map((c,i)=><div key={i}>
            <button className="sgk-chapter" aria-expanded={open===i} onClick={()=>expand(open===i?-1:i)}>
              <span>{c.title}</span><b aria-hidden="true">{open===i?"−":"+"}</b>
            </button>
            {open===i&&c.lessons.map(label)}
          </div>)}
        </div>
      </section>
      <article ref={panel} className="sgk-page" tabIndex={-1} aria-labelledby="sgk-lesson">
        <button className="sgk-back" onClick={()=>{
          document.querySelector<HTMLElement>(".sgk-toc input")?.focus({preventScroll:true});
          document.querySelector(".sgk-toc")?.scrollIntoView({block:"start"});
        }}>↑ Mục lục</button>
        <div className="sgk-paper" key={position}>
          <div className="sgk-top"><strong>BÀI {lesson.number}</strong><span>{pages(lesson)}</span></div>
          <h2 id="sgk-lesson">{lesson.title}</h2>
          <p>{book.title}</p>
          <p>{book.chapters[chapter].title}</p>
        </div>
        <div className="sgk-turn">
          <button disabled={!index} onClick={()=>go(book,list[index-1].lesson,true)}>← Bài trước</button>
          <span>{index+1} / {list.length}</span>
          <button disabled={index===list.length-1} onClick={()=>go(book,list[index+1].lesson,true)}>Bài sau →</button>
        </div>
        {lesson.task&&<section><h3>Tự thực hành</h3><p>{lesson.task}</p></section>}
        {([["Học liệu bổ trợ",readings],["Thử sức",practice],["Phiếu tra cứu",sheets]] as const).map(([title,rows])=>rows.length>0&&
          <section key={title}><h3>{title}</h3>
            {rows.map(({url,title,kind})=>{
              const isReading=kind==="Bài học"||kind==="Cheatsheet";
              const learnt=kind==="Bài học"&&read("vt-path:lesson:"+url.split("/")[2])==="done";
              return <a key={url} data-type={kind} className="sgk-resource" href={isReading?url+"?sgk="+encodeURIComponent(position.slice(1)):kind==="Thực hành"?url.replace("#","?sgk="+encodeURIComponent(position.slice(1))+"#"):url}>
                <span>{isReading?learnt?"✓":kind==="Bài học"?"↗":"≡":kind}</span>
                <strong>{title.replace(/^(Tra nhanh|Phiếu thực hành) – /,"")}</strong><b aria-hidden="true">›</b>
              </a>
            })}
          </section>)}
        {!resources.length&&!lesson.task&&<p>Chưa có học liệu tương ứng. <a href={"/thu-vien/?grade="+book.grade}>Xem thư viện lớp {book.grade}</a></p>}
        <div className="sgk-footer">
          <a href={"/tiet-hoc/?mau="+templateKey(book,lesson)}>Soạn tiết 45 phút ↗</a>

          <button onClick={async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname+position);copy("Đã chép liên kết")}catch{copy("Hãy sao chép địa chỉ trang trên trình duyệt.")}}}>Chép liên kết bài</button>
          <a href={"/ngoai-tuyen/?lop="+book.grade+"#goi"}>↓ Tải gói lớp {book.grade}</a>
        </div>
        <small role="status">{copied}</small>
      </article>
    </div>
    <div className="sgk-note">
      <span>{done}/{list.filter(r=>r.lesson.slugs.length).length} bài có học liệu đã đánh dấu hoàn thành trên máy này</span>
      <a href={lesson.source??book.source} target="_blank" rel="noopener noreferrer">Đối chiếu mục lục ↗</a>
      {book.grade>=10&&<a href="/chuong-trinh/thpt/">Nguồn và yêu cầu cần đạt ↗</a>}
      <p>{book.note} Tải gói lớp để mở học liệu khi mất mạng. Tải riêng Python và Game nếu cần.</p>
    </div>
  </>;
}
