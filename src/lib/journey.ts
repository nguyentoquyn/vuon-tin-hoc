import {
  dayIndex,
  parseReview,
  scheduleReview,
  reviewLabel,
  reviewQueue,
} from "./lessonSchedule";
import goals from "../data/goals.json";
import { badgeState } from "./badges";
const root = document.querySelector<HTMLElement>(".journey");
if (root) init(root);
function init(root: HTMLElement) {
  const slug = root.dataset.lesson;
  const query = new URLSearchParams(location.search).get("lo-trinh");
  const memory = new Map<string, string>();
  let blocked = false;
  function get(key: string) {
    if (memory.has(key)) return memory.get(key);
    try {
      return localStorage.getItem("vt-path:" + key);
    } catch {
      return null;
    }
  }
  function save(key: string, value: string) {
    memory.set(key, value);
    try {
      if (value) localStorage.setItem("vt-path:" + key, value);
      else localStorage.removeItem("vt-path:" + key);
    } catch {
      blocked = true;
    }
  }
  const find = <T extends HTMLElement = HTMLElement>(selector: string) =>
    root.querySelector<T>(selector)!;
  const state = (s: string) => get("lesson:" + s);
  const review = (s: string) => parseReview(get("schedule:" + s));
  const map = root.querySelector<HTMLElement>(".study-map");
  const names = JSON.parse(map?.dataset.names || "{}") as Record<string,string>;
  if (map) {
    const select = map.querySelector("select")!;
    select.onchange = () => {
      save("goal",select.value);
      render();
    };
  }
  const route = (id: string) => "/chuong-trinh/?lo-trinh=" + id + "#lo-trinh";
  const url = (s: string, id: string) => "/bai-hoc/" + s + "/?lo-trinh=" + id;
  const active = goals.find(
    (g) =>
      g.id === (query || get("goal")) && (!slug || g.lessons.includes(slug)),
  );
  if (slug && active) save("goal", active.id);
  if (root.dataset.view === "goals") {
    if (location.hash === "#lo-trinh" || query)
      find<HTMLDetailsElement>("#lo-trinh").open = true;
    if (active)
      find<HTMLDetailsElement>('[data-goal="' + active.id + '"]').open = true;
  }
  if (slug) {
    const done = find<HTMLButtonElement>("[data-done]"),
      later = find<HTMLButtonElement>("[data-later]");
    done.hidden = later.hidden = false;
    const mark = (s: string) => {
      const newlyDone = s === "done" && state(slug) !== "done";
      if (s === "done") {
        try { localStorage.setItem("vt-garden-lesson", String(dayIndex(new Date()))); }
        catch { blocked = true; }
      }
      save("lesson:" + slug, s);
      save(
        "title:" + slug,
        s ? document.querySelector("h1")?.textContent?.trim() || slug : "",
      );
      save(
        "schedule:" + slug,
        s === "done"
          ? JSON.stringify(scheduleReview(review(slug), dayIndex(new Date())))
          : "",
      );
      render();
      const badge = root.querySelector<HTMLElement>("[data-badge]");
      if (newlyDone && badge && !blocked) {
        const {count, title, rank} = badgeState(Number(badge.dataset.badge), id => state(id) === "done");
        if ([1,3,6].includes(count)) {
          badge.querySelector("span")!.textContent = `Bíp chúc mừng! Bạn vừa đạt huy hiệu ${title} hạng ${rank}. Xem bộ sưu tập →`;
          badge.dataset.earned = "";
        }
      }
    };
    find<HTMLButtonElement>("[data-recalled]").onclick = () => {
      mark("done");
      done.focus({ preventScroll: true });
    };
    done.onclick = () => mark(state(slug) === "done" ? "" : "done");
    later.onclick = () => mark(state(slug) === "later" ? "" : "later");
    window.addEventListener("vt-review", (e) =>
      mark((e as CustomEvent).detail.missed ? "later" : "done"),
    );
    window.addEventListener("vt-practice", (e) => {
      const kind = (e as CustomEvent).detail.kind;
      if (kind === "game" || kind === "simulation") {
        save(kind + ":" + slug, "1");
        render();
      }
    });
  }
  function render() {
    const today = dayIndex(new Date());
    const chosen = goals.find((g) => g.id === get("goal"));
    if(map && !chosen){
      const home=find<HTMLAnchorElement>(".j-home");
      home.href="/chuong-trinh/#lo-trinh";
      find("[data-resume]").textContent="Chọn lộ trình học";
      find("[data-caption]").textContent="Từ Python cơ bản đến HSG và ICPC";
      map.hidden=true;
    }
    for (const g of goals) {
      const pending = g.lessons.filter((s) => state(s) !== "done");
      const due = reviewQueue(g.lessons.map(id=>({slug:id,state:state(id)||"",review:review(id)})),today);
      const next = due[0]?.slug ?? pending[0];
      const count = g.lessons.length - pending.length;
      const label = count + "/" + g.lessons.length;
      const panel = find<HTMLDetailsElement>('[data-goal="' + g.id + '"]');
      if (root.dataset.view === "home" && chosen === g) {
        find("[data-resume]").textContent =
          (due.length ? "Ôn lại · " : !next ? "Đã hoàn thành · " : count ? "Tiếp tục · " : "Bắt đầu · ") + g.title;
        find("[data-caption]").textContent =
          label +
          " bài đã hiểu" +
          (next && state(next) === "later" ? " · Ôn lại bài còn vướng" : "");
        find<HTMLAnchorElement>(".j-home").href = next
          ? url(next, g.id)
          : route(g.id);
        if (map) {
          map.hidden = false;
          map.querySelector("select")!.value = g.id;
          map.querySelector("p")!.textContent = g.description;
          const list = map.querySelector("ol")!;
          const selected = list.querySelector<HTMLButtonElement>("button:focus")?.value;
          list.replaceChildren();
          function show(id:string) {
            const explanation = state(id)==="later" ? "Ôn lại phần còn vướng" :
              due.some(item=>item.slug===id) ? "Đã đến lịch ôn" :
              state(id)==="done" ? "Đã hiểu · Xem lại" : id===next ? "Chặng tiếp theo" : "Khám phá bài học";
            const destination = map!.querySelector<HTMLAnchorElement>(".destination a")!;
            map!.querySelector(".destination small")!.textContent = explanation;
            destination.textContent = names[id] + " →";
            destination.href = url(id,g.id);
            for (const button of list.querySelectorAll("button"))
              button.setAttribute("aria-pressed",String(button.value===id));
          }
          g.lessons.forEach((id,i)=>{
            const button = document.createElement("button");
            const item = document.createElement("li");
            const revisit = due.some(row=>row.slug===id);
            const done = state(id)==="done";
            button.type = "button";
            button.value = id;
            button.textContent = (revisit ? "↺ " : done ? "✓ " : "") + (i+1);
            button.dataset.kind = revisit ? "review" : done ? "done" : "new";
            button.title = names[id];
            button.setAttribute("aria-label",button.textContent + " " + names[id] + (revisit ? " cần ôn" : done ? " đã hiểu" : ""));
            button.onclick = ()=>show(id);
            item.append(button);
            list.append(item);
          });
          show(selected && g.lessons.includes(selected) ? selected : next ?? g.lessons[0]);
          if (selected) list.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({preventScroll:true});
        }
      }
      if (!panel) continue;
      if (slug) {
        if (g === active) {
          find("[data-default]").hidden = true;
          panel.hidden = false;
          const link = find<HTMLAnchorElement>("[data-route]");
          link.href = route(g.id);
          link.textContent =
            "⚑ " +
            g.title +
            " · Bài " +
            (g.lessons.indexOf(slug) + 1) +
            "/" +
            g.lessons.length +
            " · Đã hiểu " +
            count;
          const entry =
            document.querySelector<HTMLAnchorElement>("[data-path-head]");
          if (entry) {
            entry.href = link.href;
            entry.textContent = link.textContent;
            entry.hidden = false;
          }
        }
      } else {
        panel.querySelector("progress")!.value = count;
        panel.querySelector("[data-count]")!.textContent = label;
        const button =
          panel.querySelector<HTMLAnchorElement>("[data-continue]")!;
        button.href = url(next || g.lessons[0], g.id);
        button.textContent = !next
          ? "Ôn từ đầu ↺"
          : state(next) === "later"
            ? "Ôn bài còn vướng →"
            : count
              ? "Tiếp tục →"
              : "Bắt đầu →";
        for (const step of panel.querySelectorAll<HTMLElement>("[data-step]")) {
          const id = step.dataset.step!,
            s = state(id),
            schedule = review(id);
          step.dataset.state = s || "";
          step.querySelector("small")!.textContent =
            s === "done"
              ? "✓ Đã hiểu" +
                (schedule ? " · " + reviewLabel(schedule.due, today) : "")
              : s === "later"
                ? "↺ Cần ôn lại"
                : next === id
                  ? "Bước tiếp theo"
                  : "";
        }
      }
    }
    if (!slug) {
      const queue = find<HTMLDetailsElement>("[data-queue]");
      const list = queue.querySelector("ol")!;
      list.replaceChildren();
      let keys: string[] = [];
      try {
        keys = Object.keys(localStorage);
      } catch {
        blocked = true;
      }
      const records = keys.flatMap((key) => {
        const id = key.match(/^vt-path:lesson:([a-z0-9-]+)$/)?.[1];
        if (!id) return [];
        return [{ slug: id, state: state(id) || "", review: review(id) }];
      });
      const learned = records.filter((r) => r.state === "done");
      const due = reviewQueue(records, today);
      const dashboard = find("[data-dashboard]");
      dashboard.hidden = !learned.length && !due.length && !blocked;
      find("[data-summary]").textContent = blocked
        ? "Chưa thể lưu tiến độ"
        : learned.length +
          " bài đã hiểu" +
          (due.length ? " · " + due.length + " bài cần ôn" : "");
      const upcoming = Math.min(
        ...learned
          .map((r) => r.review?.due ?? Infinity)
          .filter((day) => day > today),
      );
      find("[data-plan]").textContent = blocked
        ? "Trình duyệt không cho dùng bộ nhớ cục bộ."
        : due.length
          ? "Ưu tiên bài còn vướng, sau đó ôn các bài đến hẹn."
          : isFinite(upcoming)
            ? reviewLabel(upcoming, today) +
              " · Tiến độ chỉ lưu trên trình duyệt này."
            : "Tiến độ chỉ lưu trên trình duyệt này.";
      const now = find<HTMLAnchorElement>("[data-now]");
      now.hidden = !due.length;
      for (const { slug: id, due: date } of due) {
        const li = document.createElement("li"),
          a = document.createElement("a");
        a.href = "/bai-hoc/" + id + "/";
        a.textContent = get("title:" + id) || id;
        const details = document.createElement("small");
        details.textContent = date
          ? reviewLabel(date, today)
          : "Còn vướng · Xem lại ví dụ";
        a.append(details);
        li.append(a);
        list.append(li);
        if (id === due[0].slug) now.href = a.href;
      }
      queue.hidden = !list.childElementCount;
      queue.querySelector("summary")!.textContent =
        "↺ Cần ôn lại · " + list.childElementCount + " bài";
      return;
    }
    const status = state(slug);
    const plan = status === "done" ? review(slug) : null;
    find("[data-recalled]").hidden = !plan || plan.due > today;
    find("[data-done]").setAttribute("aria-pressed", String(status === "done"));
    find("[data-garden]").hidden = status !== "done";
    const badge = root.querySelector<HTMLElement>("[data-badge]");
    if (badge) {
      delete badge.dataset.earned;
      const {title, rank, count, hint} = badgeState(Number(badge.dataset.badge), id => state(id) === "done");
      badge.hidden = false;
      badge.querySelector("span")!.textContent = [title, rank, count + "/6 bài", hint].filter(Boolean).join(" · ") + " →";
    }
    find("[data-later]").setAttribute(
      "aria-pressed",
      String(status === "later"),
    );
    find("[data-done]").textContent =
      status === "done" ? "✓ Đã hiểu · Bỏ dấu" : "Đánh dấu đã hiểu";
    find("[data-later]").textContent =
      status === "later" ? "Bỏ nhắc ôn" : "Để ôn lại";
    const opened = [
      get("game:" + slug) && "Game",
      get("simulation:" + slug) && "mô phỏng",
    ].filter(Boolean);
    find("[data-status]").textContent =
      (status === "later"
        ? "Hãy xem lại ví dụ rồi thử sức lần nữa."
        : status === "done"
          ? "Bạn đã hoàn thành bài này." +
            (plan
              ? " " +
                reviewLabel(plan.due, today) +
                (plan.due <= today
                  ? ". Hãy thử giải thích lại trước khi xem đáp án."
                  : ".")
              : "")
          : "Bạn đã có thể tự giải thích lại bài này chưa?") +
      (opened.length ? " Đã mở " + opened.join(" và ") + "." : "") +
      (blocked ? " Trình duyệt không cho lưu tiến độ." : "");
    find("[data-review]").hidden = !document.querySelector(
      "#lesson-review:not([hidden])",
    );
  }
  render();
  addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    if (!blocked) memory.clear();
    render();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) render();
  });
  addEventListener("storage", (event) => {
    if (event.key && !event.key.startsWith("vt-path:")) return;
    if (!blocked) memory.clear();
    render();
  });
}
