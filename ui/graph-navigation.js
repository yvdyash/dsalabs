import { guides, topics } from "../library/topics.js";
export const graphRoutes = {
  ...Object.fromEntries(guides.map((key) => [key, "#" + key])),
  home: "#home",
  algorithms: "#algorithms",
  complexity: "#complexity",
  about: "#about",
  math: "#math",
  dp: "#dp",
  trees: "#trees",
  treeVisualizer: "#trees/visualizer",
  graphs: "#graphs",
  visualizer: "#graphs/visualizer",
  playground: "#playground",
  graphPlayground: "#graphs/visualizer/playground",
};

const labels = {
  ...Object.fromEntries(guides.map((key) => [key, topics[key].label])),
  home: "DSA Labs",
  algorithms: "Algorithms",
  complexity: "Complexity Simulator",
  about: "About DSA Labs",
  math: "Math Concepts",
  dp: "Dynamic Programming",
  trees: "Trees",
  treeVisualizer: "Tree Visualizer",
  graphs: "Graphs",
  visualizer: "Graph Visualizer",
  playground: "Playground",
};

export function parseRoute(hash) {
  const [topic, child, leaf, sample] = hash.slice(1).split("?")[0].split("/");
  if (["math", "dp", "algorithms"].includes(topic)) return [topic, child];
  if (topic === "trees") {
    if (child !== "visualizer") return ["trees"];
    return leaf === "playground"
      ? ["playground", undefined, "trees"]
      : ["treeVisualizer", leaf === "example" ? sample : leaf];
  }
  if (topic === "graphwork") return ["visualizer", child];
  if (topic === "playground") return [topic, child];
  if (guides.includes(topic)) return [topic];
  if (topic === "about" || topic === "complexity") return [topic];
  if (topic !== "graphs") return ["home"];
  if (!["visualizer", "graphwork"].includes(child)) return ["graphs"];
  if (leaf === "example") return ["visualizer", sample, true, false];
  return leaf === "playground"
    ? ["playground", undefined, true]
    : ["visualizer", leaf, true];
}

export function mountSiteMenu() {
  const menu = document.querySelector("#siteMenu");
  const tools = menu.querySelector("[data-tools]");
  const lessons = menu.querySelector("[data-lessons]");
  tools.innerHTML = "<h3>Tools</h3>";
  lessons.innerHTML = "<h3>Learn</h3>";
  const header = document.querySelector(".top nav");
  header.innerHTML = `<details class="topic-picker"><summary>Topics</summary><div></div></details>`;
  const picker = header.querySelector("details");
  document.addEventListener("click", (event) => {
    if (!picker.contains(event.target) || event.target.closest("a"))
      picker.open = false;
  });
  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && picker.open) {
      picker.open = false;
      picker.querySelector("summary").focus();
    }
  });
  const directory = document.querySelector(".home-directory");

  // The static About cards are the shared directory of published sections.
  for (const card of document.querySelectorAll(
    "#aboutView .topic-grid article",
  )) {
    const name = card.querySelector("h3").textContent;
    const route = card.querySelector("a").hash;
    const key = route.slice(1);
    const link = `<a href="${route}" data-destination="${key}">${name}</a>`;
    const global =
      card.hasAttribute("data-tool") || card.hasAttribute("data-library");
    const destination = global ? header : picker.querySelector("div");
    destination.insertAdjacentHTML("beforeend", link);
    if (card.hasAttribute("data-library"))
      lessons.insertAdjacentHTML("beforeend", link);
    const action = card.hasAttribute("data-tool") ? "Open" : "Explore";
    directory?.insertAdjacentHTML(
      "beforeend",
      `<li><a href="${route}">${action} ${name}<span aria-hidden="true">→</span></a></li>`,
    );
    if (card.hasAttribute("data-tool")) {
      tools.insertAdjacentHTML("beforeend", link);
      continue;
    }
    if (card.hasAttribute("data-library")) continue;
    const hasVisualizer = key === "graphs" || key === "trees";
    lessons.insertAdjacentHTML(
      "beforeend",
      `
      <details id="${key}Menu" ${guides.includes(key) ? "" : "open"}>
        <summary>${name}</summary>
        <div class="drawer-subnav">
          <a href="${route}" data-destination="${key}">${hasVisualizer ? "Guide" : "Overview"}</a>
          ${hasVisualizer ? `<a href="${route}/visualizer" data-destination="${key === "trees" ? "treeVisualizer" : "visualizer"}">Visualizer</a>` : `<div id="${key}DrawerTopics"></div>`}
        </div>
      </details>`,
    );
  }
  document.querySelector("#openSiteMenu").onclick = () => menu.showModal();
  document.querySelector("#closeSiteMenu").onclick = () => menu.close();
  menu.querySelector("nav").addEventListener("click", (event) => {
    if (event.target.closest("a")) menu.close();
  });
  menu.addEventListener("click", (event) => {
    if (
      event.target === menu &&
      event.clientX > menu.getBoundingClientRect().right
    )
      menu.close();
  });
}

