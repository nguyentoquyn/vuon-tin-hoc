// The caller owns grading and the live region. Update it once per changed
// message, keeping the same DOM focus and never parsing learner input as HTML.
const marks = {
  correct: "M5 12l5 5L20 6",
  recovered: "M4 13l5 5L20 7M6 4v5M3.5 6.5h5",
  retry: "M4 4v6h6M4 10a8 8 0 1 1 1 8",
  hint: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4",
};

export function clearFeedback(node: HTMLElement) {
  delete node.dataset.vtFeedback;
  node.replaceChildren();
}

export function showFeedback(node: HTMLElement, state: keyof typeof marks, message: string) {
  if (!message.trim()) return clearFeedback(node);
  if (node.dataset.vtFeedback === state && node.textContent === message) return;
  const ns = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(ns, "svg");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("viewBox", "0 0 24 24");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", marks[state]);
  icon.append(path);
  const copy = document.createElement("span");
  copy.textContent = message;
  node.dataset.vtFeedback = state;
  node.replaceChildren(icon, copy);
}
