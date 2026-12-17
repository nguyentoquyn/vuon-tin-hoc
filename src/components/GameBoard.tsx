
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type PointerEvent, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import type { GameRound } from "../lib/game/model.ts";
import type { CoachTarget } from "../lib/game/arcadeIntro.ts";
import { isBitFault, placeCard, robotCommands, robotTrace, ROBOT_STEPS, STEP_LABELS, type RoundPlayback } from "../lib/game/rules.ts";
import { GameMark } from "./GameMarks.tsx";
import { GameMascot } from "./GameMascot.tsx";
import { keepBoardFocus } from "./gameKeyboard";
import { useCardDrag, type CardDragPhase } from "./gameCardDrag.ts";

import "./board-drag.css";
import "./search-probe.css";
import "./screen-drop.css";

export type EditAnswer = (update: (answer: number[]) => number[]) => void;
type BoardState = {
  answer: number[];
  frame: number;
  playing: boolean;
  reduced: boolean;
  locked: boolean;
  dragging: boolean;
  arcade: boolean;
  practice: boolean;
  reviewing: boolean;
  showFault: boolean;
  coach?: CoachTarget;
  edit: EditAnswer;
  onDragChange: (phase: CardDragPhase) => void;
};
type BoardProps = BoardState & { round: GameRound; playback: RoundPlayback | null; controls?: ReactNode };

function coachControl(coach: CoachTarget | undefined, control: CoachTarget["control"], index: number) {
  const highlighted = coach?.control === control && coach.index === index;
  return { "data-coach-target": highlighted || undefined, disabled: Boolean(coach && !highlighted) };
}

// Shared pointer handling with the program editor. A tap and a keyboard
// activation still use the same single-action answer as the original buttons.
function useBoardDrag(place: (from: number, to: number) => void, notify: BoardState["onDragChange"]) {
  const drag = useCardDrag(place, phase => notify(phase === "rejected" ? "cancelled" : phase));
  const root = { ref: drag.board, "data-game-drag": drag.held || undefined };
  function zone(index = 0) {
    return { "data-game-zone": index, "data-game-over": drag.slot === index || undefined };
  }
  function grip(index: number, tap: () => void) {
    return {
      "data-game-grip": index, "data-game-held": (drag.held && drag.card === index) || undefined,
      onPointerDown: (event: PointerEvent) => {
        if (!event.currentTarget.matches(":disabled")) drag.begin(event, index);
      },
      onPointerMove: drag.move,
      onPointerUp: (event: PointerEvent) => { if (drag.end(event)) tap(); },
      onPointerCancel: drag.cancel, onLostPointerCapture: drag.cancel,
      onContextMenu: (event: MouseEvent) => event.preventDefault(),
      onClick: (event: MouseEvent) => { if (!drag.isDropClick(index, event.detail)) tap(); },
    };
  }
  function ghost(label: (index: number) => ReactNode) {
    return drag.card !== null && createPortal(
      <span className="float-card board-token" data-landing={drag.slot!==null||undefined} aria-hidden="true" ref={drag.floating}>{label(drag.card)}</span>,
      drag.board.current?.closest("dialog") ?? document.body,
    );
  }
  return {root, zone, grip, ghost, from: drag.card, to: drag.slot};
}

function TrackMark({ step }: { step: (typeof ROBOT_STEPS)[number] }) {
  return <span aria-hidden="true" className="track-mark" data-turn={step}><i /></span>;
}