export function updateGraphNavigation(page, fromGraphs, topic, returnHash) {
  const breadcrumb = document.querySelector("#breadcrumb");
  const subnav = document.querySelector("#graphSubnav");
  const inTrees =
    page === "trees" || page === "treeVisualizer" || fromGraphs === "trees";
  const inGraphs =
    page === "graphs" || page === "visualizer" || fromGraphs === true;
  const module = inTrees ? "trees" : "graphs";
  const view = inTrees ? "treeVisualizer" : "visualizer";
  if (inTrees || inGraphs) {
    subnav.setAttribute("aria-label", "Within " + labels[module]);
    const [guide, lab] = subnav.children;
    guide.href = graphRoutes[module];
    guide.dataset.page = module;
    lab.href = graphRoutes[view];
    lab.dataset.page = view;
    lab.textContent = labels[view];
  }
  const currentPage =
    topic || (fromGraphs && page === "playground") ? null : page;
  for (const link of document.querySelectorAll(".top nav a")) {
    const key = link.dataset.destination;
    link.classList.toggle(
      "active",
      key === page || (key === module && page === view),
    );
    if (key === currentPage) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  for (const link of document.querySelectorAll(
    "#siteMenu [data-destination]",
  )) {
    if (link.dataset.destination === currentPage)
      link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  for (const link of document.querySelectorAll(
    "#mathDrawerTopics [data-tool], #dpDrawerTopics a",
  )) {
    if (topic && link.hash === graphRoutes[page] + "/" + topic.id)
      link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  for (const link of document.querySelectorAll(".drawer-subnav details a")) {
    if (
      page === "algorithms" &&
      topic &&
      link.hash === "#algorithms/" + topic.id
    ) {
      link.setAttribute("aria-current", "page");
    } else link.removeAttribute("aria-current");
  }
  if (guides.includes(page))
    document.querySelector("#" + page + "Menu").open = true;
  if (inGraphs) document.querySelector("#graphsMenu").open = true;
  if (page === "math") document.querySelector("#mathMenu").open = true;
  if (page === "dp") document.querySelector("#dpMenu").open = true;
  breadcrumb.hidden = page === "home";
  if (inTrees) document.querySelector("#treesMenu").open = true;
  subnav.hidden = !inGraphs && !inTrees;
  if (page === "home") return;

  const path = ["home"];
  if (inTrees || inGraphs) path.push(module);
  if (page === view || (fromGraphs && page === "playground")) path.push(view);
  if (
    [
      ...guides,
      "playground",
      "about",
      "math",
      "dp",
      "complexity",
      "algorithms",
    ].includes(page)
  )
    path.push(page);
  breadcrumb.innerHTML = path
    .map((key) => {
      const href =
        fromGraphs && key === "playground"
          ? inTrees
            ? "#trees/visualizer/playground"
            : graphRoutes.graphPlayground
          : graphRoutes[key];
      return `<a href="${href}"${key === page && !topic ? ' aria-current="page"' : ""}>${labels[key]}</a>`;
    })
    .join('<span aria-hidden="true">/</span>');
  const currentLink = breadcrumb.querySelector('[aria-current="page"]');
  if (currentLink && location.hash)
    currentLink.setAttribute("href", location.hash);
  if (returnHash)
    breadcrumb
      .querySelector(`a[href="${graphRoutes[view]}"]`)
      ?.setAttribute("href", returnHash);
  if (topic)
    breadcrumb.insertAdjacentHTML(
      "beforeend",
      `<span aria-hidden="true">/</span><a href="${graphRoutes[page]}/${topic.id}" aria-current="page">${topic.title}</a>`,
    );
  for (const link of subnav.querySelectorAll("a")) {
    if (link.dataset.page === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}
