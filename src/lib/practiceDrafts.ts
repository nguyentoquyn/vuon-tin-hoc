export const draftPrefix = "vt-python-draft:";
export const isDraftKey = (key:string) => /^vt-python-draft:[a-z0-9-]{1,240}:(write|fix)$/.test(key);
export const draftId = (id:string, blank:boolean) => draftPrefix + id + (blank ? ":write" : ":fix");

export function readDrafts() {
  const saved = new Map<string,string>();
  try {
    for (const key of Object.keys(localStorage)) {
      if (!isDraftKey(key)) continue;
      const code = localStorage.getItem(key);
      if (code?.trim() && code.length <= 12000) saved.set(key,code);
    }
  } catch { /* Saving will explain unavailable storage. */ }
  return saved;
}