function Assembly({ cards, answer, size, edit, locked, step, onDragChange, controls, robot, coach, practice, arcade, showFault }: {
  cards: ReactNode[]; answer: number[]; size: number; edit: EditAnswer; locked: boolean; step: number; onDragChange: (phase: CardDragPhase) => void;
  controls?: ReactNode; robot?: boolean; coach?: CoachTarget; practice: boolean; arcade: boolean; showFault: boolean;
}) {
  function insert(index: number, at?: number) {
    if (locked) return;
    edit((current) => current.length === size && !current.includes(index)
      ? current
      : placeCard(current, index, at ?? current.length));
  }
  const drag = useCardDrag(insert, onDragChange);
  const atEnd = drag.slot === answer.length;
  const preview = drag.slot !== null && drag.card !== null
    ? placeCard(answer, drag.card, drag.slot).indexOf(drag.card) + 1 : null;

  return <div className="assembly" onClickCapture={keepBoardFocus} data-robot={robot || undefined}>
    <h3>{robot ? "Chọn lệnh cho Bíp" : "Thẻ lệnh"}</h3>
    <div className="card-bank draggable-bank" onContextMenu={(event) => event.preventDefault()}>
      {cards.map((label, index) => {
        const used = answer.includes(index);
        const guided = coachControl(coach, "card", index);
        return <button type="button" key={index} className="command-card" data-used={used || undefined}
          data-coach-target={guided["data-coach-target"]} data-lifted={drag.held && drag.card === index || undefined} disabled={guided.disabled || used || answer.length === size}
          onPointerDown={(event) => drag.begin(event, index)} onPointerMove={drag.move}
          onPointerUp={(event) => { if (drag.end(event)) insert(index); }} onPointerCancel={drag.cancel} onLostPointerCapture={drag.cancel}
          onClick={(event) => { if (!drag.isDropClick(index, event.detail)) insert(index); }}>{label}</button>;
      })}
    </div>
    <div className="program-label"><h3>{robot ? "Thứ tự chạy" : "Chương trình"}</h3><span role="status" aria-atomic="true" data-full={answer.length === size || undefined}>{preview ? "↳ Vị trí " + preview : answer.length + "/" + size + " thẻ"}</span></div>
    <ol ref={drag.program} className="program" data-dragging={drag.held || undefined} data-end-slot={atEnd || undefined}>
      {answer.map((index, position) => <li key={index} data-card-index={index}
        data-first-error={showFault && step === position + 1 || undefined}
        data-review-target={robot && showFault && step === position + 1 || undefined}
        data-slot={drag.slot === position || undefined} data-dragged={drag.held && drag.card === index || undefined} data-current={step === position + 1 || undefined}>
        {!practice && <span className="card-grip" aria-hidden="true" onPointerDown={(event) => { if (!locked) drag.begin(event, index); }} onContextMenu={(event) => event.preventDefault()}
          onPointerMove={drag.move} onPointerUp={drag.end} onPointerCancel={drag.cancel} onLostPointerCapture={drag.cancel}><i /></span>}
        <span className="program-content">{cards[index]}</span>
        {!practice && <div className="program-tools">
          <button type="button" aria-label={"Đưa thẻ " + (position + 1) + " lên"} title="Đưa lên"
            disabled={position === 0} onClick={() => insert(index, position - 1)}><span className="chevron up" aria-hidden="true" /></button>
          <button type="button" aria-label={"Đưa thẻ " + (position + 1) + " xuống"} title="Đưa xuống"
            disabled={position === answer.length - 1} onClick={() => insert(index, position + 2)}><span className="chevron down" aria-hidden="true" /></button>
          <button type="button" aria-label={"Bỏ thẻ " + (position + 1)} title="Bỏ thẻ"
            onClick={() => edit((current) => current.filter((card) => card !== index))}><GameMark name="close" /></button>
        </div>}
      </li>)}
      {robot || practice || arcade ? Array.from({ length: size - answer.length }, (_, index) => <li className="program-empty command-slot"
        key={"slot-" + (answer.length + index)} data-next={index === 0 || undefined} data-drop-target={atEnd && index === 0 || undefined}>
        <span>{answer.length + index + 1}</span>{index === 0 ? atEnd ? "↓ Thả ở đây" : "Đặt thẻ" : "···"}
      </li>) : answer.length === 0 && <li className="program-empty">Kéo thẻ vào đây</li>}
    </ol>
    {controls}
    {drag.card !== null && createPortal(<span className="float-card board-token" data-landing={drag.slot!==null||undefined} aria-hidden="true" ref={drag.floating}>{cards[drag.card]}</span>,
      drag.program.current?.closest("dialog") ?? document.body)}
  </div>;
}

