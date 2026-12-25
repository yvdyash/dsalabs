import { compare, recorder, row } from "./trace.js";

function hashPair(a, target) {
  const { step, finish } = recorder();
  const seen = new Map();
  const rows = (i) => [
    row("Values", a, { i }),
    row(
      "Hash table · value → earlier index",
      Array.from(seen, ([v, j]) => v + " → " + j),
    ),
  ];
  for (const [i, x] of a.entries()) {
    const need = target - x;
    const stats = { Target: target, Needed: need, Lookups: i + 1 };
    step(
      `At index ${i}, we have ${x}. Look for ${target} − (${x}) = ${need} among earlier values.`,
      rows(i),
      stats,
    );
    if (seen.has(need)) {
      const j = seen.get(need);
      return finish(
        [j, i],
        `Found ${need} at index ${j}. Indices ${j} and ${i} give ${need} + (${x}) = ${target}.`,
        [row("Matching positions", a, { j, i }), rows(i)[1]],
        stats,
      );
    }
    const repeat = seen.has(x);
    if (!repeat) seen.set(x, i);
    step(
      repeat
        ? `No match. Keep the earliest index for ${x}.`
        : `No match yet. Store ${x} → ${i} so a later item can use it.`,
      rows(i),
      stats,
    );
  }
  return finish(
    [],
    "Every item was checked as a possible second item. No two distinct indices work.",
    rows(a.length),
    { Lookups: a.length },
  );
}

function sortedPair(a, target) {
  const { step, finish } = recorder();
  let L = 0,
    R = a.length - 1;
  while (L < R) {
    const sum = a[L] + a[R];
    const rows = [row("Remaining candidates", a, { L, R }, [L, R])];
    const stats = { Sum: sum, Target: target, Remaining: R - L + 1 };
    if (sum === target)
      return finish(
        [L, R],
        `Indices ${L} and ${R} work. Their values add to ${target}.`,
        rows,
        stats,
      );
    step(
      sum < target
        ? `${sum} is too small even with the largest partner. Rule out ${a[L]} on the left.`
        : `${sum} is too large even with the smallest partner. Rule out ${a[R]} on the right.`,
      rows,
      stats,
    );
    if (sum < target) L++;
    else R--;
  }
  return finish(
    [],
    "The pointers met. One position cannot supply two different items.",
    [row("No pair", a, { L, R })],
  );
}

function comparison(run, label, time) {
  return (a, t) => {
    let pairs = 0;
    outer: for (let j = 1; j < a.length; j++) {
      for (let i = 0; i < j; i++) {
        pairs++;
        if (a[i] + a[j] === t) break outer;
      }
    }
    const trace = run(a, t);
    const checks =
      run === hashPair
        ? trace.at(-1).stats.Lookups
        : trace.filter((f) => f.stats?.Sum !== undefined).length;
    return [
      compare(
        "Try pairs",
        "O(n²)",
        pairs,
        "Check earlier partners one at a time until a pair works.",
      ),
      compare(
        label,
        time,
        checks,
        "Count one complement lookup or endpoint sum as a check. These operations can have different real costs.",
      ),
    ];
  };
}

