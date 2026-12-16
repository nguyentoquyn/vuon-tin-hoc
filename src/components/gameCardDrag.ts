
import { useEffect, useEffectEvent, useRef, useState, type PointerEvent } from "react";
import { springToward, type Spring } from "../lib/game/motion.ts";

type Point = { x: number; y: number };
export type CardDragPhase = "dragging" | "placed" | "rejected" | "cancelled";
type Gesture = {
  card: number;
  pointerId: number;
  source: Element;
  start: Point;
  origin: Point;
  cursor: Point;
  x: Spring;
  y: Spring;
  active: boolean;
  released: number | null;
  landed: number | null;
  reduced: boolean;
  lastFrame: number;
};

function center(rect: DOMRect): Point {
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function bounds(point: Point, rect: DOMRect) {
  return point.x >= rect.left && point.x <= rect.right && point.y >= rect.top && point.y <= rect.bottom;
}

export function useCardDrag(place: (card: number, slot: number) => void, onDragChange: (phase: CardDragPhase) => void) {
  const board = useRef<HTMLDivElement>(null);
  const program = useRef<HTMLOListElement>(null);
  const floating = useRef<HTMLSpanElement>(null);
  const gesture = useRef<Gesture>(null);
  const animation = useRef(0);
  const suppress = useRef<number | null>(null);
  const [card, setCard] = useState<number | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [held, setHeld] = useState(false);

  function dropSlot(point: Point) {
    const root = board.current;
    if (root) {
      const zone = document.elementFromPoint(point.x, point.y)?.closest<HTMLElement>("[data-game-zone]");
      if (!zone || !root.contains(zone) || zone.matches(":disabled")) return null;
      if (zone.dataset.rail !== gesture.current?.source.getAttribute("data-rail") && zone.hasAttribute("data-rail")) return null;
      return Number(zone.dataset.gameZone);
    }
    const list = program.current;
    if (!list || !bounds(point, list.getBoundingClientRect())) return null;
    if (!list.contains(document.elementFromPoint(point.x, point.y))) return null;
    const rows = Array.from(list.querySelectorAll<HTMLElement>("[data-card-index]"));
    const above = rows.findIndex((row) => point.y < center(row.getBoundingClientRect()).y);
    return above < 0 ? rows.length : above;
  }

  function requestDraw() {
    if (!animation.current) animation.current = requestAnimationFrame(draw);
  }

  function draw(now: number) {
    animation.current = 0;
    const current = gesture.current;
    if (!current?.active) return;
    if (current.released !== null && now - current.released > 390) {
      gesture.current = null;
      setCard(null);
      return;
    }

    let target = current.cursor;
    if (current.released === null) {
      const dialog = (board.current ?? program.current)?.closest("dialog");
      const rect = dialog?.getBoundingClientRect();
      const top = rect ? rect.top + 100 : 55;
      const bottom = rect ? rect.bottom - 86 : window.innerHeight - 83;
      const distance = current.cursor.y < top ? current.cursor.y - top : Math.max(0, current.cursor.y - bottom);
      setSlot(dropSlot(current.cursor));
      // Read drop geometry before writing scroll. Only actual scrolling wakes
      // another hit test, so holding against a scroll limit costs no frames.
      if (distance) (dialog ?? window).scrollBy(0, Math.min(13, Math.max(-13, distance * .17)));
    } else {
      const row = current.landed === null ? null : board.current
        ? board.current.querySelector<HTMLElement>(`[data-game-zone="${current.landed}"]`)
        : program.current?.querySelector<HTMLElement>("[data-card-index='" + current.card + "']");
      const landing = row ?? (current.source.isConnected ? current.source : null);
      target = landing ? center(landing.getBoundingClientRect()) : current.origin;
    }

    const dt = current.lastFrame ? (now - current.lastFrame) / 1000 : 1 / 60;
    current.lastFrame = now;
    current.x = current.reduced ? { position: target.x, velocity: 0 } : springToward(current.x, target.x, dt);
    current.y = current.reduced ? { position: target.y, velocity: 0 } : springToward(current.y, target.y, dt);
    // Keep the held card under the pointer. The spring supplies tilt and release easing.
    if (current.released === null) {
      current.x.position = target.x;
      current.y.position = target.y;
    }
    const ghost = floating.current;
    if (ghost) {
      const turn = Math.max(-9, Math.min(9, current.x.velocity / 77));
      const squash = Math.min(.105, Math.abs(current.y.velocity) / 5700);
      const lift = current.released === null ? 40 : 0;
      ghost.style.transform = "translate3d(clamp(10px, " + current.x.position + "px - 50%, 100vw - 100% - 10px),max(8px," + (current.y.position - lift) + "px - 50%),0) rotate(" +
        turn + "deg) scale(" + (1 - squash) + "," + (1 + squash) + ")";
      ghost.style.opacity = String(current.released === null ? 1 : Math.max(0, 1 - (now - current.released) / 380));
      ghost.style.visibility = "visible";
    }
    // While held, only the tilt and squash need time to settle between moves.
    if (current.released !== null || Math.abs(current.x.velocity) + Math.abs(current.y.velocity) > 1) requestDraw();
  }

  function begin(event: PointerEvent, card: number) {
    if (!event.isPrimary || event.button !== 0 || (gesture.current && gesture.current.released === null)) return;
    cancelAnimationFrame(animation.current);
    animation.current = 0;
    setCard(null);
    suppress.current = null;
    const start = { x: event.clientX, y: event.clientY };
    const origin = center(event.currentTarget.getBoundingClientRect());
    gesture.current = {
      card, pointerId: event.pointerId, source: event.currentTarget, start, origin, cursor: start,
      x: { position: origin.x, velocity: 0 }, y: { position: origin.y, velocity: 0 },
      active: false, released: null, landed: null,
      // Drop immediately on cheaper devices, retaining the live slot highlight.
      reduced: document.documentElement.hasAttribute("data-lite") || window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      lastFrame: 0,
    };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // A system gesture may already have taken the touch. Leave ordinary
      // clicks and the move-up/down controls available instead of locking input.
      gesture.current = null;
    }
  }

  function move(event: PointerEvent) {
    const current = gesture.current;
    if (!current || current.pointerId !== event.pointerId || current.released !== null) return;
    current.cursor = { x: event.clientX, y: event.clientY };
    if (!current.active && Math.hypot(current.cursor.x - current.start.x, current.cursor.y - current.start.y) >= 7) {
      current.active = true;
      setCard(current.card);
      setHeld(true);
      onDragChange("dragging");
    }
    if (current.active) {
      event.preventDefault();
      requestDraw();
    }
  }

  function finish(event: PointerEvent, cancelled = false) {
    const current = gesture.current;
    if (!current || current.pointerId !== event.pointerId || current.released !== null) return false;
    if (!current.active) {
      gesture.current = null;
      const tap = !cancelled && bounds({ x: event.clientX, y: event.clientY }, event.currentTarget.getBoundingClientRect());
      if (tap) suppress.current = current.card;
      return tap;
    }
    event.preventDefault();
    suppress.current = current.card;
    const at = cancelled ? null : dropSlot({ x: event.clientX, y: event.clientY });
    current.released = performance.now();
    current.landed = at;
    if (at !== null) place(current.card, at);
    setSlot(null);
    setHeld(false);
    onDragChange(cancelled ? "cancelled" : at === null ? "rejected" : "placed");
    if (current.reduced) {
      cancelAnimationFrame(animation.current);
      animation.current = 0;
      gesture.current = null;
      setCard(null);
    } else requestDraw();
    return false;
  }

  function isDropClick(card: number, clickCount: number) {
    if (gesture.current?.active && gesture.current.released === null) return true;
    if (suppress.current !== card || clickCount === 0) return false;
    suppress.current = null;
    return true;
  }

  const cancelDrag = useEffectEvent(() => onDragChange("cancelled"));
  useEffect(() => {
    // iOS can suspend the page for the app switcher before pointercancel.
    // Drop the transient gesture, never the student's existing answer.
    function resetGesture() {
      const current = gesture.current;
      if (!current || current.released !== null) return;
      // A pointerup after returning to the tab can still synthesize a click.
      suppress.current = current.card;
      gesture.current = null;
      cancelAnimationFrame(animation.current);
      animation.current = 0;
      setCard(null);
      setSlot(null);
      setHeld(false);
      if (current.active) cancelDrag();
    }
    window.addEventListener("blur", resetGesture);
    window.addEventListener("pagehide", resetGesture);
    document.addEventListener("visibilitychange", resetGesture);
    return () => {
      window.removeEventListener("blur", resetGesture);
      window.removeEventListener("pagehide", resetGesture);
      document.removeEventListener("visibilitychange", resetGesture);
    };
  }, []);

  useEffect(() => {
    if (!held) return;
    requestDraw();
    window.addEventListener("scroll", requestDraw, true);
    window.addEventListener("resize", requestDraw);
    return () => {
      window.removeEventListener("scroll", requestDraw, true);
      window.removeEventListener("resize", requestDraw);
    };
  }, [held]);

  useEffect(() => () => {
    cancelAnimationFrame(animation.current);
    animation.current = 0;
  }, []);

  return {
    board, program, floating, card, slot, held, begin, move, isDropClick,
    end: (event: PointerEvent) => finish(event),
    cancel: (event: PointerEvent) => finish(event, true),
  };
}

