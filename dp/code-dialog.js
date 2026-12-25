import {
  dpCodeApproaches,
  dpInputFormat,
  dpLanguages,
  dpPlaygroundLink,
  loadDpExample,
} from "./examples.js?v=2";
import { renderMemoCode } from "./code-highlight.js?v=2";

export function mountCodeDialog(host, id, lesson, appliedInput) {
  const dialog = document.createElement("dialog");
  dialog.className = "dp-code-dialog";
  dialog.setAttribute("aria-label", lesson.title + " code");
  dialog.innerHTML = `
    <div class="dialog-bar"><h2>${lesson.title} code</h2><button type="button" data-close autofocus>Close</button></div>
    <div class="dp-code-body">
      <div class="dp-code-controls">
        <div class="dp-methods" role="group" aria-label="Code approach">
          ${Object.entries(dpCodeApproaches)
            .map(([key, { label }]) => `<button type="button" data-approach="${key}">${label}</button>`)
            .join("")}
        </div>
        <label>Language <select>${Object.entries(dpLanguages)
          .map(([key, { label }]) => `<option value="${key}">${label}</option>`)
          .join("")}</select></label>
      </div>
      <p data-description></p>
      <small data-format></small>
      <p class="dp-code-legend" data-cache-legend hidden>
        <span aria-hidden="true"></span>Highlighted text shows what was added or changed for memoization.
      </p>
      <p role="status"></p>
      <pre tabindex="0" aria-label="Source code"><code></code></pre>
      <a class="learn-action">Open in Playground</a>
    </div>`;
  host.append(dialog);
  const language = dialog.querySelector("select");
  const buttons = dialog.querySelectorAll("[data-approach]");
  const description = dialog.querySelector("[data-description]");
  const format = dialog.querySelector("[data-format]");
  const legend = dialog.querySelector("[data-cache-legend]");
  const code = dialog.querySelector("code");
  const status = dialog.querySelector('[role="status"]');
  const link = dialog.querySelector("a");
  language.value = "python";
  let approach;
  let revision = 0;
  async function render() {
    const current = ++revision;
    const selected = language.value;
    for (const button of buttons)
      button.setAttribute("aria-pressed", button.dataset.approach === approach);
    description.textContent = dpCodeApproaches[approach].description;
    if (id === "factorial" && approach === "memo") {
      description.textContent +=
        " One factorial call follows a single chain, so its cache adds storage with zero cache hits.";
    } else if (id !== "factorial" && approach === "recursive") {
      description.textContent +=
        " This version caps the input because the number of calls grows exponentially.";
    } else if (id === "frog-1" && approach === "memo") {
      description.textContent +=
        " Use tabulation for large inputs to avoid a deep call stack.";
    }
    format.textContent = dpInputFormat(id, approach);
    link.href = dpPlaygroundLink(id, selected, appliedInput(), approach);
    code.textContent = "";
    legend.hidden = true;
    status.textContent = "Loading code…";
    try {
      const [example, recursive] = await Promise.all([
        loadDpExample(id, selected, null, approach),
        approach === "memo" ? loadDpExample(id, selected, null, "recursive") : null,
      ]);
      if (current !== revision) return;
      if (recursive) {
        renderMemoCode(code, example.code, recursive.code);
        legend.hidden = false;
      } else {
        code.textContent = example.code;
      }
      status.textContent = "";
    } catch (error) {
      if (current === revision) status.textContent = error.message;
    }
  }
  for (const button of buttons) {
    button.onclick = () => {
      approach = button.dataset.approach;
      render();
    };
  }
  language.onchange = render;
  const close = () => dialog.close();
  dialog.querySelector("[data-close]").onclick = close;
  link.onclick = close;
  return {
    open(initialApproach) {
      approach = initialApproach;
      dialog.showModal();
      render();
    },
    close,
  };
}
