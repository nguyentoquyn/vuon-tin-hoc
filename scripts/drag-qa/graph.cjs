module.exports = async (p, drag, id) => {
  const dots = p.locator(".ge-map button");
  if (await dots.count()) {
    const [body, tail] = (
      await p.locator(".lab-input textarea").inputValue()
    ).split("|");
    const [[n], ...edges] = body
      .trim()
      .split(/[;\n]+/)
      .map((s) =>
        s
          .trim()
          .split(/[\s,]+/)
          .map(Number),
      );
    const split = [
      "hien-thuc-bipartite-matching",
      "icpc-phu-dinh-hai-phia-konig",
    ].includes(id)
      ? Number(tail)
      : 0;
    let pair = edges.find(([u, v, w]) => u !== v && w != null && w !== 1);
    for (let v = Math.max(2, split + 1); !pair && v <= n; v++) {
      if (
        v !== 1 &&
        !edges.some(([a, b]) => (a === 1 && b === v) || (a === v && b === 1))
      )
        pair = [1, v];
    }
    const [a, b] = pair || edges.find(([a, b]) => a !== b);
    await drag(dots.nth(a - 1), dots.nth(b - 1));
    return true;
  }
  const nodes = p.locator(".vtree-plot button");
  if (!(await nodes.count())) return false;
  if (id === "icpc-cay-tu-ma-prufer") {
    const slot = p.locator('[data-vtree="-1"]');
    await drag(
      nodes.nth((await slot.locator("b").innerText()) === "1" ? 1 : 0),
      slot,
    );
    return true;
  }
  const levels = await nodes.evaluateAll((ns) => ns.map((n) => n.style.top));
  for (let i = 1; i < levels.length; i++) {
    const j = levels.indexOf(levels[i]);
    if (i !== j) {
      await drag(nodes.nth(i), nodes.nth(j));
      return true;
    }
  }
  await drag(nodes.nth(2), nodes.first());
  return true;
};
