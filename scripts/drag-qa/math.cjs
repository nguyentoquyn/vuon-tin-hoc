module.exports = async (p, drag, id) => {
  const editor = await p
    .locator(".ve-editor > :is(.fe-board,.nme,.sqe)")
    .first()
    .evaluateAll((nodes) => nodes[0]?.className);
  if (editor === "fe-board") {
    const slots = p.locator(".fe-slots button");
    if (id.includes("lehmer")) await drag(slots.first(), slots.nth(1));
    else
      await drag(
        p.locator(".fe-bank button").filter({ hasText: /^\+1$/ }).first(),
        slots.nth(id.includes("lagrange") ? 2 : 0),
      );
  } else if (editor === "nme") {
    const chips = p.locator(".nme-pieces button");
    const source = /combinadic|phan-tich-thua-so/.test(id)
      ? chips.first()
      : chips.filter({ hasText: /^\+1$/ }).first();
    await drag(source, p.locator(".nme-targets button").first());
  } else if (editor === "sqe") {
    const chips = p.locator(".sqe-bank button");
    const tokens = await chips.allTextContents();
    const token = id.includes("truyen-rang")
      ? "2"
      : id.includes("cua-mask")
        ? "0"
        : tokens.includes("x")
          ? "x"
          : tokens.includes("+1")
            ? "+1"
            : tokens[0];
    await drag(
      chips.nth(tokens.indexOf(token)),
      p.locator(".sqe-row button").first(),
    );
  } else return false;
  return true;
};
