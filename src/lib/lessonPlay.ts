import {inlineLesson} from "./inlineLesson";
import { addReview } from "./lessonReview";

const article = document.querySelector('.prose[data-kind="bai-hoc"]');
const station = document.getElementById("thuc-hanh-cung-bip");
const review = document.getElementById("lesson-review");
const sections = Array.from(article?.querySelectorAll(":scope > h2") ?? []);
// Prefer the boundary after the worked example, before the answer section.
const practice = sections.find((h,i) => i>0 && /^(?:dừng lại|luyện tập|tự kiểm tra|tự luyện|bài tập|thực hành|nhiệm vụ luyện tập|tiếp tục luyện tập)/i.test(h.textContent?.trim() ?? ""));

if (station && practice) practice.before(station);
if (article && review) addReview(article, review);
if(article instanceof HTMLElement)inlineLesson(article);

if (station) {
  const board = station.querySelector<HTMLElement>("#play-board")!;
  const close = board.querySelector("button")!;
  const status = board.querySelector<HTMLElement>("[role=status]")!;
  const retry = board.querySelector<HTMLButtonElement>("[data-retry]")!;
  const full = board.querySelector<HTMLAnchorElement>("[data-full]")!;
  const links = [...station.querySelectorAll<HTMLAnchorElement>("[data-launch]")];
  const actions = station.querySelector(".stop-actions")!;
  let frame: HTMLIFrameElement | undefined;
  let active: HTMLAnchorElement | undefined;
  let observer: ResizeObserver | undefined;
  let select: HTMLSelectElement | undefined;
  let returnPoint: { element:HTMLElement; top:number } | undefined;
  let timeout: number | undefined;

  // Keep long exercise sets compact while preserving standalone links without JS.
  const rounds = links.filter(a => a.dataset.launch === "game");
  if (rounds.length > 1) {
    select = document.createElement("select");
    select.setAttribute("aria-label","Chọn nhiệm vụ");
    rounds.forEach((a,i) => {
      select!.add(new Option((i+1) + ". " + (i ? a.textContent : station.querySelector("strong")!.textContent),String(i)));
      a.hidden = i > 0;
    });
    actions.prepend(select);
    select.onchange = () => {
      station.querySelector("strong")!.textContent = select!.selectedOptions[0].text.replace(/^\d+\. /,"");
      station.querySelector(".stop-intro span")!.textContent = rounds[select!.selectedIndex].dataset.instructions!;
      rounds[0].href = rounds[select!.selectedIndex].getAttribute("data-original") ?? rounds[select!.selectedIndex].href;
      if (!board.hidden) launch(rounds[select!.selectedIndex]);
    };
  }

  function collapse(restore=true) {
    board.hidden = true;
    links.forEach(a => a.setAttribute("aria-expanded","false"));
    const point=returnPoint;
    returnPoint=undefined;
    if (!restore || !point) return;
    point.element.focus({preventScroll:true});
    window.scrollBy({top:point.element.getBoundingClientRect().top-point.top,behavior:"instant"});
  }
  close.onclick = () => collapse();
  retry.onclick = () => { if(active) launch(active) };
  station.querySelector<HTMLButtonElement>("[data-recall]")!.onclick=()=>{
    if (!review || review.hidden) return;
    collapse(false);
    review.scrollIntoView({block:"start"});
    review.querySelector("strong")?.focus({preventScroll:true});
  };
  const resume = document.createElement("button");
  resume.textContent = "Đọc tiếp ↓";
  resume.onclick = () => {
    const next = station.nextElementSibling as HTMLElement | null;
    collapse(false);
    if (next) {
      next.tabIndex = -1;
      next.focus({preventScroll:true});
      next.scrollIntoView();
    }
  };
  if (rounds.length) rounds[0].dataset.original = rounds[0].href;

  function launch(link: HTMLAnchorElement, source?:HTMLAnchorElement) {
    if (link === active && !board.hidden && frame) return collapse();
    if (board.hidden) {
      const element=source??(link.hidden?rounds[0]:link);
      returnPoint={element,top:element.getBoundingClientRect().top};
    }
    board.hidden = false;
    const trigger = link.hidden ? rounds[0] : link;
    links.forEach(a => a.setAttribute("aria-expanded",String(a === trigger)));
    if (link !== active || !frame) {
      clearTimeout(timeout);
      observer?.disconnect();
      frame?.remove();
      resume.remove();
      retry.hidden=true;
      board.dataset.loading="";
      active = link;
      full.href = link.href;
      status.textContent = "Đang mở " + (link.dataset.launch === "game" ? "bàn chơi…" : "mô phỏng…");
      const player = document.createElement("iframe");
      frame = player;
      player.title = trigger === rounds[0] ? station!.querySelector("strong")!.textContent! : link.textContent!;
      const failed = () => {
        if (player !== frame) return;
        clearTimeout(timeout);
        observer?.disconnect();
        player.remove();
        frame=undefined;
        delete board.dataset.loading;
        status.textContent=navigator.onLine
          ? "Chưa mở được hoạt động. Bạn có thể thử lại hoặc đọc tiếp."
          : "Hoạt động chưa có trên máy. Kết nối lại để mở hoặc đọc tiếp.";
        retry.hidden=false;
        board.append(resume);
      };
      timeout=window.setTimeout(failed,25000);
      player.onerror=failed;
      player.onload = () => {
        if (player !== frame) return;
        const doc = player.contentDocument;
        const root = doc?.querySelector<HTMLElement>(".game-shell, #main, astro-island");
        if (!doc || !root || !doc.querySelector(".game-document, .lab-heading")) {
          return failed();
        }
        // Cached HTML can load even when the interactive module is missing.
        const ready=()=>{
          if(player!==frame||player.contentDocument!==doc)return;
          clearTimeout(timeout);
          delete board.dataset.loading;
          status.textContent="";
          board.append(resume);
        };
        const island=doc.querySelector('astro-island[client="load"][ssr]');
        if(island)island.addEventListener("astro:hydrate",ready,{once:true});
        else ready();
        const compact = doc.createElement("style");
        compact.textContent = `
          .sitehead,.skip,.footer,.crumb,.lab-heading,.home-section,.game-skip,.game-topbar,
          .game-footer,.ct-bar,.ct-study { display:none!important }
          html,body,.game-shell,#game-main,#main {min-height:0!important;height:auto!important;margin:0!important}
          #main,.game-shell {width:100%!important;padding:6px!important;max-width:none!important}
          #game-main {padding:0!important}
        `;
        doc.head.append(compact);
        doc.addEventListener("click", e => {
          const a = (e.target as Element)?.closest<HTMLAnchorElement>("a[href]");
          if (!a || a.getAttribute("href")?.startsWith("#") || a.download) return;
          const dest = new URL(a.href);
          if (dest.pathname === "/game/arcade/" && dest.searchParams.get("may") === new URL(link.href).searchParams.get("may") && dest.searchParams.has("may")) {
            full.href = a.href;
            return;
          }
          a.target = "_blank";
          a.rel = "noopener";
        },true);
        observer?.disconnect();
        observer = new ResizeObserver(() => {
          if (!board.hidden && doc.body.offsetHeight) player.style.height = Math.ceil(doc.body.offsetHeight + 2) + "px";
        });
        observer.observe(doc.body);
      };
      player.src = link.href;
      board.append(player);
    }
    close.focus({preventScroll:true});
    const rect=board.getBoundingClientRect();
    if(rect.top<96||rect.top>window.innerHeight*.48)board.scrollIntoView({block:"start",behavior:"instant"});
  }
  for (const a of [...links,...document.querySelectorAll<HTMLAnchorElement>("[data-practice]")]) {
    const link = links.find(l => l.href === a.href);
    if (!link) continue;
    a.onclick = e => {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      const selection=document.getSelection();
      if(e.detail && selection && !selection.isCollapsed && selection.containsNode(a,true))return;
      const target = link === rounds[0] && select ? rounds[select.selectedIndex] : link;
      if (a.hasAttribute("data-practice") && active === target && frame && !board.hidden) {
        close.focus({preventScroll:true});
        board.scrollIntoView();
      } else launch(target,a);
    };
  }
}
