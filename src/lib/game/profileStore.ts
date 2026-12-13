import { newProfile, type GameProfile } from "./progress.ts";

export const PROFILE_KEY = "vuon-tin-game-v1";
export type StoredGame = { profile: GameProfile; status: "local" | "memory" | "invalid" };
type Update = (profile: GameProfile) => GameProfile;

export function gameStore() {
  let snapshot: StoredGame = { profile: newProfile(), status: "local" };
  let observed: string | null | undefined;

  let parseProfile: typeof import("./storage.ts").parseProfile | undefined;

  // New players do not need the full validator until they import a save or play.
  // Re-read after the import because another tab may have changed the profile.
  function read(): StoredGame | Promise<StoredGame> {
    if (snapshot.status === "memory") return snapshot;
    try {
      const raw = window.localStorage.getItem(PROFILE_KEY);
      if (raw === observed) return snapshot;
      if (raw !== null && !parseProfile) {
        return import("./storage.ts").then((validator) => {
          parseProfile = validator.parseProfile;
          return read();
        }, () => {
          // Preserve the unverified save if the network dropped during loading.
          snapshot = { ...snapshot, status: "invalid" };
          observed = raw;
          return snapshot;
        });
      }
      observed = raw;
      const profile = raw === null ? newProfile() : parseProfile?.(raw);
      snapshot = profile ? { profile, status: "local" } : { profile: snapshot.profile, status: "invalid" };
    } catch {
      snapshot = { ...snapshot, status: "memory" };
    }
    return snapshot;
  }

  function commit(update: Update, replaceInvalid = false) {
    const save = (): StoredGame | Promise<StoredGame> => {
      const current = read();
      // Even without Web Locks, read and write in one turn after validation.
      if (current instanceof Promise) return current.then(save);
      const profile = update(current.profile);
      if (profile === current.profile) return current;
      let status = current.status;
      if (status === "local" || replaceInvalid) {
        try {
          const json = JSON.stringify(profile);
          window.localStorage.setItem(PROFILE_KEY, json);
          observed = json;
          status = "local";
        } catch {
          status = "memory";
        }
      }
      snapshot = { profile, status };
      return snapshot;
    };
    if (navigator.locks) return navigator.locks.request(PROFILE_KEY, save);
    return Promise.resolve(save());
  }

  return { read, commit, get snapshot() { return snapshot; } };
}
