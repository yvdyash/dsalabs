import { addPractice } from "../library/practice.js";
import { topicProblems } from "../library/topic-problems.js";
import { mountDpOverview } from "./overview.js?v=4";
import { lessons } from "./lessons.js?v=3";
import { mountLesson } from "./view.js?v=9";

const lessonLinks = Object.entries(lessons)
  .map(([id, { title }]) => `<a href="#dp/${id}">${title}</a>`)
  .join("");

export function mountDp(host) {
  document.querySelector("#dpDrawerTopics").innerHTML = lessonLinks;
  const mounted = new Map();
  host.innerHTML = `
    <div data-overview></div>
    <nav class="dp-nav" aria-label="Dynamic Programming lessons" hidden>${lessonLinks}</nav>`;
  const overview = host.querySelector("[data-overview]");
  const navigation = host.querySelector(".dp-nav");
  mountDpOverview(overview, lessons);
  let active;
  return {
    leave() {
      active?.pause();
    },
    show(id, approach) {
      active?.pause();
      const lesson = Object.hasOwn(lessons, id) ? lessons[id] : null;
      overview.hidden = !!lesson;
      navigation.hidden = !lesson;
      for (const link of navigation.querySelectorAll("a")) {
        if (lesson && link.hash === "#dp/" + id)
          link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
      if (lesson && !mounted.has(id)) {
        const region = document.createElement("section");
        host.append(region);
        mounted.set(id, { region, ...mountLesson(region, id, lesson) });
        if (id === "factorial") region.insertAdjacentHTML("beforeend", `
          <section class="learning-section"><h2>Does computing n! take factorial time?</h2>
          <p>For 5! we can start at 1 and multiply by 2, 3, 4 and 5. Four multiplications give 120. Listing the 120 arrangements of five runners is a different task. Even if checking each arrangement takes just one step, the number of checks grows by a factor of six when a sixth runner joins.</p>
          <a class="learn-action" href="#algorithms/permutations">Explore the permutation tree</a></section>`);
        addPractice(region, id, topicProblems[id]);
      }
      for (const [key, { region }] of mounted)
        region.hidden = !lesson || key !== id;
      active = lesson ? mounted.get(id) : null;
      active?.refresh(approach);
      return lesson ? { id, title: lesson.title } : null;
    },
  };
}