function RobotBoard({ round, answer, frame, playing, reduced, playback, edit, locked, dragging, onDragChange, controls, coach, practice, arcade, reviewing, showFault }: BoardState & {
  round: Extract<GameRound, { kind: "robot" }>; playback: Extract<RoundPlayback, { kind: "robot" }> | null; controls?: ReactNode;
}) {
  const drag = useBoardDrag((from, to) => edit(() => [round.mode === "predict" ? to : from]), onDragChange);
  const trace = playback?.trace;
  const pose = trace?.path[Math.min(frame, trace.path.length - 1)] ?? { cell: round.start, direction: round.facing, heading: round.facing };
  const flags = ["lên", "phải", "xuống", "trái"];
  const replacing = round.mode === "repair" && answer.length > 0 && !playback;
  const previewCommand = round.mode==="repair" && drag.to!==null && drag.from!==null ? drag.from : null;
  const commands = playback?.commands ?? (previewCommand!==null ? robotCommands(round,[previewCommand]) : replacing ? robotCommands(round, answer) : round.cards);
  const visibleTrace = trace?.path.slice(0, frame + 1);
  const blocked = Boolean(trace?.blockedAt && frame >= trace.blockedAt);
  const lastFrame = Boolean(playback && frame >= playback.frames);
  const arrived = lastFrame && !blocked && pose.cell === (round.mode === "predict" ? answer[0] : round.goal);
  const arrival = arrived ? "correct" : "wrong";
  const activeCommand = frame > 0 && playback ? commands[frame - 1] : undefined;
  const preview = !playback && round.mode === "order" && answer.length
    ? robotTrace(round.start, round.facing, robotCommands(round, answer)) : null;
  const legs = preview?.path.flatMap(({ cell }, index, path) => {
    const next = path[index + 1]?.cell;
    if (next === undefined || next === cell) return [];
    return [{ key: index + ":" + cell + ":" + next, x: Math.min(cell % 5, next % 5), y: Math.min(Math.floor(cell / 5), Math.floor(next / 5)),
      vertical: cell % 5 === next % 5, reverse: next < cell }];
  });
  const style = {
    "--robot-x": (pose.cell % 5) * 100 + "%",
    "--robot-y": Math.floor(pose.cell / 5) * 100 + "%",
    "--robot-turn": pose.heading * 90 + "deg",
  } as CSSProperties;

  return <div className="robot-board" {...drag.root}>
    {drag.ghost(i => round.mode === "predict" ? "⚑ Đích" : STEP_LABELS[ROBOT_STEPS[i]])}
    <div className="robot-apparatus" data-playback-view>
      <div className="board-instrument"><span>Đường đi của Bíp</span><small>{frame ? "Bước " + frame : "5 × 5 ô"}</small></div>
      <div className="robot-grid" aria-label="Lưới đường đi 5 × 5" data-moving={playing || reviewing || undefined} data-blocked={blocked || undefined}>
        {Array.from({ length: 25 }, (_, index) => {
          const target = (round.mode !== "predict" || lastFrame) && round.goal === index;
          const picked = round.mode === "predict" && answer[0] === index;
          const title = ["Hàng " + (Math.floor(index / 5) + 1) + ", cột " + (index % 5 + 1)];
          if (target) title.push("đích");
          if (index === pose.cell) title.push("Bíp hướng " + flags[pose.direction]);
          const common = {
            className: "robot-cell",
            "aria-label": title.join(", "),
            "data-target": target || undefined,
            "data-origin": round.start === index || undefined,
            "data-landing": preview?.cell === index || undefined,
            "data-trail": visibleTrace?.some(({ cell }) => cell === index) || undefined,
            "data-arrival": lastFrame && pose.cell === index ? arrival : undefined,
            "data-missed": arcade && lastFrame && picked && !arrived || undefined,
            "data-staged": arcade && picked && !playback || undefined,
            "data-first-error": showFault && (round.mode === "predict" ? picked : pose.cell === index) || undefined,
            "data-review-target": showFault && picked || undefined,
          };
          const content = target ? <span className="robot-dock" aria-hidden="true" /> : null;
          return round.mode === "predict"
            ? <button key={index} type="button" {...common} {...coachControl(coach, "cell", index)} aria-pressed={picked} {...drag.zone(index)}
                {...(index === round.start || picked
                  ? drag.grip(index, () => edit(() => [index]))
                  : {onClick: () => edit(() => [index])})}>{content}</button>
            : <span key={index} role="img" {...common}>{content}</span>;
        })}
        {legs?.map(({ key, x, y, vertical, reverse }) => <span key={key} aria-hidden="true" className="route-preview-leg"
          data-vertical={vertical || undefined} data-reverse={reverse || undefined}
          style={{ left: (x * 20 + 10) + "%", top: (y * 20 + 10) + "%" }} />)}
        {preview && <span className="route-preview-pose" aria-hidden="true" style={{
          left: (preview.cell % 5) * 20 + "%", top: Math.floor(preview.cell / 5) * 20 + "%", transform: `rotate(${preview.direction * 90}deg)`,
        }} />}
        <span className="robot-carriage" style={style} aria-hidden="true">
          <span className="robot-bearing" />
          <GameMascot pose={dragging ? "reach" : blocked ? "try" : playing && activeCommand === "forward" ? "walk" : "aim"}
            look={pose.direction === 1 ? 1 : pose.direction === 3 ? -1 : 0} reduced={reduced} />
        </span>
      </div>
      <div className="robot-readout">
        <p>{preview ? preview.blockedAt ? "Dự kiến chạm mép ở lệnh " + preview.blockedAt
          : preview.cell === round.goal ? "Đường dự kiến đến cờ"
          : preview.cell === round.start ? "Bíp dự kiến đứng tại chỗ, hướng " + flags[preview.direction] : "Ô viền đứt là nơi Bíp dự kiến dừng"
          : blocked ? "Bíp chạm mép ở lệnh " + trace?.blockedAt
          : activeCommand ? "Lệnh " + frame + " · " + STEP_LABELS[activeCommand] : round.mode === "predict" && !playback ? "Kéo Bíp tới đích" : "Xuất phát"}</p>
        <small>Hàng {Math.floor(pose.cell / 5) + 1} · Cột {pose.cell % 5 + 1} · Hướng {flags[pose.direction]}</small>
      </div>
    </div>
    {round.mode === "order" ? <Assembly cards={round.cards.map((step) => <span className="robot-command"><TrackMark step={step} />{STEP_LABELS[step]}</span>)}
      answer={answer} size={round.answer.length} edit={edit} locked={locked} step={frame} onDragChange={onDragChange}
      controls={controls} coach={coach} practice={practice} arcade={arcade} showFault={showFault} robot /> : <div className="assembly">
      <h3>{round.mode === "repair" ? "Thay lệnh" : "Lệnh của Bíp"}</h3>
      <ol className="fixed-program">{commands.map((command, index) => <li key={index}
        {...(round.broken === index + 1 ? drag.zone() : {})}
        data-broken={round.broken === index + 1 && !playback && !replacing || undefined}
        data-first-error={round.mode === "repair" && showFault && frame === index + 1 || undefined}
        data-review-target={round.mode === "repair" && showFault && frame === index + 1 || undefined}
        data-current={frame === index + 1 || undefined}>
        <span className="robot-command" key={command} data-staged={round.broken === index + 1 && replacing || undefined}>
          <TrackMark step={command} />{STEP_LABELS[command]}
        </span>
        {round.broken === index + 1 && !playback && !replacing && <small>{previewCommand!==null?"Thả":"Cần sửa"}</small>}
      </li>)}</ol>
      {round.mode === "repair" && <div className="card-bank">
        {ROBOT_STEPS.map((step, index) => <button key={step} type="button" className="command-card" {...coachControl(coach, "choice", index)} aria-pressed={answer[0] === index} {...drag.grip(index, () => edit(() => [index]))}>
          <TrackMark step={step} />{STEP_LABELS[step]}
        </button>)}
      </div>}
    </div>}
  </div>;
}

