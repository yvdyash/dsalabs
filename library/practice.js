import { addStudyGuide } from "../learning/guide.js";

// One floating question at a time, anchored to its statement on wide screens.
export function addPractice(host, id, problems, anchor) {
  if (!problems?.length) return;
  addStudyGuide(host, id, anchor);
  const section = document.createElement("section");
  section.className = "pattern-practice";
  section.innerHTML = `<h2>Spot the pattern</h2>
    <p>Decide what you would track before opening a problem to check your reasoning.</p>`;
  for (const [
    i,
    [statement, format, input, output, explanation],
  ] of problems.entries()) {
    const name = "problem-" + id + "-" + i;
    section.insertAdjacentHTML(
      "beforeend",
      `
      <button type="button" popovertarget="${name}">${statement}<span aria-hidden="true">↗</span></button>
      <article id="${name}" popover aria-labelledby="${name}-title">
        <button type="button" popovertarget="${name}" popovertargetaction="hide" aria-label="Close problem">×</button>
        <h3 id="${name}-title">${statement}</h3>
        <p>${format}</p>
        <div class="pattern-io"><div>Sample input<pre>${input}</pre></div><div>Sample output<pre>${output}</pre></div></div>
        <h4>Explanation</h4><p>${explanation}</p>
      </article>`,
    );
  }
  section.addEventListener(
    "beforetoggle",
    (event) => {
      if (event.newState !== "open") return;
      const box = event.target.previousElementSibling.getBoundingClientRect();
      const center = box.top + box.height / 2;
      const margin = Math.min(innerHeight * 0.44, 330);
      event.target.style.top =
        Math.max(margin, Math.min(innerHeight - margin, center)) + "px";
    },
    true,
  );
  host.append(section);
}
