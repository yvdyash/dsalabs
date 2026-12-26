import { guide as treeGuide } from "./trees/guide.js";
import { mountTrees } from "./trees/view.js";
import {
  graphRoutes,
  mountSiteMenu,
  parseRoute,
  updateGraphNavigation,
} from "./ui/graph-navigation.js?v=15";
import { fillIcons } from "./ui/icons.js";
import { visualizer } from "./ui/visualizer.js?v=4";
import { playground } from "./playground/index.js?v=11";
import { warmAfterPaint } from "./runtime/index.js?v=3";
import { mountLearningPages } from "./ui/learning-pages.js?v=16";

import { mountDp } from "./dp/index.js?v=13";
import { mathWorkbench } from "./math/index.js?v=12";

import { mountComplexity } from "./complexity/view.js?v=6";
import { guides, topics } from "./library/topics.js";
import { mountGuides } from "./library/guides.js";
import { mountLibrary } from "./library/view.js?v=3";

const el = (id) => document.getElementById(id);
const homePreview = mountLearningPages();
mountSiteMenu();
fillIcons();
const visual = visualizer();
treeGuide(el("treesGuide"));
const trees = mountTrees(el("treeView"));
const editor = playground(el("codeView"), () =>
  location.hash.startsWith("#trees/") ? trees.get() : visual.get(),
);
const math = mathWorkbench(el("mathView"));
const dp = mountDp(el("dpView"));
const library = mountLibrary(el("algorithmsView"));
mountGuides(el("topicView"));
const pages = {
  ...Object.fromEntries(
    guides.map((key) => [key, ["topicView", topics[key].label]]),
  ),
  algorithms: ["algorithmsView", "Algorithms"],
  complexity: ["complexityView", "Complexity Simulator"],
  dp: ["dpView", "Dynamic Programming"],
  math: ["mathView", "Math Concepts"],
  home: ["homeView", "Learn algorithms visually"],
  about: ["aboutView", "About DSA Labs"],
  trees: ["treesGuide", "Trees guide"],
  treeVisualizer: ["treeView", "Tree Visualizer"],
  graphs: ["guideView", "Graphs guide"],
  visualizer: ["graphView", "Graph Visualizer"],
  playground: ["codeView", "Playground"],
};
let previous;
let previousHash;
let graphReturnHash;
let homeVisited = false;
function route() {
  if ("showPopover" in HTMLElement.prototype)
    document.querySelector(".pattern-practice :popover-open")?.hidePopover();
  const hash = location.hash;
  const [page, example, fromGraphs, practice = true] = parseRoute(hash);
  if (page === "playground" && fromGraphs === "trees")
    graphReturnHash = "#trees/visualizer/" + trees.get().algo;
  if (page === "playground" && fromGraphs === true && previous !== "visualizer")
    graphReturnHash = graphRoutes.visualizer;
  if (previous === "visualizer" && page === "playground" && fromGraphs === true)
    graphReturnHash = previousHash;
  if (page !== "treeVisualizer") trees.pause();
  if (previous === "playground" && page !== previous) editor.leave();
  if (page !== "visualizer") visual.pause();
  if (page !== "home") homePreview.pause();
  if (page !== "math") math.leave();
  if (page !== "algorithms") library.leave();
  if (page !== "dp") dp.leave();
  for (const [view] of Object.values(pages)) {
    el(view).hidden = view !== pages[page][0];
  }

  for (const guide of document.querySelectorAll("[data-guide]"))
    guide.hidden = guide.dataset.guide !== page;
  if (page === "complexity" && !el("complexityView").firstChild)
    mountComplexity(el("complexityView"));
  if (page === "home" && !homeVisited) {
    homeVisited = true;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      homePreview.play();
  }
  if (page === "playground" && hash !== previousHash)
    editor.show(
      fromGraphs,
      example,
      graphReturnHash,
      new URLSearchParams(hash.split("?")[1]),
    );
  if (page === "treeVisualizer")
    trees.show(example, hash.startsWith("#trees/visualizer/example/"));
  if (page === "visualizer") {
    const returning =
      previousHash === graphRoutes.graphPlayground && hash === graphReturnHash;
    visual.showExample(example, practice, returning);
    graphReturnHash = undefined;
  }
  const topic =
    page === "algorithms"
      ? library.show(
          example,
          new URLSearchParams(hash.split("?")[1]).get("topic"),
        )
      : page === "dp"
        ? dp.show(
            example,
            new URLSearchParams(hash.split("?")[1]).get("approach"),
          )
        : page === "math"
          ? math.show(example)
          : null;
  updateGraphNavigation(
    page,
    fromGraphs,
    topic,
    fromGraphs ? graphReturnHash : undefined,
  );
  document.title = (topic?.title ?? pages[page][1]) + " · DSA Labs";
  window.scrollTo(0, 0);
  previous = page;
  previousHash = hash;
}
document
  .querySelectorAll("[data-close]")
  .forEach((b) => (b.onclick = () => el(b.dataset.close).close()));
window.addEventListener("hashchange", route);
route();
if (!["math", "dp", "complexity", "algorithms"].includes(previous))
  warmAfterPaint();