function SearchBoard({ onDragChange, round, answer, frame, playback, edit, coach, practice, arcade, reviewing, showFault }: BoardState & {
  round: Extract<GameRound, { kind: "search" }>; playback: boolean;
}) {
  const verified = playback && frame >= 2;
  const probe = round.values[round.answer];
  const found = probe === round.target;
  const left = probe < round.target || round.method === "linear" ? round.answer + 1 : round.low;
  const right = round.method === "binary" && probe > round.target ? round.answer - 1 : round.high;
  const [cancelled, setCancelled] = useState(false);
  const drag = useBoardDrag((_, to) => {
    setCancelled(false);
    edit(() => [to]);
  }, phase => {
    setCancelled(phase === "cancelled");
    onDragChange(phase);
  });
  useEffect(() => setCancelled(false), [round, playback]);
  return <div className="search-board" data-playback-view {...drag.root}>
    {drag.ghost(() => "⌖ " + round.target)}
    <div className="board-readout">
      <span><small>Số cần tìm</small><b>{round.target}</b></span>
      <span><small>{round.method === "binary" ? "Khoảng đang xét" : "Phương pháp"}</small><b>{round.method === "binary" ? round.low + "–" + round.high : "Tuần tự"}</b></span>
      {round.proposed !== undefined && <span className="proposal"><small>Bíp đề xuất</small><b>Ô {round.proposed}</b></span>}
    </div>
    <div className="search-cells" aria-label="Chọn ô cần xét">
      {round.values.map((value, index) => {
        const checked = round.checked.includes(index);
        const out = round.method === "binary" && (index < round.low || index > round.high);
        const picked = answer[0] === index;
        const marker = drag.to === index ? "◎" : verified && round.answer === index ? "✓"
          : verified && picked ? "×" : picked ? "⌖" : "";
        return <button key={index} type="button" className="search-cell" {...coachControl(coach, "cell", index)} aria-pressed={picked}
          aria-label={"Ô " + index + ", giá trị " + value + (checked ? ", đã xét" : out ? ", ngoài khoảng" : "")}
          data-checked={checked || undefined} data-out={out || undefined}
          data-eliminated={verified && !found && !checked && !out && index !== round.answer && (index < left || index > right) || undefined}
          data-proposed={index === round.proposed || undefined}
          data-staged={(practice || arcade) && !playback && picked || undefined}
          data-scanning={playback && frame === 1 && picked || undefined}
          data-solution={verified && round.answer === index || undefined}
          data-missed={arcade && verified && picked && round.answer !== index || undefined}
          data-first-error={showFault && picked || undefined} data-review-target={showFault && picked || undefined}
          {...drag.zone(index)} {...drag.grip(index, () => { setCancelled(false); edit(() => [index]); })}>
          <small>Ô {index}</small><strong>{value}</strong><i aria-hidden="true" data-probe={marker || undefined}>{marker}</i>
        </button>;
      })}
    </div>
    <p className="machine-readout" role="status">{verified && answer[0] !== round.answer
      ? round.method === "binary" ? "Lấy giữa khoảng " + round.low + "–" + round.high + ", làm tròn xuống → ô " + round.answer
        : "Dò từ trái sang phải → ô chưa xét đầu tiên là ô " + round.answer
      : verified ? found ? "Tìm thấy " + probe + " ở ô " + round.answer
      : (round.method === "binary" ? probe + (probe < round.target ? " < " : " > ") + round.target : probe + " ≠ " + round.target)
        + (left <= right ? " · Xét tiếp ô " + left + (right > left ? " đến " + right : "") : " · Không còn ô nào.")
      : playback && frame === 1 ? "Đầu dò xét ô " + answer[0] + (reviewing ? "" : " · Đang kiểm tra")
      : drag.to!==null ? "Ô " + drag.to + " · Giá trị " + round.values[drag.to]
      : cancelled ? "Đã hủy. Thả đầu dò vào một ô số." : answer.length ? "Đã chọn ô " + answer[0] : "Kéo từ một ô hoặc chạm để chọn"}</p>
  </div>;
}

