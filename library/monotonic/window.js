import { history, lesson } from "./display.js";

function run(a, k) {
  const { step, finish, compareTop } = history(
    a,
    "Candidates · front at left",
    (old, incoming) => old <= incoming,
    true,
  );
  const deque = [],
    result = [];
  for (const [i, x] of a.entries()) {
    const left = i - k + 1;
    const show = (text, mark) =>
      step(text, i, deque, {
        span: [Math.max(0, left), i],
        mark,
        result,
        label: "Maximum by window start",
      });
    if (deque.length && deque[0] < left) {
      const j = deque.shift();
      show(
        `Index ${j} is outside the window starting at ${left}. Remove it from the front.`,
      );
    }
    while (deque.length && compareTop(deque, i)) {
      const j = deque.pop();
      show(
        `Drop index ${j} from the back. ${x} is at least as large as ${a[j]} and expires later.`,
      );
    }
    deque.push(i);
    if (left < 0)
      show(
        `Add ${i}. We have ${i + 1} of ${k} values. Wait for a full window.`,
      );
    else {
      const j = deque[0];
      result.push(a[j]);
      show(
        `Add ${i}. Window [${left}, ${i}] is full. Its front candidate at index ${j} gives maximum ${a[j]}.`,
        [j, j],
      );
    }
  }
  return finish(result);
}

export const windowMaximum = lesson({
  title: "Sliding window maximum · monotonic deque",
  goal: "Report the largest value in every consecutive block of k items as the block moves one position at a time.",
  values: [1, 3, -1, -3, 5, 3, 6],
  target: 3,
  label: "Window size k",
  run,
  validate: (a, k) =>
    !Number.isInteger(k) || k < 1 || k > a.length
      ? "Choose k from 1 through the number of values."
      : "",
  space: "O(k)",
  structure: "Monotonic deque",
  baseline: "O(nk)",
  question:
    "A dashboard shows the peak load over the latest three seconds. When the old peak slides out, how do you know what replaces it? A running sum can subtract an outgoing value. A running maximum needs a backup.",
  idea: "Keep indices in a double-ended queue. Their positions increase from front to back, while their values strictly decrease. Expired indices leave from the front. Before adding a new index at the back, remove every smaller or equal value there. The oldest surviving candidate at the front now gives the maximum. Report it only after collecting k samples.",
  walkthrough:
    "With k = 3, the 3 at index 1 removes the earlier 1. The first full block [1, 3, −1] reports 3. Moving right keeps 3 in the window. When 5 arrives, the old 3 expires and both negative backups lose to 5. The next 3 waits behind 5 until 6 removes both. The five maxima are [3, 3, 5, 5, 6].",
  proof:
    "When a newer sample is at least as high, every future window containing the older sample also contains the newer one until the older one expires. Dropping the older sample cannot change any future maximum. All remaining candidates are inside the window and the largest is first.",
  cost: "Every index enters once and leaves at most once. A real deque makes removal at either end constant time. It holds at most k indices. The n − k + 1 printed answers are output. The small animation copies each queue for rewind, so its playback storage differs from the contest implementation.",
  challenge:
    "Try 9 8 7 6 5 with k = 3. Watch the front expire twice. Change k to 1 and then to 5. How many outputs should each produce?",
  direct: (a, k) => (a.length - k + 1) * (k - 1),
  reason: "Each full window needs k − 1 comparisons if scanned independently.",
  practice: [
    [
      "Report the worst response time in every four consecutive requests.",
      "Read n and n times, with n at least 4. Print one maximum per four requests.",
      "6\n4 8 2 1 3 7",
      "8 8 7",
      "The 8 survives two windows. Once its index expires, the third window contains 2, 1, 3 and 7.",
    ],
    [
      "A route planner needs the lowest elevation in every three consecutive readings.",
      "Read n and n elevations, with n at least 3. Print the minima in order.",
      "6\n5 2 2 6 4 3",
      "2 2 2 3",
      "Reverse the ordering so the smallest reading is at the front. The newer 2 replaces the older one and survives through the third window.",
    ],
  ],
});
