export const BOOKMARK_KEY = "tin-hoc-bookmarks";

type BookmarkStorage = Pick<Storage, "getItem" | "setItem">;

function bookmarkPath(path: string) {
  return path.endsWith("/") ? path : path + "/";
}

function parseBookmarks(value: string | null): string[] {
  try {
    const parsed: unknown = JSON.parse(value ?? "[]");
    if (!Array.isArray(parsed)) return [];
    const paths = parsed.filter((path): path is string =>
      typeof path === "string" && path.startsWith("/") && !path.startsWith("//") && !/[?#]/.test(path)
    );
    return [...new Set(paths.map(bookmarkPath))];
  } catch {
    return [];
  }
}

export function createBookmarkStore(getStorage: () => BookmarkStorage = () => window.localStorage) {
  let saved: string[] = [];
  let memoryOnly = false;

  function read() {
    if (!memoryOnly) {
      try {
        saved = parseBookmarks(getStorage().getItem(BOOKMARK_KEY));
      } catch {
        memoryOnly = true;
      }
    }
    return saved;
  }

  function toggle(url: string) {
    const path = bookmarkPath(url);
    const current = read();
    saved = current.includes(path) ? current.filter((savedPath) => savedPath !== path) : [...current, path];
    if (!memoryOnly) {
      try {
        getStorage().setItem(BOOKMARK_KEY, JSON.stringify(saved));
      } catch {
        memoryOnly = true;
      }
    }
    return saved;
  }

  return { read, toggle };
}

export const bookmarkStore = createBookmarkStore();

export function subscribeBookmarks(render: (saved: string[]) => void) {
  const sync = () => render(bookmarkStore.read());
  const onStorage = (event: StorageEvent) => {
    if (event.key === BOOKMARK_KEY || event.key === null) sync();
  };
  sync();
  window.addEventListener("storage", onStorage);
  window.addEventListener("pageshow", sync);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("pageshow", sync);
  };
}