const bitLabels = ["Số thứ nhất", "Số thứ hai", "Nhớ vào", "Kết quả", "Nhớ ra"];

function BitBoard({ onDragChange, round, answer, frame, playback, edit, coach, playing, reduced, showFault }: BoardState & {
  round: Extract<GameRound, { kind: "bits" }>; playback: Extract<RoundPlayback, { kind: "bits" }> | null;
}) {
  const size = round.left.length;
  const active = playback?.columns[frame - 1];
  const fault = playback?.columns.slice(0, frame).find(isBitFault);
  const rows = [[...round.left], [...round.right], [...answer.slice(size + 1), 0], answer.slice(0, size), answer.slice(size)];
  const rack = useRef<HTMLDivElement>(null);
  const pulse = useRef<HTMLSpanElement>(null);
  const previousAnswer = useRef(answer);
  const pen = useRef(0);

  useEffect(() => {
    const previous = previousAnswer.current;
    previousAnswer.current = answer;
    if (reduced || !pulse.current?.animate) return;
    const column = playback
      ? playing && active?.carried ? active.index : -1
      : answer.findIndex((bit, index) => index > size && bit === 1 && previous[index] === 0) - size;
    if (column < 1) return;
    const from = rack.current?.querySelector('[data-carry-out="' + column + '"]')?.getBoundingClientRect();
    const to = rack.current?.querySelector('[data-carry-in="' + (column - 1) + '"]')?.getBoundingClientRect();
    if (!from || !to) return;
    const dot = pulse.current.getBoundingClientRect();
    const x = to.left + (to.width - dot.width) / 2 - dot.left;
    const y = to.top + (to.height - dot.height) / 2 - dot.top;
    const startX = from.left + (from.width - dot.width) / 2 - dot.left;
    const startY = from.top + (from.height - dot.height) / 2 - dot.top;
    const animation = pulse.current.animate([
      { transform: `translate(${startX}px, ${startY}px) scale(.6)`, opacity: 0 },
      { transform: `translate(${startX}px, ${startY}px)`, opacity: 1, offset: .13 },
      { transform: `translate(${startX + 14}px, ${y + 7}px)`, opacity: 1, offset: .54 },
      { transform: `translate(${x}px, ${y}px)`, opacity: 1, offset: .83 },
      { transform: `translate(${x}px, ${y}px) scale(1.7)`, opacity: 0 },
    ], { duration: playback ? 305 : 465, easing: "ease-in-out" });
    return () => animation.cancel();
  }, [active, answer, playback, playing, reduced, size]);

  const drag = useBoardDrag((from, to) => {
    edit(current => current.map((bit, i) => i >= Math.min(from, to) && i <= Math.max(from, to) ? 1 - current[from] : bit));
  }, onDragChange);
  return <div className="bit-board" data-playback-view {...drag.root}>
    {drag.ghost(() => "Ghi " + pen.current)}
    <p className="board-caption">Chạm để đảo · Kéo để tô</p>
    <div className="bit-rack" ref={rack} style={{ "--bit-columns": size } as CSSProperties}>
      {rows.map((row, rowIndex) => <div className="bit-row" key={bitLabels[rowIndex]}>
        <span>{bitLabels[rowIndex]}</span>
        {row.map((value, index) => {
          const position = (rowIndex - 3) * size + index;
          const paint = drag.from !== null && drag.to !== null && position >= Math.min(drag.from, drag.to)
            && position <= Math.max(drag.from, drag.to) ? 1 - answer[drag.from] : undefined;
          const attrs = { "data-column": index === active?.index || undefined };
          const incoming = rowIndex === 2 && index < size - 1;
          const wrong = fault?.index === index && (rowIndex === 3 ? fault.written !== fault.bit : fault.carried !== fault.carryOut);
          return rowIndex < 3
            ? <code key={index} {...attrs} data-carry-in={incoming ? index : undefined} data-carry={incoming && value === 1 || undefined}>{value}</code>
            : <button key={index} type="button" {...attrs} {...coachControl(coach, "bit", position)}
            {...drag.zone(position)} data-rail={rowIndex}
            data-paint={paint}
            onPointerDownCapture={event => { if (event.isPrimary) pen.current = 1 - answer[position]; }}
            data-carry-out={rowIndex === 4 && index > 0 ? index : undefined}
            data-fault={wrong || undefined} data-first-error={showFault && wrong || undefined}
            data-review-target={showFault && wrong || undefined}
            aria-label={bitLabels[rowIndex] + ", cột " + (size - index) + " từ phải, giá trị " + value} aria-pressed={value === 1}
            {...drag.grip(position, () => edit((current) => current.map((bit, i) => i === position ? 1 - bit : bit)))}>{paint ?? value}</button>;
        })}
      </div>)}
      <span className="carry-pulse" ref={pulse} aria-hidden="true" />
    </div>
    <p className="machine-readout">{active
      ? "Cột " + (size - active.index) + " từ phải · " + active.a + " + " + active.b + " + " + active.carryIn + " = " + active.sum
        + " · Ghi " + active.bit + ", nhớ " + active.carryOut
      : "Bộ cộng bắt đầu ở cột ngoài cùng bên phải."}</p>
    {active?.index === 0 && !fault && <p className="carry-flag" data-overflow={active.carryOut === 1}>
      Cờ tràn · {active.carryOut} — {active.carryOut ? "Cần thêm một bit để lưu tổng" : "Tổng vừa thanh ghi"}
    </p>}
  </div>;
}

