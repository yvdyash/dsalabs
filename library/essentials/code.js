import { dpLanguages as languages } from "../../dp/examples.js?v=2";
import { essentials } from "./index.js";

export function hasPattern(id) {
  return id?.startsWith("pattern-") && Object.hasOwn(essentials, id.slice(8));
}

export function sampleInput(
  lesson,
  a = lesson.values,
  t = lesson.target,
  b = lesson.second ?? lesson.end,
) {
  if (lesson.stdin) return lesson.stdin(a);
  const lines = [a.length, a.join(" ")];
  if (Array.isArray(b)) lines.push(b.length, b.join(" "));
  else if (t !== undefined) lines.push(b === undefined ? t : t + " " + b);
  return lines.join("\n") + "\n";
}

function format(lesson) {
  if (lesson.format) return lesson.format;
  const tail = lesson.second
    ? "Repeat for " +
      (lesson.secondLabel || "list B") +
      " using its own length."
    : lesson.end !== undefined
      ? "Finish with inclusive left and right indices."
      : lesson.target !== undefined
        ? "Finish with " + (lesson.label || "target").toLowerCase() + "."
        : "";
  return (
    "Enter the positive length n, then n " +
    (lesson.sorted ? "sorted " : "") +
    "integers on the next line. " +
    tail +
    " " +
    (lesson.hint ?? "")
  );
}

export async function loadPattern(id, language, input) {
  const lesson = essentials[id];
  const { filename } = languages[language];
  const url = new URL(
    `../../starters/essentials/${id}/${filename}`,
    import.meta.url,
  );
  const response = await fetch(url);
  if (!response.ok) throw Error("Could not load the example file.");
  return {
    filename,
    title: lesson.title,
    format: format(lesson),
    stdin: input ?? sampleInput(lesson),
    code: await response.text(),
    returnHash: "#algorithms/" + id,
  };
}

export function mountSource(host, id, applied, playback) {
  host.insertAdjacentHTML(
    "beforeend",
    `
    <button type="button" class="pattern-code">View code</button>
    <dialog class="dp-code-dialog" aria-label="Example code">
      <div class="dialog-bar"><h2>${essentials[id].title}</h2><button type="button">Close</button></div>
      <div class="dp-code-body"><label>Language <select>${Object.entries(
        languages,
      )
        .map(([key, lang]) => `<option value="${key}">${lang.label}</option>`)
        .join("")}</select></label>
      <p data-format>${format(essentials[id])}</p>
      <pre tabindex="0"><code></code></pre><a class="learn-action">Open in Playground</a></div>
    </dialog>`,
  );
  const dialog = host.querySelector("dialog");
  const picker = dialog.querySelector("select");
  const code = dialog.querySelector("code");
  const link = dialog.querySelector("a");
  let revision = 0;
  async function render() {
    const lang = picker.value;
    const current = ++revision;
    const input = applied();
    code.textContent = "Loading…";
    link.hidden = true;
    try {
      const example = await loadPattern(id, lang, input);
      if (revision !== current) return;
      code.textContent = example.code;
      link.href =
        "#playground/pattern-" +
        id +
        "?" +
        new URLSearchParams({ lang, input });
      link.hidden = false;
    } catch (error) {
      if (revision === current) code.textContent = error.message;
    }
  }
  host.querySelector(".pattern-code").onclick = () => {
    playback.pause();
    dialog.showModal();
    render();
  };
  picker.onchange = render;
  link.onclick = dialog.querySelector("button").onclick = () => dialog.close();
}
