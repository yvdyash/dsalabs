import test from "node:test";
import assert from "node:assert/strict";
import { essentials } from "../library/essentials/index.js";

const answer = (id, ...args) => essentials[id].run(...args).at(-1).answer;
const sorted = (a) => [...a].sort((x, y) => x - y);
function* arrays(n, prefix = []) {
  if (prefix.length) yield prefix;
  if (prefix.length < n)
    for (const x of [-1, 0, 1]) yield* arrays(n, [...prefix, x]);
}

test("array lessons agree with exhaustive small inputs", () => {
  for (const a of arrays(4)) {
    const n = a.length;
    const spans = [];
    for (let l = 0; l < n; l++) {
      for (let r = l; r < n; r++) {
        const sum = a.slice(l, r + 1).reduce((s, x) => s + x);
        assert.equal(answer("prefix-sum", a, l, r), sum);
        spans.push({ sum, length: r - l + 1 });
      }
    }
    for (const [, run] of essentials.kadane.approaches)
      assert.equal(run(a).at(-1).answer, Math.max(...spans.map((s) => s.sum)));
    for (let k = 1; k <= n; k++) {
      assert.equal(
        answer("fixed-window", a, k),
        Math.max(...spans.filter((s) => s.length === k).map((s) => s.sum)),
      );
      assert.deepEqual(answer("rotate", a, k + n), [
        ...a.slice(-k),
        ...a.slice(0, -k),
      ]);
    }
    const b = sorted(a);
    assert.deepEqual(answer("remove-duplicates", b), [...new Set(b)]);
    assert.deepEqual(
      answer("merge-lists", b, undefined, [0, 1]),
      sorted([...b, 0, 1]),
    );
    assert.equal(
      answer("majority", a),
      a.find((x) => a.filter((y) => y === x).length > n / 2) ?? null,
    );
    assert.deepEqual(
      answer(
        "sort-colors",
        a.map((x) => x + 1),
      ),
      b.map((x) => x + 1),
    );
    for (let t = -2; t <= 2; t++) {
      assert.equal(answer("upper-bound", b, t), a.filter((x) => x <= t).length);
      for (const [id, items] of [
        ["two-sum", a],
        ["sorted-two-sum", b],
      ]) {
        const pair = answer(id, items, t);
        const exists = a.some((x, i) =>
          a.some((y, j) => i !== j && x + y === t),
        );
        assert.equal(pair.length, exists ? 2 : 0);
        if (exists) {
          assert.ok(pair[0] < pair[1]);
          assert.equal(items[pair[0]] + items[pair[1]], t);
        }
      }
      if (t >= 0)
        assert.equal(
          answer(
            "variable-window",
            a.map((x) => x + 1),
            t,
          ),
          Math.max(
            0,
            ...spans.filter((s) => s.sum + s.length <= t).map((s) => s.length),
          ),
        );
    }
  }
});

test("all possible shipping partitions and missing endpoints", () => {
  function best(a, days) {
    const sum = a.reduce((s, x) => s + x);
    if (days === 1) return sum;
    return Math.min(
      sum,
      ...a
        .slice(1)
        .map((_, i) =>
          Math.max(best(a.slice(0, i + 1), 1), best(a.slice(i + 1), days - 1)),
        ),
    );
  }
  for (const a of arrays(4)) {
    const weights = a.map((x) => x + 2);
    for (let d = 1; d <= a.length + 1; d++)
      assert.equal(answer("binary-answer", weights, d), best(weights, d));
  }
  for (let i = 0; i <= 10; i++) {
    const labels = Array.from({ length: 11 }, (_, j) => j)
      .reverse()
      .filter((x) => x !== i);
    assert.equal(answer("missing-number", labels), i);
  }
});
