import "../styles/playback-rails.css";
import { ArcadeReplayButton, returnPath } from "./GameEntry.tsx";
import { recordCard } from "../lib/recallDeck";
import { gameCard } from "../lib/game/recall";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import GameBoard, { type EditAnswer } from "./GameBoard.tsx";
import { BipFace, GameMark } from "./GameMarks.tsx";
import { GameMascot } from "./GameMascot.tsx";
import type { CardDragPhase } from "./gameCardDrag.ts";
import { arcadeIntro, nextCoachStep, type ArcadeIntro } from "../lib/game/arcadeIntro.ts";
import { BAND_LABELS, GAME_PATHS, packUrl, playUrl, skillLabel, skillReviewRequest, type Band, type GameCatalog, type GameRound, type Machine, type PlayRequest } from "../lib/game/model.ts";
import { advanceRun, describePlay, nextStage, reviewDueLabel, runKey, savedReviewExamples, STARTING_HEARTS, startRun, submitAnswer, type GameProfile, type GameRun } from "../lib/game/progress.ts";
import { feedbackFor, gradeAnswer, roundPlayback, solution, validAnswer } from "../lib/game/rules.ts";
import { parsePack, type StoredGame } from "../lib/game/storage.ts";

export type CommitGame = (update: (profile: GameProfile) => GameProfile, replaceInvalid?: boolean) => Promise<StoredGame>;
type PlayCue = { key: string; hearts: number };
type RoundView = Pick<GameRun, "id" | "rounds" | "index" | "revision" | "submitted" | "retryDraft" | "hearts" | "guided">
  & { request: Pick<PlayRequest, "mode"> };
export type ReplaySource = { band: Band; machine: Machine; round?: GameRound };

let audio: AudioContext | undefined;
let resuming: Promise<void> | undefined;
function readyAudio() {
  try {
    if (!audio || audio.state === "closed") audio = new AudioContext();
    // Call resume inside the submit gesture, including after an iOS interruption.
    resuming = audio.state === "running" ? undefined : audio.resume().catch(() => {});
  } catch {
    // Visual feedback also works when audio is unavailable.
  }
}

async function playTone(correct: boolean, signal: AbortSignal) {
  const context = audio;
  if (!context) return;
  // Instant feedback with reduced motion can arrive before resume resolves.
  const started = performance.now();
  if (context.state !== "running") await resuming;
  if (signal.aborted || document.hidden || context.state !== "running" || performance.now() - started > 500) return;
  const note = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;
  note.type = "sine";
  note.frequency.value = correct ? 440 : 260;
  note.frequency.setValueAtTime(correct ? 587 : 220, now + 0.09);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.043, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
  note.connect(gain).connect(context.destination);
  note.start(now);
  note.stop(now + 0.25);
}

const motionSetting = "(prefers-reduced-motion: reduce)";
function subscribeMotion(update: () => void) {
  const media = window.matchMedia(motionSetting);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionSetting).matches, () => false);
}

function nextAttempt(run: GameRun) {
  return run.id + ":" + (run.revision + 1);
}

// Replays and fresh attempts share a single validated template pack per document.
// Requests themselves are not shared: closing one replay can abort its own fetch.
let lastPack: ReturnType<typeof parsePack> | undefined;
async function loadPack(band: Band, signal: AbortSignal) {
  signal.throwIfAborted();
  if (lastPack?.band === band) return lastPack;
  const response = await fetch(packUrl(band), { signal });
  if (!response.ok) throw Error("Chưa mở được dữ liệu trò chơi.");
  const parsed = parsePack(await response.json());
  signal.throwIfAborted();
  if (parsed.band !== band) throw Error("Gói trò chơi chưa đúng cấp học.");
  lastPack = parsed;
  return parsed;
}

