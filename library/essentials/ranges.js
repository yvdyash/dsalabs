import { compare, recorder, row } from "./trace.js";

function prefixTrace(a, l, r) {
  const { step, finish } = recorder();
  const p = [0];
  step(
    "Start with the empty prefix. Before reading any elements the sum is 0.",
    [row("Input", a), row("Prefix totals", p)],
  );
  for (const [i, x] of a.entries()) {
    p.push(p[i] + x);
    step(
      `Read ${x}. P[${i + 1}] = P[${i}] + (${x}) = ${p[i + 1]}. The prefix index counts elements.`,
      [
        row("Included so far", a, { i }, [0, i]),
        row("Prefix totals", p, { next: i + 1 }),
      ],
    );
  }
  const rows = [
    row("Requested indices", a, {}, [l, r]),
    row("Two boundaries", p, { L: l, "R+1": r + 1 }),
  ];
  step(
    `P[${r + 1}] covers everything through index ${r}. The first ${l} items are extra. Their sum is P[${l}].`,
    rows,
  );
  const sum = p[r + 1] - p[l];
  return finish(
    sum,
    `Subtract the shared prefix once. ${p[r + 1]} − (${p[l]}) = ${sum}. No scan inside the interval is needed.`,
    rows,
    { "Range sum": sum },
  );
}

export const prefix = {
  title: "Prefix sums",
  time: "O(n)",
  space: "O(n)",
  goal: "Prepare cumulative totals once, then answer any inclusive range sum in O(1).",
  values: [3, -2, 5, 1, 4, -3, 2],
  target: 2,
  label: "Left index",
  end: 4,
  run: prefixTrace,
  validate: (a, l, r) =>
    l < 0 || r < l || r >= a.length ? "Choose 0 ≤ left ≤ right < length." : "",
  question:
    "A ticket office records daily net sales, including refunds. Thousands of visitors ask about different stretches of days. How can you answer each question without repeatedly totaling the same days?",
  idea: "Draw a boundary before the first day and after every day. At each boundary write how much has accumulated since the start. P[i] is the sum of the first i values. The blank stretch before the array has P[0] = 0. Each new boundary costs one addition, P[i + 1] = P[i] + a[i].",
  walkthrough:
    "For days 2 through 4, take the boundary just after day 4. P[5] is 11. This includes days 0 and 1, which contribute 3 − 2 = 1. Their boundary is P[2]. Subtract it and the remaining 10 is exactly 5 + 1 + 4. Try moving the left endpoint to 0. The extra prefix now vanishes automatically.",
  proof:
    "Split the first R + 1 elements into the first L elements and the requested segment. Their totals add to P[R + 1], even with negative numbers. Rearranging gives P[R + 1] − P[L]. Writing P[R] instead would skip the last item. A one-item query is a useful way to catch this mistake.",
  cost: "Store n + 1 boundary totals. Building the table takes n additions. Each later query needs two reads and one subtraction. For q queries the total work is O(n + q). Editing an early value changes every later prefix, so this method suits a static array.",
  challenge:
    "Set both endpoints to 3. Can you explain the result without summing a range? Try a negative refund at the first position.",
  unit: "additions and subtractions for this query",
  compare: (a, l, r) => [
    compare(
      "Scan the interval",
      "O(length)",
      r - l + 1,
      "Add each requested item starting from zero.",
    ),
    compare(
      "Build and query",
      "O(n)",
      a.length + 1,
      "The first query pays to build the table.",
    ),
    compare(
      "Reuse the table",
      "O(1)",
      1,
      "Every subsequent interval costs one subtraction.",
    ),
  ],
  practice: [
    [
      "A museum counts daily entries. For each inclusive date range, report the total attendance.",
      "First line lists counts. Each later line gives zero-based L and R. Print one total per line.",
      "4 2 7 3 1\n1 3\n0 2",
      "12\n13",
      "Write the totals at boundaries as 0, 4, 6, 13, 16, 17. Days 1 to 3 give 16 − 4. Days 0 to 2 give 13 − 0. The second query uses the same table.",
    ],
    [
      "Which shifts left a warehouse with no net change? For each requested span print YES if deliveries exactly balance shipments.",
      "Read signed daily changes, then inclusive zero-based endpoint pairs.",
      "7 -4 1 3 -2\n1 3\n2 4",
      "YES\nNO",
      "A zero total means the cumulative stock before and after the span is equal. Days 1–3 change it by −4 + 1 + 3 = 0. Days 2–4 increase it by 2.",
    ],
  ],
};

