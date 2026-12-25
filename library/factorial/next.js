import { compare, row } from "../essentials/trace.js";
import { distinct, factorial } from "./search.js";

function run(input) {
  const a = [...input].sort((x, y) => x - y);
  const frames = [],
    orders = [];
  function step(text, pointers = {}, span = []) {
    frames.push({
      text,
      rows: [row("Current order", a, pointers, span)],
      stats: { Rank: orders.length, Total: factorial(a.length) },
    });
  }
  while (true) {
    orders.push(a.join(" "));
    step(
      `Record order ${orders.length}. Scan from the right for a position that can increase.`,
    );
    frames.at(-1).event = "leaf";
    let i = a.length - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i < 0) break;
    let j = a.length - 1;
    while (a[j] <= a[i]) j--;
    step(
      `The blue suffix is descending, already as large as possible. Pivot ${a[i]} must increase. Choose ${a[j]}, the smallest larger value in the suffix.`,
      { pivot: i, next: j },
      [i + 1, a.length - 1],
    );
    [a[i], a[j]] = [a[j], a[i]];
    step(
      "The prefix has increased as little as possible. The suffix is still descending. Reverse it to make the smallest possible ending.",
      { pivot: i },
      [i + 1, a.length - 1],
    );
    for (let l = i + 1, r = a.length - 1; l < r; l++, r--)
      [a[l], a[r]] = [a[r], a[l]];
  }
  step(
    `No pivot exists. All ${orders.length} orders have been visited, ending at the largest.`,
  );
  frames.at(-1).answer = orders.join("\n");
  return frames;
}

export const nextOrder = {
  title: "Next permutation · dictionary order",
  goal: "Generate every arrangement in increasing lexicographic order, without recursion.",
  time: "O(n · n!)",
  space: "O(1)",
  values: [1, 2, 3],
  run,
  validate: distinct,
  hint: "Use 1–5 distinct integers. The example starts from the sorted arrangement.",
  question:
    "An archive labels files with every possible arrangement of the same digits. Given one label, how can you move to the very next one without generating the full list first?",
  idea: "In dictionary order, the earliest differing position decides which arrangement is larger. To make the smallest increase, preserve the longest possible prefix. Look from the right for the first adjacent pair in increasing order. The left member is the pivot. Everything to its right is descending and has no larger rearrangement.",
  walkthrough:
    "After 1 2 3 comes 1 3 2. Now the ending 3 2 is already maximal. Move left to the pivot 1. The smallest larger available number is 2. Swapping yields 2 3 1. That skips 2 1 3, so reverse the suffix to obtain 2 1 3 before reporting the next order.",
  proof:
    "No change wholly inside the maximal descending suffix can increase the order. Raising the pivot is therefore necessary if the earlier prefix is to stay unchanged. The rightmost larger item gives the smallest increase because the suffix is descending. After swapping, the suffix remains descending. Reversal gives its minimum. No other arrangement can fit between the old and new ones.",
  cost: "One successor takes O(n) in the worst case and O(1) extra space using two indices and swaps. Starting sorted and printing all n! orders takes Θ(n · n!) time just to write the values. The sample uses an in-place initial sort. C++ also provides std::next_permutation, which resets to ascending order when it returns false.",
  challenge:
    "Start with 3 1 2. The lesson sorts first so it can list every order. What would you miss by starting directly from 3 1 2? Compare the sequence with backtracking, which may visit the same leaves in a different order.",
  unit: "values written",
  compare: (a) => [
    compare("Print one successor", "O(n)", a.length, "One line has n entries."),
    compare(
      "Print every order",
      "O(n · n!)",
      a.length * factorial(a.length),
      "The output grows by a factor of n! even if finding each next order is quick.",
    ),
  ],
  practice: [
    [
      "Rearrange the digits of a positive integer into the smallest strictly larger integer with the same digits.",
      "Read the digits in order. Print the next number, or −1 if none exists.",
      "1 5 3",
      "315",
      "The suffix 5 3 cannot increase. Swap 1 with 3 and reverse the remaining 5 1. The result is 315.",
    ],
    [
      "An archive lists all permutations of three distinct symbols in dictionary order. Which label is fourth?",
      "Read the three symbols, then the one-based rank.",
      "A B C\n4",
      "BCA",
      "Start at ABC and take three successor steps. The list begins ABC, ACB, BAC, BCA. Starting at rank one avoids an extra step.",
    ],
  ],
};
