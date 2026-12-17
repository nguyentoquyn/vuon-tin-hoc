import { useEffect, useEffectEvent } from "react";

// Cancel before a dialog handles Escape or a second finger selects another item.
export function useDragAbort(active: () => number | undefined, cancel: () => void) {
  const abort = useEffectEvent((event: Event) => {
    const id = active();
    if (id === undefined) return;
    if (event instanceof KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
    }
    if (event instanceof PointerEvent) {
      if (event.pointerId === id) return;
      event.preventDefault();
      event.stopPropagation();
    }
    cancel();
  });
  useEffect(() => {
    const events = ["pointerdown", "keydown", "blur", "pagehide", "resize"];
    for (const name of events) window.addEventListener(name, abort, name === "keydown" || name === "pointerdown");
    document.addEventListener("visibilitychange", abort);
    return () => {
      for (const name of events) window.removeEventListener(name, abort, name === "keydown" || name === "pointerdown");
      document.removeEventListener("visibilitychange", abort);
    };
  }, []);
}
