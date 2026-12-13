import { memo, useEffect, useMemo, useRef, useState } from "react";
import { bookmarkStore, subscribeBookmarks } from "../../lib/bookmarks";
import { defaults, pairs, simulate } from "../../lib/lab";
import { isSimulationSlug, type SimulationSlug } from "../../lib/activity";
import { filterSlug } from "../../lib/catalogFilters";
import LivePreview from "./LivePreview";
import Scene from "./Scene";
import "./lab.css";

type Card = {
  slug: string;
  title: string;
  summary: string;
  grades: number[];
  keywords: string[];
  url: string;
  topic: string;
  advanced: boolean;
};
function Preview({ slug }: { slug: SimulationSlug }) {
  const node = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const run = useMemo(
    () => simulate(pairs[slug][slug === "tim-kiem" ? 1 : 0], defaults),
    [slug],
  );
  useEffect(() => {
    if (document.documentElement.hasAttribute("data-lite")) {
      setIndex(Math.floor(run.frames.length * 0.4));
      return;
    }
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let visible = false;
    const update = () => {
      clearInterval(timer);
      if (visible && !document.hidden && !motion.matches)
        timer = window.setInterval(
          () => setIndex((n) => (n + 1) % run.frames.length),
          850,
        );
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    observer.observe(node.current!);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
      clearInterval(timer);
    };
  }, [run.frames.length]);
  return (
    <div aria-hidden="true" ref={node} className="lab-preview">
      <Scene run={run} index={index} />
    </div>
  );
}
const level = (x: Card) =>
  x.advanced ? "Nâng cao" : x.slug === "tim-kiem" ? "Trung cấp" : "Cơ bản";

const GalleryCard = memo(function GalleryCard({
  x,
  list,
  saved,
  mark,
}: {
  x: Card;
  list: boolean;
  saved: boolean;
  mark: (urls: string[]) => void;
}) {
  return (
    <article>
      <a href={x.url}>
        {!list && isSimulationSlug(x.slug) && <Preview slug={x.slug} />}
        {!list && x.advanced && <LivePreview slug={x.slug} />}
        <div>
          <small>
            {x.advanced
              ? `${x.topic} · THPT`
              : `Lớp ${x.grades.join(", ")} · ${level(x)}`}
          </small>
          <h2>{x.title} ↗</h2>
          <p>{x.summary}</p>
        </div>
      </a>
      <button
        aria-pressed={saved}
        aria-label={"Đánh dấu " + x.title}
        onClick={() => mark(bookmarkStore.toggle(x.url))}
      >
        {saved ? "★" : "☆"}
      </button>
    </article>
  );
});

export default function Gallery({ items }: { items: Card[] }) {
  const [list, setList] = useState(false);
  const [filters, set] = useState({
    q: "",
    grade: "",
    level: "",
    topic: "",
    saved: "",
  });
  const [saved, mark] = useState<string[]>([]);
  const [recent, update] = useState<Record<string, number>>({});
  useEffect(() => {
    const read = () => {
      const p = new URLSearchParams(location.search);
      set({
        q: p.get("q") || "",
        grade: p.get("grade") || "",
        level: p.get("level") || "",
        topic: p.get("topic") || "",
        saved: p.get("saved") || "",
      });
      try {
        update(
          Object.fromEntries(
            items.map((x) => [
              x.slug,
              Number(localStorage.getItem("recent:" + x.slug)),
            ]),
          ),
        );
      } catch {}
    };
    read();
    window.addEventListener("popstate", read);
    const restore = (event: PageTransitionEvent) => {
      if (event.persisted) read();
    };
    window.addEventListener("pageshow", restore);
    const off = subscribeBookmarks(mark);
    return () => {
      off();
      window.removeEventListener("popstate", read);
      window.removeEventListener("pageshow", restore);
    };
  }, [items]);
  function change(patch: Partial<typeof filters>) {
    const next = { ...filters, ...patch };
    set(next);
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(next))
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    history.replaceState(null, "", url);
  }
  const terms = useMemo(
    () =>
      items.map((x) =>
        filterSlug([x.title, x.summary, ...x.keywords].join(" ")),
      ),
    [items],
  );
  const words = filterSlug(filters.q).split("-");
  const matches = items.filter(
    (x, i) =>
      (!filters.saved || saved.includes(x.url)) &&
      (!filters.grade || x.grades.includes(+filters.grade)) &&
      (!filters.topic ||
        x.slug === filters.topic ||
        x.topic === filters.topic) &&
      (!filters.level || filters.level === level(x)) &&
      words.every((word) => terms[i].includes(word)),
  );
  const historyItems = matches
    .filter((x) => recent[x.slug])
    .sort((a, b) => recent[b.slug] - recent[a.slug]);
  return (
    <section className="lab">
      <div className="lab-row">
        <input
          type="search"
          className="lab-wide"
          placeholder="Tìm thuật toán, cấu trúc dữ liệu…"
          aria-label="Tìm mô phỏng"
          value={filters.q}
          onChange={(e) => change({ q: e.target.value })}
        />
        <select
          aria-label="Chuyên đề"
          value={filters.topic}
          onChange={(e) => change({ topic: e.target.value })}
        >
          <option value="">Mọi chuyên đề</option>
          {[
            ...new Set(items.filter((x) => x.advanced).map((x) => x.topic)),
          ].map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
          {items
            .filter((x) => !x.advanced)
            .map((x) => (
              <option key={x.slug} value={x.slug}>
                {x.title}
              </option>
            ))}
        </select>
        <select
          aria-label="Lớp"
          value={filters.grade}
          onChange={(e) => change({ grade: e.target.value })}
        >
          <option value="">Mọi lớp</option>
          {[...new Set(items.flatMap((x) => x.grades))]
            .sort((a, b) => a - b)
            .map((g) => (
              <option key={g} value={g}>
                Lớp {g}
              </option>
            ))}
        </select>
        <select
          aria-label="Độ khó"
          value={filters.level}
          onChange={(e) => change({ level: e.target.value })}
        >
          <option value="">Mọi độ khó</option>
          <option>Cơ bản</option>
          <option>Trung cấp</option>
          <option>Nâng cao</option>
        </select>
        <button
          aria-pressed={!!filters.saved}
          onClick={() => change({ saved: filters.saved ? "" : "1" })}
        >
          ★ Đã lưu
        </button>
        {Object.values(filters).some(Boolean) && (
          <button
            onClick={() =>
              change({ q: "", grade: "", level: "", topic: "", saved: "" })
            }
          >
            Xóa lọc
          </button>
        )}
      </div>
      {!!historyItems.length && (
        <div className="lab-row">
          <b>Gần đây</b>
          {historyItems.slice(0, 5).map((x) => (
            <a key={x.slug} href={x.url}>
              {x.title}
            </a>
          ))}
        </div>
      )}
      {!!matches.length && (
        <div className="lab-row lab-count">
          <small role="status">{matches.length} mô phỏng</small>
          <button aria-pressed={list} onClick={() => setList(!list)}>
            {list ? "▦ Dạng lưới" : "☰ Danh sách"}
          </button>
        </div>
      )}
      {!matches.length && (
        <p role="status">
          Chưa có mô phỏng phù hợp. Hãy thử từ khóa khác hoặc xóa bộ lọc.
        </p>
      )}
      <div className={list ? "lab-gallery compact" : "lab-gallery"}>
        {matches.map((x) => (
          <GalleryCard
            key={x.slug}
            x={x}
            list={list}
            saved={saved.includes(x.url)}
            mark={mark}
          />
        ))}
      </div>
    </section>
  );
}
