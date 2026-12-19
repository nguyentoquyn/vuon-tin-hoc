import { useEffect, useMemo, useRef, useState } from "react";
import {prepareRows,smartSearch} from "../lib/smartSearch.ts";
import {tools,schoolResults,type Row} from "../lib/searchTools.ts";
import {bookQuery,bookRecovery,loadShelf,type Shelf} from "../lib/schoolShelf.ts";
import { bookmarkStore, subscribeBookmarks } from "../lib/bookmarks.ts";
import {
  emptyFilters,
  filterSlug,
  indexCatalog,
  matchCatalog,
  readCatalogFilters,
  writeCatalogFilters,
  type CatalogFilters,
} from "../lib/catalogFilters.ts";
import type { ResourceCard } from "../lib/resourceContract.ts";
import { CONTEST_FILTER } from "../lib/contest.ts";
import { unpackCatalog } from "../lib/catalogPayload.ts";
import "./catalog-ui.css";
import CatalogSketch from "./CatalogSketch";

const PAGE_SIZE = 24;

const symbols = {
  "Bài học": "M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20",
  "Mô phỏng": "M4 18V12M10 18V5M16 18V9M22 18V2M2 22H22",
  "Trò chơi":
    "M8 5H16C20 5 21 10 22 17Q22 22 17 18L15 16H9L7 18Q2 22 2 17C3 10 4 5 8 5ZM6 11H10M8 9V13M16 10H16.2M18 12H18.2",
  Cheatsheet: "M5 2H15L20 7V22H5ZM15 2V8H20M9 12H16M9 16H14",
  all: "M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z",
  list: "M3 5H5M9 5H21M3 12H5M9 12H21M3 19H5M9 19H21",
  search: "M17 17L22 22M19 10.5A8.5 8.5 0 1 1 2 10.5A8.5 8.5 0 1 1 19 10.5",
  filter: "M3 7H7M11 7H21M3 17H13M17 17H21M7 5H11V9H7ZM13 15H17V19H13Z",
};
function Icon({ name }: { name: keyof typeof symbols }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={symbols[name]} />
    </svg>
  );
}

// Keep the visible Vietnamese spelling when matching a query typed without accents.
function highlighted(text: string, words: Set<string>) {
  if (!words.size) return text;
  return text
    .split(/([\p{L}\p{M}\p{N}]+)/u)
    .map((part, index) =>
      index % 2 && words.has(filterSlug(part)) ? <mark key={index}>{part}</mark> : part,
    );
}

