// Positions are measured after layout so moves also work across wrapped rows.
const cells = (host) =>
  [...host.querySelectorAll(".pattern-lane")].map((lane) => [
    ...lane.querySelectorAll("b"),
  ]);

function travel(element, origin, lift = false) {
  if (!origin || !element) return;
  const rect = element.getBoundingClientRect();
  const dx = origin.left - rect.left,
    dy = origin.top - rect.top;
  if (Math.abs(dx) + Math.abs(dy) < 1) return;
  const scale = origin.width ? origin.width / rect.width : 1;
  element.style.transformOrigin = "left center";
  element.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) scaleX(${scale})` },
      {
        transform: `translate(${dx / 2}px, ${dy / 2 - (lift ? 18 : 0)}px) scaleX(${(1 + scale) / 2})`,
      },
      { transform: "translate(0, 0)" },
    ],
    { duration: 380, easing: "ease-in-out" },
  );
}

export function renderLanes(host, html, id, previous, current) {
  if (!previous || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    host.innerHTML = html;
    return;
  }
  const before = cells(host).map((lane) =>
    lane.map((cell) => cell.getBoundingClientRect()),
  );
  host.innerHTML = html;
  const after = cells(host);
  if (current[1]?.captions) {
    // Move a newly pushed value from its input slot, and shift surviving candidates.
    current[1].items.forEach((index, slot) => {
      const from = previous[1]?.items.indexOf(index) ?? -1;
      travel(after[1][slot], from < 0 ? before[0][index] : before[1][from]);
    });
  }
  if (id.endsWith("-window")) {
    // Move the window outline independently of the values beneath it.
    const [left, right] = current[0].span;
    const [oldLeft, oldRight] = previous[0].span;
    if (
      left <= right &&
      oldLeft <= oldRight &&
      after[0][left] &&
      after[0][right]
    ) {
      const first = after[0][left],
        last = after[0][right];
      const oldFirst = before[0][oldLeft],
        oldLast = before[0][oldRight];
      if (
        first.offsetTop === last.offsetTop &&
        oldFirst?.top === oldLast?.top &&
        oldFirst
      ) {
        const outline = document.createElement("span");
        outline.className = "window-motion";
        const lane = host.querySelector(".pattern-lane");
        lane.append(outline);
        const origin = lane.getBoundingClientRect().left;
        const bounds = (start, end) => ({
          left: start.left - origin + "px",
          width: end.right - start.left + "px",
        });
        const target = bounds(
          first.getBoundingClientRect(),
          last.getBoundingClientRect(),
        );
        Object.assign(outline.style, target, {
          top: first.offsetTop + "px",
          height: first.offsetHeight + "px",
        });
        outline.animate([bounds(oldFirst, oldLast), target], {
          duration: 380,
          easing: "ease-out",
        });
      }
    }
  }
  if (id === "merge-lists" && before.length === 3) {
    const slot = previous[2].items.indexOf("·");
    if (slot < 0 || current[2].items[slot] === "·") return;
    const source = current[0].pointers.i !== previous[0].pointers.i ? 0 : 1;
    const index = source ? previous[1].pointers.j : previous[0].pointers.i;
    travel(after[2][slot], before[source][index], true);
  }
  if (id === "sort-colors" || id === "rotate") {
    const last = id === "rotate" && current.length === 2 ? 1 : 0;
    const diff = current[last].items.flatMap((x, i) =>
      x === previous[0].items[i] ? [] : [i],
    );
    if (diff.length === 2) {
      const [i, j] = diff;
      travel(after[last][i], before[0][j], true);
      travel(after[last][j], before[0][i]);
    }
  }
  for (const [index, lane] of current.entries()) {
    if (!previous[index]) continue;
    const old = previous[index].pointers;
    for (const [label, i] of Object.entries(lane.pointers)) {
      const marker = after[index][i]?.nextElementSibling;
      if (
        marker &&
        old[label] !== undefined &&
        old[label] !== i &&
        before[index][old[label]]
      ) {
        const origin = before[index][old[label]];
        travel(marker, {
          left: origin.left,
          top: origin.bottom,
          width: origin.width,
        });
      }
    }
  }
}
