import { renderLanes } from "./motion.js";
import { row } from "./trace.js";
import { mountSource, sampleInput } from "./code.js";
import { player } from "../../ui/player.js";
import { addPractice } from "../practice.js";

function lane({ label, items, pointers, span, marked, captions, values }) {
  const inside = ([l, r], i) => i >= l && i <= r;
  const cells = items.map((value, i) => {
    const tags = Object.keys(pointers).filter((k) => pointers[k] === i);
    const color = inside(marked, i) ? "kept" : inside(span, i) ? "window" : "";
    return `<div class="${color} ${tags.length ? "probe" : ""}">
      <small>${captions?.[i] ?? i}</small><b>${values?.[i] ?? value}</b><em>${tags.join(" / ")}</em></div>`;
  });
  const wide = items.some((x) => String(x).length > 4);
  return `<section><h3>${label}</h3><div class="pattern-lane ${wide ? "wide" : ""}">${cells.join("") || "<small>Empty</small>"}</div></section>`;
}

function parseList(text, lesson) {
  if (!/^-?\d+(?:(?:\s*,\s*|\s+)-?\d+)*$/.test(text.trim()))
    throw Error("Enter whole numbers separated by spaces or commas.");
  const values = text
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  if (values.length > 10 || values.some((x) => x < -99 || x > 99))
    throw Error("Use 1 to 10 integers from −99 to 99 in each list.");
  if (lesson.sorted && values.some((x, i) => i && x < values[i - 1]))
    throw Error(
      "Put each list in ascending order first. Equal neighbors are allowed.",
    );
  return values;
}

