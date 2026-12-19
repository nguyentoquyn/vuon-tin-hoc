import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ChangeEvent, type MouseEvent } from "react";
import { BipFace, EnergyCells, GameMark } from "./GameMarks.tsx";
import type { CommitGame } from "./GamePlay.tsx";
import { GamePlay, returnPath, preloadPlay, Unavailable } from "./GameEntry.tsx";
import { useOfflineGame, type OfflineGame } from "./gameOffline.ts";
import { BAND_LABELS, BANDS, GAME_PATHS, MACHINE_IDS, readPlayRequest, type Band, type GameCatalog, type GameView, type Machine } from "../lib/game/model.ts";
import { DAILY_ENERGY, describePlay, earnedTrophies, energyLeft, localDay, newProfile, runKey, type GameProfile } from "../lib/game/progress.ts";
import { gameStore, PROFILE_KEY, type StoredGame } from "../lib/game/profileStore.ts";

const Contest = lazy(() => import("./contest/Contest").catch(() => ({ default: () => <Unavailable /> })));
const ClassTools = lazy(() => import("./GameClassTools").catch(() => ({ default: () => <></> })));

function useGameProfile() {
  const [snapshot, setSnapshot] = useState<StoredGame>(() => ({ profile: newProfile(), status: "local" }));
  const [profileReady, setProfileReady] = useState(false);
  const store = useRef<ReturnType<typeof gameStore>>(null);
  useEffect(() => {
    const local = gameStore();
    store.current = local;
    const restoreProfile = () => {
      if (store.current !== local) return;
      setSnapshot(local.snapshot);
      setProfileReady(true);
    };
    const sync = () => {
      const value = local.read();
      if (value instanceof Promise) void value.then(restoreProfile);
      else restoreProfile();
    };
    const restore = (event: PageTransitionEvent) => { if (event.persisted) sync(); };
    const onStorage = (event: StorageEvent) => {
      if (event.key === PROFILE_KEY || event.key === null) sync();
    };
    sync();
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", restore);
    return () => {
      store.current = null;
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  const commit = useCallback<CommitGame>(async (update, replaceInvalid) => {
    const local = store.current ??= gameStore();
    const next = await local.commit(update, replaceInvalid);
    if (store.current === local) setSnapshot(local.snapshot);
    return next;
  }, []);
  return { snapshot, commit, profileReady };
}

function ProfileStats({ data, title }: { data: GameProfile; title: string }) {
  return <div className="save-stats">
    <strong>{title}</strong>
    <span><b>{Object.keys(data.stages).length}</b> màn đã qua</span>
    <span><b>{Object.keys(data.days).length}</b> ngày chơi</span>
  </div>;
}

function Settings({ dialog, profile, commit, offline, status }: {
  status: StoredGame["status"];
  dialog: React.RefObject<HTMLDialogElement | null>; profile: GameProfile; commit: CommitGame; offline: OfflineGame;
}) {
  const [message, setMessage] = useState("");
  const [restore, setRestore] = useState<GameProfile>();

  const reading = useRef(0);
  const [saving, setSaving] = useState(false);
  const [filename, setFilename] = useState("");
  const [apple, setApple] = useState(false);
  useEffect(() => {
    setApple("standalone" in navigator || /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1));
  }, []);
  function exportSave() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(profile)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "xuong-bip-tien-do.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Đã yêu cầu tải "+link.download+". Kiểm tra thư mục tải xuống.");
  }
  async function selectFile(event: ChangeEvent<HTMLInputElement>) {
    const token = ++reading.current;
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    setRestore(undefined);
    setMessage("");
    if (!file) return;
    setMessage("Đang kiểm tra bản sao…");
    try {
      const data = file.size <= 2_500_000 ? (await import("../lib/game/storage.ts")).parseProfile(await file.text()) : null;
      if (token !== reading.current) return;
      if (data) {
        setFilename(file.name);
        setMessage("");
        setRestore(data);
      }
      else setMessage("Tệp này không phải bản sao tiến độ hợp lệ của Xưởng Bíp.");
    } catch {
      if (token !== reading.current) return;
      setMessage("Chưa đọc được tệp. Hãy chọn lại bản sao tiến độ.");
    }
  }
  async function importSave() {
    if (!restore || saving) return;
    setSaving(true);
    const value = await commit(() => restore, true).catch(() => null);
    setSaving(false);
    if (!value) {
      setMessage("Chưa khôi phục được tiến độ. Hãy thử lại.");
      return;
    }
    setRestore(undefined);
    setMessage(value.status === "local" ? "Đã khôi phục tiến độ." : "Đã mở tiến độ trong phiên này. Trình duyệt chưa lưu được bản sao.");
  }

  return <dialog className="game-settings" ref={dialog} aria-labelledby="settings-heading" onClose={() => { reading.current++; setRestore(undefined); setMessage(""); }}>
    <div className="panel-title"><h2 id="settings-heading">Cài đặt Game</h2><form method="dialog"><button className="icon-button" type="submit" aria-label="Đóng cài đặt"><GameMark name="close" /></button></form></div>
    <label className="sound-setting"><input type="checkbox" checked={profile.sound} onChange={(event) => {
      const sound = event.currentTarget.checked;
      void commit((current) => ({ ...current, sound }));
    }} /> Bật âm thanh phản hồi</label>
    <section>
      <h3>Bản sao tiến độ Game</h3>
      <ProfileStats data={profile} title="Hiện tại" />
      <p>{status === "local" ? "Tệp này chỉ chứa tiến độ và cài đặt Game." : "Tiến độ chỉ giữ trong phiên này. Hãy xuất bản sao trước khi đóng trang."}</p>
      <a className="game-backup-link" href="/goc-hoc-tap/#sao-luu">Sao lưu toàn bộ dữ liệu học tập →</a>
      <div className="result-actions">
        <button type="button" className="bip-button quiet" onClick={exportSave}>Xuất bản sao</button>
        <label className="bip-button quiet import-button">Nhập bản sao <input type="file" disabled={saving} accept=".json,application/json" aria-label="Nhập bản sao" onChange={(event) => void selectFile(event)} /></label>
      </div>
      {restore && <div className="restore-confirm">
        <p role="status">Đã kiểm tra tệp <bdi>{filename}</bdi></p>
        <ProfileStats data={restore} title="Bản sao" />
        <p>Khôi phục sẽ thay toàn bộ tiến độ và cài đặt hiện tại. Bạn có thể xuất bản sao trước khi tiếp tục.</p>
        <button type="button" className="bip-button primary" disabled={saving} onClick={() => void importSave()}>Khôi phục tiến độ</button>
        <button type="button" className="bip-button quiet" disabled={saving} onClick={() => setRestore(undefined)}>Hủy</button>
      </div>}
      <p className="fine-print" role="status">{message}</p>
    </section>
    <section>
      <h3>Chơi ngoại tuyến · {BANDS.filter(b=>offline.packs[b]).length}/{BANDS.length} đảo</h3>
      <div className="pack-shortcuts">
        {BANDS.map(band => <a key={band} href={GAME_PATHS.islands + "#goi-" + band}
          onClick={() => dialog.current?.close()} data-ready={!!offline.packs[band]}>
          <strong>{BAND_LABELS[band]}{!offline.packs[band] && offline.sizes[band] && <small> · {offline.sizes[band]}</small>}</strong>
          <span>{offline.busy[band] ? "Đang tải…" : !offline.ready ? "Xem gói" : !offline.packs[band] ? "Chưa tải" :
            offline.release && offline.release !== offline.packs[band] ? "Có bản mới" : "Đã tải"} →</span>
        </a>)}
      </div>
    </section>
    <section>
      <h3>Cài Game</h3>
      {offline.installed ? <p>Game đang mở dưới dạng ứng dụng.</p> : <>
        {offline.canInstall ? <button type="button" className="bip-button primary" onClick={() => void offline.install()}>Cài Xưởng Bíp</button> : <p>{apple ? "Trong Safari, chọn Chia sẻ rồi Thêm vào màn hình chính." : "Mở trình đơn của trình duyệt và chọn cài đặt ứng dụng nếu có."}</p>}
      </>}
    </section>
  </dialog>;
}