export default function Catalog({
  initial,
  kinds,
  counts: initialCounts,
}: {
  initial: ResourceCard[];
  kinds: ResourceCard["kind"][];
  counts: number[];
}) {
  const [catalog, setCatalog] = useState<ReturnType<typeof unpackCatalog>>();
  const items = catalog?.items ?? initial;
  const families = useMemo(() => {
    const map = new Map<string,ResourceCard[]>();
    if (!catalog) return map;
    const groups:number[][] = JSON.parse(document.getElementById("catalog-groups")?.textContent || "[]");
    for(const group of groups){
      const family = group.map(i=>items[i]).filter(Boolean);
      for(const item of family) map.set(item.url,family);
    }
    return map;
  },[catalog,items]);
  useEffect(() => {
    const load = () => {
      const data = document.getElementById("catalog-data")!;
      setCatalog(unpackCatalog(data.textContent!));
    };
    if (document.readyState !== "loading") return load();
    document.addEventListener("DOMContentLoaded", load, { once:true });
    return () => document.removeEventListener("DOMContentLoaded", load);
  }, []);
  const [filters, setFilters] = useState<CatalogFilters>(emptyFilters);
  const [ready, setReady] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [list, setList] = useState(false);
  const results = useRef<HTMLUListElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const clear = useRef<HTMLButtonElement>(null);

  const topics = catalog?.topics;
  const topicOptions = useMemo(
    () => topics?.map(topic => <option key={topic} value={topic}>{topic}</option>),
    [topics],
  );
  const grades = useMemo(
    () =>
      [...new Set(items.flatMap((item) => item.grades))]
        .sort((a, b) => a - b)
        .map(String),
    [items],
  );
  const searchableItems = useMemo(() => indexCatalog(items), [items]);
  const [shelf,setShelf]=useState<Shelf>();
  const [failed,setFailed]=useState(false);
  const [retry,reload]=useState(0);
  const needsBooks=bookQuery(filters.q);
  useEffect(()=>{
    if(!needsBooks||shelf)return;
    let live=true;
    setFailed(false);
    loadShelf().then(data=>{if(live)setShelf(data)}).catch(()=>{if(live)setFailed(true)});
    return ()=>{live=false};
  },[needsBooks,shelf,retry]);
  const searchIndex=useMemo(()=>{
    if(!catalog)return [];
    const games:Row[]=JSON.parse(document.getElementById("search-games")?.textContent??"[]");
    return prepareRows([...tools,...games,...searchableItems.map(({item,terms}):Row=>[
      item.url,item.title,item.kind,item.grades.join(", "),terms
    ])]);
  },[catalog,searchableItems]);
  const topResult=useRef<HTMLDivElement>(null);
  const content=useRef<HTMLDivElement>(null);
  const pendingReturn=useRef<{href:string;top:number;source?:string}|null>(null);

  useEffect(() => {
    if (!topics) return;
    const syncFilters = () => {
      setFilters(
        readCatalogFilters(
          new URLSearchParams(window.location.search),
          topics,
          kinds,
        ),
      );
      setSavedOnly(
        new URLSearchParams(window.location.search).get("saved") === "1",
      );
      setLimit(Number(window.history.state?.catalogLimit) || PAGE_SIZE);
      setList(Boolean(window.history.state?.catalogList));
      setFiltersOpen(Boolean(history.state?.catalogOpen));
      pendingReturn.current=history.state?.catalogReturn ?? null;
    };
    function focusSearch(event: KeyboardEvent) {
      if (
        event.key !== "/" || event.isComposing || event.repeat ||
        event.metaKey ||
        event.altKey ||
        event.ctrlKey ||
        event.defaultPrevented ||
        document.querySelector("dialog[open]")
      )
        return;
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          event.target.closest("input, textarea, select, dialog"))
      )
        return;
      event.preventDefault();
      searchInput.current?.focus();
    }
    syncFilters();
    setReady(true);
    window.addEventListener("popstate", syncFilters);
    window.addEventListener("keydown", focusSearch);
    return () => {
      window.removeEventListener("popstate", syncFilters);
      window.removeEventListener("keydown", focusSearch);
    };
  }, [topics, kinds]);
  useEffect(() => subscribeBookmarks(setBookmarks), []);

  // On a cold Back the browser cannot restore a position beyond the SSR cards.
  // Wait for the selected filters, bookmarks and (when needed) the book index.
  useEffect(()=>{
    const target=pendingReturn.current;
    if(!ready||!target||(needsBooks&&!shelf&&!failed))return;
    const frame=requestAnimationFrame(()=>{
      const links=content.current?.querySelectorAll<HTMLAnchorElement>("a[href]");
      const link=Array.from(links??[]).find(a=>a.href===target.href && a.dataset.source===target.source);
      if(!link)return;
      pendingReturn.current=null;
      link.focus({preventScroll:true});
      window.scrollBy({top:link.getBoundingClientRect().top-target.top,behavior:"instant"});
    });
    return ()=>cancelAnimationFrame(frame);
  },[ready,needsBooks,shelf,failed,bookmarks,limit,filters,list,savedOnly]);

  const savedURLs = useMemo(() => new Set(bookmarks), [bookmarks]);
  const savedScope = savedOnly ? savedURLs : undefined;
  const { q, grade, topic, track } = filters;
  const books=useMemo(()=>needsBooks&&shelf?schoolResults(shelf,q,grade):[],[needsBooks,shelf,q,grade]);
  const search=useMemo(()=>!needsBooks&&q.trim()?smartSearch(searchIndex,q,savedURLs):null,[needsBooks,q,searchIndex,savedURLs]);
  const references=useMemo(()=>{
    const refs=new Map<string,string>();
    for(const book of books)for(const resource of book.resources){
      if(!refs.has(resource.url))refs.set(resource.url,book.subtitle+" · "+book.title.split(" · ")[0]);
    }
    return refs;
  },[books]);
  const scoped=Boolean(savedOnly||topic||track||filters.kind);
  const machines=useMemo(()=>{
    if(savedOnly||topic||!search)return [];
    return search.hits.filter(([url,,,grades])=>url.startsWith("/game/arcade/")&&
      (!grade||grade==="thpt"||grades.split(", ").includes(grade)));
  },[savedOnly,topic,search,grade]);
  const showMachines=!filters.kind||filters.kind==="Trò chơi";
  const shortcuts=useMemo(()=>{
    if(!search)return [];
    const {hits,intent}=search;
    const actions=scoped||grade?[]:hits.filter(([url])=>
      url===intent.tool||url===hits[0]?.[0]&&hits[0][2]==="Công cụ");
    return showMachines?[...actions,...machines]:actions;
  },[search,scoped,grade,machines,showMachines]);
  const directLimit=filters.kind==="Trò chơi"||search?.intent.kind==="Trò chơi"?limit:limit-PAGE_SIZE+3;
  const candidates = useMemo(()=>{
    const allowed=matchCatalog(searchableItems,{ q:"", grade, topic, track, kind:"" },savedScope);
    if(!search&&!needsBooks)return allowed;
    const byUrl=new Map(allowed.map(item=>[item.url,item]));
    const urls=needsBooks?references.keys():new Set(search!.hits.map(row=>row[0]));
    return [...urls].flatMap(url=>byUrl.get(url)??[]);
  },[searchableItems, grade, topic, track, savedScope,needsBooks,references,search]);
  const counts = useMemo(() => {
    if (!catalog) return new Map(kinds.map((kind,index) => [kind,initialCounts[index]]));
    const totals = new Map<string, number>([["Trò chơi",machines.length]]);
    for (const item of candidates)
      totals.set(item.kind, (totals.get(item.kind) ?? 0) + 1);
    return totals;
  }, [candidates, catalog, kinds, initialCounts,machines]);
  const available = catalog ? candidates.length+machines.length : initialCounts.reduce((a,b) => a+b,0);
  const matches = useMemo(()=>filters.kind
    ? candidates.filter(item=>item.kind===filters.kind)
    : candidates,[candidates,filters.kind]);
  const total = catalog ? matches.length : available;
  const terms = new Set(filterSlug(filters.q).split("-").filter(Boolean));

  function updateFilters(next: CatalogFilters, saved = savedOnly) {
    pendingReturn.current=null;
    setFilters(next);
    setLimit(PAGE_SIZE);
    const url = new URL(window.location.href);
    writeCatalogFilters(url.searchParams, next);
    setSavedOnly(saved);
    if (saved) url.searchParams.set("saved", "1");
    else url.searchParams.delete("saved");
    if (url.href !== window.location.href)
      window.history.replaceState(
        { ...window.history.state, catalogLimit: PAGE_SIZE, catalogReturn:null },
        "",
        url,
      );
  }

  function changeFilter(
    key: Exclude<keyof CatalogFilters, "track">,
    value: string,
  ) {
    updateFilters({ ...filters, [key]: value });
  }

  function clearFilters() {
    updateFilters(emptyFilters, false);
    searchInput.current?.focus();
  }

  function toggleBookmark(url: string) {
    const next = bookmarkStore.toggle(url);
    setBookmarks(next);
    if (savedOnly && !next.includes(url)) {
      // The saved-only checkbox can be inside a collapsed mobile filter.
      const index = matches.findIndex(item => item.url === url);
      requestAnimationFrame(() => {
        const buttons = results.current?.querySelectorAll<HTMLButtonElement>(".catalog-bookmark");
        (buttons?.[index] ?? buttons?.[index-1] ?? clear.current ?? searchInput.current)?.focus();
      });
    }
  }

  const hasFilters = savedOnly || Object.values(filters).some(Boolean);
  const chips=[
    {label:q.trim(),drop:()=>changeFilter("q","")},
    {label:grade==="thpt"?"THPT":grade&&"Lớp "+grade,drop:()=>changeFilter("grade","")},
    {label:topic,drop:()=>changeFilter("topic","")},
    {label:filters.kind,drop:()=>changeFilter("kind","")},
    {label:track&&"HSG/ICPC",drop:()=>updateFilters({...filters,track:undefined})},
    {label:savedOnly&&"Đã đánh dấu",drop:()=>updateFilters(filters,false)}
  ].filter(chip=>chip.label);
  const recovery=needsBooks&&shelf&&!books.length?bookRecovery(q,grade):null;
  function moreDirect(button:HTMLButtonElement){
    const group=button.previousElementSibling;
    const firstNew=group?.childElementCount??0;
    setLimit(n=>n+PAGE_SIZE);
    requestAnimationFrame(()=>group?.querySelectorAll("a")[firstNew]?.focus());
  }

  return (
    <section className="catalog" aria-label="Danh mục học liệu">
      <form
        className="catalog-filter"
        inert={!ready}
        aria-busy={!ready}
        role="search"
        aria-label="Tìm học liệu"
        onSubmit={(event) => {
          event.preventDefault();
          (topResult.current?.querySelector<HTMLAnchorElement>("a") ?? results.current?.querySelector<HTMLAnchorElement>("h2 a") ?? clear.current)?.focus();
        }}
      >
        <label className="catalog-field catalog-field--search">
          <span className="catalog-search-input">
            <Icon name="search" />
            <input
              ref={searchInput}
              type="search"
              name="q"
              enterKeyHint="search"
              autoCapitalize="none"
              autoComplete="off"
              aria-label="Tìm học liệu"
              aria-keyshortcuts="/"
              aria-describedby="catalog-guidance"
              placeholder="Lớp, chương, trang hoặc thuật toán…"
              value={filters.q}
              onChange={(event) => changeFilter("q", event.target.value)}
            />
            <span id="catalog-guidance">Nhấn Enter để tới kết quả đầu tiên. Nhấn phím gạch chéo ngoài ô nhập để trở lại tìm kiếm.</span>
            <kbd aria-hidden="true">/</kbd>
          </span>
        </label>
        {!hasFilters && (
          <div
            className="catalog-suggestions"
            role="group"
            aria-label="Tìm nhanh"
          >
            {["Lớp 10 bài 16", "Tin 11 KHMT tr. 69", "Chạy Python", "Mô phỏng BFS", "Quy hoạch động"].map(
              (query) => (
                <button
                  key={query}
                  type="button"
                  onClick={() => {
                    changeFilter("q", query);
                    searchInput.current?.focus();
                  }}
                >
                  {query}
                </button>
              ),
            )}
          </div>
        )}
        <div
          className="catalog-kind-picker"
          role="group"
          aria-label="Loại học liệu"
        >
          {["" as const, ...kinds].map((kind) => (
            <button
              key={kind}
              type="button"
              data-kind={filterSlug(kind)}
              aria-pressed={kind === filters.kind}
              onClick={() => changeFilter("kind", kind)}
            >
              <Icon name={kind || "all"} />
              {kind || "Tất cả"}{" "}
              <span>{kind ? (counts.get(kind) ?? 0) : available}</span>
            </button>
          ))}
        </div>
        <button
          className="catalog-toggle"
          ref={toggle}
          type="button"
          aria-expanded={filtersOpen}
          aria-controls="catalog-options"
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          <Icon name="filter" />
          Bộ lọc
          {(filters.grade || filters.topic || filters.track || savedOnly) && (
            <b>
              {
                [filters.grade, filters.topic, filters.track, savedOnly].filter(
                  Boolean,
                ).length
              }
            </b>
          )}
        </button>
        <div
          id="catalog-options"
          className="catalog-options"
          data-open={filtersOpen}
          onKeyDown={event => {
            if (event.key !== "Escape" || event.defaultPrevented || event.nativeEvent.isComposing ||
                !filtersOpen || !toggle.current?.getClientRects().length) return;
            event.preventDefault();
            toggle.current.focus();
            setFiltersOpen(false);
          }}
        >
          <label className="catalog-field">
            <span>Khối lớp</span>
            <select
              disabled={!ready}
              name="grade"
              value={filters.grade}
              onChange={(event) => changeFilter("grade", event.target.value)}
            >
              <option value="">Tất cả các lớp</option>
              <option value="thpt">THPT · Lớp 10–12</option>
              {filters.grade &&
                filters.grade !== "thpt" &&
                !grades.includes(filters.grade) && (
                  <option value={filters.grade}>{filters.grade}</option>
                )}
              {grades.map((grade) => (
                <option key={grade} value={grade}>
                  Lớp {grade}
                </option>
              ))}
            </select>
          </label>
          <label className="catalog-field">
            <span>Chủ đề</span>
            <select
              disabled={!ready}
              name="topic"
              value={filters.topic}
              onChange={(event) => changeFilter("topic", event.target.value)}
            >
              <option value="">Tất cả chủ đề</option>
              {filters.topic && !topics?.includes(filters.topic) && (
                <option value={filters.topic}>{filters.topic}</option>
              )}
              {topicOptions}
            </select>
          </label>
          <label
            className="catalog-saved"
            data-active={Boolean(filters.track) || undefined}
          >
            <input
              type="checkbox"
              name="track"
              value={CONTEST_FILTER}
              disabled={!ready}
              checked={Boolean(filters.track)}
              onChange={(event) =>
                updateFilters({
                  ...filters,
                  track: event.target.checked ? CONTEST_FILTER : undefined,
                })
              }
            />
            Bồi dưỡng HSG/ICPC
          </label>
          <label className="catalog-saved" data-active={savedOnly || undefined}>
            <input
              type="checkbox"
              checked={savedOnly}
              onChange={(event) => {
                updateFilters(filters, event.target.checked);
              }}
            />
            Chỉ mục đã đánh dấu
          </label>
        </div>
        {chips.length>0&&<div className="catalog-chips" role="group" aria-label="Bộ lọc đang dùng">
          {chips.map(({label,drop},index)=><button type="button" key={index}
            aria-label={"Bỏ lọc "+label}
            onClick={event=>{
              const group=event.currentTarget.parentElement!;
              drop();
              requestAnimationFrame(()=>(
                group.querySelectorAll("button")[Math.min(index,chips.length-2)]??searchInput.current
              )?.focus({preventScroll:true}));
            }}>
            <span>{label}</span><b aria-hidden="true">×</b>
          </button>)}
        </div>}
      </form>

      <div className="catalog-content" ref={content} onClickCapture={event=>{
        const link=event.target instanceof Element?event.target.closest("a"):null;
        if(!link||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
        history.replaceState({...history.state,catalogLimit:limit,catalogOpen:filtersOpen,
          catalogReturn:{href:link.href,top:link.getBoundingClientRect().top,source:link.dataset.source}},"");
      }}>
        <div ref={topResult} className="catalog-direct">
          {needsBooks&&!shelf&&<p role="status">{failed?<button type="button" onClick={()=>reload(n=>n+1)}>Thử tải lại mục lục SGK</button>:"Đang tra mục lục SGK…"}</p>}
          {search?.hint&&matches.length>0&&<small role="status">{search.hint}</small>}
          {!scoped&&books.length>0&&<section aria-label="Kết quả trong SGK">
            <strong>Kết nối tri thức · {books.length} bài</strong>
            <div className="catalog-direct-list">
              {books.slice(0,limit).map(({title,url,subtitle,resources})=><a href={url} key={url}>
                <small>{subtitle}</small><b>{title} ↗</b>
                {resources.some(item=>savedURLs.has(item.url))&&<small>★ Có học liệu đã đánh dấu</small>}
              </a>)}
            </div>
            {books.length>limit&&<button type="button" onClick={e=>moreDirect(e.currentTarget)}>Xem thêm bài SGK</button>}
          </section>}
          {shortcuts.length>0&&<div className="catalog-direct-list">{shortcuts.slice(0,directLimit).map(([url,title,kind])=><a key={url} href={url}>
            <small>{kind==="Trò chơi"?"Đấu trường":"Mở công cụ"}</small><b>{title} ↗</b>
          </a>)}</div>}
          {shortcuts.length>directLimit&&<button type="button" onClick={e=>moreDirect(e.currentTarget)}>Xem thêm máy chơi ({shortcuts.length-directLimit})</button>}
        </div>
        <div className="catalog-results-bar">
          <p role="status" aria-atomic="true">
            <strong>{total+(showMachines?machines.length:0)}</strong> học liệu
          </p>
          {hasFilters && (
            <button
              type="button"
              ref={clear}
              className="catalog-clear"
              onClick={clearFilters}
            >
              Xóa bộ lọc
            </button>
          )}
          <div className="catalog-view" role="group" aria-label="Cách hiển thị">
            {[false, true].map((asList) => {
              const label = asList ? "Danh sách" : "Dạng lưới";
              return (
                <button
                  type="button"
                  key={label}
                  title={label}
                  aria-label={label}
                  aria-pressed={list === asList}
                  onClick={() => {
                    setList(asList);
                    window.history.replaceState(
                      { ...window.history.state, catalogList: asList },
                      "",
                    );
                  }}
                >
                  <Icon name={asList ? "list" : "all"} />
                </button>
              );
            })}
          </div>
        </div>

        {matches.length ? (
          <ul
            className="catalog-grid"
            aria-label="Kết quả tìm học liệu"
            ref={results}
            data-layout={list ? "list" : "grid"}
          >
            {matches.slice(0, limit).map((item) => {
              const bookmarked = savedURLs.has(item.url);
              const companions = filters.kind ? families.get(item.url)?.filter(other=>other.kind!==item.kind) : null;
              const reason=references.get(item.url)??search?.reasons.get(item.url);
              return (
                <li
                  key={item.url}
                  className="catalog-card"
                  data-kind={filterSlug(item.kind)}
                >
                  <div className="catalog-card-top">
                    <span className="catalog-kind">
                      <CatalogSketch item={item} fallback={<Icon name={item.kind} />} />
                      {item.kind}
                    </span>
                    <button
                      type="button"
                      className="catalog-bookmark"
                      aria-label={`Đánh dấu ${item.title}`}
                      aria-pressed={bookmarked}
                      title={bookmarked ? "Bỏ đánh dấu" : "Đánh dấu"}
                      onClick={() => toggleBookmark(item.url)}
                    >
                      <span aria-hidden="true">{bookmarked ? "★" : "☆"}</span>
                    </button>
                  </div>
                  {reason&&<small className="catalog-reason">{reason}</small>}
                  <h2>
                    <a href={item.url}>{highlighted(item.title, terms)}</a>
                  </h2>
                  <p className="catalog-summary">
                    {highlighted(item.summary, terms)}
                  </p>
                  <div className="catalog-meta">
                    {item.grades.length > 0 && (
                      <span>Lớp {item.grades.join(", ")}</span>
                    )}
                    {item.topic && <span>{item.topic}</span>}
                    <i aria-hidden="true">↗</i>
                  </div>
                  {!!companions?.length && <div className="catalog-companions">
                    <span>Cùng bài</span>
                    {companions.map(other=><a key={other.url} data-source={item.url} data-kind={filterSlug(other.kind)}
                      href={other.url} title={other.title} aria-label={other.kind+" · "+other.title}>
                      {companions.some(peer=>peer!==other && peer.kind===other.kind)
                        ? other.kind+" · "+other.title : other.kind}
                    </a>)}
                  </div>}
                </li>
              );
            })}
          </ul>
        ) : shortcuts.length||(!scoped&&books.length)||needsBooks&&!shelf&&!failed ? null : (
          <div className="catalog-empty">
            <h2>
              {recovery?"Chưa tìm thấy bài khớp trong SGK":savedOnly
                ? "Không có học liệu đã đánh dấu trong kết quả"
                : "Không tìm thấy học liệu"}
            </h2>
            <p>
              {recovery?<a href={recovery.href}>{recovery.label} →</a>:savedOnly && !items.some((item) => savedURLs.has(item.url))
                ? "Bấm ngôi sao trên một thẻ học liệu để lưu lại."
                : "Thử từ khóa khác hoặc xóa bộ lọc để xem thêm học liệu."}
            </p>
          </div>
        )}
        {limit < total && (
          <button
            className="catalog-more"
            type="button"
            onClick={() => {
              const nextLimit = limit + PAGE_SIZE;
              setLimit(nextLimit);
              window.history.replaceState(
                { ...window.history.state, catalogLimit: nextLimit },
                "",
              );
              requestAnimationFrame(() =>
                results.current
                  ?.querySelectorAll<HTMLAnchorElement>("h2 a")
                  [limit]?.focus(),
              );
            }}
          >
            Xem thêm học liệu <span aria-hidden="true">↓</span>
          </button>
        )}
      </div>
    </section>
  );
}
