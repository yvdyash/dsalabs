import { parseGraph } from "../graph/input.js";

export const presets = {
  balanced: ["Balanced tree", "7 6\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7"],
  path: ["Chain", "7 6\n1 2\n2 3\n3 4\n4 5\n5 6\n6 7"],
  star: ["Star", "7 6\n1 2\n1 3\n1 4\n1 5\n1 6\n1 7"],
  branch: ["Uneven branches", "7 6\n1 2\n2 3\n3 4\n2 5\n5 6\n6 7"],
  single: ["Single vertex", "1 0"],
};

export const treeNames = {
  preorder: "Preorder traversal",
  postorder: "Postorder traversal",
  levelorder: "Level-order traversal",
  depths: "Parents and depths",
  subtrees: "Subtree sizes",
  diameter: "Tree diameter",
};
export const isTree = (id) => Object.hasOwn(treeNames, id);
export function parseTree(text, base = 1) {
  const tree = parseGraph(text, { base, directed: false, weighted: false });
  if (tree.edges.length !== tree.n - 1)
    throw Error(
      `A tree on ${tree.n} vertices needs exactly ${tree.n - 1} edges.`,
    );
  const seen = new Set([base]);
  for (const u of seen) for (const { v } of tree.adj[u]) seen.add(v);
  if (seen.size !== tree.n)
    throw Error(
      "The tree is disconnected. Check for a cycle, self-loop or repeated edge.",
    );
  return tree;
}

// Place leaves in input order. Center each parent over its children.
export function treeLayout(tree, root) {
  const points = {};
  let leaves = 0,
    maxDepth = 0;
  function place(u, parent, depth) {
    maxDepth = Math.max(maxDepth, depth);
    const xs = tree.adj[u]
      .filter(({ v }) => v !== parent)
      .map(({ v }) => place(v, u, depth + 1));
    const x = xs.length ? (xs[0] + xs.at(-1)) / 2 : 60 + leaves++ * 90;
    points[u] = { x, y: 65 + depth * 88 };
    return x;
  }
  place(root, null, 0);
  const width = Math.max(320, 120 + (leaves - 1) * 90);
  for (const p of Object.values(points))
    p.x += (width - 120 - (leaves - 1) * 90) / 2;
  return { points, width, height: maxDepth * 88 + 138 };
}
