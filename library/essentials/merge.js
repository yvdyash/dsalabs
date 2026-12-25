import { compare, recorder, row } from "./trace.js";

function run(a, _, b) {
  const { step, finish } = recorder();
  const out = [];
  let i = 0,
    j = 0;
  const rows = () => [
    row("List A", a, { i }, [], [0, i - 1]),
    row("List B", b, { j }, [], [0, j - 1]),
    row(
      "Merged output",
      [...out, ...Array(a.length + b.length - out.length).fill("·")],
      {},
      [],
      [0, out.length - 1],
    ),
  ];
  const stats = () => ({
    "A left": a.length - i,
    "B left": b.length - j,
    Written: out.length,
  });
  while (i < a.length || j < b.length) {
    const fromA = j === b.length || (i < a.length && a[i] <= b[j]);
    const why =
      i === a.length
        ? "A is exhausted. B is already sorted."
        : j === b.length
          ? "B is exhausted. A is already sorted."
          : a[i] === b[j]
            ? "Equal values. Take A first to preserve the order of ties."
            : `${a[i]} ${fromA ? "<" : ">"} ${b[j]}. The smaller front is next.`;
    step(why, rows(), stats());
    const x = fromA ? a[i++] : b[j++];
    out.push(x);
    step(
      `Write ${x} at output index ${out.length - 1}. Advance only ${fromA ? "i in A" : "j in B"}. Green input cells have already been copied.`,
      rows(),
      stats(),
    );
  }
  return finish(
    out,
    "Both inputs are exhausted. Every value, including every duplicate, was copied once.",
    rows(),
    stats(),
  );
}

export const mergeLists = {
  title: "Merge two sorted lists",
  time: "O(n + m)",
  space: "O(n + m)",
  goal: "Interleave two ordered sequences into one sorted array, the combine step of merge sort.",
  values: [1, 4, 4, 9],
  second: [2, 4, 7],
  sorted: true,
  run,
  question:
    "Two security cameras send events in timestamp order. Build a single timeline without losing simultaneous events. If times match, keep the first camera’s event first.",
  idea: "Imagine two decks with the smallest remaining card face up. A pointer is simply the index of a face-up card. Compare the two fronts, copy the smaller to the next output slot and move that deck’s pointer. Once a deck is empty there is nothing left to compare. Copy the rest of the other deck in order.",
  proof:
    "Before each copy, the output contains exactly the smallest i + j elements in sorted order. Both remaining lists are sorted, so a hidden element cannot be smaller than its own front. The smaller front is therefore the smallest remaining value overall. Appending it preserves the claim and consumes exactly one input element. A tie consumes just one occurrence.",
  walkthrough:
    "First compare 1 with 2. Copy 1, revealing 4 in A. The 2 in B has been waiting and now wins. Both pointers then show 4. Taking the two 4s in A before the 4 in B preserves the original order if A and B were adjacent halves of a larger array. This property is called stability.",
  cost: "With n and m items, exactly n + m writes and at most n + m − 1 front comparisons are needed. The returned array occupies n + m slots. Streaming each result immediately needs only the two indices. Merge sort repeats this work on progressively wider runs over roughly log₂ n levels.",
  challenge:
    "Try A = 1 2 and B = 3 4 5 6. When does comparison stop? Then make all values identical and follow which pointer moves first.",
  unit: "value comparisons",
  compare(a, _, b) {
    let i = 0,
      j = 0,
      count = 0,
      swaps = 0;
    while (i < a.length && j < b.length) {
      count++;
      if (a[i] <= b[j]) i++;
      else j++;
    }
    const joined = [...a, ...b];
    for (let k = 1; k < joined.length; k++) {
      for (let p = k; p > 0; p--) {
        swaps++;
        if (joined[p - 1] <= joined[p]) break;
        [joined[p - 1], joined[p]] = [joined[p], joined[p - 1]];
      }
    }
    return [
      compare(
        "Join and insertion sort",
        "O((n + m)²)",
        swaps,
        "A small element from B may have to cross all of A.",
      ),
      compare(
        "Merge fronts",
        "O(n + m)",
        count,
        "After one side empties, copy the tail without comparing values.",
      ),
    ];
  },
  practice: [
    [
      "Two transit lines publish departure minutes in order. Print one board that includes both departures when trains leave together.",
      "Two lines of sorted departure times. Print the merged times.",
      "2 5 9\n1 5 7",
      "1 2 5 5 7 9",
      "The next train is always one of the two currently earliest departures. Both 5s represent real trains, so print one and leave the other waiting for the next step.",
    ],
    [
      "Two teams submit sorted race times. What is the fourth fastest finish across both teams, counting ties separately?",
      "Two lines of times, at least four finishes altogether. Print the fourth time.",
      "3 8 11\n4 6 10",
      "8",
      "Read fronts in order 3, 4, 6, 8. Stop at the fourth copy. There is no need to allocate a full result or inspect later finishes.",
    ],
  ],
};
