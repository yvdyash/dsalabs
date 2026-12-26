import { history, lesson } from "./display.js";

function run(a) {
  const { step, finish, compareTop } = history(
    a,
    "Waiting values · newest at right",
    (old, incoming) => old < incoming,
  );
  const stack = [],
    result = a.map(() => "·");
  const show = (text, i, mark) =>
    step(text, i, stack, {
      result,
      label: "Next greater index · −1 means none",
      mark,
    });
  for (const [i, x] of a.entries()) {
    while (stack.length && compareTop(stack, i)) {
      const j = stack.pop();
      result[j] = i;
      show(
        `${x} beats ${a[j]} at index ${j}. Record index ${i} for ${j}, then check the next waiting index.`,
        i,
        [j, j],
      );
    }
    const top = stack.at(-1);
    stack.push(i);
    show(
      top === undefined
        ? `No earlier index is waiting. Push ${i} to ask where ${x} is first beaten.`
        : `${x} does not beat ${a[top]}. Keep index ${top} and push ${i} behind it.`,
      i,
    );
  }
  while (stack.length) {
    const j = stack.pop();
    result[j] = -1;
    show(
      `The scan is over. Nothing higher followed index ${j}, so write −1.`,
      j,
      [j, j],
    );
  }
  show(`First higher indices in order: ${result.join(", ")}.`, a.length - 1);
  return finish(result);
}

export const nextGreater = lesson({
  title: "Next greater element · monotonic stack",
  goal: "For each position, find the first index to its right with a strictly larger value. Return −1 if there is none.",
  values: [4, 2, 2, 5, 1, 6, 3],
  run,
  question:
    "A sensor sends one reading per minute. For every minute, when does the reading next exceed that minute’s level? The answer is a zero-based position. An equal reading leaves the question open.",
  idea: "Start by scanning forward from each minute until a higher reading appears. On a falling sequence every scan reaches the end. Reverse the question. When a new reading arrives, which earlier minutes can it answer? Keep their indices on a stack. The rightmost index is the top. Push adds there, and pop removes it. The waiting values never increase from bottom to top, which is what monotonic means here.",
  walkthrough:
    "Reading 4 waits at index 0. Both 2s also wait because equality is insufficient. At index 3 the reading 5 removes index 2, then 1, then 0. Write 3 into all three slots. The 1 at index 4 waits until 6 at index 5 resolves both it and the earlier 5. The last two slots have no larger successor. The answer is [3, 3, 3, 5, 5, −1, −1].",
  proof:
    "If the top fails the strict comparison, every entry below is at least as large, so stop. Otherwise the current reading resolves the top. No earlier reading between the two could have been larger, because it would already have removed that index. After removing all smaller values, pushing the current index restores the order.",
  cost: "Each index enters once and leaves once, even when one new reading empties the stack. That gives linear work across the whole input. A falling or constant sequence can keep all n indices waiting. To report a delay instead of an index, subtract the earlier index when writing the answer.",
  challenge:
    "Try 6 5 4 3 2 1 7. Count how many indices 7 resolves in one visit. Then change 7 to 6. Which index remains unanswered?",
  direct(a) {
    let checks = 0;
    for (let i = 0; i < a.length; i++) {
      for (let j = i + 1; j < a.length; j++) {
        checks++;
        if (a[j] > a[i]) break;
      }
    }
    return checks;
  },
  reason:
    "Look right from each position until the first larger value or the end.",
  practice: [
    [
      "For each day, report how many days pass before warmer weather.",
      "Read n and n temperatures. Print the delays, using 0 if no warmer day follows.",
      "5\n7 7 4 9 8",
      "3 2 1 0 0",
      "Day 3 ends the waits at indices 0, 1 and 2. Subtract each index from 3. Equal temperatures leave the earlier day waiting.",
    ],
    [
      "Each rooftop receives a signal from the first strictly taller tower to its east. Which height does it receive?",
      "Read n and positive heights from west to east. Print the received heights or 0 for no tower.",
      "5\n3 1 4 2 5",
      "4 4 5 5 0",
      "The 4 answers both 3 and 1. The final 5 answers 4 and 2. Save the arriving height instead of its index.",
    ],
  ],
});
