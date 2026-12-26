import { examplesFor } from "../library/catalog.js";
import { colors, drawGrowth } from "./growth.js?v=2";
import { storage, timeEstimates } from "./model.js?v=2";

const number = new Intl.NumberFormat("en-US", { maximumSignificantDigits: 4 });
const format = value => number.format(value);

function magnitude(log, unit = "") {
  if (log >= 18) return "Very large";
  if (log >= -3 && log < 10) return format(10 ** log) + unit;
  const exponent = Math.floor(log);
  return `${format(10 ** (log - exponent))} × 10<sup>${exponent.toLocaleString("en-US")}</sup>${unit}`;
}

function size(bytes) {
  const units = ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB"];
  let value = Number(bytes);
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return format(value) + " " + units[unit];
}

function field(name, label, value, max, min = 1, step = 1) {
  return `<label>${label}<input type="number" name="${name}" value="${value}"
    min="${min}" max="${max}" step="${step}" required></label>`;
}

const presets = [
  ["One large array", 100000, 1, 1, 100000, 1, 4],
  ["Grid DP", 5000, 1, 2, 5000, 5000, 8],
  ["Many test cases", 1000, 100, 1, 1000, 1000, 4],
  ["Permutation search · O(n!)", 10, 1, 1, 10, 1, 4],
  ["Subset search · O(2ⁿ)", 24, 1, 1, 16777216, 1, 8],
];

function renderTime(target, { n, cases, seconds, rate }) {
  const estimates = timeEstimates(n, cases, seconds, rate);
  target.innerHTML = `
    <p class="sim-summary">Budget <strong>${format(seconds * rate * 1e6)} operations</strong> across ${cases.toLocaleString("en-US")} test case${cases === 1 ? "" : "s"}</p>
    <div class="sim-legend" role="group" aria-label="Jump to a growth estimate">
      ${estimates.map(({name}, i) => `<button type="button" style="--curve:${colors[i]}" data-growth="${i}" aria-label="Jump to ${name} estimate">${name}</button>`).join("")}
    </div>
    <canvas aria-hidden="true"></canvas>
    <p class="sim-note">Operations ↑ · Input size → · Both axes use powers of ten. The solid line marks n and the dashed line marks the budget. Select a growth rate above to jump to its estimate.</p>
    <div class="sim-scale"><span>Growth</span><span>Estimated operations</span><span>Estimated time</span></div>
    ${estimates.map(({name, example, logWork, logRatio, fits}, index) => `
      <div class="sim-row ${fits ? "" : "over"}" style="--curve:${colors[index]}">
        <div><strong>${name}</strong><small>${example}</small>
          <button type="button" class="sim-examples-trigger" popovertarget="examples-${index}" aria-label="Examples for ${name}">Examples</button>
          <div popover id="examples-${index}" class="sim-examples">
            <b>${name} algorithms</b>
            ${examplesFor(name).map(item => `<a href="${item.href}">${item.title}${item.time === name ? "" : " · " + item.time}<span>${item.space} space →</span></a>`).join("")}
          </div>
        </div>
        <div>${name === "O(n!)" && logWork < 12 ? Math.round(10 ** logWork).toLocaleString("en-US") : magnitude(logWork)}
          <div class="sim-track"><i style="width:${Math.min(100, (logWork + 1) / (Math.log10(seconds * rate * 1e6) + 1) * 80)}%"></i></div>
        </div>
        <div>${magnitude(logRatio + Math.log10(seconds), " s")}<small>${fits ? "Within budget" : "Over budget"}</small></div>
      </div>`).join("")}
    <p class="sim-note"><b>Why does n! climb so fast?</b> Every new item can occupy any position in an existing ordering. Going from ${n.toLocaleString("en-US")} to ${(n+1).toLocaleString("en-US")} items multiplies the number of orders by ${(n+1).toLocaleString("en-US")}. The number of subsets only doubles. The estimate counts one operation per full order. Writing every item takes extra work. <a href="#algorithms/permutations">Watch the choices branch →</a></p>
    <p class="sim-note">The vertical tick marks your time limit. Bars use a logarithmic scale and stop at the right edge. “Very large” means at least 10<sup>18</sup> operations or seconds. The budget check still uses the full estimate.</p>`;
}

