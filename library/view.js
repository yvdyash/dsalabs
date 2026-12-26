import { recipe } from "../learning/recipes.js";
import { relatedProblems } from "./related-problems.js";
import { addPractice } from "./practice.js";
import { memberships, topics } from "./topics.js";
import { connectLesson } from "./guides.js";
import { essentials } from "./essentials/index.js";
import { mountPattern } from "./essentials/view.js";
import { entries } from "./catalog.js";
import { lessons } from "./lessons.js";
import { steps } from "./traces.js";
import { player } from "../ui/player.js";

function filters(key, label) {
  const options = [...new Set(entries.map((entry) => entry[key]))];
  return `<label>${label}<select name="${key}"><option value="">All</option>${options.map((value) => `<option>${value}</option>`).join("")}</select></label>`;
}

function searchText(value) {
  return value
    .toLowerCase()
    .replace(/\b2[ -]?sum/g, "two sum")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function mountDirectory(host) {
  host.innerHTML = `
    <header class="sim-heading"><h1>Algorithms</h1>
      <p>Choose a problem to explore or narrow the list to fit a contest constraint.</p>
      <details class="study-help"><summary>How do I read time and space?</summary>
      <p>Let n be the number of items. Time describes how much work the algorithm does as n grows. Space describes how much storage it needs. A scan can read a million items yet keep just one running maximum, so it takes O(n) time and O(1) extra space.</p>
      <p>Big O gives an upper bound on growth. Doubling n roughly doubles a full scan and quadruples a full square table. A logarithmic search needs about one extra halving. Check each lesson for assumptions such as sorted input or average lookup cost.</p>
      <p>Time is worst case unless marked average. n is the input size, m the second list size or modulus, R the answer range and k the window size or move count. For trees n counts vertices and there are n − 1 edges. For general graphs V counts vertices and E counts edges. Space includes the call stack and excludes visualization history. Graph costs assume adjacency lists unless specified.</p></details></header>
    <nav class="path-chips" aria-label="Filter by topic">
      <a href="#algorithms" data-filter="">All topics</a>
      ${Object.entries(topics)
        .map(
          ([key, topic]) =>
            `<a href="#algorithms?topic=${key}" data-filter="${key}">${topic.label}</a>`,
        )
        .join("")}
    </nav>
    <div data-topic-guide></div>
    <div class="algo-filters">
      <label>Find an algorithm<input type="search" placeholder="Search names or tasks"></label>
      ${filters("time", "Time complexity")}${filters("space", "Extra space")}
      <button type="button">Clear filters</button>
    </div>
    <p role="status"></p><div class="algo-list"></div>`;
  const query = host.querySelector("input");
  const [time, space] = host.querySelectorAll("select");
  let selected = "";
  function refresh() {
    const words = searchText(query.value).split(" ");
    const results = entries.filter(
      (item) =>
        (!selected || memberships(item.id).includes(selected)) &&
        (!time.value || time.value === item.time) &&
        (!space.value || space.value === item.space) &&
        words.every((word) =>
          searchText(
            [
              item.id,
              item.title,
              item.goal,
              ...memberships(item.id).map((k) => topics[k].label),
            ].join(" "),
          ).includes(word),
        ),
    );
    host.querySelector('[role="status"]').textContent = results.length
      ? results.length + (results.length === 1 ? " algorithm" : " algorithms")
      : "No matches. Try a broader search or clear the filters.";
    host.querySelector(".algo-list").innerHTML = results
      .map(
        (item) => `
      <a href="${item.href}">
        <div><small>${memberships(item.id)
          .map((k) => topics[k].label)
          .join(
            " · ",
          )}</small><strong>${item.title}</strong><p>${item.goal}</p></div>
        <span>Time <b>${item.time}</b></span><span>Space <b>${item.space}</b></span>
        <span aria-hidden="true">→</span>
      </a>`,
      )
      .join("");
  }
  host.oninput = refresh;
  host.querySelector("button").onclick = () => {
    query.value = time.value = space.value = "";
    if (selected) location.hash = "#algorithms";
    else refresh();
  };
  return (key) => {
    const next = Object.hasOwn(topics, key) ? key : "";
    if (next !== selected) query.value = time.value = space.value = "";
    selected = next;
    for (const link of host.querySelectorAll("[data-filter]")) {
      if (link.dataset.filter === selected)
        link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    host.querySelector("[data-topic-guide]").innerHTML = selected
      ? `<a href="#${selected}">Read the ${topics[selected].label} guide →</a>`
      : "";
    refresh();
  };
}

function mountLesson(host, entry) {
  const { id, title, time, space, goal } = entry;
  const lesson = lessons[id];
  if (Object.hasOwn(essentials, id)) return mountPattern(host, entry, lesson);
  const range = id === "divisors";
  const max = lesson.batch ? 12 : 9;
  const min = id === "triples" ? 3 : 1;
  const hint = range
    ? "Choose n from 1 to 12."
    : lesson.batch
      ? "Enter up to 12 integers between 1 and the number of items."
      : `Enter ${min}–${max} integers between −99 and 99${lesson.sorted ? " in ascending order" : ""}.`;
  host.innerHTML = `
    <header class="sim-heading"><h1>${title}</h1><p>${goal}</p></header>
    <div class="algo-layout">
      <section class="algo-lab">
        <h2>Try the example</h2><p>${lesson.question}</p>
        <form class="algo-filters">
          <label>${range ? "Upper limit" : "Values"}<input name="values" required value="${range ? lesson.values.length : lesson.values.join(" ")}"></label>
          ${lesson.target === undefined ? "" : `<label>Target<input type="number" required min="-999" max="999" name="target" value="${lesson.target}"></label>`}
          <button class="primary">Apply</button><button type="reset">Reset</button>
        </form>
        <small>${hint}</small><p role="alert"></p>
        <div class="algo-stage">
          ${lesson.sorted ? '<div class="algo-bounds"></div>' : ""}
          <div class="algo-cells"></div>
          <p role="status"></p>
        </div>
        <div data-controls></div>
        <p class="algo-note">The numbers above the cells are zero-based indices. Amber marks the current check, green marks a result and faded cells are ruled out.${id === "lower-bound" ? " Blue marks the earliest qualifying score found so far." : ""}</p>
      </section>
      <aside><h2>How to think about it</h2><p>${lesson.idea}</p>
        <h2>Why it works</h2><p>${lesson.proof}</p>
        <h2>${time} time · ${space} space</h2><p>${lesson.cost}</p>
        <h2>Try a variation</h2><p>${lesson.challenge}</p>
        <a href="#complexity">Compare growth rates →</a></aside>
    </div>`;
  const form = host.querySelector("form");
  const cells = host.querySelector(".algo-cells");
  const status = host.querySelector('[role="status"]');
  const alert = host.querySelector('[role="alert"]');
  const bounds = host.querySelector(".algo-bounds");
  let values;
  const playback = player(
    host.querySelector("[data-controls]"),
    (frame) => {
      if (bounds) {
        bounds.textContent = `Search range [${frame.left ?? 0}, ${frame.right ?? values.length}) · Probes ${frame.probes ?? 0}`;
      }
      for (const [i, cell] of [...cells.children].entries()) {
        const active = frame.active?.includes(i);
        const done = frame.done?.includes(i);
        const candidate = id === "lower-bound" && i === frame.right;
        const outside = i < frame.left || i >= frame.right;
        cell.className = done
          ? "resolved"
          : active
            ? "checking"
            : candidate
              ? "candidate"
              : outside
                ? "excluded"
                : "";
        cell.querySelector("b").textContent = (frame.values ?? values)[i];
        cell.querySelector("small").textContent =
          frame.results?.[i] ??
          (done ? "✓" : active ? "↓" : candidate ? "≥" : outside ? "×" : "");
      }
      status.textContent = frame.text;
    },
    { showLegend: false },
  );

  function apply() {
    playback.pause();
    const raw = form.elements.namedItem("values").value.trim();
    const items = raw.split(/[\s,]+/).map(Number);
    const bound = lesson.batch ? items.length : 99;
    const valid = range
      ? /^([1-9]|1[0-2])$/.test(raw)
      : /^-?\d+(?:(?:\s*,\s*|\s+)-?\d+)*$/.test(raw) &&
        items.length >= min &&
        items.length <= max &&
        items.every(
          (v, i) =>
            v >= (lesson.batch ? 1 : -99) &&
            v <= bound &&
            (!lesson.sorted || !i || v >= items[i - 1]),
        );
    if (!valid) {
      alert.textContent = "Check your input. " + hint;
      return;
    }
    alert.textContent = "";
    values = range
      ? Array.from({ length: Number(raw) }, (_, i) => i + 1)
      : items;
    const target = form.elements.namedItem("target")?.valueAsNumber;
    cells.innerHTML = values
      .map((_, i) => `<div><span>${i}</span><b></b><small></small></div>`)
      .join("");
    playback.set([
      {
        text:
          target === undefined
            ? "Step through the values to follow each decision."
            : "Target " +
              target +
              ". Predict the first check, then step forward.",
      },
      ...steps(id, values, target),
    ]);
  }
  form.onsubmit = (event) => {
    event.preventDefault();
    apply();
  };
  form.onreset = () =>
    requestAnimationFrame(() => {
      if (form.isConnected) apply();
    });
  apply();
  host.append(recipe(id));
  addPractice(host, id, relatedProblems[id]);
  return playback;
}

export function mountLibrary(host) {
  const directory = document.createElement("div");
  const lesson = document.createElement("div");
  host.append(directory, lesson);
  const filter = mountDirectory(directory);
  let active;
  return {
    leave() {
      active?.pause();
    },
    show(id, key) {
      active?.pause();
      const entry = entries.find(
        (item) => item.id === id && Object.hasOwn(lessons, id),
      );
      directory.hidden = !!entry;
      lesson.hidden = !entry;
      if (entry) {
        if (active && lesson.dataset.id === id) return entry;
        lesson.dataset.id = id;
        active = mountLesson(lesson, entry);
        connectLesson(lesson, id);
      } else {
        active = null;
        filter(key);
      }
      return entry;
    },
  };
}
