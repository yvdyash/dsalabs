import test from "node:test";
import assert from "node:assert/strict";
import { logFactorial, timeEstimates } from "../complexity/model.js";
import { essentials } from "../library/essentials/index.js";
import { factorial } from "../library/factorial/search.js";
import { tourDP } from "../library/factorial/optimization.js";

test("factorial estimates stay finite at contest sizes and respect exact budgets", () => {
  for (let n = 0; n <= 100; n++)
    assert.ok(Math.abs(logFactorial(n) - Math.log10(factorial(n))) < 1e-10);
  assert.ok(Number.isFinite(logFactorial(1e9)));
  assert.ok(
    Math.abs(logFactorial(256) - logFactorial(255) - Math.log10(256)) < 1e-9,
  );
  assert.equal(timeEstimates(10, 1, 1, 3.6288).at(-1).fits, true);
  assert.equal(timeEstimates(10, 2, 1, 3.6288).at(-1).fits, false);
});
test("backtracking restores order and visits each lexicographic result exactly once", () => {
  for (let n = 1; n <= 5; n++) {
    const a = [4, -8, 12, 0, 5].slice(0, n);
    const frames = essentials.permutations.run(a);
    const orders = frames.at(-1).answer.split("\n");
    assert.deepEqual(frames.at(-1).rows[0].items, a);
    assert.equal(new Set(orders).size, factorial(n));
    assert.equal(orders.length, factorial(n));
    const next = essentials["next-permutation"]
      .run(a)
      .at(-1)
      .answer.split("\n");
    assert.deepEqual(new Set(next), new Set(orders));
    for (let i = 1; i < next.length; i++) {
      const before = next[i - 1].split(" ").map(Number),
        after = next[i].split(" ").map(Number);
      const j = before.findIndex((v, k) => v !== after[k]);
      assert.ok(before[j] < after[j]);
    }
  }
});
test("pruned board counts, minimum assignments and tour costs match independent answers", () => {
  [1, 0, 0, 2, 10, 4].forEach((total, i) =>
    assert.equal(essentials["n-queens"].run([i + 1]).at(-1).answer, total),
  );
  for (let n = 1; n <= 5; n++) {
    const x = [2, 4, 1, 6, -2].slice(0, n),
      y = [4, 1, 2, -1, 3].slice(0, n);
    const cost = essentials.tsp.run(x, null, y).at(-1).answer;
    if (n === 3) assert.equal(cost, 16);
    assert.equal(cost, tourDP(x, y).answer);
    const sorted = (a) => [...a].sort((a, b) => a - b);
    const optimum = sorted(x).reduce(
      (s, v, i) => s + Math.abs(v - sorted(y)[i]),
      0,
    );
    assert.equal(essentials.assignment.run(x, null, y).at(-1).answer, optimum);
  }
});
