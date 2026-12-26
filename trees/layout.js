import { treeNames, presets } from "./model.js";
export const layout = `
<header class="title-row"><div><h1>Tree Visualizer</h1><p>Choose the root, follow each decision and compare the same tree across algorithms.</p></div></header>
<section class="input-card"><div class="panel-heading"><h2>Tree input</h2><div class="row">
<select aria-label="Tree preset" id="treePreset">${Object.entries(presets)
  .map(([id, [name]]) => `<option value="${id}">${name}</option>`)
  .join("")}<option value="custom" disabled>Custom tree</option></select>
<button aria-label="Collapse input" aria-expanded="true" id="treeCollapse">−</button></div></div>
<form class="input-grid">
<div><label>Vertex labels<select name="base"><option value="1">Start at 1</option><option value="0">Start at 0</option></select></label>
<p>Use 1–30 vertices. Connect every vertex without cycles. Edges are undirected and unweighted.</p></div>
<div><label>Edge list <small>First line gives the number of vertices n and edges n − 1. Enter one pair u v per edge. Child order follows input order.</small>
<textarea name="edges" aria-label="Tree edge list" rows="7" spellcheck="false" required></textarea></label>
<div class="row input-bottom"><small role="alert"></small><button type="reset">Discard edits</button><button class="primary" type="submit">Apply</button></div></div>
</form></section>
<div class="workspace-head"><h2>Visualization</h2><button class="link-btn" id="treeCode">Open Playground</button></div>
<section class="workspace">
<div class="toolbar"><div class="algorithm-picker">
<label>Algorithm<select id="treeAlgorithm">${Object.entries(treeNames)
  .map(([id, name]) => `<option value="${id}">${name}</option>`)
  .join("")}</select></label>
<label>Root<select id="treeRoot"></select></label>
<button id="treeRead" aria-haspopup="dialog">Read editorial</button></div><p id="treeSummary"></p></div>
<div class="workspace-body"><div class="canvas-column"><div class="canvas"></div><div id="treePlayer"></div></div>
<aside class="inspector"><h2>Execution state</h2><div class="inspector-body"><span class="pill"></span><p role="status"></p><div id="treeState"></div></div></aside></div>
</section>
<details class="tree-transcript"><summary>Step transcript</summary><ol></ol></details>
<div id="treePractice"></div>
<dialog aria-labelledby="treeTitle"><div class="dialog-bar"><h2 id="treeTitle"></h2><button>Close</button></div><article></article></dialog>`;
