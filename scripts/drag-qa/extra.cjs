module.exports = async (p, drag, id) => {
  const plane = p.locator(".xe-plane");
  if (await plane.count()) {
    const pt = plane.locator("button").first();
    const b = await pt.boundingBox(),
      rect = await plane.boundingBox();
    const step = await plane
      .locator("pattern")
      .evaluate((e) => Number(e.getAttribute("width")));
    const dy = id.includes("sap-goc") ? -1 : 0;
    await drag(pt, [
      b.x + b.width / 2 + (dy ? 0 : (-step * rect.width) / 300),
      b.y + b.height / 2 + (dy * step * rect.height) / 300,
    ]);
    return true;
  }
  if (await p.locator(".xe").count()) {
    const [from, to] = {
      "ghep-cap-on-dinh-gale-shapley": ["1:0", "1:1"],
      "icpc-xoa-canh-chay-nguoc-thoi-gian": ["2", "1"],
      "cau-truc-disjoint-set": ["4", "5"],
      "dsu-hoan-tac-ghep-nhom-ve-moc": ["4", "5"],
    }[id] || ["0", "1"];
    const tile = (i) => p.locator('[data-xe="' + i + '"]');
    await drag(tile(from), tile(to));
    return true;
  }
  if (!(await p.locator(".dpe").count())) return false;
  if (await p.locator(".dpe-paint").count()) {
    await drag('[data-paint="1"]', '[data-paint="2"]');
    return true;
  }
  for (const lane of await p.locator(".dpe-lane").all()) {
    const items = lane.locator("[data-dpe]");
    const values = await items.allTextContents();
    const i = values.findIndex((v) => v !== values[0]);
    if (i > 0) {
      await drag(items.first(), items.nth(i));
      return true;
    }
  }
  const scale = p.locator(".dpe-scale input").first();
  const b = await scale.boundingBox();
  const f = await scale.evaluate(
    (el) => (+el.value - Number(el.min)) / (Number(el.max) - Number(el.min)),
  );
  const point = (frac) => [b.x + 8 + frac * (b.width - 16), b.y + b.height / 2];
  await drag(point(f), point(f < 0.5 ? 0.66 : 0.25));
  return true;
};
