import { compare, recorder, row } from "./trace.js";

function run(a) {
  const { step, finish } = recorder();
  const n = a.length;
  const expected = Array.from({ length: n + 1 }, (_, i) => i);
  const bits = (x) => x.toString(2).padStart(4, "0");
  let xor = n;
  step(
    `Start with ${n}. This is the extra expected label that has no corresponding array index.`,
    [row("Expected labels", expected, { n }), row("Received labels", a)],
    { XOR: xor },
  );
  for (const [i, x] of a.entries()) {
    const before = xor;
    xor ^= i ^ x;
    step(
      `Include expected label ${i} and received label ${x}. ${before} XOR ${i} XOR ${x} = ${xor}. Each 1 toggles the matching bit.`,
      [
        row("Expected labels", expected, { i }),
        row("Received labels", a, { i }),
        row("Before · index · value · after", [before, i, x, xor].map(bits)),
      ],
      { XOR: xor },
    );
  }
  return finish(
    xor,
    `Every label except ${xor} appeared twice and canceled. The missing label is ${xor}.`,
    [row("Unpaired label", expected, {}, [], [xor, xor])],
  );
}

export const missing = {
  title: "Find the missing number · XOR",
  goal: "Recover the one absent label from 0 through n when all other labels occur exactly once.",
  time: "O(n)",
  space: "O(1)",
  values: [4, 0, 6, 1, 3, 7, 2],
  run,
  hint: "Use 1–10 distinct integers from 0 through the number of entries.",
  validate: (a) =>
    new Set(a).size !== a.length || a.some((x) => x < 0 || x > a.length)
      ? "Use distinct labels in 0…n. Exactly one must be missing."
      : "",
  question:
    "There should be one badge for every number from 0 through n. Only n different badges arrived and they are in random order. Which label is missing?",
  idea: "XOR compares bits independently. Equal bits produce zero and different bits produce one. A value XOR itself is zero, and zero XOR a value leaves it unchanged. Think of each label as toggling a combination of switches. Apply the expected labels and the received labels to the same switches. Two identical toggles undo each other.",
  walkthrough:
    "Seven arrivals mean the expected set is 0 through 7. Start with the extra 7. Pair index 0 with value 4, producing 7 XOR 0 XOR 4 = 3. Next use index 1 and value 0, producing 2. These intermediate totals are not guesses. Only after all labels have been processed does the remaining pattern 0101 identify 5.",
  proof:
    "The order of XOR operations does not matter. Regroup the expected and received labels by value. Every present label forms a pair that cancels to zero. Exactly one expected label has no partner. Its bits alone determine the result, even when the missing label is zero.",
  cost: "One scan and one fixed-width accumulator suffice. An alternative is n(n + 1)/2 minus the received sum, using a wide enough integer. XOR avoids an overflowing sum. Both rely on the promise of one omission and no duplicates. The input checker verifies this separately.",
  challenge:
    "Try 1 2 3 and then 0 1 2. Why would using only the array indices and forgetting the initial n give the wrong answer?",
  unit: "accumulator updates",
  compare: (a) => [
    compare(
      "Subtract from expected total",
      "O(n)",
      a.length,
      "One subtraction per label after calculating the expected sum.",
    ),
    compare(
      "XOR cancellation",
      "O(n)",
      2 * a.length,
      "Two XOR operations per entry. No growing arithmetic sum.",
    ),
  ],
  practice: [
    [
      "A photo archive should contain frames numbered 0 through n. Exactly one file failed to upload. Recover its number.",
      "Read all received frame IDs once each, then print the missing ID.",
      "2 0 4 1",
      "3",
      "There are four files so the expected IDs end at 4. XORing 0 through 4 with the four received IDs leaves 3.",
    ],
    [
      "Every visitor scanned their badge on entry and exit except one who is still inside. Which badge was scanned once?",
      "Read the event IDs. All except one occur twice. Print the unpaired ID.",
      "15 7 3 15 3",
      "7",
      "Here the event stream already contains both copies of each completed visit. XOR just the events. No index labels are needed because no expected range was specified.",
    ],
  ],
};
