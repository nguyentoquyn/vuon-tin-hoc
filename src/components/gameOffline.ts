import { useCallback, useEffect, useRef, useState } from "react";
import { BANDS, type Band } from "../lib/game/model.ts";

type Status = Partial<Record<Band, string | null>>;
type BrowserInstallPrompt = Event & { prompt: () => Promise<unknown>; userChoice: Promise<{ outcome: string }> };

function workerRequest(worker: ServiceWorker, message: object, timeout = 10_000) {
  return new Promise<Status>((resolve, reject) => {
    const channel = new MessageChannel();
    const timer = window.setTimeout(() => {
      channel.port1.close();
      reject(Error("Xưởng Bíp chưa nhận được trạng thái gói."));
    }, timeout);
    channel.port1.onmessage = ({ data }) => {
      window.clearTimeout(timer);
      channel.port1.close();
      if (data?.packs) resolve(data.packs);
      else reject(Error("Tải gói chưa xong. Hãy kiểm tra kết nối và thử lại."));
    };
    worker.postMessage(message, [channel.port2]);
  });
}

export function useOfflineGame(enabled: boolean) {
  const [online, setOnline] = useState(true);
  const [packs, setPacks] = useState<Status>({});
  const [release, setRelease] = useState<string>();
  const [sizes, setSizes] = useState<Partial<Record<Band,string>>>({});
  const [ready, setReady] = useState(false);
  const [setupFailed, setSetupFailed] = useState(false);
  const [busy, setBusy] = useState<Partial<Record<Band, boolean>>>({});
  const [error, setError] = useState<Partial<Record<Band, string>>>({});
  const [prompt, setPrompt] = useState<BrowserInstallPrompt>();
  const [installed, setInstalled] = useState(false);
  const worker = useRef<ServiceWorker>(null);

  useEffect(() => {
    let cancelled = false;
    const display = window.matchMedia("(display-mode: standalone)");
    const updateDisplay = () => setInstalled(display.matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    async function checkRelease() {
      if (!enabled || !navigator.onLine) return;
      try {
        const response = await fetch("/game/offline-index.json", { cache: "no-store", signal: AbortSignal.timeout?.(8_000) });
        if (!response.ok) return;
        const manifest = await response.json();
        if (cancelled || typeof manifest.version !== "string") return;
        setRelease(manifest.version);
        // Each island download includes its own copy of the game shell.
        if (!Array.isArray(manifest.shell)) return;
        const shell = manifest.shell.reduce((sum:number, file:{size:number}) => sum + file.size, 0);
        const totals:Partial<Record<Band,string>> = {};
        for (const band of BANDS) {
          const bytes = shell + manifest.packs?.[band]?.size;
          if (Number.isSafeInteger(bytes) && bytes > 0)
            totals[band] = (bytes / 1048576).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " MiB";
        }
        setSizes(totals);
      } catch {
        // Previously downloaded packs remain available during a connection failure.
      }
    }
    function connection() {
      setOnline(navigator.onLine);
      void checkRelease();
    }
    function onPrompt(event: Event) {
      event.preventDefault();
      setPrompt(event as BrowserInstallPrompt);
    }
    function onInstall() {
      setPrompt(undefined);
      setInstalled(true);
    }
    async function register() {
      if (!enabled || !("serviceWorker" in navigator)) return;
      try {
        const scope = new URL("/game/", location.origin).href;
        if (navigator.onLine && (await navigator.serviceWorker.getRegistration("/game/"))?.scope !== scope) {
          await navigator.serviceWorker.register("/game/sw.js", { scope: "/game/" });
        }
        const registration = await navigator.serviceWorker.getRegistration("/game/");
        if (registration?.scope !== scope) {
          if (!cancelled) setSetupFailed(true);
          return;
        }
        // During the first visit the site-wide worker can still control this tab.
        // The game worker claims it on activation and triggers controllerchange.
        const active = registration.active;
        if (cancelled || !active) return;
        worker.current = active;
        const current = await workerRequest(active, { type: "status" });
        if (!cancelled) {
          setPacks(current);
          setReady(true);
          setSetupFailed(false);
        }
      } catch {
        if (!cancelled) setSetupFailed(true);
      }
    }
    function onConnect() {
      connection();
      void register();
    }

    function restore(event: PageTransitionEvent) {
      if (event.persisted) onConnect();
    }
    updateDisplay();
    connection();
    void register();
    display.addEventListener("change", updateDisplay);
    window.addEventListener("online", onConnect);
    window.addEventListener("offline", connection);
    window.addEventListener("pageshow", restore);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstall);
    navigator.serviceWorker?.addEventListener("controllerchange", onConnect);
    return () => {
      cancelled = true;
      display.removeEventListener("change", updateDisplay);
      window.removeEventListener("online", onConnect);
      window.removeEventListener("offline", connection);
      window.removeEventListener("pageshow", restore);
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstall);
      navigator.serviceWorker?.removeEventListener("controllerchange", onConnect);
    };
  }, [enabled]);

  const download = useCallback(async (band: Band) => {
    if (!worker.current) return;
    setError((errors) => ({ ...errors, [band]: undefined }));
    setBusy((pending) => ({ ...pending, [band]: true }));
    try {
      const next = await workerRequest(worker.current, { type: "download", band }, 60_000);
      setPacks((current) => {
        const updated = { ...current };
        for (const band of BANDS) if (next[band]) updated[band] = next[band];
        return updated;
      });
    } catch (error) {
      setError((errors) => ({ ...errors, [band]: error instanceof Error ? error.message : "Chưa tải được gói." }));
    } finally {
      setBusy((pending) => ({ ...pending, [band]: false }));
    }
  }, []);

  async function install() {
    if (!prompt) return;
    try {
      await prompt.prompt();
      if ((await prompt.userChoice).outcome === "accepted") setInstalled(true);
    } catch {
      // Clearing the expired request reveals the browser's manual steps.
    } finally {
      setPrompt(undefined);
    }
  }

  return { online, ready, setupFailed, enabled, packs, sizes, release, busy, error, download, installed, canInstall: Boolean(prompt), install };
}

export type OfflineGame = ReturnType<typeof useOfflineGame>;
