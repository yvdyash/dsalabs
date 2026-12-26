import { history, lesson } from "./display.js";

function run(a) {
  const { step, finish, compareTop } = history(
    a,
    "Barrier values · nearest at right",
  );
  const stack = [],
    result = [];
  for (const [i, x] of a.entries()) {
    while (stack.length && compareTop(stack, i)) {
      const j = stack.pop();
      step(
        `Remove index ${j}. Its value ${a[j]} is at most ${x}, so the span can cross it.`,
        i,
        stack,
        { result, label: "Span by day", span: [j, i] },
      );
    }
    const barrier = stack.at(-1) ?? -1;
    result.push(i - barrier);
    stack.push(i);
    const why =
      barrier < 0
        ? "No higher day remains. Count from day 0."
        : `Day ${barrier} is higher. Begin just after it.`;
    step(
      `${why} Day ${i} has span ${i - barrier}, including today. Keep ${i} for later days.`,
      i,
      stack,
      { result, label: "Span by day", mark: [barrier + 1, i] },
    );
  }
  return finish(result);
}

export const stockSpan = lesson({
  title: "Stock span · previous greater element",
  goal: "Count consecutive days ending today whose prices are at most today’s price. Include today in every span.",
  values: [90, 70, 50, 60, 60, 75, 85],
  run,
  question:
    "Imagine drawing a horizontal line leftward from today’s price. How many consecutive bars can you cross before hitting a strictly taller one? This distance is the stock span. All prices here are sample data.",
  idea: "Walking backward each day repeats old comparisons. Instead remember only possible stopping points. Store their day indices with prices strictly decreasing from left to right. A new day removes smaller or equal prices. The last remaining index is the nearest earlier day that blocks the span. Save today’s index after measuring the distance.",
  walkthrough:
    "The first three prices fall, so each span is 1. On day 3, the first 60 crosses 50 and stops at 70, giving 2. On day 4, the equal 60 also comes off the stack. Day 1 still blocks us, so 4 − 1 = 3. At 75 only day 0 blocks us. At 85 the same barrier remains. Read [1, 1, 1, 2, 3, 5, 6].",
  proof:
    "Suppose today costs at least as much as an older day. For any future day that the old price could block, today’s price also blocks it and is closer. The older index can never be the nearest barrier again. If the stack empties, imagine a barrier at −1. Then day i spans i + 1 days.",
  cost: "Each index is pushed once and popped at most once. The loop is linear in total even though one day may remove many indices. A strictly falling sequence keeps every barrier and needs n slots. For a stream, storing pairs of price and accumulated span also works.",
  challenge:
    "Try 5 5 5 5. Why do spans grow from 1 to 4 even though no price rises? Compare the equality rule with next greater element.",
  direct(a) {
    let checks = 0;
    for (let i = 1; i < a.length; i++)
      for (let j = i - 1; j >= 0; j--) {
        checks++;
        if (a[j] > a[i]) break;
      }
    return checks;
  },
  reason: "Walk backward from each day to the first higher price.",
  practice: [
    [
      "For each rainfall reading, count the uninterrupted run ending there in which no day was wetter than the last.",
      "Read n and daily rainfall. Print one length per day.",
      "5\n8 3 3 6 4",
      "1 1 2 3 1",
      "At 6 both 3s belong to the run, while 8 blocks it. At 4 the preceding 6 immediately stops the run.",
    ],
    [
      "For every runner, find the nearest earlier runner with a strictly faster time.",
      "Read n and finish times in arrival order at a training station. Print earlier zero-based indices or −1. Smaller times are faster.",
      "5\n8 6 6 9 7",
      "-1 -1 -1 2 2",
      "Reverse the comparison. Remove times greater than or equal to the current time. At 7, discard 9. The 6 at index 2 is the closest faster runner.",
    ],
  ],
});