export const twoSum = {
  title: "Two Sum · hash table",
  goal: "Return two distinct indices whose values add up to a target. The input may be unsorted.",
  time: "O(n) average",
  space: "O(n)",
  values: [8, 3, 6, 1, 9, 4, 2],
  target: 10,
  run: hashPair,
  question:
    "Buy two different books and spend exactly your voucher. Prices can repeat. Return the two shelf positions, counted from zero, or report that no pair exists.",
  idea: "Instead of asking which of the earlier prices might fit, solve the equation. If the current price is x and the budget is T, the missing price is exactly T − x. This missing value is the complement. Keep a dictionary from prices already visited to their first index. One lookup now replaces a search through the entire prefix.",
  proof:
    "At the beginning of index i the table represents precisely the values strictly before i. Every hit therefore gives a distinct partner. Conversely, for any valid pair j < i, its first price has already been stored when we reach i. Even if that price appeared earlier than j, the earlier copy is a valid partner too. No solution can slip past its second endpoint.",
  walkthrough:
    "For 10, the first book costs 8 and needs 2. Store 8 at position 0. The 3 needs 7, the 6 needs 4 and the 1 needs 9. When 9 arrives, the table already contains 1 at index 3. Return 3 and 4. Notice that the table stores indices so you can identify the books.",
  cost: "There is one lookup and at most one insertion per item. With average constant-time hashing that gives linear expected time and up to n distinct keys. Many collisions can make the worst case quadratic. If prices arrive sorted, the two-pointer variant avoids the dictionary.",
  challenge:
    "Try a single 5 with target 10, then add a second 5. Why would inserting before looking up incorrectly accept the first input?",
  compare: comparison(hashPair, "Hash lookup", "O(n) average"),
  unit: "partner checks",
  practice: [
    [
      "A ferry requires exactly two different crates with total mass 12. Return any pair of zero-based crate indices or −1.",
      "First line contains masses. Second line is the required total.",
      "4 9 3 7\n12",
      "1 2",
      "The crate weighing 3 needs a partner weighing 9. That mass appeared at position 1. The equality fixes one partner once you know the other.",
    ],
    [
      "Two sensors must cancel each other’s signed errors. Report their positions or −1 if no two readings cancel.",
      "Read the errors in time order. Print two zero-based indices or −1.",
      "0 7 -4 -7",
      "1 3",
      "Cancellation means a target of zero. The first zero cannot pair with itself. The final −7 needs the earlier 7, giving positions 1 and 3.",
    ],
  ],
};

export const sortedSum = {
  title: "Two Sum · sorted array",
  goal: "Use opposite ends of an ordered array to find two distinct positions with a given sum.",
  time: "O(n)",
  space: "O(1)",
  values: [1, 3, 4, 6, 8, 10, 13],
  target: 12,
  sorted: true,
  run: sortedPair,
  question:
    "A shop already lists prices in ascending order. Spend your full balance on two different items. Can you identify both indices without keeping a table of previous prices?",
  idea: "Place L on the cheapest item and R on the most expensive. Their sum is a useful experiment. When it falls short, even the most expensive available partner cannot rescue L. Move L right. When it overshoots, even the cheapest partner cannot rescue R. Move R left.",
  proof:
    "Keep the claim that any still possible pair lies between the pointers, inclusive. For sum < target, every pair using L has sum at most a[L] + a[R], so discarding L is safe. The reverse inequality discards R. A move removes one position and never restores a rejected pair. Stop at L = R because the indices must differ.",
  walkthrough:
    "With a budget of 12, 1 + 13 overshoots. Cross off 13. Now 1 + 10 falls short, so leave 1 behind. The next sum 3 + 10 is too high, and 3 + 8 is too low. Finally 4 + 8 works. We found positions 2 and 4 by testing just five of the 21 possible pairs.",
  cost: "At most n − 1 endpoint checks use just two indices. Sorting a raw array first usually costs O(n log n) and rearranges its positions. If the problem asks for original indices, store position tags or use the hash-table approach.",
  challenge:
    "Try 2 2 2 with target 4. Distinct positions can hold equal values. What fails if the array is unsorted?",
  compare: comparison(sortedPair, "Opposite pointers", "O(n)"),
  unit: "partner checks",
  practice: [
    [
      "A sorted archive lists song durations. Choose two tracks that exactly fill a 13-minute gap. Return positions starting at zero.",
      "Read durations then the gap. Print any valid pair or −1.",
      "2 4 7 9 14\n13",
      "1 3",
      "Even 2 + 14 is too long, so discard 14. Next 2 + 9 falls short, eliminating 2. The remaining ends give 4 + 9.",
    ],
    [
      "A sorted list records temperatures. Find two different readings whose average is the requested calibration value.",
      "First line is sorted readings, second line is the required average. Print indices or −1.",
      "-3 1 4 6 12\n5",
      "2 3",
      "Double the average to obtain a target sum of 10. Move the low end past −3, the high end past 12 and the low end past 1. The pair 4 and 6 remains.",
    ],
  ],
};
