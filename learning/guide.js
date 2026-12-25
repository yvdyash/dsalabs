import { concepts } from "./concepts.js";
import { checks } from "./checks.js";

function terms(keys) {
  const block = document.createElement("div");
  block.className = "study-start";
  const items = keys.split(" ").map((key) => concepts[key]);
  block.innerHTML = `<details><summary>Before you start · ${items.map(([name]) => name).join(" · ")}</summary>
    <dl>${items
      .map(
        ([name, definition, link, href]) =>
          `<dt>${name}</dt><dd>${definition} ${href ? `<a href="${href}">${link} →</a>` : ""}</dd>`,
      )
      .join("")}</dl></details>`;
  return block;
}

export function addStudyGuide(host, id, anchor = host.querySelector("header")) {
  const [keys, correct, question, a, b, explanation] = checks[id];
  if (anchor.nextElementSibling?.classList.contains("study-start"))
    anchor.nextElementSibling.remove();
  anchor.after(terms(keys));
  const quiz = document.createElement("section");
  quiz.className = "study-check";
  quiz.innerHTML = `<h2>Check your reasoning</h2><p>${question}</p>
    <div><button type="button" aria-pressed="false">${a}</button>
    <button type="button" aria-pressed="false">${b}</button></div>
    <p aria-live="polite"></p>`;
  const buttons = quiz.querySelectorAll("button");
  buttons.forEach((button, i) => {
    button.onclick = () => {
      buttons.forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
      quiz.dataset.correct = String(i === correct);
      quiz.lastElementChild.textContent =
        (i === correct ? "Correct. " : "Try again. ") + explanation;
    };
  });
  host.append(quiz);
}