function outputText(line: string, spaces: boolean, offset = -1) {
  const chars = [...(spaces ? line.replaceAll(" ", "·") : line)];
  if (offset < 0) return chars.join("");
  return <>{chars.slice(0, offset).join("")}<mark>{chars[offset] ?? "∅"}</mark>{chars.slice(offset + 1).join("")}</>;
}

function ScreenBoard({ round, answer, frame, playback, edit, locked, dragging, onDragChange, controls, coach, practice, arcade, playing, showFault, spaces }: BoardState & {
  spaces: boolean;
  round: Extract<GameRound, { kind: "screen" }>; playback: Extract<RoundPlayback, { kind: "screen" }> | null; controls?: ReactNode;
}) {
  const first = playback?.lines.findIndex((line, index) => index < frame && line !== round.target[index]) ?? -1;
  const expected = first >= 0 ? [...round.target[first]] : [];
  const actual = first >= 0 ? [...playback!.lines[first]] : [];
  const offset = first < 0 ? -1 : Array.from({length: Math.max(actual.length, expected.length)}).findIndex((_, i) => actual[i] !== expected[i]);
  const finished = Boolean(playback && frame === playback.frames);
  const staging = !playback && !locked;
  return <div className="screen-board" data-screen-drag={dragging || undefined}>
    <div className="monitor-stack">
      <div className="game-monitor"><h3>Màn hình mẫu</h3><div className="output-lines">{round.target.map((line, index) => <div className="output-line" key={index}
        data-expected-line={showFault && index === frame - 1 || undefined}>
        <span aria-hidden="true">{index + 1}</span><code>{outputText(line, spaces, index === first ? offset : -1)}</code>
      </div>)}</div></div>
      <div className="game-monitor output-monitor" data-screen-drop={!locked || undefined} data-playback-view>
        <h3>{dragging ? "↓ Thả vào đây" : staging ? "Bản nháp" : "Kết quả chạy"}</h3>
        <div className="output-lines" aria-label="Kết quả chương trình">
          {round.target.map((target, index) => {
            const value = index < frame ? playback?.lines[index] : undefined;
            const draft = staging && index < answer.length ? round.cards[answer[index]] : undefined;
            const next = staging && index === answer.length;
            return <div key={index} className="output-line" data-draft={draft !== undefined || undefined} data-screen-next={next || undefined} data-printed={value !== undefined || undefined}
              data-first-error={showFault && index === frame - 1 || undefined}
              data-review-target={showFault && index === frame - 1 || undefined}
              data-printing={arcade && playing && value !== undefined && index === frame - 1 || undefined}
              data-diff={value !== undefined && value !== target || undefined}>
              <span aria-hidden="true">{index + 1}</span><code>{value !== undefined ? outputText(value, spaces, index === first ? offset : -1)
                : draft !== undefined ? outputText(draft, spaces, -1)
                : next ? "＋ Thả thẻ" : !staging && index === frame ? "▏" : " "}</code>
            </div>;
          })}
        </div>
      </div>
      {(first >= 0 || finished) && <div className="print-check">
        <svg viewBox="0 0 48 36" width="42" height="32" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <rect x="5" y="5" width="38" height="28" rx="9"/><path d="M24 5V1M16 14v2m16-2v2"/>
          {first >= 0 ? <><circle cx="16" cy="15" r="7"/><circle cx="32" cy="15" r="7"/><path d="M23 15h2m-5 10h8"/></> : <path d="M17 23Q24 31 31 23"/>}
        </svg>
        <span>{first >= 0 ? "Bíp soi thấy khác ở dòng " + (first + 1) + ", ký tự " + (offset + 1) + (offset >= Math.min(actual.length,expected.length) ? ". ∅ là chỗ trống do hết dòng." : ".") : "Khớp từng chữ!"}</span>
      </div>}
    </div>
    <Assembly cards={round.cards.map((line) => <code>{"print(" + JSON.stringify(line) + ")"}</code>)}
      answer={answer} size={round.target.length} edit={edit} locked={locked} step={frame} onDragChange={onDragChange}
      controls={controls} coach={coach} practice={practice} arcade={arcade} showFault={showFault} />
  </div>;
}

