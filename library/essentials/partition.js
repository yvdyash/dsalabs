import { compare, recorder, row } from "./trace.js";

function run(input) {
  const { step, finish } = recorder();
  const a = [...input];
  let low = 0,
    mid = 0,
    high = a.length - 1;
  function rows() {
    const zones = a.map((_, i) =>
      i < low ? "0" : i < mid ? "1" : i <= high ? "?" : "2",
    );
    return [
      row("Values", a, { low, mid, high }),
      row("Zones · blue is unknown", zones, {}, [mid, high]),
    ];
  }
  while (mid <= high) {
    const x = a[mid];
    const change = [
      "Swap with low. The zero is settled and any displaced one is already known. Advance low and mid.",
      "This one extends the middle region. Advance mid without swapping.",
      "Swap with high and decrease high. The item coming back is unknown, so keep mid here.",
    ][x];
    step(`Inspect ${x} at mid = ${mid}. ${change}`, rows(), {
      Unknown: high - mid + 1,
    });
    if (x === 0) {
      [a[low], a[mid]] = [a[mid], a[low]];
      low++;
      mid++;
    } else if (x === 1) mid++;
    else {
      [a[mid], a[high]] = [a[high], a[mid]];
      high--;
    }
  }
  return finish(
    a,
    "No unknown items remain. The zero, one and two regions now cover the array.",
    [row("Sorted values", a, {}, [], [0, a.length - 1])],
  );
}

export const partition = {
  title: "Sort 0s, 1s and 2s · Dutch National Flag",
  goal: "Partition three categories in place in a single pass.",
  time: "O(n)",
  space: "O(1)",
  values: [2, 0, 2, 1, 1, 0, 1],
  run,
  hint: "Use 1–10 values, each 0, 1 or 2.",
  validate: (a) =>
    a.some((x) => x < 0 || x > 2)
      ? "Only 0, 1 and 2 belong to these three groups."
      : "",
  question:
    "A warehouse belt holds three kinds of packages. Group them into priority order without allocating a second belt. You may swap any two packages. Equal-priority packages need not keep their relative order.",
  idea: "Separate the belt into four consecutive zones. Before low are zeros. From low up to but excluding mid are ones. From mid through high are unknowns. After high are twos. Empty zones are allowed. Inspect only the first unknown and grow one of the known zones.",
  walkthrough:
    "The first 2 belongs on the right. Swap with the last value, a 1. That 1 has never been classified, so inspect index 0 again. Now move mid forward. The next 0 trades places with the first 1. Both positions are settled, allowing both low and mid to advance.",
  proof:
    "A zero moves to the first slot after the zeros. Its replacement is a known one unless low and mid coincide, in which case the swap changes nothing. A one is already at the next middle slot. A two belongs at the last unknown slot. Only this third case can bring in a previously unseen value. Each move preserves the four zones.",
  cost: "Every decision reduces the unknown length high − mid + 1 by exactly one. There are n decisions even if mid stays put several times. Three indices and a temporary swap value are sufficient. Arbitrary swaps make this a poor choice when equal items must remain stable.",
  challenge:
    "Try 2 2 0 0. Track what happens at index 0 after the first swap. Which input would fail if mid always advanced?",
  unit: "classification or output visits",
  compare: (a) => [
    compare(
      "Count then rewrite",
      "O(n)",
      2 * a.length,
      "Read the counts, then write that many copies of each category.",
    ),
    compare(
      "Three zones",
      "O(n)",
      a.length,
      "Classify each unknown once. Some visits also require a swap.",
    ),
  ],
  practice: [
    [
      "A triage queue contains urgent, normal and routine cases encoded as 0, 1 and 2. Reorder in place. Ties may move freely.",
      "Read case codes. Print them in priority order.",
      "2 0 1 2 0",
      "0 0 1 2 2",
      "Place urgent cases at the front and routine cases at the back. Leave ordinary cases between them. Ties may move, so a swap is legal.",
    ],
    [
      "Arrange measurements with negatives first, then zeros, then positives. Any order within a group is valid.",
      "Read signed integers. Print one valid permutation.",
      "0 5 -2 0 1",
      "-2 0 0 1 5",
      "Use the sign to decide which region to grow. Keep the original values when swapping. Several permutations satisfy the same three regions.",
    ],
  ],
};
