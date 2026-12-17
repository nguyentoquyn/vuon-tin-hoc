import { ContestDoor } from "./contest/ContestDoor";
import { lazy, Suspense, useState } from "react";
import Bip from "./Bip";
import { BANDS, BAND_LABELS, GAME_PATHS, MACHINES, playUrl, REVIEW_SCHEDULE_PATH, skillLabel, type Band, type Machine, type GameCatalog } from "../lib/game/model.ts";
import { DAILY_ENERGY, earnedTitles, earnedTrophies, energyLeft, localDay, nextStage, resumeRun, reviewDueLabel, reviewRound, scheduledReviews, stageScore, weekPlayed, type GameProfile } from "../lib/game/progress.ts";
import { BipFace, EnergyCells, GameMark } from "./GameMarks.tsx";

import { BandPicker, partMachines } from "./GamePicker.tsx";

import { Unavailable } from "./GameEntry.tsx";
const PythonPreview = lazy(() => import("./PythonPreview.tsx").then(({ PythonPreview }) => ({ default: PythonPreview })).catch(() => ({ default: Unavailable })));

function LaunchScene({ machine, band }: { machine?: Machine; band: Band }) {
  const route = band === "tieu-hoc" && machine !== "dung-man-hinh";
  return <div className="launch-scene" aria-hidden="true">
    <svg viewBox="0 0 360 244" fill="none">
      <g stroke="currentColor" strokeWidth="3">
        <path d="M0 143h70l36 36h86M297 201h34l23 23M32 57h22l19-19h50" opacity=".4"/>
        <path d="M12 96h18m-9-9v18M85 19h12m-6-6v12M329 26h23m-11-11v22"/>
        <rect x="98" y="43" width="240" height="166" rx="20" fill="#070e19"/>
        <rect x="98" y="36" width="240" height="166" rx="20" fill="#1c3340"/>
        <rect x="109" y="48" width="218" height="141" rx="12" fill="#0a1522" stroke="#0b1624"/>
      </g>
      <g fontFamily="monospace" fontWeight="bold" fill="currentColor">
        <circle cx="127" cy="67" r="4" fill="#ff9d70"/><circle cx="140" cy="67" r="4" fill="#ffdf66"/>
        <circle cx="153" cy="67" r="4"/><path d="M120 79H317" stroke="#32475b" strokeWidth="2"/>
        <text x="310" y="72" fontSize="14" textAnchor="end">{machine ? MACHINES[machine].shortTitle : "Hoàn tất"}</text>
        {!machine ? <path d="M195 128l22 22 42-46" stroke="currentColor" strokeWidth="12" fill="none"/> :
          route ? <>
            <path d="M145 87v92m40-92v92m40-92v92m40-92v92m40-92v92M123 112h192m-192 38h192" stroke="#213446" strokeWidth="2"/>
            <path d="M142 167h63v-37h76" stroke="currentColor" strokeWidth="5" strokeDasharray="8 5" fill="none"/>
            <path d="M282 135V93l28 10-28 12" fill="#ffca69" stroke="#ffca69" strokeWidth="4"/>
          </> : machine === "dung-man-hinh" ?
            <g fontSize="21"><text x="162" y="114">&gt; print()</text><text x="162" y="153" fill="#ffdc85">★ ★ ★</text></g> :
          machine === "tim-loi" ? <g fontSize="18">
            <text x="157" y="117">i = 0</text>
            <text x="157" y="150" fill="#ffbd84">i = i + ?</text>
          </g> :
          <g fontSize="20" textAnchor="middle">
            {(machine === "cong-bit" ? ["0","1","1","1"] : ["3","7","?","15"]).map((digit,i) =>
              <g key={i} transform={"translate("+(164+42*i)+" 118)"}>
                <rect width="35" height="40" x="-17" y="-19" fill={i===2?"#ffce73":"#1d3446"} rx="6"/>
                <text y="8" fill={i===2?"#102235":"currentColor"}>{digit}</text>
              </g>)}
            <text x="248" y="169">{machine==="cong-bit"?"+ 1":"↑"}</text>
          </g>}
      </g>
      <ellipse cx="83" cy="213" rx="72" ry="17" fill="#060c17" stroke="currentColor" strokeWidth="3"/>
      <path className="launch-token" d="m297 183 8 14 17 3-12 13 2 17-15-8-16 8 3-17-12-13 17-3Z" fill="#ffcc57" stroke="#ffec9c" strokeWidth="3"/>
    </svg>
    <span className="mascot-stand"><Bip pose="hello" look={.6} signal={machine}/></span>
  </div>;
}

