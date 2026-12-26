import { history, lesson } from "./display.js";

function run(a) {
  const { step, finish, compareTop } = history(
    a,
    "Open bars · increasing heights",
    (old, incoming) => old >= incoming,
  );
  const stack = [];
  let best = { left: 0, width: 1, height: 0 };
  const area = (box) => box.width * box.height;
  for (let i = 0; i <= a.length; i++) {
    const end = i === a.length;
    while (stack.length && (end || compareTop(stack, i))) {
      const j = stack.pop();
      const left = (stack.at(-1) ?? -1) + 1;
      const rect = { left, width: i - left, height: a[j] };
      if (area(rect) > area(best)) best = rect;
      const stop = end ? "The bars end here." : `Bar ${i} closes bar ${j}.`;
      step(
        `${stop} Pop ${j}. From ${left} through ${i - 1}, height ${rect.height} fits across ${rect.width} bars. Area = ${area(rect)}.`,
        i,
        stack,
        { rect, span: [left, i - 1], stats: { Best: area(best) } },
      );
    }
    if (!end) {
      stack.push(i);
      step(
        `Push index ${i}. A rectangle of height ${a[i]} may still extend to the right.`,
        i,
        stack,
        { stats: { Best: area(best) } },
      );
    }
  }
  step(
    `Largest area = ${best.width} × ${best.height} = ${area(best)}. The highlighted interval is one optimal choice.`,
    best.left,
    stack,
    {
      rect: best,
      mark: [best.left, best.left + best.width - 1],
      stats: { Best: area(best) },
    },
  );
  return finish(area(best));
}

export const histogram = lesson({
  title: "Largest rectangle in a histogram",
  goal: "Fit the largest axis-aligned rectangle under consecutive unit-width bars. Each bar starts at height zero.",
  values: [2, 1, 5, 6, 2, 3, 1],
  run,
  hint: "Use 1–10 nonnegative heights up to 99. The orange outline shows the rectangle being measured.",
  validate: (a) => (a.some((x) => x < 0) ? "Heights must be nonnegative." : ""),
  question:
    "Seven adjacent plots allow construction up to different heights. A rectangular building needs the same height across its whole footprint. Is the tallest single plot always the best place to build?",
  idea: "Fix a consecutive range. Its shortest bar caps the height, so its best area equals width times minimum height. Testing every range takes quadratic work. Instead, let each bar stand for a possible minimum. Keep its index on a stack until a shorter or equal bar arrives. Heights on the stack increase from bottom to top. A popped bar now has a right boundary, and the new top gives the last shorter bar on its left.",
  walkthrough:
    "For [2, 1, 5, 6, 2, 3, 1], the 2 at index 4 closes two bars. Height 6 fits only at index 3, giving area 6. Pop index 2 next. The top becomes index 1, so height 5 covers indices 2 and 3. Its width is 4 − 1 − 1 = 2 and its area is 10. The full seven bars support only height 1. The best area remains 10.",
  proof:
    "Take the rightmost shortest bar in any optimal interval. A smaller bar on its left must be outside the interval. On its right, no bar in the interval is smaller or equal. When it is removed, the computed range therefore covers the entire optimal interval at the same height. Each computed rectangle fits. Equal heights are safe because the newest copy inherits the earlier reach to the left.",
  cost: "Each bar enters once and leaves once. An increasing skyline keeps all n bars until the end, so the stack can need n slots. Closing remaining bars at the end is essential. A rectangle may extend all the way to the last index.",
  challenge:
    "Try 2 2 2 and watch how widths grow even when the height stays fixed. Then try 2 0 2. Why can no positive rectangle cross the zero?",
  direct: (a) => (a.length * (a.length - 1)) / 2,
  reason:
    "Extend every possible starting position one bar at a time, updating the minimum for each additional bar.",
  practice: [
    [
      "Cut the largest solid rectangular sign from adjacent vertical strips of different lengths aligned along the bottom.",
      "Read n and n strip lengths. Each strip is one unit wide. Print the largest area.",
      "5\n3 3 1 4 4",
      "8",
      "The two strips of height 4 support area 8. The first pair supports 6. Crossing the central strip limits the height to 1.",
    ],
    [
      "Choose consecutive machines and run them at a shared speed no higher than the slowest selected machine. Maximize total throughput.",
      "Read n and n speed limits. Print the maximum product of machine count and shared speed.",
      "5\n2 5 4 3 1",
      "9",
      "Use machines at indices 1 through 3. All three can run at speed 3. The pair at 5 and 4 yields only 8, and using all five yields 5.",
    ],
  ],
});
