import test from "node:test";
import assert from "node:assert/strict";
import { essentials } from "../library/essentials/index.js";

function* inputs(a = []) {
  if (a.length) yield a;
  if (a.length < 5) for (const x of [0, 1, 2]) yield* inputs([...a, x]);
}
function check(id, a, expected, k) {
  const frames = essentials[id].run(a, k);
  assert.deepEqual(frames.at(-1).answer, expected, id + " on " + a);
  assert.ok(frames.at(-1).comparisons <= 2 * a.length);
  for (const { rows } of frames) {
    const indices = rows[1].items;
    assert.ok(indices.length <= (k ?? a.length));
    for (let i = 1; i < indices.length; i++) {
      const [l, r] = [indices[i - 1], indices[i]];
      assert.ok(l < r);
      if (id === "histogram") assert.ok(a[l] < a[r]);
      else if (id === "next-greater") assert.ok(a[l] >= a[r]);
      else assert.ok(a[l] > a[r]);
    }
  }
}
test("monotonic traces preserve order and match exhaustive small scans", () => {
  for (const heights of inputs()) {
    const a = heights.map((x) => x - 1);
    check(
      "next-greater",
      a,
      a.map((x, i) => a.findIndex((y, j) => j > i && y > x)),
    );
    check(
      "stock-span",
      a,
      a.map((x, i) => i - a.slice(0, i).findLastIndex((y) => y > x)),
    );
    for (let k = 1; k <= a.length; k++) {
      check(
        "window-maximum",
        a,
        a.slice(k - 1).map((_, i) => Math.max(...a.slice(i, i + k))),
        k,
      );
    }
    let best = 0;
    for (let i = 0; i < a.length; i++)
      for (let j = i + 1; j <= a.length; j++) {
        best = Math.max(best, (j - i) * Math.min(...heights.slice(i, j)));
      }
    check("histogram", heights, best);
  }
});

test("window and height limits reject invalid edits", () => {
  const window = essentials["window-maximum"];
  for (const k of [0, 1.5, 4]) assert.ok(window.validate([1, 2, 3], k));
  assert.ok(essentials.histogram.validate([2, -1]));
});