export function Workshop({ catalog, profile, now, choose }: {
  catalog: GameCatalog; profile: GameProfile; now: Date; choose: (band: Band) => void;
}) {
  const band = profile.band ?? "tieu-hoc";
  const island = catalog[band];
  const next = island && nextStage(profile, island);
  const resume = band && resumeRun(profile, band);
  const suggestion = island && reviewRound(profile, island);
  const appointments = scheduledReviews(profile, catalog);
  const today = localDay(now);
  const due = appointments.filter(({entry}) => entry.dueOn <= today);
  const nextReview = due.find(({request}) => request.band === band) ?? due[0];
  const week = weekPlayed(profile, now);
  const trophies = earnedTrophies(profile, catalog);
  const titles = earnedTitles(profile, catalog);
  const stars = Object.values(profile.bonus).reduce((count, ids) => count + ids.length, 0);
  const energy = energyLeft(profile, now);
  const [practice, setPractice] = useState(false);
  const completed = island.stages.filter(({id}) => stageScore(profile, band, id) !== undefined).length;
  const target = resume?.request ?? (next && {band, mode: "hanh-trinh" as const, id: next.id});
  const round = resume?.rounds[resume.index] ?? (next && island.rounds[next.rounds[0]]);
  const headline = resume ? round?.title ?? "Chơi tiếp" : next?.title ?? "Đã chinh phục đảo!";
  const mission = resume && round ? skillLabel(round) : next?.description ?? island.trophy;

  return <>
    <section className="launch-dock" aria-labelledby="workshop-heading" data-band={band}>
      <div className="launch-copy">
        <p className="launch-path"><i aria-hidden="true" /> {resume ? "Đang chơi" : "Nhiệm vụ"} · {island.title}</p>
        <h1 id="workshop-heading">{headline}</h1>
        <BandPicker band={band} choose={choose} />
        <div className="launch-progress" aria-live="polite">
          <p>{mission}</p>
          <span>{resume ? "Lượt " + (resume.index + 1) + "/" + resume.rounds.length : round ? MACHINES[round.machine].shortTitle : "Đã nhận cúp"}</span>
          <small>{completed}/{island.stages.length} màn</small>
          <div>{island.stages.map(({id})=><i key={id} data-clear={stageScore(profile,band,id)!==undefined} />)}</div>
        </div>
        <div className="launch-cta">
          <a href={target ? playUrl(target) : GAME_PATHS.islands}>
            <span aria-hidden="true">▶</span> {resume ? "Chơi tiếp" : next ? "Vào màn" : "Chọn đảo khác"}
          </a>
          <a href={GAME_PATHS.islands + "#" + band}>Xem hành trình <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <LaunchScene key={band} band={band} machine={round?.machine} />
    </section>

    {nextReview && <a className="due-call" href={playUrl(nextReview.request, true)}>
      <BipFace /><span><strong>Đến giờ ôn · {BAND_LABELS[nextReview.request.band]}</strong><small>{skillLabel(nextReview.round)}</small></span>
      <b>Ôn ngay →</b>
    </a>}
    <nav className="workshop-routes" aria-label="Khám phá xưởng">
      <a href={GAME_PATHS.islands}>
        <svg viewBox="0 0 56 52" aria-hidden="true" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="3">
          <path d="M3 12 20 5l16 6 17-6v36l-17 6-16-6-17 6Z" fill="currentColor" fillOpacity=".16"/>
          <path d="M20 6v35M36 12v34" opacity=".55"/><path strokeDasharray="4 3" d="M9 35q5-18 17-9t18-9"/>
          <path d="m39 12 9 9m0-9-9 9" stroke="#ffcc57"/>
        </svg>
        <span><strong>Quần đảo</strong><small>{trophies.length}/{BANDS.length} cúp đã nhận</small></span>
        <span aria-hidden="true">↗</span>
      </a>
      <a href={GAME_PATHS.arcade}>
        <svg viewBox="0 0 56 52" aria-hidden="true" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="3">
          <path d="m4 32 9-9h32l7 9v13H4z" fill="currentColor" fillOpacity=".22"/><path d="M4 33h48M19 29V11"/>
          <circle cx="19" cy="11" r="8" fill="#ff98bd"/><path d="M32 28h6m2 0h5M10 39h11"/>
        </svg>
        <span><strong>Arcade</strong><small>Chơi nhanh theo kỹ năng</small></span>
        <span aria-hidden="true">↗</span>
      </a>
    </nav>
    <ContestDoor />
    <div className="workshop-below">
      {island && <details className="game-panel daily-panel">
        <summary>Việc hôm nay <small>{energy} lượt thưởng</small></summary>
        <div className="panel-title">
          <h2>Lượt thưởng</h2>
          <span className="energy-text" role="img" aria-label={energy + " lượt thưởng còn lại"}><EnergyCells energy={energy} total={DAILY_ENERGY} /></span>
        </div>
        {island && suggestion?.round ? <>
          {appointments.length ? <a className="mission" href={REVIEW_SCHEDULE_PATH}>
            <BipFace /><span><strong>Lịch ôn</strong><small>{reviewDueLabel(appointments[0].entry.dueOn, now)}</small></span>
          </a> : <a className="mission" href={playUrl({ band: island.band, mode: "luyen", id: suggestion.round.id })}>
            <GameMark name={suggestion.pending ? "controls" : "chip"} />
            <span><strong>{suggestion.pending ? "Ôn chỗ từng sai" : "Khám phá một kỹ năng"}</strong><small>{suggestion.round.title}</small></span>
          </a>}
          {next && <a className="mission" href={playUrl({ band: island.band, mode: "hanh-trinh", id: next.id })}>
            <GameMark name="chip" /><span><strong>Màn tiếp theo</strong><small>{next.title}</small></span>
          </a>}
          {energy > 0 && <a className="mission bonus-mission" href={playUrl({ band: island.band, mode: "thuong", id: "ngay" })}>
            <GameMark name="star" /><span><strong>Thử thách thưởng</strong><small>Nhận một sao khi hoàn thành</small></span>
          </a>}
          {energy === 0 && <p className="fine-print">Lượt thưởng nạp lại ngày mai. Bạn vẫn có thể luyện tập.</p>}
        </> : <p className="fine-print">Chọn cấp học để xem nhiệm vụ vừa sức.</p>}
        <div className="game-week">
          <div><strong>{week.filter(({ played }) => played).length}/7 ngày</strong><small>Tuần này</small></div>
          <ol aria-label="Số ngày đã chơi trong tuần">{week.map(({ today, played }, index) =>
            <li key={index} data-played={played || undefined} data-today={today || undefined}
              aria-label={["Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy", "Chủ nhật"][index] + (today ? ", hôm nay" : "") + (played ? ", đã chơi" : "")}>
              {played ? <GameMark name="check" /> : ["T2", "T3", "T4", "T5", "T6", "T7", "CN"][index]}
            </li>)}</ol>
        </div>
      </details>}
      <details className="game-panel repair-panel">
        <summary>Tiến độ và thành tích <small>{stars} sao</small></summary>
        <div className="panel-title"><h2>Tiến độ xưởng</h2><a href={GAME_PATHS.islands}>Mở bản đồ</a></div>
        <div className="workshop-parts">
          {BANDS.map((band) => {
            const { title, part, stages } = catalog[band];
            const count = stages.filter(({ id }) => stageScore(profile, band, id) !== undefined).length;
            return <a key={band} href={GAME_PATHS.islands + "#" + band} className="part" data-band={band} data-powered={count === stages.length || undefined}>
              <img src={MACHINES[partMachines[band]].art} alt="" width="80" height="80" loading="lazy" />
              <strong>{part}</strong>
              <span className="part-ticks" aria-hidden="true">{stages.map(({ id }, index) => <i key={id} data-filled={index < count || undefined} />)}</span>
              <small>{count === stages.length ? "Đã khởi động" : count + "/" + stages.length + " màn"} <span className="visually-hidden">· {title}</span></small>
            </a>;
          })}
        </div>
        <div className="cabinet-trophies" id="thanh-tich" tabIndex={-1}>
          <h3>Thành tích</h3>
          {trophies.length || titles.length || stars ? <div className="badge-list">
            {trophies.map((band) => <span className="award-badge" key={band}><GameMark name="cup" />{catalog[band].trophy}</span>)}
            {titles.map((title) => <span className="award-badge" key={title}><GameMark name="chip" />{title}</span>)}
            {stars > 0 && <span className="award-badge"><GameMark name="star" />{stars} sao nhiệm vụ</span>}
          </div> : <p className="fine-print">Hoàn thành thử thách cuối đảo để nhận cúp đầu tiên.</p>}
        </div>
      </details>
    </div>
    <details className="workshop-code" onToggle={event => { if (event.currentTarget.open) setPractice(true); }}>
      <summary><span aria-hidden="true">&gt;_</span> Thử một vòng lặp Python</summary>
      {practice && <Suspense fallback={<p role="status">Đang mở bàn thử…</p>}><PythonPreview /></Suspense>}
      <a href={playUrl({ band: "thpt", mode: "arcade", id: "tim-loi" })}>Thử thách sửa vòng lặp →</a>
    </details>
  </>;
}
