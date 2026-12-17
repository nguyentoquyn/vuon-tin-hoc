import {inlineLesson} from "./inlineLesson";
import { addReview } from "./lessonReview";

const article = document.querySelector('.prose[data-kind="bai-hoc"]');
const station = document.getElementById("thuc-hanh-cung-bip");
const review = document.getElementById("lesson-review");
const practice = Array.from(article?.querySelectorAll(":scope > h2") ?? [])
  .find(h => /luyện tập|tự kiểm tra|tự luyện|bài tập|thực hành/i.test(h.textContent ?? ""));

if (station && practice) practice.before(station);
if (article && review) addReview(article, review);
if(article instanceof HTMLElement)inlineLesson(article);

if (station) {
  const board = station.querySelector<HTMLElement>("#play-board")!;
  const close = board.querySelector("button")!;
  const status = board.querySelector<HTMLElement>("[role=status]")!;
  const full = board.querySelector<HTMLAnchorElement>("[data-full]")!;
  const links = [...station.querySelectorAll<HTMLAnchorElement>("[data-launch]")];
  const actions = station.querySelector(".stop-actions")!;
  let frame: HTMLIFrameElement | undefined;
  let active: HTMLAnchorElement | undefined;
  let observer: ResizeObserver | undefined;
  let select: HTMLSelectElement | undefined;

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

  function collapse() {
    board.hidden = true;
    links.forEach(a => a.setAttribute("aria-expanded","false"));
    (active?.hidden ? rounds[0] : active)?.focus();
  }
  close.onclick = collapse;
  const resume = document.createElement("button");
  resume.textContent = "Đọc tiếp ↓";
  resume.onclick = () => {
    const next = station.nextElementSibling as HTMLElement | null;
    collapse();
    if (next) {
      next.tabIndex = -1;
      next.focus({preventScroll:true});
      next.scrollIntoView();
    }
  };
  if (rounds.length) rounds[0].dataset.original = rounds[0].href;

  function launch(link: HTMLAnchorElement) {
    if (link === active && !board.hidden) return collapse();
    board.hidden = false;
    const trigger = link.hidden ? rounds[0] : link;
    links.forEach(a => a.setAttribute("aria-expanded",String(a === trigger)));
    if (link !== active || !frame) {
      observer?.disconnect();
      frame?.remove();
      active = link;
      full.href = link.href;
      status.textContent = "Đang mở " + (link.dataset.launch === "game" ? "bàn chơi…" : "mô phỏng…");
      const player = document.createElement("iframe");
      frame = player;
      player.title = trigger === rounds[0] ? station!.querySelector("strong")!.textContent! : link.textContent!;
      player.onload = () => {
        if (player !== frame) return;
        const doc = player.contentDocument;
        const root = doc?.querySelector<HTMLElement>(".game-shell, #main, astro-island");
        if (!doc || !root || !doc.querySelector(".game-document, .lab-heading")) {
          player.remove();
          frame = undefined;
          status.textContent = "Chưa tải được hoạt động. Kiểm tra kết nối rồi thu gọn và mở lại.";
          return;
        }
        status.textContent = "";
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
        observer = new ResizeObserver(() => {
          if (!board.hidden && doc.body.offsetHeight) player.style.height = Math.ceil(doc.body.offsetHeight + 2) + "px";
        });
        observer.observe(doc.body);
      };
      player.src = link.href;
      board.append(player,resume);
    }
    close.focus({preventScroll:true});
    board.scrollIntoView({block:"start"});
  }
  for (const a of [...links,...document.querySelectorAll<HTMLAnchorElement>("[data-practice]")]) {
    const link = links.find(l => l.href === a.href);
    if (!link) continue;
    a.onclick = e => {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      const target = link === rounds[0] && select ? rounds[select.selectedIndex] : link;
      if (a.hasAttribute("data-practice") && active === target && !board.hidden) {
        close.focus();
        board.scrollIntoView();
      } else launch(target);
    };
  }
}
