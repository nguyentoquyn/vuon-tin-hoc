import type { MouseEvent } from "react";

// A successful keyboard pick can remove or disable its own button. Keep the
// learner near that choice, without stealing focus from guided play or taps.
export function keepBoardFocus(event: MouseEvent<HTMLElement>) {
  if (event.detail !== 0) return;
  const board = event.currentTarget;
  const source = (event.target as Element).closest("button");
  if (!source || source !== document.activeElement || source.closest(".ct-actions")) return;
  const index = Array.from(board.querySelectorAll("button")).indexOf(source);
  requestAnimationFrame(() => {
    if (!board.isConnected || (source.isConnected && !source.matches(":disabled"))) return;
    if (document.activeElement !== document.body && document.activeElement !== source) return;
    const buttons = Array.from(board.querySelectorAll("button"));
    const nearby = [...buttons.slice(index), ...buttons.slice(0, index).reverse()];
    const next = nearby.find(b => !b.matches(":disabled") && b.getClientRects().length);
    next?.focus();
  });
}
