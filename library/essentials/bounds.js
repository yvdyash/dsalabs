import { compare, recorder, row } from "./trace.js";

function upperTrace(a, target) {
  const { step, finish } = recorder();
  let l = 0,
    r = a.length,
    probes = 0;
  while (l < r) {
    const mid = Math.floor((l + r) / 2);
    const above = a[mid] > target;
    step(
      above
        ? `${a[mid]} is strictly above ${target}. Save index ${mid} as the new right boundary and look earlier.`
        : `${a[mid]} is at most ${target}. Everything through index ${mid} fails, including equal values. Move left to ${mid + 1}.`,
      [
        row(
          "Blue · undecided, green · qualifying",
          a,
          { mid },
          [l, r - 1],
          [r, a.length - 1],
        ),
      ],
      { Left: l, "Right (excluded)": r, Probes: ++probes },
    );
    if (above) r = mid;
    else l = mid + 1;
  }
  return finish(
    l,
    l === a.length
      ? `No larger value exists. Return length ${l}, a boundary past the array.`
      : `The first strictly larger value is ${a[l]} at index ${l}. Exactly ${l} items are at most ${target}.`,
    [row("Qualifying suffix", a, {}, [], [l, a.length - 1])],
    { Boundary: l, Probes: probes },
  );
}

export const upper = {
  title: "Upper bound",
  goal: "Find the first index with a value strictly greater than a threshold in sorted data.",
  time: "O(log n)",
  space: "O(1)",
  sorted: true,
  values: [1, 3, 5, 5, 5, 8, 13],
  target: 5,
  run: upperTrace,
  question:
    "A ticket office sorts all bids in ascending order. A buyer can afford prices up to and including a given limit. Where do the unaffordable tickets begin, and how many tickets can the buyer afford?",
  idea: "Imagine replacing every price by the answer to ‘is this strictly too expensive?’ Sorted order gives a block of false answers followed by a block of true answers. The dividing boundary is what we seek. Maintain an undecided interval [left, right), including left and excluding right. Initially right equals the length.",
  walkthrough:
    "The middle value at index 3 is 5. A price equal to the limit still fits, so skip it and all earlier entries. The next middle is 8 at index 5. It qualifies, but there might be an earlier answer. Save 5 as right. Index 4 holds another 5, so move left to 5. Five prices fit.",
  proof:
    "Every index before left is known to be at most the key. Every actual index from right onward is strictly larger. A passing middle moves right to mid, preserving it as a candidate. A failing middle moves left to mid + 1. The interval shrinks each time. When the boundaries meet there is no unclassified element.",
  cost: "With direct indexing, every check discards at least half the undecided positions and uses constant memory. If the input is unsorted, sorting first has its own cost. Returning n is legal, but reading a[n] is not.",
  challenge:
    "Search for 5 in Lower bound as well. Subtract the two indices. Why does this count all occurrences of 5? Try a threshold above every value.",
  unit: "threshold comparisons",
  compare(a, t) {
    const i = a.findIndex((x) => x > t);
    return [
      compare(
        "Scan until larger",
        "O(n)",
        i < 0 ? a.length : i + 1,
        "A low threshold can end a scan early.",
      ),
      compare(
        "Halve the interval",
        "O(log n)",
        upperTrace(a, t).length - 1,
        "The worst case grows slowly even when many values tie.",
      ),
    ];
  },
  practice: [
    [
      "A gate closes at minute 12. Visitors arriving exactly at minute 12 are admitted. How many people get in?",
      "Read sorted arrival times, then the deadline. Print the count.",
      "2 6 12 12 13 17\n12",
      "4",
      "The first late arrival is 13 at index 4. The count before that boundary is four. Stopping at the first 12 would reject people who arrived on time.",
    ],
    [
      "A leaderboard is sorted from lowest to highest. Insert a new score behind everyone tied with it. Return the zero-based insertion position.",
      "Read sorted scores followed by the new score.",
      "3 7 7 7 9\n7",
      "4",
      "The first score strictly above 7 is at index 4. Inserting there leaves each existing 7 ahead of the newcomer.",
    ],
  ],
};

function check(a, capacity) {
  let load = 0;
  const groups = [0];
  const days = [];
  for (const x of a) {
    if (load + x > capacity) {
      groups.push(0);
      load = 0;
    }
    load += x;
    groups[groups.length - 1] = load;
    days.push(groups.length);
  }
  return { groups, days };
}