function renderMemory(target, { rows, columns, bytes, copies, limit }) {
  const { full, rolling } = storage(rows, columns, bytes, copies);
  const budget = BigInt(limit) * 1048576n;
  function meter(label, total) {
    const percent = Number(total) / Number(budget) * 100;
    return `<div class="sim-memory ${total > budget ? "over" : ""}">
      <div><strong>${label}</strong><b>${size(total)}</b></div>
      <div class="sim-track"><i style="width:${Math.min(100, percent)}%"></i></div>
      <small>${format(percent)}% of limit · ${total > budget ? "Over by " + size(total - budget) : size(budget - total) + " left"}</small>
    </div>`;
  }
  target.innerHTML = `
    <p class="sim-summary">${rows.toLocaleString("en-US")} × ${columns.toLocaleString("en-US")} × ${bytes} bytes × ${copies} = <strong>${full.toLocaleString("en-US")} bytes</strong></p>
    ${meter("Full allocation", full)}
    ${rows > 2 && columns > 1 ? `${meter("Two rolling rows", rolling)}
      <p>Keeping two rows saves <strong>${size(full - rolling)}</strong>. This works for grid paths when each cell reads only the row above and the current row. Older rows can then be overwritten.</p>` : ""}
    <p class="sim-note">Raw element storage only. Allow extra space for containers, object headers, recursion and runtime overhead. One MiB is 1,048,576 bytes.</p>`;
}

