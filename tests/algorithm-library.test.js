import test from "node:test";
import assert from "node:assert/strict";
import { entries, examplesFor } from "../library/catalog.js";
import { lessons } from "../library/lessons.js";
import { steps } from "../library/traces.js";
import { models } from "../complexity/model.js";

test("every growth class has examples and all local lessons have playable traces", () => {
  for (const [name] of models) assert.ok(examplesFor(name).length >= 2, name);
  assert.equal(new Set(entries.map(item => item.href)).size, entries.length);
  for (const item of entries.filter(item => item.href.startsWith("#algorithms/"))) {
    const { values, target } = lessons[item.id];
    const frames = steps(item.id, [...values], target);
    assert.ok(frames.length && frames.every(frame => frame.text), item.id);
    for (const frame of frames) {
      for (const i of [...frame.active ?? [], ...frame.done ?? []])
        assert.ok(i >= 0 && i < values.length, item.id);
    }
  }
});

test("binary search and lower bound handle duplicates, misses and boundaries", () => {
  for (const values of [[1], [-2, 0, 0, 1, 5], [3, 3, 3]]) {
    for (let target = -3; target <= 6; target++) {
      const search = steps("binary", values, target).at(-1);
      assert.equal(search.done.length, Number(values.includes(target)));
      if (search.done.length) assert.equal(values[search.done[0]], target);
      assert.ok(search.probes <= Math.floor(Math.log2(values.length)) + 1);
      const bound = steps("lower-bound", values, target).at(-1);
      assert.equal(bound.left, values.filter(x => x < target).length);
    }
  }
});

test("merge counting agrees with pair enumeration and all sorts preserve duplicate values", () => {
  for (const values of [[1], [4, 3, 2, 1], [3, 5, 1, 4], [2, -1, 2, 2, -1]]) {
    const count = values.reduce((sum, x, i) =>
      sum + values.slice(i + 1).filter(y => y < x).length, 0);
    for (const id of ["merge", "inversions", "selection", "insertion"]) {
      const result = steps(id, values).at(-1);
      assert.deepEqual(result.values, [...values].sort((a, b) => a - b));
      if (id === "inversions") assert.ok(result.text.endsWith("· " + count + "."));
    }
  }
});
