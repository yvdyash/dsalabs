import { compare, recorder, row } from "./trace.js";

function run(input, distance) {
  const { step, finish } = recorder();
  const a = [...input],
    k = distance % a.length;
  step(
    `Every full turn restores the array. ${distance} mod ${a.length} = ${k}. The last ${k} items move to the front.`,
    [row("Original suffix", a, {}, [a.length - k, a.length - 1])],
  );
  let swaps = 0;
  function reverse(l, r, label) {
    const span = [l, r];
    while (l < r) {
      step(
        `${label}. Swap ${a[l]} and ${a[r]}, then move both hands inward.`,
        [row("Range being reversed", a, { l, r }, span)],
        { Swaps: swaps },
      );
      [a[l], a[r]] = [a[r], a[l]];
      l++;
      r--;
      swaps++;
    }
    step(label + " is complete.", [row("Processed range", a, {}, [], span)], {
      Swaps: swaps,
    });
  }
  if (k) {
    reverse(0, a.length - 1, "Reverse the whole list");
    reverse(0, k - 1, "Restore the new front");
    reverse(k, a.length - 1, "Restore the new back");
  }
  return finish(
    a,
    `Each item moved ${k} positions right, wrapping at the end.`,
    [row("Original", input), row("Rotated", a, {}, [], [0, k - 1])],
    { Swaps: swaps },
  );
}

export const rotate = {
  title: "Rotate an array by reversal",
  time: "O(n)",
  space: "O(1)",
  goal: "Move the last k values to the front without changing the order inside either part.",
  values: [1, 2, 3, 4, 5, 6, 7],
  target: 3,
  label: "Right shifts",
  run,
  validate: (_, k) =>
    k < 0 ? "Enter a nonnegative number of right shifts." : "",
  question:
    "A circular display moves every name k positions to the right. When a name falls off the end it wraps around to the front. Can you update the display using the same array?",
  idea: "One right shift moves the last item to the front. Repeating it many times is costly. Reduce k modulo the length first, because a full revolution changes nothing. Split the list into a prefix A and the last k elements B. Our goal is to change A B into B A without a second array.",
  walkthrough:
    "With seven items and three shifts, A is 1 2 3 4 and B is 5 6 7. Reverse everything to obtain 7 6 5 4 3 2 1. The blocks are now in the right places, but each is backward. Reverse the first three to get 5 6 7, then reverse the remaining four to recover 1 2 3 4.",
  proof:
    "Reversing a concatenation reverses both the order of the blocks and their contents. Reversing each block again undoes only its internal reversal. Equivalently, the item originally at i finishes at (i + k) mod n. This makes a useful independent check on a tricky example.",
  cost: "Each reversal touches a range once. The two smaller ranges together have length n, so all three operations take linear time. A single temporary value is enough for a swap. If the normalized shift is zero, skip the work.",
  challenge:
    "Try a shift of 10 on seven numbers. Then try 7. How would you turn a left shift of two into a right shift?",
  unit: "array writes",
  compare(a, d) {
    const n = a.length,
      k = d % n;
    return [
      compare(
        "Shift one place repeatedly",
        "O(nk)",
        n * k,
        "Each one-step shift rewrites every position.",
      ),
      compare(
        "Reverse blocks",
        "O(n)",
        k ? 2 * [n, k, n - k].reduce((s, v) => s + Math.floor(v / 2), 0) : 0,
        "Each symmetric swap writes two slots.",
      ),
    ];
  },
  practice: [
    [
      "A playlist loops. Three tracks have already played. Print one full cycle starting with the next track.",
      "Read the playlist, then the number already played.",
      "4 7 2 9 5\n3",
      "9 5 4 7 2",
      "Moving three consumed tracks to the end is a left rotation by three, equivalent to a right rotation by two. Keep the order inside both groups.",
    ],
    [
      "Each bell moves every student one seat clockwise. Seat numbers increase clockwise. Print the arrangement after eleven bells.",
      "Read students in seat order, then the bell count.",
      "6 3 8 2\n11",
      "3 8 2 6",
      "Eight bells make two complete rounds. The remaining three move the last three students to the front without reversing their relative order.",
    ],
  ],
};