function ActiveRound({ run, cue, activity, busy, online, sound, submit, advance, intro, exitPractice, openReplay, paused = false,
  reviewHref, arcadeHref, reviewDue, failure }: {
  run: RoundView; cue: PlayCue | null; activity: string; busy: boolean; online: boolean; sound: boolean;
  submit: (answer: number[]) => void; advance: () => void;
  intro?: ArcadeIntro; exitPractice?: string; openReplay?: () => void; paused?: boolean;
  reviewHref?: string; arcadeHref?: string; reviewDue?: string; failure?: string;
}) {
  const round = run.rounds[run.index];
  const submitted = run.submitted;
  const attemptKey = run.id + ":" + run.revision;
  const skillPractice = run.request.mode === "on-loi";
  const arcade = (run.request.mode === "arcade" || skillPractice) && !intro;
  const reduced = useReducedMotion();
  const grade = useMemo(() => submitted ? gradeAnswer(round, submitted) : null, [round, submitted]);
  const playback = useMemo(() => submitted ? roundPlayback(round, submitted, grade === false) : null,
    [grade, round, submitted]);
  const fault = playback?.fault;
  const frames = Math.max(playback?.frames ?? 0, fault?.frame ?? 0);
  const stopAt = fault?.frame ?? frames;
  const [timeline, setTimeline] = useState<{ key: string; tick: number; reviewFrame?: number; stopped?: boolean; replay?: boolean }>();
  const [draft, setDraft] = useState<{ key: string; answer: number[]; edits: number; history: number[][] }>();
  const [drag, setDrag] = useState<{ key: string; phase: CardDragPhase }>();
  const dragPhase = drag?.key === attemptKey ? drag.phase : undefined;
  const dragging = dragPhase === "dragging";
  const initial = useMemo(() => run.retryDraft ?? (round.kind === "bits" ? Array<number>(round.left.length * 2).fill(0) : []),
    [round, run.retryDraft]);
  const currentDraft = draft?.key === attemptKey ? draft : undefined;
  const edited = currentDraft?.answer ?? initial;
  const answer = submitted ?? edited;
  const coachStep = !submitted && intro ? nextCoachStep(intro, edited) : undefined;

  const edit: EditAnswer = (update) => {
    if (submitted || busy || paused) return;
    setDraft((saved) => {
      const previous = saved?.key === attemptKey ? saved : undefined;
      const current = previous?.answer ?? initial;
      const next = update(current);
      if (next === current || next.length === current.length && next.every((value, i) => value === current[i])) return saved;
      const expected = intro && nextCoachStep(intro, current)?.answer;
      if (intro && (!expected || next.length !== expected.length || expected.some((value, i) => value !== next[i]))) return saved;
      const history = intro ? [] : [...(previous?.history ?? []).slice(-19), current];
      return { key: attemptKey, answer: next, edits: (previous?.edits ?? 0) + 1, history };
    });
  };

  const animate = Boolean(playback && cue?.key === attemptKey && !reduced);
  const playhead = timeline?.key === attemptKey ? timeline : undefined;
  const tick = animate ? playhead?.tick ?? 0 : stopAt + 1;
  const frame = playhead?.reviewFrame ?? Math.min(tick, stopAt);
  const playing = animate && tick <= stopAt;
  const ready = Boolean(submitted && !playing);
  const reviewing = ready && Boolean(fault);
  const showFault = fault?.frame === frame;
  const checked = grade !== null && ready;
  const correct = grade === true;
  const last = run.index + 1 === run.rounds.length;
  const label = skillPractice ? busy ? "Đang đổi bài…" : "Bài ôn khác"
    : !correct ? run.hearts === 0 && !run.guided ? "Luyện với Bíp" : "Thử lại"
    : run.guided || last ? "Xem kết quả" : "Lượt tiếp theo";

  const heading = useRef<HTMLHeadingElement>(null);
  const cabinet = useRef<HTMLElement>(null);
  const action = useRef<HTMLButtonElement>(null);
  const reviewBack = useRef<HTMLButtonElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const sounded = useRef<string>(null);
  const revealed = useRef<string>(null);
  const touchStart = useRef<{ key: string; pointer: number; x: number; y: number }>(null);
  const handledTouch = useRef(0);

  useEffect(() => {
    if (paused || playhead?.stopped) return;
    if(playhead?.replay){
      const timer=window.setTimeout(()=>setTimeline({key:attemptKey,tick:stopAt+1,reviewFrame:frame+1,replay:frame+1<frames}),420);
      return ()=>window.clearTimeout(timer);
    }
    if (!playing) return;
    const delay = tick === 0 ? (intro ? 180 : 130)
      : intro ? 365
      : arcade && round.kind === "bits" ? 335
      : tick === stopAt ? 195 : frames > 9 ? 105 : 215;
    const timer = window.setTimeout(() => setTimeline({ key: attemptKey, tick: tick + 1 }), delay);
    return () => window.clearTimeout(timer);
  }, [arcade, attemptKey, frames, intro, paused, playing, round.kind, stopAt, tick, playhead, frame]);

  useEffect(() => {
    if (dragPhase !== "placed" && dragPhase !== "rejected") return;
    const timer = window.setTimeout(() => setDrag((value) => value === drag ? undefined : value), 430);
    return () => window.clearTimeout(timer);
  }, [drag, dragPhase]);

  useEffect(() => {
    if (intro) return;
    if (ready) (reviewing ? reviewBack : action).current?.focus({ preventScroll: true });
    else if (!submitted) heading.current?.focus({ preventScroll: Boolean(run.retryDraft) });
  }, [attemptKey, intro, ready, reviewing, run.retryDraft, submitted]);

  useEffect(() => {
    if (!intro) return;
    if (playing || ready) {
      const field = cabinet.current?.querySelector(".play-field");
      const coach = cabinet.current?.querySelector(".arcade-coach");
      if (field && coach && field.getBoundingClientRect().top < coach.getBoundingClientRect().bottom) {
        field.scrollIntoView({ block: "start" });
      }
    }
    if (playing) return;
    const control = coachStep ? cabinet.current?.querySelector<HTMLButtonElement>("[data-coach-target]") : action.current;
    control?.focus({ preventScroll: true });
    if (exitPractice && coachStep) control?.scrollIntoView({ block: "nearest" });
  }, [intro, coachStep, playing, ready, exitPractice]);

  useEffect(() => {
    if (checked && !paused && sound && cue?.key === attemptKey && sounded.current !== attemptKey) {
      sounded.current = attemptKey;
      const controller = new AbortController();
      void playTone(correct, controller.signal).catch(() => {});
      return () => controller.abort();
    }
  }, [attemptKey, checked, correct, cue, paused, sound]);

  useLayoutEffect(() => {
    if (!arcade || !submitted || paused) return;
    if (!reviewing && (cue?.key !== attemptKey || revealed.current === attemptKey)) return;
    const instrument = (reviewing && showFault ? cabinet.current?.querySelector("[data-review-target]") : null)
      ?? cabinet.current?.querySelector("[data-playback-view]");
    if (!instrument) return;
    revealed.current = attemptKey;
    const bounds = instrument.getBoundingClientRect();
    const rack = instrument.closest(".bit-rack")?.getBoundingClientRect();
    const dockTop = dock.current?.getBoundingClientRect().top ?? window.innerHeight;
    if (bounds.top < 8 || bounds.top + Math.min(bounds.height, 156) > Math.min(dockTop, window.innerHeight)) {
      instrument.scrollIntoView({ block: "start" });
    } else if (rack && (bounds.left < rack.left || bounds.right > rack.right)) {
      instrument.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, [arcade, attemptKey, cue, frame, paused, reviewing, showFault, submitted]);

  const displayedHearts = playing ? cue?.hearts ?? run.hearts : run.hearts;
  const feedback = ready && submitted && !reviewing ? feedbackFor(round, submitted) : null;
  const actionLabel = round.kind === "screen" ? "In thử" : round.kind === "debug" || round.kind === "robot" ? "Chạy thử" : "Kiểm tra";
  const pose = reviewing ? showFault ? "point" : "aim"
    : checked ? correct ? "good" : "try" : playing || arcade && busy ? "work" : dragging ? "reach"
    : arcade && dragPhase === "placed" ? "place" : arcade && dragPhase === "rejected" ? "miss"
    : currentDraft || run.retryDraft ? "aim" : "idle";
  const look = round.kind === "search" && answer.length ? 2 * answer[0] / (round.values.length - 1) - 1
    : round.kind === "robot" && round.mode === "predict" && answer.length ? (answer[0] % 5) / 2 - 1 : 1;
  const signal = reviewing ? attemptKey + ":step:" + frame : arcade && currentDraft ? attemptKey + ":" + currentDraft.edits : undefined;
  const inline = !arcade && !intro && !submitted && !run.guided && (round.kind === "screen" || round.kind === "robot" && round.mode === "order");
  const canRun = !coachStep && validAnswer(round, edited);
  const canUndo = Boolean(currentDraft?.history.length) && !submitted && !busy && !paused && !dragging;
  function undo() {
    if (!canUndo || !currentDraft) return;
    const history = currentDraft.history;
    setDraft({ key: attemptKey, answer: history[history.length - 1], edits: currentDraft.edits + 1, history: history.slice(0,-1) });
  }
  const capacity = round.kind === "screen" ? round.target.length : round.kind === "robot" && round.mode === "order" ? round.answer.length : 0;
  const prompt = capacity ? "Thêm " + (capacity - edited.length) + " thẻ lệnh"
    : round.kind === "width" ? "Chọn số bit" : round.kind === "debug" ? "Chọn vòng lặp"
    : round.kind === "robot" && round.mode === "repair" ? "Chọn lệnh thay thế" : "Chọn một ô";
  const coachStage = ready ? "done" : playing ? "playing" : coachStep ? "step" : "run";
  const coachText = ready ? round.explanation : playing ? "Nhìn máy chạy từng bước."
    : coachStep?.prompt ?? `Bấm “${actionLabel}” nhé.`;
  const reviewTitle = (showFault ? "Lỗi đầu tiên · " : "") + (frame === 0 ? "Ban đầu" : `Bước ${frame}/${frames}`);
  const hasReviewAction = (reviewing && reviewHref) || (ready && arcadeHref);
  const Title = exitPractice ? "h3" : "h1";

  function moveReview(move: number | "fault") {
    if (!reviewing || !fault || paused) return;
    setTimeline((previous) => {
      const current = previous?.key === attemptKey ? previous.reviewFrame ?? fault.frame : fault.frame;
      const next = move === "fault" ? fault.frame : Math.max(0, Math.min(frames, current + move));
      return next === current ? previous : { key: attemptKey, tick: stopAt + 1, reviewFrame: next };
    });
  }

  function startRunTouch(event: PointerEvent<HTMLButtonElement>) {
    handledTouch.current = 0;
    touchStart.current = arcade && !submitted && event.isPrimary && event.pointerType === "touch"
      ? { key: attemptKey, pointer: event.pointerId, x: event.clientX, y: event.clientY } : null;
  }

  function finishRunTouch(event: PointerEvent<HTMLButtonElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || start.key !== attemptKey || start.pointer !== event.pointerId || event.currentTarget.disabled) return;
    if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) return;
    if (!event.currentTarget.contains(document.elementFromPoint(event.clientX, event.clientY))) return;
    // A touch right after a drag may end without a browser click. Consume its click if one follows.
    handledTouch.current = performance.now();
    submit(edited);
  }

  const controls = inline ? <div className="assembly-run">
    {round.kind === "screen" && <GameMascot pose={pose} look={look} reduced={reduced} />}
    <span role="status">{canRun ? "Đủ lệnh để chạy" : prompt}</span>
    <button type="button" className="bip-button primary" disabled={busy || paused || dragging || !canRun} onClick={() => submit(edited)}>{actionLabel}</button>
  </div> : undefined;

  return <div className="play-view" data-arcade-intro={intro ? true : undefined} data-live-arcade={arcade || undefined}>
    <article className="play-cabinet" ref={cabinet} data-game={round.machine} data-inline={inline || undefined}
      data-phase={playing ? "playing" : ready ? correct ? "success" : "retry" : "edit"}>
      <header className="play-head">
        {!exitPractice && <div className="play-session">
          {run.guided || activity === round.title && run.request.mode === "luyen"
            ? <span className="game-kicker">{run.guided ? "Luyện có hướng dẫn" : "Luyện tự do"}</span>
            : <span className="game-kicker">{activity}</span>}
          <div className="play-meters">
            {!intro && !submitted && <button className="round-undo" type="button" onClick={undo} disabled={!canUndo} title="Hoàn tác thao tác vừa rồi">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 4-6 6 6 6M3 10h11a7 7 0 0 1 7 7v3"/>
              </svg>Hoàn tác
            </button>}
            {!intro && !skillPractice && <span className="round-count">Lượt {run.index + 1}/{run.rounds.length}</span>}
            {run.request.mode === "hanh-trinh" && <span className="top-hearts" role="img" aria-label={"Còn " + displayedHearts + " tim"}>
              {Array.from({ length: STARTING_HEARTS }, (_, index) => <GameMark key={index} name="heart" live={index < displayedHearts} />)}
            </span>}
            {openReplay && <ArcadeReplayButton open={openReplay} disabled={busy || dragging} />}
          </div>
        </div>}
        {!intro && !skillPractice && <div className="run-meter" aria-hidden="true">{run.rounds.map(({ id }, index) => <i key={id} data-reached={index < run.index || index === run.index && ready && correct || undefined} data-now={index === run.index || undefined} />)}</div>}
        <div className="mission-heading">
          <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="44" height="44" rx="13" fill="currentColor" fillOpacity=".09" strokeOpacity=".35" />
            <path d={{
              "xep-lenh": "M12 34h11V19h-6l6-7 6 7h-6m7 4h6v10h-6z",
              "doan-buoc": "M28 28l8 8M31 21a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 21h8m-4-4v8",
              "tim-loi": "M17 16l-7 8 7 8m14-16 7 8-7 8m-5-19-4 22",
              "dung-man-hinh": "M10 13h28v18H10zm14 18v5m-7 0h14m-15-17 3 3-3 3m7 0h6",
              "cong-bit": "M11 13h8v11h-8zm16 0h4v11h-4 8M11 31h9m-4-4v8m10-6h9m-9 5h9",
            }[round.machine]} />
          </svg>
          <Title tabIndex={-1} ref={heading}>{round.title}</Title>
        </div>
        {!intro && <p>{round.prompt}</p>}
        {run.guided && <p className="coach-line"><BipFace mood="try" />{round.hint}</p>}
      </header>

      {intro && <div className="arcade-coach" role="status" data-stage={coachStage}>
        <GameMascot pose={dragging ? "reach" : ready ? "good" : playing ? "work" : "point"} look={look} reduced={reduced}
          signal={coachStep ? coachStep.control + "-" + coachStep.index : coachStage} />
        <span>{coachText}</span>
      </div>}

      {!intro && submitted && frames > 1 && <div className="run-timeline" role="group" aria-label="Xem lại">
        <button type="button" disabled={paused || busy} aria-label={playing&&!playhead?.stopped||playhead?.replay?"Tạm dừng":"Phát lại"}
          onClick={()=>setTimeline(playing ? {key:attemptKey,tick,stopped:!playhead?.stopped}
            : {key:attemptKey,tick:stopAt+1,reviewFrame:frame===frames?0:frame,replay:!playhead?.replay})}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
            <path d={playing&&!playhead?.stopped||playhead?.replay?"M5 4h5v16H5zm9 0h5v16h-5z":"M6 3L21 12 6 21Z"}/>
          </svg>
        </button>
        <div className="round-rail">
          {reviewing && fault && <i style={{left:100*fault.frame/frames+"%"}} aria-hidden="true"/>}
          <input type="range" min={0} max={frames} value={frame} style={{"--pct":100*frame/frames+"%"} as React.CSSProperties}
            aria-label="Tua đến bước thực hiện" aria-valuetext={"Bước "+frame+" trên "+frames+(showFault?" · Lỗi đầu tiên":"")} disabled={paused || busy}
            onChange={(event) => setTimeline({key:attemptKey, tick:stopAt + 1, reviewFrame:event.currentTarget.valueAsNumber})}/>
        </div>
        <b>{frame} / {frames}</b>
      </div>}
      <GameBoard key={round.id} round={round} playback={playback} answer={answer} frame={frame} playing={playing} reduced={reduced} controls={controls}
        arcade={arcade} practice={Boolean(intro)} locked={Boolean(submitted) || busy || paused || Boolean(intro && !coachStep)}
        reviewing={reviewing} showFault={showFault} coach={coachStep} dragging={dragging} edit={edit}
        onDragChange={(phase) => setDrag(phase === "cancelled" ? undefined : { key: attemptKey, phase })} />

      {reviewing && <details className="feedback-hint board-hint"><summary>Gợi ý</summary><p>{round.hint}</p></details>}

      {!inline && <div ref={dock} className={"play-dock " + (ready ? "play-feedback" : playing ? "play-wait" : "submit-controls")}
        data-correct={checked && correct || undefined} data-result={arcade && checked ? correct ? "correct" : "wrong" : undefined}
        data-drag={arcade ? dragPhase : undefined} data-reviewing={reviewing || undefined} data-review-action={Boolean(hasReviewAction) || undefined}>
        {!intro && <div className="dock-mascot"><GameMascot pose={pose} look={look} reduced={reduced} signal={signal} /></div>}
        {!intro && <div className="dock-message" role="status">
          {!submitted && dragPhase !== "rejected" && <span className="round-prompt">{canRun ? "Sẵn sàng!" : prompt}</span>}
          {playing && !checked && <strong>{playhead?.stopped?"Đã dừng":"Đang chạy"}</strong>}
          {!checked && arcade && dragPhase === "rejected" && <strong>Thả thẻ vào khe</strong>}
          {checked && <div>
            <strong>{reviewing ? reviewTitle : correct ? "Đúng rồi!" : arcade ? "Chưa đúng" : "Xem lại bước này"}</strong>
            {reviewing && showFault && <p>{fault?.message}</p>}
            {ready && !reviewing && <p>{correct ? round.explanation : feedback}</p>}
            {ready && !correct && !reviewing && <details className="feedback-hint"><summary>Gợi ý</summary><p>{round.hint}</p></details>}
            {ready && reviewDue && <small className="practice-due">{reviewDue}</small>}
          </div>}
        </div>}
        <div className="dock-actions">
          {reviewing && reviewHref && <a className="bip-button review-suggestion" href={reviewHref}>
            <span>Ôn cùng kỹ năng</span><small>{skillLabel(round)}</small>
          </a>}
          {ready && arcadeHref && <a className="bip-button review-suggestion" href={arcadeHref}>Về ván Arcade</a>}
          {!submitted && run.guided && <button type="button" className="bip-button quiet" disabled={busy || paused} onClick={() => edit(() => solution(round))}>Đặt theo lời giải</button>}
          <button type="button" className="bip-button primary" ref={action}
            data-coach-action={Boolean(intro && !submitted && canRun) || undefined}
            disabled={busy || paused || dragging || (!submitted && !canRun)}
            onPointerDown={startRunTouch} onPointerUp={finishRunTouch} onPointerCancel={() => { touchStart.current = null; }}
            onClick={(event) => {
              if (event.detail > 0 && handledTouch.current && performance.now() - handledTouch.current < 500) return;
              if (playing) setTimeline({ key: attemptKey, tick: stopAt + 1 });
              else if (ready) advance();
              else submit(edited);
            }}>
            {playing ? fault ? "Tới chỗ sai" : "Xem kết quả ngay" : ready ? intro ? exitPractice ?? "Vào thử thách" : label : actionLabel}
          </button>
        </div>
        {reviewing && <div className="review-controls" role="group" aria-label="Tua từng bước">
          <button type="button" className="bip-button" ref={reviewBack} aria-disabled={frame === 0} onClick={() => moveReview(-1)}>
            <span className="chevron left" aria-hidden="true" />Lùi 1 bước
          </button>
          <button type="button" className="bip-button" aria-disabled={showFault} onClick={() => moveReview("fault")}>Về chỗ sai</button>
          <button type="button" className="bip-button" aria-disabled={frame === frames} onClick={() => moveReview(1)}>
            Tiến 1 bước<span className="chevron right" aria-hidden="true" />
          </button>
        </div>}
        {failure && <p className="review-error" role="alert">{failure}</p>}
      </div>}
    </article>
    {!intro && <aside className="play-sidebar" aria-label="Thông tin lượt chơi">
      <details className="game-panel source-panel"><summary>Học liệu của lượt này</summary><span>{round.source.title}</span>
        <small>{round.source.grades.map((grade) => "Lớp " + grade).join(" · ")}</small>
        {online ? <a href={round.source.url}>Xem bài gốc</a> : <small>Cần mạng để mở bài gốc.</small>}
      </details>
    </aside>}
  </div>;
}

