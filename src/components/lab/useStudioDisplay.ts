import { useEffect, useState } from "react";

type DisplayDocument = Document & {
  webkitFullscreenEnabled?: boolean;
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => void;
};

function displayControls(): { active: boolean; toggle: () => Promise<void> | void } | undefined {
  const doc: DisplayDocument = document;
  const root: HTMLElement & { webkitRequestFullscreen?: () => void } = doc.documentElement;
  if (doc.fullscreenEnabled && typeof root.requestFullscreen === "function") {
    return {
      active: !!doc.fullscreenElement,
      toggle: () => doc.fullscreenElement ? doc.exitFullscreen() : root.requestFullscreen(),
    };
  }
  if (doc.webkitFullscreenEnabled && doc.webkitExitFullscreen && root.webkitRequestFullscreen) {
    return {
      active: !!doc.webkitFullscreenElement,
      toggle: () => doc.webkitFullscreenElement ? doc.webkitExitFullscreen!() : root.webkitRequestFullscreen!(),
    };
  }
}

export function useStudioDisplay(present: boolean, project: (value: boolean) => void, play: (value: boolean) => void) {
  // Keep the initial render identical on the server and in Safari.
  const [fullscreen, setFullscreen] = useState<boolean>();
  useEffect(() => {
    document.body.classList.toggle("lab-present", present);
    return () => document.body.classList.remove("lab-present");
  }, [present]);

  useEffect(() => {
    const pause = () => play(false);
    const pauseHidden = () => { if (document.hidden) pause(); };
    const sync = () => setFullscreen(displayControls()?.active);
    const fallback = () => project(true);
    sync();
    window.addEventListener("pagehide", pause);
    document.addEventListener("visibilitychange", pauseHidden);
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
    document.addEventListener("webkitfullscreenerror", fallback);
    return () => {
      window.removeEventListener("pagehide", pause);
      document.removeEventListener("visibilitychange", pauseHidden);
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("webkitfullscreenchange", sync);
      document.removeEventListener("webkitfullscreenerror", fallback);
    };
  }, [play, project]);

  async function toggleFullscreen() {
    const controls = displayControls();
    if (!controls) return project(!present);
    try {
      await controls.toggle();
    } catch {
      if (!controls.active) project(true);
    }
  }
  return { fullscreen, toggleFullscreen };
}
