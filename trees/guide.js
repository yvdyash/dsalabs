import { treeNames, presets, parseTree } from "./model.js";
import { lessons } from "./lessons.js";
import { treeTrace } from "./trace.js";
import { stage } from "../ui/stage.js";

export const judges = {
  postorder: [
    "Tree Matching",
    1130,
    "Process children before a parent. To maximize pairs without reusing a vertex, compare leaving the parent free with pairing it to one available child. The traversal gives the order for this additional DP.",
  ],
  levelorder: [
    "Tree Distances I",
    1132,
    "Use level order to measure distances from a diameter endpoint. Repeat from the other endpoint. For each vertex, the larger of its two distances is the distance to a farthest vertex.",
  ],
  depths: [
    "Distance Queries",
    1135,
    "For two vertices, walk up to their lowest common ancestor. Add their depths and subtract twice that ancestor’s depth. For many queries, store jumps of powers of two to accelerate the climb.",
  ],
  preorder: [
    "Subtree Queries",
    1137,
    "Give each vertex its preorder position. Its subtree becomes one interval. To handle changing values efficiently you also need a range-sum data structure.",
  ],
  subtrees: [
    "Subordinates",
    1674,
    "Turn each boss entry into an edge. Root at employee 1 and subtract one from each subtree size to exclude the employee.",
  ],
  diameter: [
    "Tree Diameter",
    1131,
    "Read the n − 1 roads. The judge asks for the number of edges. In the visualizer add the edge count after n and try different roots.",
  ],
};
export function judgeLink([name, id, tip]) {
  return `<h3>CSES · ${name}</h3><p>${tip}</p><a href="https://cses.fi/problemset/task/${id}/" target="_blank" rel="noopener">Read the contest problem ↗</a>`;
}
export function guide(host) {
  host.innerHTML = `
 <header class="learning-intro"><h1>Trees</h1><p>A tree connects every pair of vertices by exactly one simple path. Think of folders inside folders, or towns connected by roads with no detours. A tree is a special <a href="#graphs">graph</a>. It is connected and has no cycles.</p></header>
 <section class="learning-section workspace-intro">
 <div><h2>Choose a root and follow a branch</h2>
 <p>Start at 1. The route to 5 goes through 2. We call 2 the <strong>parent</strong> of 5, and 4 and 5 its <strong>children</strong>. They are leaves because neither has children. The <strong>subtree</strong> at 2 contains 2, 4 and 5.</p>
 <p>The <strong>depth</strong> of 5 is two edges from the root. The <strong>height</strong> of 2 is one edge down to its farthest leaf. The <strong>diameter</strong> is four edges between the farthest vertices anywhere in this example.</p>
 <p>Try rooting at 2 below. The links stay fixed, but 1 becomes a child of 2. Predict which other vertices now have a different depth.</p>
 <label>Preview root<select>${[1, 2, 3, 4, 5, 6, 7].map((v) => `<option>${v}</option>`).join("")}</select></label><p class="root-caption" aria-live="polite"></p>
 </div><div class="canvas"></div><a class="learn-action" href="#trees/visualizer">Open Tree Visualizer</a></section>
 <section class="learning-section workspace-intro"><div><h2>From edge list to code</h2>
 <p>The first line gives the vertex and edge counts. Every other line connects two vertices in both directions. A tree with n vertices has n − 1 edges because every vertex except the root has one parent edge. Count alone is insufficient. A triangle plus an isolated vertex has three edges but is disconnected.</p>
 <p>Store both directions in an adjacency list. For vertex 2 the neighbors are [1, 4, 5]. When you arrive from 1, skip that parent and visit 4 and 5 in order. No other road can lead back to a visited vertex without creating a cycle.</p>
 <p>In the visualizer choose the root separately. In Playground, read it on a final line after the edges. Change the example and use Run &amp; Visualize to replay the trace calls in your own code.</p></div>
 <aside><h3>Seven vertices, six edges</h3><pre>${presets.balanced[1]}</pre></aside></section>
 <section class="learning-section paths"><h2>Pick a question</h2><p>First compare preorder and postorder on the same branches. Next follow a level at a time. Once you understand the parent relationship, try combining answers on the way back up.</p>
 <div class="topic-grid">${Object.entries(treeNames)
   .map(
     ([id, title]) =>
       `<article class="learn-card"><h3>${title}</h3><p>${lessons[id].summary}</p><a class="path-link" href="#trees/visualizer/${id}">Trace ${title} →</a></article>`,
   )
   .join("")}</div>
 <a href="#algorithms?topic=trees">Filter Algorithms by Trees →</a></section>
 <section class="learning-section"><h2>Practice on CSES</h2><p>These problems use the ideas above. The example links open the learning tool. Follow the contest links for full constraints and input formats.</p><div class="topic-grid">${Object.entries(
   judges,
 )
   .map(
     ([id, item]) =>
       `<article class="learn-card"><span class="eyebrow">${treeNames[id]}</span>${judgeLink(item)}<a class="path-link" href="#trees/visualizer/example/${id}">Try ${treeNames[id]} →</a></article>`,
   )
   .join("")}</div></section>`;
  const select = host.querySelector("select");
  const tree = parseTree(presets.balanced[1]);
  select.onchange = () => {
    tree.root = Number(select.value);
    const { values: depth } = treeTrace("levelorder", tree, tree.root).at(-1);
    host.querySelector(".root-caption").textContent =
      `Root ${tree.root} · Depth of 5 is ${depth[5]}. The numbers below the vertices show depth. The diameter stays at 4 edges.`;
    stage(host.querySelector(".canvas"), tree, { interactive: false })({
      node: tree.root,
      values: depth,
    });
  };
  select.onchange();
}