export function mountPattern(host, entry, lesson) {
  const { id, title, time, space, goal } = entry;
  const { values, second, target, label = "Target" } = lesson;
  host.innerHTML = `
    <header class="sim-heading"><h1>${title}</h1><p>${goal}</p></header>
    <div class="algo-layout pattern-layout">
      <section class="algo-lab">
        <h2>Try the example</h2><p>${lesson.question}</p>
        <form class="algo-filters">
          <label>${lesson.firstLabel || (second ? "List A" : "Values")}<input name="items" required value="${values.join(" ")}"></label>
          ${second ? `<label>${lesson.secondLabel || "List B"}<input name="second" required value="${second.join(" ")}"></label>` : ""}
          ${target === undefined ? "" : `<label>${label}<input name="target" type="number" required min="-999" max="999" value="${target}"></label>`}
          ${lesson.end === undefined ? "" : `<label>Right index<input name="end" type="number" required min="0" max="9" value="${lesson.end}"></label>`}
          <button class="primary">Apply</button><button type="reset">Reset</button>
        </form>
        <small>${lesson.hint || "Use 1–10 " + (lesson.sorted ? "sorted " : "") + "integers from −99 to 99 per list."} ${lesson.firstLabel ? "" : "Indices start at 0."}</small>
        <p role="alert"></p>
        ${lesson.approaches ? `<label>Animate approach <select data-approach>${lesson.approaches.map(([name]) => `<option>${name}</option>`).join("")}</select></label><p class="algo-note">View code shows the linear approach. Compare addition counts below the animation.</p>` : ""}
        <div class="pattern-tools"><div data-player></div><div data-source></div></div>
        <div class="algo-stage"><div data-scene></div><div data-lanes></div><div data-stats></div><p role="status"></p></div>
        ${lesson.scene || id === "next-permutation" ? '<div class="branch-jumps"><button type="button" data-next-leaf>Next result</button><button type="button" data-finish>Jump to end</button></div>' : ""}
        <div data-comparison></div>
      </section>
      <aside>
        <h2>Find the idea</h2><p>${lesson.idea}</p>
        <h2>Follow the default input</h2><p>${lesson.walkthrough}</p>
        <h2>Why it works</h2><p>${lesson.proof}</p>
        <h2>${time} time · ${space} space</h2><p>${lesson.cost}</p>
        <h2>Try a variation</h2><p>${lesson.challenge}</p>
        <a href="#complexity">Compare growth rates →</a>
      </aside>
    </div>`;
  const get = (selector) => host.querySelector(selector);
  const form = get("form");
  let previous, lastIndex, scene;
  const playback = player(
    get("[data-player]"),
    (frame, index) => {
      if (frame === previous) return;
      const adjacent = index === lastIndex + 1;
      if (scene) get("[data-scene]").innerHTML = scene(frame);
      renderLanes(
        get("[data-lanes]"),
        frame.rows.map(lane).join(""),
        id,
        adjacent ? previous?.rows : null,
        frame.rows,
      );
      previous = frame;
      lastIndex = index;
      get("[data-stats]").innerHTML = Object.entries(frame.stats || {})
        .map(([label, value]) => `<span>${label} <b>${value}</b></span>`)
        .join("");
      get('[role="status"]').textContent = frame.text;
    },
    { showLegend: false, stepMs: 2200 },
  );

  const approach = get("[data-approach]");
  let applied, current;
  function animate() {
    const run = approach
      ? lesson.approaches[approach.selectedIndex][1]
      : lesson.run;
    const frames = run(...current);
    const [a, , b] = current;
    scene = lesson.chart?.(a) ?? lesson.scene?.(a, frames, b);
    const rows = lesson.stdin
      ? []
      : [row(lesson.firstLabel || (Array.isArray(b) ? "List A" : "Input"), a)];
    const stats = {};
    if (current[1] !== undefined) stats[label] = current[1];
    if (lesson.end !== undefined) stats["Right index"] = b;
    if (Array.isArray(b)) rows.push(row(lesson.secondLabel || "List B", b));
    const jump = get("[data-next-leaf]");
    if (jump) {
      get("[data-finish]").onclick = () => playback.seek(frames.length);
      jump.onclick = () => {
        const next = frames.findIndex(
          (f, i) => i >= lastIndex && f.event === "leaf",
        );
        playback.seek(next < 0 ? frames.length : next + 1);
      };
    }
    playback.set([
      {
        text: "Predict the first decision, then press Play or step forward.",
        rows,
        stats,
      },
      ...frames,
    ]);
    return frames;
  }
  if (approach) approach.onchange = animate;
  mountSource(get("[data-source]"), id, () => applied, playback);
  function apply() {
    playback.pause();
    const fields = form.elements;
    try {
      const a = parseList(fields.items.value, lesson);
      const b = second
        ? parseList(fields.second.value, lesson)
        : fields.end?.valueAsNumber;
      const t = fields.target?.valueAsNumber;
      const error = lesson.validate?.(a, t, b);
      if (error) throw Error(error);
      current = [a, t, b];
      applied = sampleInput(lesson, a, t, b);
      get('[role="alert"]').textContent = "";
      const frames = animate();
      const comparisons = lesson.compare?.(a, t, b, frames);
      if (comparisons) {
        get("[data-comparison]").innerHTML =
          `<h2>Compare on this input</h2><small>Counting ${lesson.unit} on the applied input. The bars show how much work each approach does.</small>` +
          comparisons
            .map(
              (
                item,
              ) => `<div><b>${item.label} · ${item.time}</b><strong>${item.work}</strong>
            <meter min="0" max="${Math.max(1, ...comparisons.map((c) => c.work))}" value="${item.work}"></meter><p>${item.explanation}</p></div>`,
            )
            .join("");
      }
    } catch (error) {
      get('[role="alert"]').textContent =
        error.message + " The previous example is still displayed.";
    }
  }
  form.onsubmit = (event) => {
    event.preventDefault();
    apply();
  };
  form.onreset = () =>
    requestAnimationFrame(() => {
      if (!form.isConnected) return;
      if (approach) approach.selectedIndex = 0;
      apply();
    });
  apply();
  lesson.supplement?.(host);
  addPractice(host, id, lesson.practice);
  return playback;
}