const navigation = [
  { view: "home", title: "Xưởng", icon:"M3 20V9l5 3V8l5 3 2-8h4l2 17H3ZM7 16h1m4 0h1m4 0h1" },
  { view: "islands", title: "Quần đảo", icon:"M2 19q4-7 11-4t9 4H2Zm10-5L10 7m0 0q-6-1-7 3m7-3q0-6-6-4m6 4q3-7 8-3m-8 3q6-2 8 3" },
  { view: "arcade", title: "Arcade", icon:"M3 13h18v7H3zM9 13V8m3-3a3 3 0 1 0-6 0 3 3 0 1 0 6 0Zm4 5h2m-4 6h3" },
] as const;

function routeFrom(href: string, initial: GameView) {
  const url = new URL(href || GAME_PATHS[initial], "https://game.vuontin.invalid");
  const view = (Object.keys(GAME_PATHS) as GameView[]).find((key) => GAME_PATHS[key] === url.pathname) ?? initial;
  const machine = view === "arcade" ? MACHINE_IDS.find((id) => id === url.searchParams.get("may")) : undefined;
  const request = view === "play" ? readPlayRequest(url.search) : null;
  return { view, hash: url.hash, contest: view === "arcade" && url.searchParams.get("khu") === "thi" ? url.searchParams : null, machine, request, nextReview: request?.mode === "on-loi" && url.searchParams.get("bai") === "moi" };
}

