import assert from "node:assert/strict";
import test from "node:test";
import { dpLabs } from "../src/lib/advanced-dp.ts";

const expected = [
  ["21", "233", "0"],
  ["2", "4", "0"],
  ["7", "9", "0"],
  ["4", "4", "1"],
  ["4", "4", "0"],
  ["3", "1", "0"],
  ["2", "2", "Không đổi được"],
  ["4", "4", "0"],
  ["11", "-2", "-4"],
  ["5", "7", "7"],
  ["5", "6", "0"],
  ["6", "9", "-2"],
  ["19", "3", "-7"],
  ["(0, 4)", "(0, 4)", "Không tìm thấy cặp"],
  ["10, 13, 12, 17, 12", "1, 3, 1, 5", "10"],
  ["0, 5", "0, 1, 2", "Không tìm thấy mẫu"],
];

dpLabs.forEach((lab, index) => {
  test(lab.title, () => {
    const results = lab.examples.map(({ input }) => {
      const frames = lab.run(input);
      for (const frame of frames) {
        assert.ok(frame.line >= 0 && frame.line < lab.code.length);
        const cells = frame.values?.length ?? 0;
        assert.equal(frame.labels?.length, cells);
        assert.ok(frame.active?.every(cell => cell >= 0 && cell < cells));
        assert.equal(cells % (frame.columns ?? 1), 0);
      }
      return frames.at(-1)?.output;
    });
    assert.deepEqual(results, expected[index]);
    assert.throws(() => lab.run(""));
  });
});