function ArcadePractice({ round, busy = false, sound, finish, exitPractice }: {
  round: GameRound; busy?: boolean; sound: boolean; finish: () => void; exitPractice?: string;
}) {
  const intro = useMemo(() => arcadeIntro(round), [round]);
  const [submitted, setSubmitted] = useState<number[] | null>(null);
  const practice: RoundView = {
    id: "lam-thu-" + round.id, request: { mode: "arcade" }, rounds: [intro.round],
    index: 0, revision: submitted ? 1 : 0, submitted, hearts: STARTING_HEARTS, guided: false,
  };
  return <ActiveRound run={practice} intro={intro} busy={busy} online={false} sound={sound}
    activity="Làm thử cùng Bíp" exitPractice={exitPractice}
    cue={submitted ? { key: practice.id + ":1", hearts: practice.hearts } : null}
    submit={(answer) => {
      if (sound) readyAudio();
      setSubmitted(answer);
    }} advance={finish} />;
}

export function ArcadeReplay({ source, sound, exitLabel, onExit }: {
  source: ReplaySource; sound: boolean; exitLabel: string; onExit: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const [loaded, setLoaded] = useState<GameRound>();
  const [failure, setFailure] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const { band, machine, round: savedRound } = source;
  const round = savedRound ?? loaded;

  useLayoutEffect(() => {
    dialog.current?.showModal();
  }, []);

  useEffect(() => {
    if (savedRound) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      controller.abort();
      setFailure(true);
    }, 12_000);
    void loadPack(band, controller.signal).then((pack) => {
      if (controller.signal.aborted) return;
      const example = Object.values(pack.rounds).find((round) => round.machine === machine);
      if (example) setLoaded(example);
      else setFailure(true);
    }).catch(() => {
      if (!controller.signal.aborted) setFailure(true);
    }).finally(() => window.clearTimeout(timer));
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [attempt, band, machine, savedRound]);

  function close() { dialog.current?.close(); }

  return <dialog className="arcade-replay" ref={dialog} aria-labelledby="arcade-replay-title" onClose={onExit}>
    <header className="replay-bar">
      <h2 id="arcade-replay-title">Làm thử lại với Bíp</h2>
      <button className="bip-button replay-close" type="button" onClick={close} aria-label="Đóng lượt làm thử">Đóng <GameMark name="close" /></button>
    </header>
    {round ? <ArcadePractice round={round} sound={sound} finish={close} exitPractice={exitLabel} />
      : <div className="replay-loading">
        <GameMascot pose={failure ? "try" : "work"} look={1} reduced={reduced} />
        {failure ? <>
          <p role="alert">Chưa mở được bàn chơi mẫu.</p>
          <button type="button" className="bip-button primary" onClick={() => {
            setFailure(false);
            setAttempt((value) => value + 1);
          }}>Thử tải lại</button>
        </> : <p role="status">Bíp đang mở máy…</p>}
      </div>}
  </dialog>;
}

