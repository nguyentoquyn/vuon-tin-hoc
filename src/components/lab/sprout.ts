import { bubble } from "../../lib/sorting-core";

const lab = document.querySelector<HTMLElement>(".sprout-lab")!;
const inputs = [...lab.querySelectorAll<HTMLInputElement>(".sprout-plot input")];
const slots = [...lab.querySelectorAll<HTMLElement>(".sprout-slot")];
const [run, next, random] = lab.querySelectorAll<HTMLButtonElement>("footer button");
const previous=lab.querySelector<HTMLButtonElement>(".sprout-prev")!;
previous.onclick=()=>{running=false;show(Math.max(0,step-1))};
const info = lab.querySelector(".sprout-info p")!;
const hint = info.textContent;
const progress = lab.querySelector<HTMLInputElement>(".sprout-timeline input")!;
const counter = lab.querySelector(".sprout-count")!;
const operation = lab.querySelector<HTMLElement>(".sprout-operation")!;
const link = lab.querySelector("a")!;
let frames = bubble.run(inputs.map((input) => input.value).join(" "));
let order = slots;
let step = 0;
let running = false;
let timer = 0;

function show(index: number) {
  clearTimeout(timer);
  step = index;
  const frame = frames[step];
  const end = step === frames.length - 1;
  if (end) running = false;
  // Match equal heights in their original order, preserving bubble sort stability.
  const available = order.slice();
  order = frame.values!.map((value, i) => {
    const [slot] = available.splice(
      available.findIndex((el) => el.dataset.value === String(value)),
      1,
    );
    slot.style.transform = "translateX(" + i * 100 + "%)";
    slot.dataset.active = String(!!frame.active?.includes(i));
    slot.dataset.done = String(end || !!frame.done?.includes(i));
    inputs[i].value = String(value);
    return slot;
  });
  counter.textContent = step + " / " + (frames.length - 1);
  progress.max = String(frames.length - 1);
  progress.value = String(step);
  const pair = frame.active?.map(i => Number(frame.values![i]));
  const comparing = pair?.length === 2 && frame.line === 1;
  const swap = pair?.length === 2 && frame.line === 2;
  operation.dataset.phase = end ? "done" : swap ? "swap" : "check";
  operation.textContent = !step ? "↕" : end ? "✓" : comparing
    ? pair[0] + (pair[0] > pair[1] ? " > " : pair[0] === pair[1] ? " = " : " < ") + pair[1]
    : swap ? pair[0] + " ⇄ " + pair[1] : "✓";
  info.setAttribute("aria-live", running ? "off" : "polite");
  info.textContent = !step
    ? hint
    : end
      ? "Xong! Các mầm đã xếp từ thấp đến cao."
      : comparing ? frame.detail + (pair[0] > pair[1] ? " Cần đổi chỗ." : " Giữ nguyên.")
      : swap ? `Đổi chỗ để đưa ${pair[1]} sang phải.` : frame.detail;
  progress.setAttribute("aria-valuetext", `Bước ${step} trên ${progress.max}. ${info.textContent}`);
  run.querySelector("span")!.textContent=end?"Chạy lại":running?"Tạm dừng":"Chạy";
  run.querySelector("path")!.setAttribute("d",end?"M12 4a8 8 0 1 1-8 8h3a5 5 0 1 0 5-5v4L5 5l7-5z":running?"M5 4h5v16H5zm9 0h5v16h-5z":"M6 3L21 12L6 21Z");
  previous.disabled=!step;
  progress.style.setProperty("--pct",100*step/(frames.length-1||1)+"%");
  next.disabled = end;
  if (running) timer = window.setTimeout(() => show(step + 1), 620);
}

function edit() {
  running = false;
  const values = inputs.map((input) => input.value);
  values.forEach((value, i) => {
    const slot = order[i];
    if (slot.dataset.value === value) return;
    slot.dataset.value = value;
    slot.querySelector("b")!.textContent = value;
    slot.querySelector<HTMLElement>(".sprout-stem")!.style.height =
      "calc(44px + (100% - 44px) * " + (Number(value) - 1) / 8 + ")";
  });
  frames = bubble.run(values.join(" "));
  link.search = "?du-lieu=" + values.join("+");
  show(0);
}
function pause() {
  if (running) {
    running = false;
    show(step);
  }
}
progress.addEventListener("pointerdown", pause);
progress.addEventListener("input", () => {
  running = false;
  show(progress.valueAsNumber);
});
inputs.forEach((input) => {
  input.addEventListener("pointerdown", pause);
  input.addEventListener("input", edit);
});
run.onclick = () => {
  running = !running;
  show(next.disabled ? 0 : step);
};
next.onclick = () => {
  running = false;
  show(step + 1);
};
random.onclick = () => {
  for (const input of inputs)
    input.value = String(1 + Math.floor(Math.random() * 9));
  edit();
};
const tools = document.querySelectorAll<HTMLButtonElement>(
  ".sprout-switch button",
);
tools.forEach(
  (button, i) =>
    (button.onclick = () => {
      pause();
      tools.forEach((other) =>
        other.setAttribute("aria-pressed", String(button === other)),
      );
      lab.hidden = i === 1;
      document.getElementById("binary-tool")!.hidden = i === 0;
    }),
);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
new IntersectionObserver(([entry]) => {
  lab.classList.toggle("offscreen", !entry.isIntersecting);
  if (!entry.isIntersecting) pause();
}).observe(lab);
edit();
