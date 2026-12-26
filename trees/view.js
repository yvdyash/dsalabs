import { layout } from "./layout.js";
import { treeNames, presets, parseTree, isTree } from "./model.js";
import { treeTrace } from "./trace.js";
import { lessons } from "./lessons.js";
import { judges, judgeLink } from "./guide.js";
import { player } from "../ui/player.js";
import { stage } from "../ui/stage.js";
import { addPractice } from "../library/practice.js";
import { field } from "../ui/inspector.js";

export function mountTrees(host) {
  host.innerHTML = layout;
  const get = (q) => host.querySelector(q);
  const form = get("form"),
    { edges, base } = form.elements,
    preset = get("#treePreset"),
    root = get("#treeRoot"),
    algo = get("#treeAlgorithm"),
    dialog = get("dialog");
  let tree, draw, frames, appliedPreset, appliedId;
  const playback = player(
    get("#treePlayer"),
    (f) => {
      draw(f);
      get(".pill").textContent = f.kind;
      get("[role=status]").textContent = f.message;
      const list = [
        field(
          algo.value === "levelorder"
            ? "Queue · front first"
            : "Call stack · top last",
          f.work,
        ),
      ];
      if (["preorder", "postorder", "levelorder"].includes(algo.value))
        list.push(field("Output order", f.order));
      if (algo.value === "depths")
        list.push(
          field(
            "Vertex → parent",
            Object.entries(f.parents ?? {}).map(
              ([v, p]) => v + " → " + (p ?? "root"),
            ),
          ),
        );
      const metric = {
        subtrees: "Subtree size",
        diameter: "Height",
        depths: "Depth",
        levelorder: "Level",
      }[algo.value];
      if (metric)
        list.push(
          field(
            metric + " by vertex",
            Object.entries(f.values).map(([v, x]) => v + " : " + x),
          ),
        );
      if (algo.value === "diameter")
        list.push(field("Longest path so far", [f.best ?? 0]));
      get("#treeState").replaceChildren(...list);
    },
    { stepMs: 1200 },
  );
  function rebuild(auto = false) {
    const id = algo.value;
    if (appliedId !== id) {
      appliedId = id;
      get("#treeSummary").textContent = lessons[id].summary;
      get("#treePractice").replaceChildren();
      addPractice(
        get("#treePractice"),
        id,
        lessons[id].practice,
        get("#treeSummary"),
      );
    }
    tree.root = Number(root.value);
    draw = stage(get(".canvas"), tree);
    frames = treeTrace(id, tree, tree.root);
    playback.set(frames);
    get("ol").replaceChildren(
      ...frames.map((frame, i) => {
        const li = document.createElement("li"),
          b = document.createElement("button");
        b.textContent = frame.message;
        b.onclick = () => playback.seek(i);
        li.append(b);
        return li;
      }),
    );
    if (auto && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      playback.play();
  }
  function dirty(value) {
    algo.disabled = root.disabled = get("#treeCode").disabled = value;
    get("[type=submit]").disabled = !value;
    get("[type=reset]").hidden = !value;
    get("[role=alert]").textContent = value
      ? "Showing the last applied tree."
      : "";
    playback.lock(value);
  }
  function restore() {
    edges.value = tree.text;
    base.value = tree.base;
    preset.value = appliedPreset;
    dirty(false);
  }
  function load(name) {
    const next =
      name === "custom"
        ? parseTree(edges.value, Number(base.value))
        : parseTree(presets[name][1]);
    const oldRoot = Number(root.value);
    tree = next;
    appliedPreset = name;
    root.replaceChildren(...tree.nodes.map((v) => new Option(v, v)));
    root.value =
      name === "custom" && tree.nodes.includes(oldRoot) ? oldRoot : tree.base;
    restore();
    rebuild();
  }
  form.oninput = () => dirty(true);
  form.onsubmit = (e) => {
    e.preventDefault();
    try {
      load("custom");
    } catch (error) {
      get("[role=alert]").textContent =
        error.message + " Showing the last applied tree.";
    }
  };
  form.onreset = (e) => {
    e.preventDefault();
    restore();
  };
  preset.onchange = () => load(preset.value);
  get("#treeCollapse").onclick = ({ currentTarget: b }) => {
    form.hidden = !form.hidden;
    b.setAttribute("aria-expanded", String(!form.hidden));
    b.setAttribute(
      "aria-label",
      form.hidden ? "Expand input" : "Collapse input",
    );
    b.textContent = form.hidden ? "+" : "−";
  };
  root.onchange = () => rebuild(true);
  algo.onchange = () => {
    const hash = "#trees/visualizer/" + algo.value;
    history.replaceState(null, "", hash);
    document.querySelector('#breadcrumb [aria-current="page"]').href = hash;
    rebuild(true);
  };
  get("#treeCode").onclick = () =>
    (location.hash = "#trees/visualizer/playground");
  get("#treeRead").onclick = () => {
    playback.pause();
    const id = algo.value,
      l = lessons[id];
    get("#treeTitle").textContent = treeNames[id];
    dialog.querySelector("article").innerHTML =
      `<h3>${l.question}</h3><p>${l.idea}</p><h3>Worked example · root 1</h3><p>${l.example}</p>
    <details><summary>Show example input</summary><pre>${presets.balanced[1]}</pre></details>
    <button data-example>Load worked example</button><button data-decision>View a decision in my run</button>
    <h3>Why it works</h3><p>${l.proof}</p>
    <h3>Complexity · O(n) time, O(n) space</h3><p>Each vertex is processed once and each of the n − 1 edges appears twice in the neighbor lists. ${id === "levelorder" ? "A wide level can put almost every vertex in the queue." : "Each call does constant work per child. A chain can leave n calls waiting. For large contest inputs, consider an explicit stack to avoid recursion limits."} These costs describe the starter code. The animation saves extra snapshots for rewind.</p>
    <h3>Contest pitfalls</h3><p>${l.pitfall}</p>${judges[id] ? judgeLink(judges[id]) : ""}`;
    get("[data-example]").disabled = algo.disabled;
    get("[data-example]").onclick = () => {
      dialog.close();
      load("balanced");
    };
    get("[data-decision]").onclick = () => {
      dialog.close();
      playback.seek(
        Math.max(
          1,
          frames.findIndex((f) =>
            ["Combine", "Finish", "Discover"].includes(f.kind),
          ),
        ),
      );
    };
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  get("dialog button").onclick = () => dialog.close();
  function show(id, example = false) {
    if (!tree || example) {
      algo.value = isTree(id) ? id : "preorder";
      load("balanced");
    } else if (isTree(id) && id !== algo.value) {
      restore();
      algo.value = id;
      rebuild();
    }
  }
  return {
    show,
    pause: playback.pause,
    get() {
      show();
      return { algo: algo.value, graph: tree, source: tree.root, target: null };
    },
  };
}