function fixedTrace(a, k) {
  const { step, finish } = recorder();
  let sum = 0,
    best = -Infinity,
    start = 0;
  const records = [];
  for (let i = 0; i < a.length; i++) {
    const l = i - k + 1;
    if (i >= k) {
      sum -= a[i - k];
      step(
        `Remove ${a[i - k]} from the left. The shared part still sums to ${sum}.`,
        [row("Outgoing and incoming", a, { out: i - k, in: i }, [l, i - 1])],
        { Shared: sum, Best: best },
      );
    }
    sum += a[i];
    if (l < 0) {
      step(
        `Add ${a[i]}. We need ${-l} more before the first complete window.`,
        [row("Building the first window", a, {}, [0, i])],
        { Sum: sum },
      );
      continue;
    }
    const improved = sum > best;
    if (improved) {
      best = sum;
      start = l;
    }
    records.push(sum);
    step(
      `Include ${a[i]}. Indices ${l}–${i} now sum to ${sum}. ${improved ? "Save this window." : "The earlier record stands."}`,
      [
        row("Current window", a, { L: l, R: i }, [l, i]),
        row("Totals by starting index", records, {}, [], [start, start]),
      ],
      { Sum: sum, Best: best },
    );
  }
  return finish(
    best,
    `The largest total for exactly ${k} items is ${best}, starting at index ${start}.`,
    [
      row("Best window", a, {}, [], [start, start + k - 1]),
      row("Window totals", records),
    ],
  );
}

export const fixed = {
  title: "Fixed-size sliding window",
  goal: "Find the largest total over exactly k consecutive values.",
  time: "O(n)",
  space: "O(1)",
  values: [2, 1, 5, 1, 3, 2, 4],
  target: 3,
  label: "Width k",
  run: fixedTrace,
  validate: (a, k) =>
    k < 1 || k > a.length ? "Width must be between 1 and the list length." : "",
  question:
    "A concert promoter can book exactly k consecutive evenings. Each evening has a forecast profit. Which booking gives the highest total, even if every possible booking loses money?",
  idea: "Start by adding exactly k evenings. Shift the booking one place right. The middle k − 1 evenings belong to both bookings. Only the old left edge disappears and a new right edge appears. Subtract the outgoing value and add the incoming one. Keep the best complete booking separately.",
  walkthrough:
    "The first three evenings earn 2 + 1 + 5 = 8. Remove 2 and the shared part earns 6. Add the next 1 for 7. Shifting again removes 1 and adds 3, reaching 9. The last three evenings tie this record. Keeping a strict improvement rule preserves the earliest start.",
  proof:
    "After processing index i, once the window is full, the sum covers exactly i − k + 1 through i. Moving to i + 1 removes the unique oldest element and adds the unique newest one. This accounts for every possible start exactly once. Negative profits are safe because the width never depends on the sum.",
  cost: "Each value enters once and leaves at most once. The original array lets us retrieve the outgoing value by index, so the scan needs constant extra space. For a live stream without access to old elements you would keep a queue of k values.",
  challenge:
    "Try k = 1 and then k = n. Why does the first become a maximum search and the second a single sum?",
  unit: "additions and subtractions",
  compare: (a, k) => [
    compare(
      "Rebuild every sum",
      "O(nk)",
      (a.length - k + 1) * k,
      "Each of the n − k + 1 starts reads k items.",
    ),
    compare(
      "Slide",
      "O(n)",
      2 * a.length - k,
      "Add each item, then subtract each outgoing item. Tiny windows can favor a direct scan.",
    ),
  ],
  practice: [
    [
      "A station records hourly traffic. Report the highest total in any three consecutive hours.",
      "Read hourly counts and then the booking width. Print the maximum total.",
      "6 2 7 4 5\n3",
      "16",
      "The totals are 15, 13 and 16. The last two share 7 and 4. Replace 2 by 5 to gain three.",
    ],
    [
      "A factory must stop for exactly two adjacent shifts. What is the smallest number of units it could lose?",
      "Read outputs, then the number of consecutive shifts. Print the minimum loss.",
      "8 3 2 9 1\n2",
      "5",
      "The windows total 11, 5, 11 and 10. Change the record comparison to minimum. Choosing the two smallest numbers globally would illegally skip a shift.",
    ],
  ],
};