function DebugBoard({ onDragChange, round, answer, frame, playback, edit, coach, arcade, showFault }: BoardState & {
  round: Extract<GameRound, { kind: "debug" }>; playback: Extract<RoundPlayback, { kind: "debug" }> | null;
}) {
  const preview = round.choices[answer[0]];
  const range = playback?.range ?? preview ?? round.current;
  const step = playback?.steps[Math.min(frame, playback.steps.length) - 1];
  const evaluated = Boolean(arcade && playback && frame >= playback.frames);
  const missing = showFault && playback && frame > playback.steps.length;
  const drag = useBoardDrag(from => edit(() => [from]), onDragChange);
  const stagedRange=drag.to!==null && drag.from!==null ? round.choices[drag.from] : range;
  return <div className="debug-board" {...drag.root}>
    {drag.ghost(i => <code>range({round.choices[i].join(", ")})</code>)}
    <div className="game-monitor code-monitor" data-playback-view><h3>Chương trình Python</h3>
      <pre {...drag.zone()}><span className="debug-line" aria-hidden="true">1</span>{"tong = 0\n"}<span className="debug-line" aria-hidden="true">2</span><mark key={range.join(",")} data-replaced={!arcade && Boolean(playback) || undefined}
        data-running-code={arcade && Boolean(playback) || undefined} data-first-error={showFault || undefined}
        data-staged={Boolean(preview && !playback) || undefined}>{"for so in range(" + stagedRange.join(", ") + "):"}</mark>
        {"\n"}<span className="debug-line" aria-hidden="true">3</span>{"    tong += so\n"}<span className="debug-line" aria-hidden="true">4</span>{"print(tong)"}</pre>
      <div className="board-readout debug-trace">
        <span><small>Lượt lặp</small><b>{frame > 0 ? Math.min(frame, playback?.steps.length ?? 0) : 0}</b></span>
        <span data-first-error={showFault || undefined} data-review-target={showFault || undefined}>
          <small>{missing ? "Thiếu lượt " + frame : "so"}</small><b>{missing ? "—" : step?.value ?? "—"}</b>
        </span>
        <span data-result={evaluated ? (step?.total ?? 0) === round.expected ? "correct" : "wrong" : undefined}>
          <small>tong</small><b key={frame}>{step && !missing && <>{step.total - step.value} → </>}{step?.total ?? 0}</b>
        </span>
      </div>
    </div>
    <div className="debug-options"><h3>Thay khoảng lặp</h3>
      <div className="card-bank debug-choices">{round.choices.map((choice, index) => <button className="command-card" type="button"
        key={index} {...coachControl(coach, "choice", index)} aria-pressed={answer[0] === index} {...drag.grip(index, () => edit(() => [index]))}><code>{"range(" + choice.join(", ") + ")"}</code></button>)}</div>
    </div>
  </div>;
}

