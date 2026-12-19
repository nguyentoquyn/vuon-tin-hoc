import { BAND_LABELS, BANDS, MACHINES, playUrl, type Band, type GameCatalog } from "../lib/game/model.ts";
import { nextStage, stageScore, stageUnlocked, type GameProfile } from "../lib/game/progress.ts";
import { GameMark } from "./GameMarks.tsx";
import { partMachines } from "./GamePicker.tsx";
import type { OfflineGame } from "./gameOffline.ts";

export function OfflinePack({ band, offline }: { band: Band; offline: OfflineGame }) {
  const downloaded = offline.packs[band];
  const pending = offline.busy[band];
  const newVersion = downloaded && offline.release && downloaded !== offline.release;
  return <div className="pack-line" id={"goi-" + band} tabIndex={-1} aria-label={"Gói " + BAND_LABELS[band]}>
    <strong>Gói {BAND_LABELS[band]}{offline.sizes[band] && (!downloaded || newVersion) ? " · "+offline.sizes[band] : ""}</strong>
    {downloaded && <span className="pack-done" role="status"><GameMark name="check" /> {newVersion?"Có bản mới":"Đã tải"}</span>}
    {pending && <progress aria-label={"Đang tải gói "+BAND_LABELS[band]}/>}
    {(!downloaded || newVersion) && <button type="button" className="bip-button quiet" disabled={!offline.ready || !offline.online || pending} onClick={() => void offline.download(band)}>
      {pending ? "Đang tải…" : newVersion ? "Cập nhật gói" : "Tải đảo để chơi offline"}
    </button>}
    {!offline.online && !downloaded && <p role="status">Kết nối mạng để tải đảo này.</p>}
    {offline.error[band] && <p className="notice" role="alert">{offline.error[band]}</p>}
  </div>;
}

export function IslandMap({ catalog, profile, offline, routeHash }: { routeHash?: string; catalog: GameCatalog; profile: GameProfile; offline: OfflineGame }) {
  const current = BANDS.find(band => routeHash === "#" + band || routeHash === "#goi-" + band) ?? profile.band ?? "tieu-hoc";
  const active = catalog[current];
  const next = nextStage(profile, active);
  const count = (band: Band) => catalog[band].stages.filter(({ id }) => stageScore(profile, band, id) !== undefined).length;
  return <>
    <header className="game-pagehead">
      <div><p className="game-kicker">Hành trình · 3 đảo</p><h1>Quần đảo tri thức</h1></div>
      <p>Vượt qua từng trạm để mang linh kiện về Xưởng Bíp.</p>
    </header>
    <div className="atlas-hub">
      <figure className="survey-map journey-atlas">
        <div className="atlas-sea">
          <img src="/game/art/ban-do.webp" width="1240" height="639" alt="Bản đồ ba đảo với đường đáp robot, tuyến ra-đa và xưởng điện tử." />
          {BANDS.map((band, i) => <a className="atlas-pin" href={"#" + band} key={band}
            data-band={band} aria-current={band === current ? "location" : undefined}
            aria-label={"Đến đảo " + catalog[band].title + ", " + BAND_LABELS[band]}>
            <span>{count(band) === catalog[band].stages.length ? <GameMark name="cup" /> : i + 1}</span>
          </a>)}
        </div>
        <figcaption className="survey-key">{BANDS.map((band) =>
          <a key={band} href={"#" + band} aria-current={band === current ? "location" : undefined} data-band={band}><i aria-hidden="true" />{BAND_LABELS[band]}
            <small>{count(band)}/{catalog[band].stages.length} màn</small>
            {offline.packs[band] && <small>✓ Đã tải</small>}
          </a>)}</figcaption>
      </figure>
      <div className="atlas-target" data-band={current} aria-live="polite">
        <strong>{BAND_LABELS[current]} · {next ? "Màn " + (count(current) + 1) : "Đã hoàn thành"}</strong>
        <h2>{next?.title ?? active.trophy}</h2>
        <p>{next?.description ?? "Đã mang " + active.part + " về xưởng. Hãy thử một đảo khác!"}</p>
        <a href={next ? playUrl({ band: current, id: next.id, mode: "hanh-trinh" }) : "#" + current}>
          {next ? "▶ Vào màn" : "Chọn màn chơi lại ↓"}
        </a>
      </div>
    </div>
    {!offline.enabled && <p className="notice">Tính năng tải đảo có trong bản phát hành Game.</p>}
    {offline.setupFailed && !offline.ready && offline.online && <p className="notice">Trình duyệt chưa bật được tải ngoại tuyến. Hãy mở Game qua HTTPS hoặc trên localhost.</p>}
    <div className="island-map">
      {BANDS.map((band) => {
        const island = catalog[band];
        const cleared = count(band);
        return <section className="island-card journey-stop" data-current={band===current || undefined} id={band} data-band={band} key={band} aria-labelledby={band + "-heading"} tabIndex={-1}>
          <header className="island-splash">
            <span className="island-label">{BAND_LABELS[band]}</span>
            <h2 id={band + "-heading"}>{island.title}</h2>
            <img src={MACHINES[partMachines[band]].art} width="68" height="68" loading="lazy" alt="" />
          </header>
          <div className="island-body">
            <p>{island.description}</p>
            <div className="island-progress"><meter min={0} max={island.stages.length} value={cleared} aria-label="Màn đã hoàn thành" /><span>{cleared}/{island.stages.length} màn</span></div>
            <ol className="island-stages">
              {island.stages.map((stage, index) => {
                const completed = stageScore(profile, band, stage.id) !== undefined;
                const unlocked = stageUnlocked(profile, island, index);
                const content = <>
                  <span className="stage-node" aria-hidden="true">{completed ? <GameMark name="check" /> : stage.boss ? <GameMark name="cup" /> : index + 1}</span>
                  <span><strong>{stage.title}</strong><small>{completed ? "Đã hoàn thành" : unlocked ? stage.description : "Qua “" + island.stages[index-1].title + "” để mở"}</small></span>
                </>;
                return <li key={stage.id} data-done={completed || undefined}>
                  {unlocked ? <a className="stage-link" href={playUrl({ band, id: stage.id, mode: "hanh-trinh" })}>{content}</a> : <div className="stage-link stage-locked">{content}</div>}
                </li>;
              })}
            </ol>
            <OfflinePack band={band} offline={offline} />
          </div>
        </section>;
      })}
    </div>
  </>;
}