function capacityTrace(a, days) {
  const { step, finish } = recorder();
  let l = Math.max(...a),
    r = a.reduce((s, x) => s + x);
  const tested = [];
  step(
    `The heaviest box requires ${l}. Capacity ${r} carries everything in one day. Search integer capacities between these bounds.`,
    [row("Box weights", a)],
    { Low: l, High: r },
  );
  while (l < r) {
    const mid = Math.floor((l + r) / 2);
    const trial = check(a, mid);
    const ok = trial.groups.length <= days;
    const stats = { Low: l, Trial: mid, High: r, "Days allowed": days };
    for (let i = 0; i < a.length; i++) {
      const next = i && trial.days[i] !== trial.days[i - 1];
      step(
        `Capacity ${mid}. ${next ? "The next box would overflow the current load. Start a new day." : "This box fits."} Place ${a[i]} on day ${trial.days[i]}.`,
        [
          row("Boxes in order", a, { i }),
          row("Day assigned to each box", trial.days.slice(0, i + 1)),
        ],
        stats,
      );
    }
    tested.push(mid + (ok ? " ✓" : " ×"));
    step(
      `${trial.groups.length} days needed. ${ok ? "Feasible. Keep this capacity and try smaller ones." : "Too many days. Eliminate this capacity and every smaller one."}`,
      [row("Daily loads", trial.groups), row("Capacities tried", tested)],
      stats,
    );
    if (ok) r = mid;
    else l = mid + 1;
  }
  return finish(
    l,
    `Minimum capacity is ${l}. These loads respect the original order and use at most ${days} days.`,
    [
      row("Boxes", a),
      row("Assigned days", check(a, l).days),
      row("Daily loads", check(a, l).groups),
    ],
    { Capacity: l, Trials: tested.length },
  );
}

export const capacity = {
  title: "Binary search on the answer",
  goal: "Find the minimum daily capacity that ships every box in order within a deadline.",
  values: [3, 2, 2, 4, 1, 4],
  target: 3,
  label: "Days",
  run: capacityTrace,
  time: "O(n log R)",
  space: "O(1)",
  hint: "Use 1–10 positive box weights up to 99 and at least one day.",
  validate: (a, d) =>
    a.some((x) => x <= 0) || d < 1
      ? "Box weights and days must be positive."
      : "",
  question:
    "A truck leaves once per day. Boxes must travel in the given order and a box cannot be split. All trucks have the same capacity. What is the smallest capacity that guarantees the last box arrives by the deadline?",
  idea: "The box weights need no sorting. Instead, imagine an ordered list of possible capacities. For each capacity ask a simpler yes-or-no question. Can we finish on time? Fill each day as far as possible before moving on. A larger truck can always copy a smaller truck’s schedule, so the answers switch from impossible to possible at most once.",
  walkthrough:
    "The heaviest box weighs 4 and the total is 16. Try 10. Loads 7 and 9 take two days, so 10 is enough. Try 7 and get 7, 5, 4. Try 5 and get 5, 2, 5, 4, which needs four days. Capacity 6 gives 5, 6, 5. It works, and every capacity through 5 has already been ruled out.",
  proof:
    "Greedy loading uses the fewest days at a fixed capacity. On day one it ships the longest possible prefix. If it is at least as far ahead as another plan after one day, it can also reach at least that plan’s next endpoint because it has no extra boxes left before it. Repeat for each day. This makes the feasibility test reliable. Binary search then retains the smallest possible success.",
  cost: "Let R be the number of integer capacities between the largest weight and total, inclusive. Each trial scans n boxes and the interval halves, giving O(n log R) search time plus the initial O(n) scan. The code only needs a load and day counter. The visualizer records individual assignments so you can inspect them.",
  challenge:
    "Set days to one. Then allow one day per box. The answers should land at opposite bounds. Why would sorting the boxes change the problem?",
  unit: "box visits during feasibility checks",
  compare(a, d) {
    let c = Math.max(...a),
      visits = 0;
    while (true) {
      visits += a.length;
      if (check(a, c).groups.length <= d) break;
      c++;
    }
    return [
      compare(
        "Try capacities in order",
        "O(nR)",
        visits,
        "Scan every box at each capacity until one succeeds.",
      ),
      compare(
        "Halve the answer range",
        "O(n log R)",
        capacityTrace(a, d).at(-1).stats.Trials * a.length,
        "Count only trial scans. The common bound calculation and final illustration are excluded.",
      ),
    ];
  },
  practice: [
    [
      "A textbook must be split into at most three consecutive study sessions. Chapters are indivisible. Minimize the pages in the heaviest session.",
      "Read chapter lengths, then the session limit. Print the smallest possible maximum.",
      "3 2 2 4 1 4\n3",
      "6",
      "At cap 5 the greedy groups have totals 5, 2, 5, 4. At cap 6 the totals are 5, 6, 5. Increasing the cap cannot make a possible schedule impossible.",
    ],
    [
      "A bakery has ovens that each make one loaf every few minutes. They run together from minute zero. When is the first time the requested number of loaves is ready?",
      "Read minutes per loaf for each oven, then the target count. Print the earliest whole minute.",
      "2 3\n5",
      "6",
      "Use time as the candidate answer. At minute t the ovens finish floor(t/2) + floor(t/3) loaves. Minute 5 produces three and minute 6 produces five. This check replaces truck loading but still changes from false to true only once.",
    ],
  ],
};