export function mountComplexity(host) {
  host.innerHTML = `
    <header class="sim-heading"><h1>Complexity Simulator</h1>
      <p>Try a contest constraint. Which approaches fit the time limit, and how much space would your data need?</p>
      <details class="study-help"><summary>Work through a time and memory limit</summary>
      <p>Suppose a problem gives you 100,000 readings, one second and 256 MiB. At an assumed 100 million simple operations per second, scanning every reading once costs about 0.001 seconds. Visiting all ordered pairs costs 10 billion operations, about 100 seconds. Even skipping reversed pairs leaves about 50 seconds.</p>
      <p>One packed four-byte integer per reading uses 400,000 bytes, about 0.38 MiB. A square table of those integers needs 40 billion bytes, over 37 GiB. Keeping only a running maximum takes one extra value.</p>
      <p>Double the input size and compare the rows. Use these estimates to reject expensive approaches early. Actual time depends on the operations, language and judge hardware.</p></details>
    </header>
    <form class="simulator">
      <div class="sim-presets">${presets.map(([label], i) => `<button type="button" data-preset="${i}">${label}</button>`).join("")}<button type="button" data-reset>Reset</button></div>
      <section>
        <h2>Time complexity</h2>
        <div class="sim-fields">
          ${field("n", "Input size (n)", 100000, 1e9, 2)}
          ${field("cases", "Test cases", 1, 1e6)}
          ${field("seconds", "Time limit (s)", 1, 3600, 0.01, 0.01)}
          ${field("rate", "Million operations/s", 100, 1e6)}
        </div>
        <label class="sim-slider">2<input aria-label="Input size on logarithmic scale" type="range" min="0.30103" max="9" step="any" value="5">1 billion</label>
        <div data-time></div>
        <p class="sim-note">Times use the rate above. Language, hardware and loop contents can change actual performance.</p>
        <details><summary>How to read these estimates</summary>
          <p>Multiply the growth function by the number of equally sized cases and divide by your assumed operations per second. Sorting uses n log₂ n and binary search uses ⌊log₂ n⌋ + 1. At n = 1,000, a quadratic loop takes about a million steps per case. Doubling n quadruples that work.</p>
          <p>Big O describes growth. Actual timings depend on constants, language, hardware and the work inside a loop. Adjust the rate to explore different assumptions. If a contest bounds the sum of input sizes, use realistic case sizes.</p>
        </details>
      </section>
      <section>
        <h2>Memory complexity</h2>
        <p>Model one array or a rectangular table. Set columns to 1 for a flat array. Count only copies held at the same time.</p>
        <div class="sim-fields">
          ${field("rows", "Rows", 100000, 1e9)}
          ${field("columns", "Columns", 1, 1e9)}
          <label>Element size<select name="bytes"><option value="1">1 B · byte</option><option value="2">2 B · int16</option><option value="4" selected>4 B · int32</option><option value="8">8 B · int64</option><option value="16">16 B · pair of int64</option></select></label>
          ${field("copies", "Copies", 1, 1e6)}
          ${field("limit", "Limit (MiB)", 256, 1e6)}
        </div>
        <label class="sim-sync"><input type="checkbox" checked data-sync> Match rows to input size (n)</label>
        <div data-memory></div>
      </section>
    </form>`;
  const form = host.querySelector("form");
  const time = form.querySelector("[data-time]");
  time.addEventListener("click", event => {
    const key = event.target.closest("[data-growth]");
    if (!key) return;
    const row = time.querySelectorAll(".sim-row")[key.dataset.growth];
    row.querySelector(".sim-examples-trigger").focus({ preventScroll: true });
    row.scrollIntoView({ block: "center" });
  });
  function positionExamples(panel) {
    const button = panel.previousElementSibling.getBoundingClientRect();
    const above = button.top > innerHeight - button.bottom;
    const room = above ? button.top : innerHeight - button.bottom;
    panel.style.left = scrollX + button.left + "px";
    panel.style.top = scrollY + (above ? button.top - 5 : button.bottom + 5) + "px";
    panel.style.transform = above ? "translateY(-100%)" : "";
    panel.style.maxHeight = Math.max(0, room - 16) + "px";
  }
  form.addEventListener("beforetoggle", event => {
    if (event.newState === "open" && event.target.matches(".sim-examples"))
      positionExamples(event.target);
  }, true);
  function closeExamples() {
    form.querySelector(".sim-examples:popover-open")?.hidePopover();
  }
  window.addEventListener("hashchange", closeExamples);
  window.addEventListener("resize", closeExamples);
  const slider = form.querySelector('[type="range"]');
  const input = form.elements.namedItem("n");
  const sync = form.querySelector("[data-sync]");
  const rows = form.elements.namedItem("rows");
  let chartValues;
  function redraw() {
    const canvas = form.querySelector("canvas");
    if (canvas) drawGrowth(canvas, chartValues);
  }
  new ResizeObserver(redraw).observe(form.querySelector("[data-time]"));
  function update() {
    if (sync.checked) rows.value = input.value;
    const values = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, Number(value)]));
    chartValues = values;
    if (input.validity.valid) {
      slider.value = Math.log10(values.n);
      slider.setAttribute("aria-valuetext", String(values.n));
    }
    for (const [selector, render] of [["[data-time]", renderTime], ["[data-memory]", renderMemory]]) {
      const target = form.querySelector(selector);
      const invalid = target.closest("section").querySelector(":invalid");
      if (invalid) {
        target.textContent = invalid.labels[0].textContent + " — " + invalid.validationMessage;
      } else {
        render(target, values);
      }
    }
    redraw();
  }
  form.oninput = event => {
    if (event.target === rows) sync.checked = false;
    if (event.target === slider) input.value = Math.round(10 ** slider.valueAsNumber);
    update();
  };
  form.onsubmit = event => event.preventDefault();
  form.querySelector("[data-reset]").onclick = () => {
    form.reset();
    update();
  };
  for (const button of form.querySelectorAll("[data-preset]")) {
    button.onclick = () => {
      form.reset();
      const preset = presets[button.dataset.preset];
      ["n", "cases", "seconds", "rows", "columns", "bytes"].forEach((key, i) => {
        form.elements.namedItem(key).value = preset[i + 1];
      });
      sync.checked = preset[1] === preset[4];
      update();
    };
  }
  update();
}
