import { compare, recorder, row } from "./trace.js";

function run(input) {
  const { step, finish } = recorder();
  const a = [...input];
  let write = 0;
  for (let read = 0; read < a.length; read++) {
    const keep = !write || a[read] !== a[write - 1];
    step(
      keep
        ? `A new group starts with ${a[read]}. Copy it to slot ${write}.`
        : `${a[read]} equals the last retained value. Skip it without advancing write.`,
      [row("Working array", a, { read, write }, [], [0, write - 1])],
      { "Valid length": write },
    );
    if (keep) {
      a[write++] = a[read];
      step(
        `The first ${write} values are now unique. Ignore leftover copies beyond that prefix.`,
        [row("Compacted prefix", a, {}, [], [0, write - 1])],
      );
    }
  }
  return finish(
    a.slice(0, write),
    `Return length ${write}. Only the green prefix is part of the answer.`,
    [row("Valid prefix and unused tail", a, {}, [], [0, write - 1])],
  );
}

export const unique = {
  title: "Remove duplicates from a sorted array",
  goal: "Compact each group to one value and return the valid prefix length.",
  time: "O(n)",
  space: "O(1)",
  values: [1, 1, 2, 2, 2, 4, 5, 5],
  sorted: true,
  run,
  question:
    "A scanner records sorted badge numbers and sometimes scans the same badge repeatedly. Reuse the existing buffer for the unique numbers. Another program will read only the first k positions. What should k be?",
  idea: "Sorted order puts equal readings side by side. One index called read explores the next value. Another called write counts how many different values we have kept and points at the next free slot. Accept the first reading automatically. Later, compare against a[write − 1], the last value in the finished prefix.",
  walkthrough:
    "Keep the first 1 and leave write at index 1. Skip the second 1. When read reaches 2, copy it into the unused slot at index 1. The old 2 at index 2 remains in memory, but it is outside the valid prefix. Repeating this rule produces 1, 2, 4, 5 and returns length 4.",
  proof:
    "Before each read the first write slots hold exactly the distinct values seen so far in order. Since the input is sorted, a previously seen value can only repeat the most recently retained value. Also write never exceeds read. Copying a new value therefore cannot overwrite any future input.",
  cost: "The read pointer makes one pass and write advances at most n times. With a mutable array, two indices are enough. The tail can contain any old values. Physically deleting every duplicate would repeatedly shift the remaining array and could take quadratic time.",
  challenge:
    "Try all equal values. Why is the returned length one even though the buffer still contains many copies? What if you were allowed two copies per group?",
  unit: "array writes",
  compare(a) {
    let shifted = 0,
      groups = 1;
    for (let i = 1; i < a.length; i++) {
      if (a[i] === a[i - 1]) shifted += a.length - i - 1;
      else groups++;
    }
    return [
      compare(
        "Delete and shift",
        "O(n²)",
        shifted,
        "Shift all later entries left each time a duplicate is removed.",
      ),
      compare(
        "Write prefix",
        "O(n)",
        groups,
        "Write once per distinct group, including self-copies. Both methods still inspect the input.",
      ),
    ];
  },
  practice: [
    [
      "A sorted list contains one row per ticket purchase. Replace its beginning with one row per distinct customer. Report the number of rows to read.",
      "Read sorted customer IDs. Print the valid length followed by the compacted prefix.",
      "2 2 3 5 5 5",
      "3\n2 3 5",
      "The three runs start at 2, 3 and 5. Copy each first occurrence into the next slot and ignore all remaining memory after slot 2.",
    ],
    [
      "A sensor should keep at most two copies of any consecutive equal reading. Preserve the order of the kept readings.",
      "Read sorted readings. Print the retained prefix.",
      "1 1 1 2 2 2 3",
      "1 1 2 2 3",
      "Keep the first two readings. After that compare each incoming value with the one two slots behind write. Equality means the allowed two copies are already present.",
    ],
  ],
};
