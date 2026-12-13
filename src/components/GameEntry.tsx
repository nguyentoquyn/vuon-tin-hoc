import { lazy } from "react";
import { GAME_PATHS, REVIEW_SCHEDULE_PATH, type PlayRequest } from "../lib/game/model.ts";

export function returnPath(request: PlayRequest | null) {
  if (request?.mode === "hanh-trinh") return GAME_PATHS.islands + "#" + request.band;
  if (request?.mode === "on-loi") return REVIEW_SCHEDULE_PATH;
  return request?.mode === "arcade" ? GAME_PATHS.arcade + "?may=" + encodeURIComponent(request.id) : GAME_PATHS.home;
}

export function ArcadeReplayButton({ open, disabled }: { open: () => void; disabled?: boolean }) {
  return <button className="bip-button replay-trigger" type="button" aria-haspopup="dialog" disabled={disabled}
    onClick={(event) => {
      event.currentTarget.focus({ preventScroll: true });
      open();
    }}>
    <img src="/game/art/bip-dau.webp" width="32" height="28" alt="" />
    Xem Bíp làm mẫu
  </button>;
}

export function Unavailable() {
  return <section role="alert" className="game-panel game-recovery">
    <h2>Bíp mất tín hiệu</h2>
    <p>Chưa tải được sân chơi. Kiểm tra kết nối rồi thử lại.</p>
    <button className="bip-button quiet" type="button" onClick={() => location.reload()}>Tải lại</button>
    <a href={GAME_PATHS.home}>Về Xưởng Bíp</a>
  </section>;
}

// The offline index follows these literal imports when packaging an island.
const loadPlay = () => import("./GamePlay.tsx");
export function preloadPlay() {
  if (document.documentElement.hasAttribute("data-lite")) return;
  const connection = (navigator as Navigator & { connection?: {saveData?:boolean; effectiveType?:string} }).connection;
  if (!connection?.saveData && !connection?.effectiveType?.includes("2g")) void loadPlay().catch(() => {});
}
export const GamePlay = lazy(() => loadPlay().catch(() => ({ default: Unavailable })));
export const ArcadeReplay = lazy(() => loadPlay().then(module => ({ default: module.ArcadeReplay })).catch(() => ({ default: Unavailable })));