export default function GamePlay({ request, catalog, profile, commit, now, online, mounted, nextReview, consumeReviewLink }: {
  request: PlayRequest | null; catalog: GameCatalog; profile: GameProfile; commit: CommitGame; now: Date; online: boolean; mounted: boolean;
  nextReview: boolean; consumeReviewLink: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");
  const [cue, setCue] = useState<PlayCue | null>(null);
  const [replay, setReplay] = useState<ReplaySource>();
  const abort = useRef<AbortController>(null);
  const autoStarted = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const island = request && catalog[request.band];
  const spec = request && island && describePlay(island, profile, request, now);
  const run = request ? profile.runs[runKey(request)] : undefined;
  const phase = run?.phase;

  useEffect(() => {
    if (phase === "complete" || phase === "guided-complete") heading.current?.focus();
  }, [phase]);
  useEffect(() => () => abort.current?.abort(), []);

  async function begin(reviewRevision?: number) {
    if (!request || !island || busy) return;
    setFailure("");
    setCue(null);
    setBusy(true);
    const controller = new AbortController();
    abort.current = controller;
    let timedOut = false;
    const timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 12_000);
    try {
      const localExamples = request.mode === "on-loi" && savedReviewExamples(profile, request).length > 0;
      const pack = localExamples ? null : await loadPack(request.band, controller.signal);
      if (controller.signal.aborted) return;
      const id = crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
      const value = await commit((latest) => startRun(latest, island, pack, request, id, run?.id ?? null, new Date(), reviewRevision));
      const saved = value.profile.runs[runKey(request)];
      if (!saved || saved.id === run?.id) {
        setFailure(describePlay(island, value.profile, request, new Date())?.locked ?? "Dữ liệu màn đã đổi. Hãy tải lại trang rồi thử lại.");
      }
    } catch {
      if (!controller.signal.aborted || timedOut) {
        setFailure(navigator.onLine ? "Chưa tải được dữ liệu màn. Vui lòng thử lại." : "Chưa mở được gói " + BAND_LABELS[request.band] + ". Hãy tải gói khi có mạng hoặc chọn một đảo đã tải.");
      }
    } finally {
      window.clearTimeout(timer);
      if (!controller.signal.aborted || timedOut) setBusy(false);
    }
  }

  async function answer(answer: number[]) {
    if (!run || busy || replay || run.phase !== "playing") return;
    if (profile.sound) readyAudio();
    const nextCue = { key: nextAttempt(run), hearts: run.hearts };
    setCue(nextCue);
    setBusy(true);
    try {
      const next = await commit((latest) => submitAnswer(latest, run, answer, new Date()));
      if (next.profile.runs[runKey(run.request)]?.submitted !== answer) setCue(null);
      else {
        const round = run.rounds[run.index];
        recordCard(gameCard(round, run.request.band), gradeAnswer(round, answer) ? "remember" : "miss");
      }
    } finally {
      setBusy(false);
    }
  }

  async function advance() {
    if (!run || busy || replay) return;
    if (run.request.mode === "on-loi") {
      await begin(run.revision);
      return;
    }
    setBusy(true);
    try {
      await commit((latest) => advanceRun(latest, catalog, run, new Date()));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!mounted || autoStarted.current || !spec || spec.locked) return;
    if (nextReview) consumeReviewLink();
    const newReview = nextReview && run?.request.mode === "on-loi" && run.phase === "feedback";
    if (run && !newReview) return;
    autoStarted.current = true;
    void begin(newReview ? run?.revision : undefined);
  });

  if (!request || !island || (!spec && !run)) return <section className="game-panel play-welcome">
    <BipFace /><h1 tabIndex={-1} ref={heading}>Sân chơi của Bíp</h1>
    <p>{mounted ? "Chọn màn trên Quần đảo hoặc mở một máy trong Arcade." : "Đang mở sân chơi…"}</p>
    <a className="bip-button quiet" href={GAME_PATHS.islands}>Mở Quần đảo</a>
  </section>;

  if (!run && spec) return <section className="game-panel play-welcome">
    <GameMascot pose={busy ? "work" : "idle"} look={0} reduced={false} />
    <p className="game-kicker">{island.title} · {BAND_LABELS[request.band]}</p>
    <h1 tabIndex={-1} ref={heading}>{spec.title}</h1>
    {busy && <p role="status">Đang mở máy…</p>}
    {(spec.locked || failure) && <p role="alert" className="notice">{spec.locked || failure}</p>}
    <div className="result-actions">
      {failure && !spec.locked && <button type="button" className="bip-button primary" onClick={() => void begin()} disabled={busy}>Thử tải lại</button>}
      {failure && <a className="bip-button quiet" href={GAME_PATHS.islands + "#goi-" + request.band}>Gói {BAND_LABELS[request.band]}</a>}
      <a className="bip-button quiet" href={returnPath(request)}>Quay về</a>
    </div>
  </section>;

  if (!run) return null;
  const round = run.rounds[run.index];
  const skillPractice = request.mode === "on-loi";
  const review = skillPractice ? profile.skillReviews[runKey(request)] : undefined;
  const reviewHref = request.mode === "arcade" ? playUrl(skillReviewRequest(request.band, round), true) : undefined;
  const original = { band: request.band, id: round.machine, mode: "arcade" } as const;
  const arcadeHref = skillPractice && profile.runs[runKey(original)] ? playUrl(original) : undefined;
  const activity = spec?.title ?? round.title;
  const finished = run.phase === "complete" || run.phase === "guided-complete";
  const openReplay = request.mode === "arcade" ? () => setReplay({ band: request.band, machine: round.machine, round }) : undefined;
  const replayDialog = replay && <ArcadeReplay source={replay} sound={profile.sound}
    exitLabel={finished ? "Về kết quả" : "Quay lại ván"} onExit={() => setReplay(undefined)} />;

  if (request.mode === "arcade" && !profile.arcadeIntro[round.machine] && !replay) {
    return <ArcadePractice key={run.id} round={round} busy={busy} sound={profile.sound} finish={async () => {
      if (busy) return;
      setBusy(true);
      try {
        await commit((latest) => latest.arcadeIntro[round.machine] ? latest : {
          ...latest, arcadeIntro: { ...latest.arcadeIntro, [round.machine]: true },
        });
      } finally {
        setBusy(false);
      }
    }} />;
  }

  if (finished) {
    const guided = run.phase === "guided-complete";
    const upcoming = request.mode === "hanh-trinh" && nextStage(profile, island);
    return <><section className="game-panel play-welcome play-result">
      <span className="result-emblem" aria-hidden="true"><GameMark name={run.earnedTrophy ? "cup" : run.earnedStar ? "star" : guided ? "chip" : "check"} /></span>
      <p className="game-kicker">{activity}</p>
      <h1 tabIndex={-1} ref={heading}>{guided ? "Luyện xong rồi!" : run.earnedTrophy ? "Cúp " + island.trophy : run.earnedStar ? "Bạn nhận được một sao!" : "Hoàn thành!"}</h1>
      {!guided && <div className="round-award">
        <strong>{run.firstTry} / {run.rounds.length}</strong>
        <span>lượt đúng ngay lần đầu</span>
        <div aria-hidden="true">{run.rounds.map((r,i) => <i key={r.id} data-lit={i < run.firstTry || undefined} />)}</div>
      </div>}
      <p>{guided ? "Bạn đã làm lại với Bíp. Hãy thử màn một lần nữa để tiếp tục hành trình."
        : run.earnedTrophy ? island.part + " đã được khởi động trong Xưởng Bíp."
        : request.mode === "thuong" && !run.earnedStar ? "Bạn đã hoàn thành lượt này. Hôm nay đã dùng hết lượt thưởng."
        : run.firstTry === run.rounds.length ? "Trọn vẹn! Bíp không phải sửa một lệnh nào." : "Bạn đã vượt qua mọi lượt. Chơi lại để thử phá kỷ lục nhé!"}</p>
      {failure && <p role="alert" className="notice">{failure}</p>}
      <div className="result-actions">
        {!guided && upcoming && <a className="bip-button primary" href={playUrl({ band: island.band, id: upcoming.id, mode: "hanh-trinh" })}>Màn tiếp theo</a>}
        <button type="button" className={"bip-button " + (guided || !upcoming ? "primary" : "quiet")} disabled={busy || Boolean(spec?.locked)} onClick={() => void begin()}>
          {busy ? "Đang mở…" : guided ? "Thử lại màn" : request.mode === "thuong" ? "Thử thách tiếp" : "Chơi lại"}
        </button>
        {openReplay && <ArcadeReplayButton open={openReplay} disabled={busy} />}
        <a className="bip-button quiet" href={returnPath(request)}>{request.mode === "hanh-trinh" ? "Về bản đồ" : request.mode === "arcade" ? "Về Arcade" : "Về xưởng"}</a>
      </div>
      {spec?.locked && <p className="fine-print">{spec.locked}</p>}
      {online ? <a className="subtle-link" href={round.source.url}>Xem bài gốc</a> : <p className="fine-print">Bài gốc sẽ mở khi có kết nối.</p>}
    </section>{replayDialog}</>;
  }

  return <>
    <ActiveRound key={run.id} run={run} cue={cue} activity={activity} busy={busy} online={online} sound={profile.sound}
      submit={(choice) => void answer(choice)} advance={() => void advance()} openReplay={openReplay} paused={Boolean(replay)}
      reviewHref={reviewHref} arcadeHref={arcadeHref} reviewDue={review ? reviewDueLabel(review.dueOn, now) : undefined} failure={failure} />
    {replayDialog}
  </>;
}

