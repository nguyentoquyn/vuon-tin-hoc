import { useRef, type CSSProperties } from "react";

// Keep the fixed drag preview anchored at the origin. Only its transform moves.
export function dragStyle({ x, y }: { x: number; y: number }) {
  return { "--drag-x": x + "px", "--drag-y": y + "px" } as CSSProperties;
}

// React owns the initial position and target changes. Keep pointer motion local
// to the floating element so that crossing a cell needn't redraw the whole lab.
export function useDragPreview() {
  const preview = useRef<HTMLSpanElement>(null);
  function follow({ clientX, clientY }: { clientX: number; clientY: number }) {
    const style = preview.current?.style;
    if (!style) return;
    style.setProperty("--drag-x", clientX + "px");
    style.setProperty("--drag-y", clientY + "px");
  }
  return { preview, follow };
}
