import test from "node:test";
import assert from "node:assert/strict";
import { parseTree, presets, treeNames, treeLayout } from "../trees/model.js";
import { treeTrace } from "../trees/trace.js";
import { snapshot } from "../playground/snapshot.js";

test("tree input rejects extra edges, self-loops, parallel edges, cycles and bad roots", () => {
  for (const text of [
    "3 1\n1 2",
    "2 1\n1 1",
    "3 2\n1 2\n2 1",
    "4 3\n1 2\n2 3\n3 1",
  ])
    assert.throws(() => parseTree(text));
  const graph = parseTree("1 0");
  for (const root of ["", "0", "1 2"])
    assert.throws(() => snapshot("1 0\n" + root, { graph, algo: "depths" }));
});

test("every root preserves tree invariants, diameter and ordered visits", () => {
  for (const tree of [
    ...Object.values(presets).map(([, text]) => parseTree(text)),
    parseTree("3 2\n0 1\n1 2", 0),
  ]) {
    let expected = 0;
    for (const root of tree.nodes) {
      const distances = { [root]: 0 },
        queue = [root];
      for (const u of queue)
        for (const { v } of tree.adj[u])
          if (!(v in distances)) {
            distances[v] = distances[u] + 1;
            queue.push(v);
          }
      expected = Math.max(expected, ...Object.values(distances));
    }
    for (const root of tree.nodes) {
      const trace = (id) => treeTrace(id, tree, root).at(-1);
      const { points } = treeLayout(tree, root);
      const { parents, values: depth } = trace("depths");
      const { values: size } = trace("subtrees");
      const before = trace("preorder").order,
        after = trace("postorder").order;
      for (const id of Object.keys(treeNames))
        assert.equal(trace(id).finished.length, tree.n);
      assert.equal(size[root], tree.n);
      assert.equal(depth[root], 0);
      for (const u of tree.nodes) {
        const children = tree.adj[u].filter(({ v }) => v !== parents[u]);
        assert.equal(
          size[u],
          1 + children.reduce((sum, { v }) => sum + size[v], 0),
        );
        for (const { v } of children) {
          assert.equal(depth[v], depth[u] + 1);
          assert.ok(points[v].y > points[u].y);
          assert.ok(before.indexOf(u) < before.indexOf(v));
          assert.ok(after.indexOf(u) > after.indexOf(v));
        }
      }
      const levels = trace("levelorder").order.map((u) => depth[u]);
      assert.deepEqual(
        levels,
        [...levels].sort((a, b) => a - b),
      );
      assert.equal(trace("diameter").best, expected);
      assert.equal(trace("diameter").marked.length, expected);
    }
  }
});