function WidthBoard({ onDragChange, round, answer, frame, edit, coach, arcade, showFault }: BoardState & { round: Extract<GameRound, { kind: "width" }> }) {
  const slots = Math.max(...round.choices);
  const width = answer[0] ?? 0;
  const drag = useBoardDrag(from => edit(() => [from]), onDragChange);
  return <div className="width-board" {...drag.root}>
    {drag.ghost(i => i + " bit")}
    <div {...drag.zone()} className="width-register" data-playback-view aria-hidden="true"
      data-result={arcade && frame > 0 ? width === round.answer ? "correct" : "wrong" : undefined}>
      {Array.from({ length: slots }, (_, index) => <i key={index} data-installed={index >= slots - (drag.to !== null && drag.from !== null ? drag.from : width) || undefined} />)}
    </div>
    <div className="width-choices card-bank">{round.choices.map((width, index) => <button className="command-card" type="button" key={width} {...coachControl(coach, "choice", index)}
      data-first-error={showFault && answer[0] === width || undefined} data-review-target={showFault && answer[0] === width || undefined}
      aria-pressed={answer[0] === width} {...drag.grip(width, () => edit(() => [width]))}>{width} bit</button>)}</div>
    <p className="machine-readout">{drag.to!==null && drag.from!==null ? "0 – "+(2**drag.from-1) : answer.length ? "0 – " + (2 ** answer[0] - 1) : "Chọn số bit"}</p>
  </div>;
}

export default function GameBoard({ round, playback, controls, ...state }: BoardProps) {
  const [spaces, setSpaces] = useState(false);
  return <>
    {round.kind === "screen" && <label className="space-toggle"><input type="checkbox" checked={spaces} onChange={event=>setSpaces(event.target.checked)} />Hiện dấu cách bằng dấu ·</label>}
    <fieldset className="play-field" aria-label="Sân chơi" disabled={state.locked}>
    {round.kind === "robot" && <RobotBoard round={round} playback={playback?.kind === "robot" ? playback : null} controls={controls} {...state} />}
    {round.kind === "search" && <SearchBoard round={round} playback={Boolean(playback)} {...state} />}
    {round.kind === "screen" && <ScreenBoard round={round} playback={playback?.kind === "screen" ? playback : null} controls={controls} spaces={spaces} {...state} />}
    {round.kind === "bits" && <BitBoard round={round} playback={playback?.kind === "bits" ? playback : null} {...state} />}
    {round.kind === "width" && <WidthBoard round={round} {...state} />}
    {round.kind === "debug" && <DebugBoard round={round} playback={playback?.kind === "debug" ? playback : null} {...state} />}
  </fieldset></>;
}


