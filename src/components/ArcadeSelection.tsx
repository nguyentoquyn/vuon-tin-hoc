import { ContestDoor } from "./contest/ContestDoor";
import { Suspense, useState } from "react";
import { ArcadeCabinet, MachineSample } from "./ArcadeCabinet.tsx";
import { BAND_LABELS, BANDS, MACHINES, MACHINE_IDS, playUrl, skillLabel, type Band, type GameCatalog, type Machine } from "../lib/game/model.ts";
import { localDay, reviewDueLabel, runKey, scheduledReviews, type GameProfile } from "../lib/game/progress.ts";
import type { ReplaySource } from "./GamePlay.tsx";
import { ArcadeReplay, ArcadeReplayButton } from "./GameEntry.tsx";
import { BandPicker } from "./GamePicker.tsx";

export function Arcade({ catalog, profile, now, choose, initialMachine }: {
  catalog: GameCatalog; profile: GameProfile; now: Date; choose: (band: Band) => void; initialMachine?: Machine;
}) {
  const [replay, setReplay] = useState<ReplaySource>();
  const band = profile.band ?? "thpt";
  const counts = (band: Band, id: Machine) => Object.values(catalog[band].rounds).filter((round) => round.machine === id).length;
  const firstForBand = (band: Band) => band === "thpt" && counts(band, "tim-loi") ? "tim-loi" : MACHINE_IDS.find((id) => counts(band, id)) ?? MACHINE_IDS[0];
  const current = initialMachine ?? firstForBand(band);
  const machine = MACHINES[current];
  const available = BANDS.filter((candidate) => counts(candidate, current));
  const total = counts(band, current);
  const key = runKey({ band, id: current, mode: "arcade" });
  const score = profile.arcade[key];
  const active = profile.runs[key];
  const continuing = active?.phase === "playing" || active?.phase === "feedback";
  const sampleBand = total ? band : available[0];
  const appointments = scheduledReviews(profile, catalog);
  const today = localDay(now);
  const [dueOnly, setDueOnly] = useState(false);
  const due = appointments.filter(({ entry }) => entry.dueOn <= today);
  const later = appointments.slice(due.length);

  function selectMachine(id: Machine) {
    const url = new URL(location.href);
    url.searchParams.set("may", id);
    url.hash = "";
    history.replaceState(history.state, "", url);
    window.dispatchEvent(new Event("game-machine"));
  }

  function openReplay() {
    if (!sampleBand) return;
    const run = profile.runs[runKey({ band: sampleBand, id: current, mode: "arcade" })];
    setReplay({ band: sampleBand, machine: current, round: run?.rounds[run.index] });
  }

  return <>
    <header className="game-pagehead arcade-heading">
      <div className="arcade-sign">
        <svg aria-hidden="true" viewBox="0 0 48 48" width="45" height="45" fill="none" strokeLinejoin="round">
          <path d="M4 30 13 22H36L44 30V41H4Z" fill="#796db6" stroke="#cfbbff" strokeWidth="2"/>
          <path d="M4 30H44L36 22H13Z" fill="#c5acff"/>
          <path d="M18 25 14 12" stroke="#e3f6ff" strokeWidth="4" strokeLinecap="round"/>
          <path d="M30 25H35M10 35H21" stroke="#18273d" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="13" cy="10" r="8" fill="#ff8c76"/><circle cx="11" cy="8" r="2.5" fill="#fff2cf"/>
          <path d="M33 4V16M27 10H39" stroke="#ffe47f" strokeWidth="3"/>
        </svg>
        <h1>Arcade</h1>
        {due.length > 0 && <a className="due-ticket" href={"?may=" + current + "#lich-on"}>Ôn ngay · {due.length}</a>}
      </div>
      <div className="arcade-heading-tools">
        <BandPicker band={band} choose={(next) => {
          choose(next);
          selectMachine(counts(next, current) ? current : firstForBand(next));
        }} />

      </div>
    </header>
    <ContestDoor />
    <div className="arcade-workbench" data-machine={current}>
      <section className="arcade-shelf" aria-labelledby="arcade-shelf-heading">
        <h2 id="arcade-shelf-heading">Chọn máy <span aria-hidden="true">0{MACHINE_IDS.indexOf(current)+1} / 0{MACHINE_IDS.length}</span></h2>
        <div className="machine-list" role="group" aria-labelledby="arcade-shelf-heading">
          {MACHINE_IDS.map((id, index) => <button type="button" key={id} className="machine-selector" data-machine={id}
            onKeyDown={(event) => {
              if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
              const offset = ["ArrowRight","ArrowDown"].includes(event.key) ? 1 : ["ArrowLeft","ArrowUp"].includes(event.key) ? -1 : 0;
              if (!offset && event.key !== "Home" && event.key !== "End") return;
              event.preventDefault();
              const next = event.key === "Home" ? 0 : event.key === "End" ? MACHINE_IDS.length - 1 :
                (index + MACHINE_IDS.length + offset) % MACHINE_IDS.length;
              selectMachine(MACHINE_IDS[next]);
              event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
            }}
            aria-label={MACHINES[id].title} aria-pressed={id === current} aria-controls="arcade-machine-detail" onClick={() => selectMachine(id)}>
            <ArcadeCabinet machine={id} />
            <span className="machine-full">{MACHINES[id].title}
              <small>{BANDS.filter(candidate => counts(candidate, id)).map(candidate => BAND_LABELS[candidate]).join(" · ")}</small>
            </span>
            <span className="machine-short" aria-hidden="true">{MACHINES[id].shortTitle}</span>

          </button>)}
        </div>
      </section>
      <article id="arcade-machine-detail" className="arcade-bench" data-machine={current} aria-labelledby="machine-heading">
        <div className="arcade-spotlight" aria-hidden="true" key={current}>
          <svg viewBox="0 0 320 232" fill="none" stroke="currentColor" strokeWidth="2">
            <ellipse cx="160" cy="201" rx="116" ry="19" opacity=".4"/>
            <ellipse cx="160" cy="201" rx="99" ry="13" strokeDasharray="9 9"/>
            <path d="M35 73V46H62M258 46H285V73M16 126H36M26 116V136M298 89V103M291 96H305"/>
            <path d="M89 25H94V30H89ZM267 153H273V159H267ZM240 16H244V20H240ZM49 154H56V161H49Z" fill="currentColor"/>
          </svg>
          <img src={machine.art} alt="" decoding="async" onError={event => {event.currentTarget.hidden = true;}}/>
          <ArcadeCabinet machine={current}/>
        </div>
        <div className="machine-caption">
          <div className="machine-info" aria-live="polite" aria-atomic="true">
            <span className="arcade-serial">Máy 0{MACHINE_IDS.indexOf(current)+1} · {available.map(candidate => BAND_LABELS[candidate]).join(" / ")}</span>
            <h2 id="machine-heading">{machine.title}</h2>
            {sampleBand && <MachineSample key={current + sampleBand} machine={current} band={sampleBand} />}
            <p className="machine-record">{continuing ? "Đang chơi · Lượt " + (active.index+1) + "/" + active.rounds.length : total
              ? score === undefined ? total + " thử thách · " + BAND_LABELS[band] : "Kỷ lục " + score + "/" + total + " đúng lần đầu"
              : "Chọn " + available.map((team) => BAND_LABELS[team]).join(" hoặc ") + " để chơi máy này."}</p>
          </div>
          <div className="machine-actions">
            {total ? <a className="bip-button primary" href={playUrl({ band, id: current, mode: "arcade" })}>{continuing ? "Chơi tiếp" : "Vào máy"}</a>
              : available.map((variant) => <a className="bip-button primary" href={playUrl({ band: variant, id: current, mode: "arcade" })} key={variant}>Chơi tuyến {BAND_LABELS[variant]}</a>)}
            {sampleBand && <ArcadeReplayButton open={openReplay} />}
          </div>
        </div>
      </article>
    </div>
    <details id="lich-on" className="game-panel arcade-study" aria-labelledby="arcade-study-title" tabIndex={-1}>
      <summary id="arcade-study-title">Lịch ôn với Bíp{appointments.length > 0 && <span> · {due.length ? due.length + " đến hạn" : appointments.length + " kỹ năng"}</span>}</summary>
      {appointments.length > 0 ? <>
        <div className="review-filter" role="group" aria-label="Lọc lịch ôn">
          <button type="button" aria-pressed={!dueOnly} onClick={() => setDueOnly(false)}>Tất cả ({appointments.length})</button>
          <button type="button" aria-pressed={dueOnly} onClick={() => setDueOnly(true)}>Đến hạn ({due.length})</button>
        </div>
        <p>Những kỹ năng từng làm sai sẽ quay lại sau 1, 3, 7 rồi 14 ngày khi bạn ôn đúng.</p>
        {dueOnly && !due.length && <p role="status">Hôm nay bạn đã ôn xong. Chọn “Tất cả” để xem các buổi sắp tới.</p>}
        {[due, later].map((group, index) => !group.length || (index === 1 && dueOnly) ? null : <section className="study-group" key={index}>
        <h2>{index === 0 ? "Đến hạn" : "Sắp tới"} · {group.length}</h2>
        <ul>
        {group.map(({ request, round, entry, started }) => <li key={runKey(request)}>
          <img src={MACHINES[round.machine].art} width="52" height="52" alt="" loading="lazy" decoding="async" onError={(event) => { event.currentTarget.hidden = true; }} />
          <div className="study-topic">
            <h3>{skillLabel(round)}</h3>
            <small>{BAND_LABELS[request.band]} · <a href={round.source.url}>{round.source.title} ↗</a></small>
            <time dateTime={entry.dueOn} data-due={entry.dueOn <= today || undefined}>{reviewDueLabel(entry.dueOn, now)}</time>
          </div>
          <a className="bip-button quiet" href={playUrl(request, true)} aria-label={(started ? "Tiếp tục ôn " : "Ôn ") + skillLabel(round)}>
            {started ? "Tiếp tục ôn" : entry.dueOn <= today ? "Ôn ngay" : "Ôn sớm"}
          </a>
        </li>)}
      </ul></section>)}</> : <p>Bíp sẽ lên lịch ôn những kỹ năng bạn làm sai khi chơi Arcade.</p>}
    </details>
    {replay && <Suspense fallback={<p role="status">Đang mở lượt mẫu…</p>}><ArcadeReplay source={replay} sound={profile.sound} exitLabel="Về Arcade" onExit={() => setReplay(undefined)} /></Suspense>}
  </>;
}