export type GamePageProps = { catalog: GameCatalog; enableOffline: boolean };
type ScreenProps = {
  catalog: GameCatalog; profile: GameProfile; now: Date; choose: (band: Band) => void;
  offline: OfflineGame; initialMachine?: Machine; routeHash?: string;
};

// Astro hydrates only the current view. Other screens load on in-game navigation.
const screens = import.meta.env.SSR ? undefined : {
  home: lazy(() => import("./GameOverview.tsx").then(m => ({ default: m.Workshop })).catch(() => ({ default: Unavailable }))),
  islands: lazy(() => import("./GameIslands.tsx").then(m => ({ default: m.IslandMap })).catch(() => ({ default: Unavailable }))),
  arcade: lazy(() => import("./ArcadeSelection.tsx").then(m => ({ default: m.Arcade })).catch(() => ({ default: Unavailable }))),
};

// Run inside Suspense so deep links can focus the destination once it exists.
function RouteFocus({ href, hash, header, navigating }: {
  href: string; hash: string; header: React.RefObject<HTMLDivElement | null>; navigating: React.RefObject<boolean>;
}) {
  useEffect(() => {
    if (!href) return;
    delete document.documentElement.dataset.contestPending;
    const saved = navigating.current && history.state?.gameReturn;
    const anchor = hash && document.getElementById(hash.slice(1));
    if (saved) {
      const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".game-shell a"));
      const link = links[saved.index]?.href === saved.link ? links[saved.index] : links.find(a => a.href === saved.link);
      if (link) {
        const details = link.closest("details");
        if (details) details.open = true;
        link.focus({preventScroll:true});
      }
      window.scrollTo(0,saved.y);
    } else if (anchor) {
      const details = anchor.closest("details");
      if (details) details.open = true;
      anchor.scrollIntoView({ block: "start" });
      if (navigating.current) anchor.focus({ preventScroll: true });
    } else if (navigating.current) {
      window.scrollTo(0, 0);
      const title = header.current?.querySelector<HTMLElement>("h1");
      title?.setAttribute("tabindex", "-1");
      title?.focus({ preventScroll: true });
    }
    const heading = header.current?.querySelector("h1");
    if (heading?.textContent) document.title = `${heading.textContent} · Xưởng Bíp`;
    navigating.current = false;
  }, [href, hash, header, navigating]);
  return null;
}

