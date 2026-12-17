import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync("src/components/DeviceMode.astro", "utf8")
  .split("<script is:inline>")[1].split("</script>")[0];

function boot(navigator: Record<string, unknown>, settings = new Map<string,string>()) {
  const motion = { matches: false };
  const window = Object.assign(new EventTarget(), { matchMedia: () => motion });
  const attrs = new Set<string>();
  const documentElement = {
    toggleAttribute: (key: string, on: boolean) => on ? attrs.add(key) : attrs.delete(key),
    hasAttribute: (key: string) => attrs.has(key),
  };
  const control = { checked:false };
  const status = { textContent:"" };
  const document = Object.assign(new EventTarget(),{
    documentElement,querySelector:()=>control,getElementById:()=>status,
    matches:(s:string)=>s==="[data-lite-control]", checked:false
  });
  const localStorage = {
    getItem:(key:string)=>settings.get(key)??null,
    setItem:(key:string,value:string)=>settings.set(key,value),
    removeItem:(key:string)=>settings.delete(key)
  };
  runInNewContext(source,{window,navigator,document,localStorage});
  return {
    motion, window,control,status,
    choose(checked:boolean){document.checked=checked;document.dispatchEvent(new Event("change"))},
    lite: () => attrs.has("data-lite"),
    skip: () => {
      let skipped = false;
      window.dispatchEvent(Object.assign(new Event("pagereveal"), {
        viewTransition: { ready: Promise.resolve(), skipTransition() { skipped = true; } },
      }));
      return skipped;
    },
  };
}

test("Chế độ nhẹ thủ công được giữ qua các trang và tôn trọng giới hạn thiết bị",()=>{
  const settings=new Map<string,string>();
  const site=boot({},settings);
  site.choose(true);
  assert(site.lite()&&site.skip());
  const game=boot({},settings);
  assert(game.control.checked&&game.lite());
  game.choose(false);
  assert(!game.lite());
  site.window.dispatchEvent(Object.assign(new Event("storage"),{key:"vt-lite"}));
  assert(!site.control.checked&&!site.lite());
  const low=boot({deviceMemory:2},settings);
  low.choose(false);
  assert(low.lite()&&!low.control.checked);
});

test("Giảm hiệu ứng theo RAM và CPU, giữ mặc định khi thiết bị không cung cấp thông số", () => {
  assert(!boot({}).lite());
  assert(!boot({ hardwareConcurrency: 4 }).lite());
  assert(boot({ hardwareConcurrency: 2 }).lite());
  assert(boot({ hardwareConcurrency: 4, maxTouchPoints: 1 }).lite());
  assert(boot({ deviceMemory: 4 }).lite());
  assert(boot({ deviceMemory: 2, connection: { effectiveType: "4g" } }).skip());
});

test("Cập nhật khi đổi mạng, mở lại trang và bật giảm chuyển động", () => {
  const connection = Object.assign(new EventTarget(), { effectiveType: "slow-2g", saveData: false });
  const page = boot({ connection });
  assert(page.skip());
  connection.effectiveType = "4g";
  connection.dispatchEvent(new Event("change"));
  assert(!page.skip());
  connection.saveData = true;
  page.window.dispatchEvent(new Event("pageshow"));
  assert(page.lite());
  connection.saveData = false;
  connection.dispatchEvent(new Event("change"));
  page.motion.matches = true;
  assert(!page.lite());
  assert(page.skip());
});