function variableTrace(a, limit) {
  const { step, finish } = recorder();
  let l = 0,
    sum = 0,
    best = 0,
    start = 0;
  const stats = () => ({ Sum: sum, Limit: limit, Longest: best });
  for (const [r, x] of a.entries()) {
    sum += x;
    const rows = () => [
      row("Current span", a, l <= r ? { L: l, R: r } : {}, [l, r]),
      row("Longest affordable span", a, {}, [], [start, start + best - 1]),
    ];
    step(
      `Extend right to ${r}. Adding ${x} gives ${sum}. ${sum > limit ? "Over budget. Shrink from the left." : "The span is affordable."}`,
      rows(),
      stats(),
    );
    while (sum > limit) {
      const old = a[l++];
      sum -= old;
      step(
        `Remove ${old}. The total is ${sum}. ${sum > limit ? "Still too high. Remove another value." : "Stop shrinking."}`,
        rows(),
        stats(),
      );
    }
    if (r - l + 1 > best) {
      start = l;
      best = r - l + 1;
      step(
        `A new longest legal span has ${best} items. Save its endpoints.`,
        rows(),
        stats(),
      );
    }
  }
  return finish(
    best,
    best
      ? `The longest affordable span has length ${best}.`
      : "No individual item fits. The answer is 0.",
    [row("Best span", a, {}, [], [start, start + best - 1])],
  );
}

export const variable = {
  title: "Variable-size sliding window",
  goal: "Find the longest consecutive span of nonnegative costs whose sum stays within a budget.",
  time: "O(n)",
  space: "O(1)",
  values: [2, 1, 3, 2, 5, 1, 1],
  target: 6,
  label: "Budget",
  run: variableTrace,
  hint: "Use 1–10 costs from 0 to 99 and a nonnegative budget.",
  validate: (a, k) =>
    k < 0 || a.some((x) => x < 0)
      ? "This window requires nonnegative values and budget."
      : "",
  question:
    "You have a fixed amount of mobile data and want the longest uninterrupted series of videos. Each number is the data needed for one video. You may start anywhere but cannot skip videos in the middle.",
  idea: "The length itself is unknown. Grow the right edge one video at a time. When the cost exceeds the limit, repeatedly remove the oldest video until the span fits. Only then measure its length. A single removal may be insufficient, and an expensive video might empty the entire window.",
  walkthrough:
    "With budget 6, the first three videos cost exactly 6. The next 2 pushes the sum to 8, so remove the first 2. A later 5 takes the sum to 11. Removing 1 still leaves 10 and removing 3 leaves 7. Remove another 2 before accepting the window containing only 5.",
  proof:
    "A rejected left endpoint cannot become useful later. Adding more nonnegative costs can only maintain or increase its already excessive total. After shrinking, the current left endpoint is the earliest one that can work for this right endpoint, hence the span is the longest ending here. Negative numbers break that argument.",
  cost: "The inner loop looks expensive. Count pointer moves across the whole run. The right pointer moves n times and the left pointer advances at most n times in total. Neither moves backward. Two indices, one sum and a record suffice.",
  challenge:
    "Try costs 0 0 8 0 with budget 0. Why must the loop shrink only when the sum is strictly greater than the limit? Consider why 8 −4 with budget 5 would break the rule.",
  unit: "updates to a running sum",
  compare(a, k) {
    let sum = 0,
      l = 0;
    for (const x of a) {
      sum += x;
      while (sum > k) sum -= a[l++];
    }
    return [
      compare(
        "Extend every start",
        "O(n²)",
        (a.length * (a.length + 1)) / 2,
        "Try all endpoints, even after exceeding the limit.",
      ),
      compare(
        "Move both ends forward",
        "O(n)",
        a.length + l,
        "One addition per value and one subtraction per discarded position.",
      ),
    ];
  },
  practice: [
    [
      "A walking tour has ordered stops with nonnegative visit times. How many consecutive stops can you visit in at most ten minutes?",
      "First line is minutes per stop, second is the time limit. Print the greatest count.",
      "6 2 2 3 2\n10",
      "4",
      "The first three fit, but adding 3 costs 13. Drop the 6. The final four cost 9 and no longer span fits.",
    ],
    [
      "A reader can translate at most two unfamiliar words. Find the longest uninterrupted passage they can understand.",
      "A 1 marks an unfamiliar word and 0 a familiar one. The second line gives the translation allowance. Print the length.",
      "1 0 1 1 0 0\n2",
      "5",
      "Count unfamiliar words by summing the flags. The third 1 forces out the first one. Positions 1 through 5 contain exactly two unfamiliar words.",
    ],
  ],
};