export default function Game({ initialView, initialScreen, catalog, enableOffline }: GamePageProps & {
  initialView: GameView; initialScreen?: React.ComponentType<ScreenProps>;
}) {
  const { snapshot, commit, profileReady } = useGameProfile();
  const { profile, status } = snapshot;
  const [href, setHref] = useState("");
  const [now, setNow] = useState(() => new Date(2020, 0, 6));
  const settings = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLDivElement>(null);
  const navigating = useRef(false);
  const offline = useOfflineGame(enableOffline);
  const { view, hash, contest, request: parsed, machine, nextReview } = routeFrom(href, initialView);
  const request = parsed && describePlay(catalog[parsed.band], profile, parsed, now) ? parsed : null;
  const Screen: React.ComponentType<ScreenProps> | null = view === "play" ? null
    : view === initialView && initialScreen ? initialScreen : screens?.[view] ?? null;
  const run = request ? profile.runs[runKey(request)] : undefined;
  const currentRound = run?.rounds[run.index];
  const active = run?.phase === "playing" || run?.phase === "feedback";
  const energy = energyLeft(profile, now);
  const trophies = earnedTrophies(profile, catalog).length;

  useEffect(() => {
    function readRoute() { setHref(window.location.href); }
    let timer: number;
    function readTime() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const date = new Date();
      setNow(previous => localDay(previous) === localDay(date) ? previous : date);
      const tomorrow = new Date(date);
      tomorrow.setHours(24, 0, 0, 0);
      timer = window.setTimeout(readTime, tomorrow.getTime() - date.getTime() + 100);
    }
    function pop() {
      settings.current?.close();
      navigating.current = true;
      readRoute();
    }
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.addEventListener("game-machine", readRoute);
    readRoute();
    readTime();
    window.addEventListener("popstate", pop);
    window.addEventListener("pageshow", readTime);
    document.addEventListener("visibilitychange", readTime);
    return () => {
      window.clearTimeout(timer);
      history.scrollRestoration = previous;
      window.removeEventListener("game-machine", readRoute);
      window.removeEventListener("popstate", pop);
      window.removeEventListener("pageshow", readTime);
      document.removeEventListener("visibilitychange", readTime);
    };
  }, []);

  function navigate(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (!target || target.target || target.origin !== window.location.origin) return;
    if (!Object.values<string>(GAME_PATHS).includes(target.pathname)) return;
    event.preventDefault();
    if (target.href === window.location.href) {
      if (target.hash) {
        const section = document.getElementById(target.hash.slice(1));
        const details = section?.closest("details");
        if (details) details.open = true;
        section?.scrollIntoView();
      }
      return;
    }
    navigating.current = true;
    history.replaceState({ ...history.state, gameReturn: { y:window.scrollY, link:target.href, index:Array.from(document.querySelectorAll(".game-shell a")).indexOf(target) } }, "");
    window.history.pushState(null, "", target.href);
    setHref(target.href);
  }
  function choose(band: Band) {
    void commit((current) => ({ ...current, band }));
  }
  function consumeReviewLink() {
    const url = new URL(window.location.href);
    url.searchParams.delete("bai");
    window.history.replaceState(window.history.state, "", url);
    setHref(url.href);
  }

  const welcome = view === "play" && <section className="game-panel play-welcome">
    <BipFace mood={href && !request ? "try" : "idle"}/><h1 tabIndex={-1}>{href && !request ? "Không tìm thấy màn này" : "Sân chơi của Bíp"}</h1>
    <p role="status">{href && !request ? "Chọn màn trên Quần đảo hoặc mở một máy trong Arcade." : "Đang mở sân chơi…"}</p>
    <a className="bip-button quiet" href={GAME_PATHS.islands}>Mở Quần đảo</a>
    {href && !request && <a className="bip-button quiet" href={GAME_PATHS.arcade}>Chọn máy Arcade</a>}
  </section>;
  return <div className="game-shell" data-view={view} data-playing={active || undefined} onClick={navigate} ref={header}>
    <header className="game-topbar">
      {active ? <a className="top-return" href={returnPath(request)}>{request?.mode === "on-loi" ? "Lịch ôn" : "Tạm dừng"}</a>
        : <a className="game-brand" href={GAME_PATHS.home}><svg aria-hidden="true" className="workshop-logo" width="42" height="42" viewBox="0 0 44 44">
            <path d="M22 13V9Q11 10 11 2q9 0 11 5 4-7 12-6-1 9-12 8" fill="#a4f0ab" stroke="#a4f0ab" strokeWidth="2"/>
            <rect x="2" y="16" width="40" height="15" rx="4" fill="#f9aa46"/>
            <rect x="5" y="11" width="34" height="26" rx="8" fill="#e88c31"/>
            <rect x="5" y="10" width="34" height="24" rx="8" fill="#ffd075"/>
            <rect x="9" y="14" width="26" height="17" rx="5" fill="#112335"/>
            <path d="M15 20v4m14-4v4m-9 1q2 2 4 0" fill="none" stroke="#8bffe1" strokeWidth="3" strokeLinecap="round"/>
          </svg><span>Xưởng Bíp</span></a>}
      {!active && <nav className="game-nav" aria-label="Điều hướng Game">
        {navigation.map(({ view: page, title, icon }) => <a key={page} href={GAME_PATHS[page]} aria-current={page === view ? "page" : undefined}>
          <svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={icon}/></svg>
          {title}</a>)}
      </nav>}
      <div className="top-tools">
        {active && currentRound && request && <Suspense fallback={null}>
          <ClassTools band={request.band} id={currentRound.id} title={currentRound.title} attempt={run.id + ":" + run.index} paused={run.phase !== "playing"}/>
        </Suspense>}
        {active && <button className="sound-live" type="button" aria-pressed={profile.sound}
          aria-label="Âm thanh phản hồi" onClick={()=>void commit(current=>({...current,sound:!current.sound}))}>
          <svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M3 9h4l5-4v14l-5-4H3Z"/><path d={profile.sound?"M16 8q4 4 0 8m3-11q7 7 0 14":"m16 9 6 6m0-6-6 6"}/>
          </svg><span>{profile.sound?"Có tiếng":"Tắt tiếng"}</span>
        </button>}
        {!active && <>
          <span className="top-energy" title="Năng lượng thưởng" role="img" aria-label={`${energy} trên ${DAILY_ENERGY} năng lượng thưởng`}><EnergyCells energy={energy} total={DAILY_ENERGY} />{energy}/{DAILY_ENERGY}</span>
          <a className="top-trophy" href={`${GAME_PATHS.home}#thanh-tich`} aria-label={`${trophies} cúp, xem thành tích`}><GameMark name="cup" />{trophies}</a>
          <button className="icon-button" type="button" disabled={!profileReady} onClick={event => {event.currentTarget.focus({preventScroll:true});settings.current?.showModal()}} aria-label="Cài đặt Game" title="Cài đặt Game"><GameMark name="controls" /></button>
        </>}
      </div>
    </header>
    {!offline.online && <p className="connection-line" role="status"><i /> Đang chơi ngoại tuyến</p>}
    {status !== "local" && <p className="notice storage-notice" role="status">{status === "invalid" ? "Không đọc được hồ sơ đã lưu. Hôm nay bạn có thể chơi trong phiên này hoặc nhập bản sao." : "Trình duyệt đang chặn lưu. Tiến độ chỉ giữ trong phiên này."}</p>}
    <main key={view} inert={!profileReady} aria-busy={!profileReady} id="game-main" className="game-main" tabIndex={-1}
      onPointerDown={event => {
        if (!active && (event.target as Element).closest("a")?.pathname === GAME_PATHS.play) preloadPlay();
      }}>
      <Suspense fallback={welcome || <div className="game-loading" role="status"><BipFace />Đang mở khu chơi…</div>}>
        {contest ? <Contest params={contest} profile={profile} commit={commit} /> : Screen && <Screen key={view} routeHash={hash} catalog={catalog} profile={profile} now={now} choose={choose} offline={offline} initialMachine={machine} />}
        {view === "play" && (request && profileReady ? <GamePlay key={runKey(request)} request={request} catalog={catalog} profile={profile} commit={commit}
          now={now} online={offline.online} mounted={Boolean(href)} nextReview={nextReview} consumeReviewLink={consumeReviewLink} /> : welcome)}
        <RouteFocus key={String(run?.index) + run?.phase} href={href} hash={hash} header={header} navigating={navigating} />
      </Suspense>
    </main>
    {!active && <footer className="game-footer"><a href="/">← Vườn Tin Học</a><a href="/thu-vien/">Thư viện</a><span>{status === "local" ? "Tiến độ lưu trên thiết bị này" : "Tiến độ giữ trong phiên này"}</span></footer>}
    <Settings status={status} dialog={settings} profile={profile} commit={commit} offline={offline} />
  </div>;
}
