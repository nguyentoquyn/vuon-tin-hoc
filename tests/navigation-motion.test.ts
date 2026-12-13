import test from "node:test";
import assert from "node:assert/strict";

test("Thanh tải chỉ hiện khi rời trang và được dọn khi hủy hoặc quay lại", async (t) => {
  const navigation = new EventTarget();
  const dataset = {};
  const window = Object.assign(new EventTarget(), { navigation });
  Object.assign(globalThis, { window, document: { documentElement: { dataset } } });
  t.after(() => {
    Reflect.deleteProperty(globalThis, "window");
    Reflect.deleteProperty(globalThis, "document");
  });
  await import("../src/lib/navigationMotion.ts");
  function go(sameDocument = false, downloadRequest: string | null = null) {
    const controller = new AbortController();
    navigation.dispatchEvent(Object.assign(new Event("navigate"), {
      destination: { sameDocument }, downloadRequest, signal: controller.signal,
    }));
    return controller;
  }
  go(true);
  assert.deepEqual(dataset, {});
  go(false, "file.pdf");
  assert.deepEqual(dataset, {});
  const trip = go();
  assert.deepEqual(dataset, { travelling: "" });
  trip.abort();
  assert.deepEqual(dataset, {});
  for (const event of ["navigateerror", "navigatesuccess", "pageshow", "pagehide"]) {
    go();
    (event.startsWith("page") ? window : navigation).dispatchEvent(new Event(event));
    assert.deepEqual(dataset, {});
  }
});
