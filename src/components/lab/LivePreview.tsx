import { memo, useEffect, useRef, useState } from "react";

type TraceModule = typeof import("./PreviewTrace");
let traceModule: Promise<TraceModule> | undefined;

// All 175 cards share one observer. Only visible cards install hover, visibility
// and motion listeners or load the advanced algorithm engine.
const watchers = new Map<Element, (entry: IntersectionObserverEntry) => void>();
let observer: IntersectionObserver | undefined;
function observe(
  node: Element,
  report: (entry: IntersectionObserverEntry) => void,
) {
  observer ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => watchers.get(entry.target)?.(entry)),
    { threshold: [0, 0.45] },
  );
  watchers.set(node, report);
  observer.observe(node);
  return () => {
    observer?.unobserve(node);
    watchers.delete(node);
    if (!watchers.size) {
      observer?.disconnect();
      observer = undefined;
    }
  };
}

export default memo(function LivePreview({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visibility, setVisibility] = useState<"off" | "edge" | "in">("off");
  const [playing, play] = useState(false);
  const [trace, setTrace] = useState<TraceModule>();
  const [unavailable, setUnavailable] = useState(false);
  const inView = visibility !== "off";
  useEffect(
    () => {
      const lite = document.documentElement.hasAttribute("data-lite");
      let pending: number | undefined;
      const stop = observe(ref.current!, (entry) => {
        // Don't build an entire algorithm trace for each card during a fling.
        // Keep the illustrated cover once the user settles on a card.
        if (lite) {
          clearTimeout(pending);
          if (entry.isIntersecting) {
            pending = window.setTimeout(() => setVisibility("edge"), 130);
          } else setVisibility("off");
        } else {
          setVisibility(!entry.isIntersecting ? "off" : entry.intersectionRatio >= 0.45 ? "in" : "edge");
        }
      });
      return () => {
        clearTimeout(pending);
        stop();
      };
    },
    [],
  );
  useEffect(() => {
    if (!inView || trace) return;
    let cancelled = false;
    function load() {
      const request = traceModule ??= import("./PreviewTrace");
      request.then(
        (module) => {
          if (!cancelled) {
            setTrace(module);
            setUnavailable(false);
          }
        },
        () => {
          if (traceModule === request) traceModule = undefined;
          if (!cancelled) {
            setUnavailable(true);
            window.addEventListener("online", load, { once: true });
          }
        },
      );
    }
    load();
    return () => {
      cancelled = true;
      window.removeEventListener("online", load);
    };
  }, [inView, trace]);
  useEffect(() => {
    if (visibility !== "in") {
      play(false);
      return;
    }
    const link = ref.current!.closest("a")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const touch = matchMedia("(hover: none)");
    const update = () =>
      play(
        !document.hidden &&
          !reduced.matches &&
          (touch.matches || link.matches(":hover, :focus-visible")),
      );
    update();
    const events = ["mouseenter", "mouseleave", "focus", "blur"];
    events.forEach((event) => link.addEventListener(event, update));
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    return () => {
      events.forEach((event) => link.removeEventListener(event, update));
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
    };
  }, [visibility]);
  const PreviewTrace = trace?.default;
  return (
    <div
      ref={ref}
      className="lab-preview live-preview"
      data-family={trace?.category(slug)}
      aria-hidden="true"
    >
      {inView && PreviewTrace && <PreviewTrace slug={slug} playing={playing} />}
      {inView && unavailable && <small>Chưa tải được hình xem trước</small>}
    </div>
  );
});
