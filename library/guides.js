import { introductions } from "../learning/introductions.js";
import { entries } from "./catalog.js";
import { guides, memberships, topics } from "./topics.js";

const byId = new Map(entries.map((item) => [item.id, item]));
const browse = (key) =>
  `<a href="#algorithms?topic=${key}">Filter Algorithms by ${topics[key].label} →</a>`;

function group([name, prompt, ids]) {
  return `<article class="learn-card"><h3>${name}</h3><p>${prompt}</p>
    ${ids
      .map((id) => {
        const item = byId.get(id);
        const { title: label, href } = item;
        return `<a class="path-link" href="${href}">${label}<small>${item.time} →</small></a>`;
      })
      .join("")}</article>`;
}

export function mountGuides(host) {
  host.innerHTML = guides
    .map((key) => {
      const { label, intro, groups } = topics[key];
      document.querySelector("#" + key + "DrawerTopics").innerHTML = groups
        .map(
          ([name, , ids]) => `<details><summary>${name}</summary>
        ${ids.map((id) => `<a href="${byId.get(id).href}">${byId.get(id).title}</a>`).join("")}
      </details>`,
        )
        .join("");
      return `<section data-guide="${key}" hidden>
      <header class="learning-intro"><h1>${label}</h1><p>${intro}</p></header>
      <section class="study-example">${introductions[key]}</section>
      <section class="learning-section paths"><h2>Choose a path</h2>
        <div class="topic-grid">${groups.map(group).join("")}</div>${browse(key)}
      </section></section>`;
    })
    .join("");
  const graph = document.querySelector("#guideView #practice");
  graph?.insertAdjacentHTML("beforebegin", section("graphs"));
  document
    .querySelector("#mathIntro")
    .insertAdjacentHTML("beforeend", section("math"));
  document
    .querySelector("#dpView [data-overview]")
    .insertAdjacentHTML("beforeend", section("dp", 1));
  document
    .querySelector("#dpDrawerTopics")
    .insertAdjacentHTML(
      "beforeend",
      '<a href="#algorithms/kadane">Maximum subarray sum</a><a href="#math/games">Subtraction games</a><a href="#algorithms/tsp">Travelling salesman</a><a href="#trees/visualizer/subtrees">Subtree sizes</a><a href="#trees/visualizer/diameter">Tree diameter</a>',
    );
  document
    .querySelector("#mathDrawerTopics")
    .insertAdjacentHTML("beforeend", browse("math"));
  function section(key, start = 0) {
    return `<section class="learning-section paths"><h2>${key === "dp" ? "More ways to use DP" : "Explore algorithms"}</h2>
      <div class="topic-grid">${topics[key].groups.slice(start).map(group).join("")}</div>${browse(key)}</section>`;
  }
}

export function connectLesson(host, id) {
  const keys = memberships(id);
  const related = new Set();
  for (const key of keys) {
    for (const [, , ids] of topics[key].groups) {
      if (ids.includes(id))
        ids
          .filter((other) => other !== id)
          .forEach((other) => related.add(other));
    }
  }
  const section = document.createElement("section");
  section.className = "lesson-connections";
  section.innerHTML = `<h2>Keep exploring</h2><div class="path-chips">
    ${keys.map((key) => `<a href="#${key}">${topics[key].label} guide</a>`).join("")}
    ${[...related].map((key) => `<a href="${byId.get(key).href}">${byId.get(key).title} →</a>`).join("")}
    </div>`;
  host.insertBefore(section, host.querySelector(".pattern-practice"));
}
