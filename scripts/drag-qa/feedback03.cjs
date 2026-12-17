const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const server = require("./static08.cjs")();

async function run() {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [360, 1440]) {
      const page = await browser.newPage({
        viewport: {width, height: 840}, hasTouch: width < 600,
        reducedMotion: width < 600 ? "reduce" : "no-preference"
      });
      page.setDefaultTimeout(8000);
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      const go = slug => page.goto(base + "/bai-hoc/" + slug + "/");
      const python = "a6-g10-for-tich-luy-vong-lap";
      await page.goto(base);
      await page.waitForFunction(() => navigator.serviceWorker.controller);
      if (width < 600) await page.locator(".theme-toggle").first().click();
      for (const slug of ["tim-kiem", python]) {
        await go(slug);
        await page.locator("#thu-cung-bip").waitFor();
      }
      await page.context().setOffline(true);
      await page.goto(base);
      const daily = page.locator("#bip-do-ban");
      const tiles = daily.locator(".tiles button");
      const numbers = (await tiles.allTextContents()).map(Number);
      const wrong = tiles.nth(numbers.indexOf(Math.max(...numbers)));
      const right = tiles.nth(numbers.indexOf(Math.min(...numbers)));
      async function expectCue(root, cue) {
        const region = root.locator('[role=status][data-vt-feedback]');
        await region.waitFor();
        assert.equal(await region.getAttribute("aria-atomic"), "true");
        assert.equal(await region.getAttribute("data-vt-feedback"), cue);
        assert.equal(await region.locator("svg[aria-hidden=true]").count(), 1);
        assert(await region.evaluate(n => n.scrollWidth <= n.clientWidth + 1));
        // Reduced motion uses 0.01 ms theme transitions, observable for one frame.
        if (width < 600) assert(await region.evaluate(n => n.getAnimations({subtree:true})
          .every(a => a instanceof CSSTransition && a.effect.getTiming().duration <= 0.01)));
      }
      await page.evaluate(() => {
        window.solved = 0;
        window.addEventListener("vt-puzzle-solved", () => window.solved++);
      });
      await wrong.focus();
      await page.keyboard.down("Enter");
      await page.keyboard.down("Enter");
      await page.keyboard.up("Enter");
      await expectCue(daily, "retry");
      assert.equal(await wrong.getAttribute("data-result"), "miss");
      await wrong.press("Enter");
      await expectCue(daily, "hint");
      await right.press("Enter");
      await right.press("Enter");
      await expectCue(daily, "recovered");
      assert.equal(await page.evaluate(() => window.solved), 1);
      await daily.locator("footer button").first().click();
      assert.equal(await daily.locator("[data-vt-feedback]").count(), 0);

      const task = page.locator("#thu-cung-bip");
      await go("tim-kiem");
      const option = name => task.getByRole("button", {name, exact:true});
      await option("7").press("Enter");
      await expectCue(task, "retry");
      assert.equal(await option("7").getAttribute("aria-pressed"), "true");
      await option("34").press("Enter");
      await expectCue(task, "recovered");
      await go(python);
      const answer = task.locator("input[type=number]");
      await answer.fill("29");
      await answer.press("Enter");
      await expectCue(task, "retry");
      assert.equal(await answer.inputValue(), "29");
      await answer.fill("30");
      await answer.press("Enter");
      await answer.press("Enter");
      await expectCue(task, "recovered");
      assert.equal(await task.locator(".ip-rail b").count(), 5);
      assert.deepEqual(errors, []);
      console.log(width, "PASS offline daily, search, Python, Enter, hints and recovery");
      await page.context().close();
    }
  } finally { await browser.close(); }
}

run().catch(e => {console.error(e); process.exitCode=1}).finally(() => server.close());
