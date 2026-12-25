import { enumerate, factorial } from "./search.js";
import { compare, row } from "../essentials/trace.js";

function validate(a, _, b) {
  if (a.length !== b.length || a.length > 5)
    return "Use equally sized lists with 1–5 entries each.";
}

const labels = (a) => a.map((_, i) => i + 1);
const distance = (x, y, i, j) =>
  Math.abs((x[i - 1] ?? 0) - (x[j - 1] ?? 0)) +
  Math.abs((y[i - 1] ?? 0) - (y[j - 1] ?? 0));

function optimize(a, b, tour) {
  const frames = [],
    n = a.length;
  let best = Infinity,
    winner = [],
    cost = 0;
  const edge = (items, d, v) =>
    tour ? distance(a, b, d ? items[d - 1] : 0, v) : Math.abs(a[d] - b[v - 1]);
  enumerate(labels(a), (event, items, depth, leaves, calls, removed) => {
    const prefix = items.slice(0, depth);
    const node = prefix.at(-1);
    let text,
      total = cost;
    if (event === "choose") {
      const add = edge(items, depth - 1, node);
      total = cost += add;
      text = tour
        ? `Drive from ${prefix.at(-2) ?? "the depot"} to stop ${node}. Add ${add} blocks. The trip home is still unpaid.`
        : `Assign worker ${depth} at ${a[depth - 1]} to job ${node} at ${b[node - 1]}. Add the distance ${add} and reserve that job.`;
    } else if (event === "undo") {
      const undo = edge(items, depth, removed);
      total = cost -= undo;
      text = `Undo ${tour ? "the visit to stop" : "the assignment of job"} ${removed}. Subtract ${undo}. The earlier choices still cost ${cost}.`;
    } else {
      const back = tour ? distance(a, b, node, 0) : 0;
      total = cost + back;
      text =
        (tour ? `Return to the depot for ${back} more blocks. ` : "") +
        `Total ${total}. ${total < best ? "Save this as the new minimum." : "Keep the earlier best."}`;
      if (total < best) {
        best = total;
        winner = prefix;
      }
    }
    frames.push({
      prefix,
      event,
      text,
      rows: [
        row(
          tour ? "Stops in visit order" : "Job IDs in worker order",
          items,
          {},
          [],
          [0, depth - 1],
        ),
      ],
      stats: {
        Cost: total,
        Best: best === Infinity ? "—" : best,
        Checked: leaves + " / " + factorial(n),
      },
    });
  });
  frames.push({
    answer: best,
    prefix: winner,
    event: "leaf",
    text: `All orders checked. Minimum distance ${best}. ${tour ? "Route 0 → " + winner.join(" → ") + " → 0." : "Read the winning job IDs from worker 1 onward."}`,
    rows: [row("Winning order", winner, {}, [], [0, n - 1])],
    stats: { Minimum: best },
  });
  return frames;
}

function tourMap(x, frames, y) {
  function position(a) {
    const lo = Math.min(0, ...a),
      span = Math.max(0, ...a) - lo;
    return [0, ...a].map((v) => (span ? 26 + (240 * (v - lo)) / span : 146));
  }
  const xs = position(x),
    ys = position(y);
  return (frame) => {
    const route = [0, ...(frame.prefix ?? [])];
    if (frame.event === "leaf") route.push(0);
    let path = `M${xs[0]} ${ys[0]}`;
    for (const i of route.slice(1)) path += ` H${xs[i]} V${ys[i]}`;
    return `<svg class="order-tree tour" viewBox="0 0 292 292" aria-label="Route ${route.join(" to ")}"><path d="${path}" fill="none" stroke="#086354" stroke-width="4"/>
      ${xs.map((cx, i) => `<g class="${route.at(-1) === i ? "here" : route.includes(i) ? "visited" : ""}"><circle cx="${cx}" cy="${ys[i]}" r="13"/><text x="${cx}" y="${ys[i] + 5}">${i}</text></g>`).join("")}</svg>
      <div class="order-title">${route.join(" → ")}</div><small>0 is the depot. Follow the numbers for direction. A segment can be traveled twice.</small>`;
  };
}

// Evaluate the same objective by remaining stops and current location.
export function tourDP(x, y) {
  const memo = new Map();
  let transitions = 0;
  function solve(last, mask) {
    const key = last + ":" + mask;
    if (memo.has(key)) return memo.get(key);
    let best = mask ? Infinity : distance(x, y, last, 0);
    for (let i = 0; i < x.length; i++)
      if (mask & (1 << i)) {
        transitions++;
        best = Math.min(
          best,
          distance(x, y, last, i + 1) + solve(i + 1, mask ^ (1 << i)),
        );
      }
    memo.set(key, best);
    return best;
  }
  const answer = solve(0, (1 << x.length) - 1);
  return { answer, states: memo.size, transitions };
}

export const tsp = {
  title: "Travelling salesman · brute force",
  goal: "Visit every stop once and return home. Compare the cost of exploring every order with reusing identical remaining trips.",
  time: "O(n!)",
  space: "O(n)",
  values: [2, 4, 1],
  second: [4, 1, 2],
  firstLabel: "X coordinates",
  secondLabel: "Y coordinates",
  hint: "Use 1–5 distinct stops with coordinates from −99 to 99. The depot is (0, 0).",
  validate(a, t, b) {
    return (
      validate(a, t, b) ||
      (new Set(["0,0", ...a.map((v, i) => v + "," + b[i])]).size !==
      a.length + 1
        ? "Use distinct positions away from the depot."
        : "")
    );
  },
  run: (a, _, b) => optimize(a, b, true),
  scene: tourMap,
  question:
    "A courier starts at the depot at (0, 0). Stop i takes its x and y from the same position in the two lists. The courier travels along city blocks, so moving from (2, 4) to (4, 1) costs |2 − 4| + |4 − 1| = 5. Find a shortest round trip.",
  idea: "Treat the depot as fixed. Only the n delivery stops need ordering. Each recursive call remembers the last stop, the current distance and which stops remain. Try one remaining stop, pay for that edge and recurse. When there is nothing left to deliver, add the edge home before comparing the cost to the record.",
  walkthrough:
    "The order 1, 2, 3 costs 6 to reach stop 1, then 5, then 4, then 3 to get home. That is 18. The order 2, 1, 3 costs 5 + 5 + 3 + 3 = 16. Watch how backtracking keeps the shared part of each trip and removes only the last edge. A reversed route has the same cost on this symmetric map.",
  proof:
    "Each valid tour starting at 0 corresponds to a permutation of the delivery stops. The search tests all of them and compares complete costs. For a faster approach, compare the prefixes 1 → 2 → 3 and 2 → 1 → 3. Both finish at 3 with the same unvisited set. Their past costs differ, but the cheapest way home through the remaining stops is identical.",
  cost: "Updating one edge at a time makes traversal Θ(n!) with O(n) working space. Recalculating the whole route at each leaf would add a factor of n. Bitmask DP stores D(last, remaining), the least future distance. For each remaining j, try distance(last, j) + D(j, remaining without j). With no stops left, return distance(last, 0). There are O(n · 2ⁿ) states and at most n choices per state, so time is O(n² · 2ⁿ). The comparison runs both methods on your input.",
  challenge:
    "Add a fourth stop. Find two different prefixes that reach the same stop with one identical delivery still pending. Why would remembering only the current stop give a wrong answer?",
  unit: "transitions to another delivery stop, excluding the return home",
  compare(a, _, b) {
    let edges = 0;
    enumerate(labels(a), (event) => {
      if (event === "choose") edges++;
    });
    const dp = tourDP(a, b);
    return [
      compare(
        "All orders",
        "O(n!)",
        edges,
        "Different prefixes can ask the same question about the remaining trip.",
      ),
      compare(
        "Bitmask DP",
        "O(n² · 2ⁿ)",
        dp.transitions,
        `The minimum is ${dp.answer}. The cache contains ${dp.states} distinct states. A set bit represents a stop still to visit.`,
      ),
    ];
  },
  practice: [
    [
      "A repair drone starts at a charging dock, services each beacon once and returns. Find the cheapest mission.",
      "Read the number of beacons followed by a distance matrix including dock 0.",
      "2\n0 4 6\n4 0 3\n6 3 0",
      "13",
      "Try both orders. The route 0 → 1 → 2 → 0 costs 4 + 3 + 6. The reverse costs the same. Leaving out the final 6 would solve a different problem.",
    ],
    [
      "A painter may visit three rooms in any order. Each change of paint costs the difference in shade numbers. Start at shade zero and finish at zero. Find the minimum cost.",
      "Read three shades. Print the minimum total change.",
      "1 4 2",
      "8",
      "Visiting 1, 2, 4 costs 1 + 1 + 2 + 4 = 8. Every valid order must reach 4 and return. This special one-dimensional distance gives a matching lower bound.",
    ],
  ],
};

export const assignment = {
  title: "Assignment problem · brute force",
  goal: "Give each worker one distinct job and minimize the total travel distance.",
  time: "O(n!)",
  space: "O(n)",
  values: [4, 0, 9],
  second: [3, 6, 8],
  firstLabel: "Worker positions",
  secondLabel: "Job positions",
  hint: "Use 1–5 workers and the same number of jobs. Positions may repeat. IDs start at 1.",
  validate,
  run: (a, _, b) => optimize(a, b, false),
  scene: (a, frames, b) => (frame) =>
    `<div class="assignment-grid">${a
      .map((v, i) => {
        const j = frame.prefix?.[i];
        return `<div><span>Worker ${i + 1} at ${v}</span><b>→</b><span>${j ? "Job " + j + " at " + b[j - 1] : "Unassigned"}</span><b>${j ? Math.abs(v - b[j - 1]) : "—"}</b></div>`;
      })
      .join("")}</div>`,
  question:
    "Workers and job sites lie on a straight road. A worker at position 4 needs one unit of travel to reach position 3. Everyone needs a different job. Should the first worker always take the closest one?",
  idea: "Lock the worker order. The only choices are which jobs to give them. At depth d assign a free job to the next worker, add the absolute distance and remove that job from the available set. Undo the assignment after returning. Brute force is useful as a baseline even when a faster special solution exists.",
  walkthrough:
    "Worker 1 at 4 prefers job 1 at 3, costing 1. Worker 2 at 0 then travels 6 to job 2 and worker 3 travels 1, totaling 8. Give worker 1 the slightly farther job at 6 instead. The distances are now 2, 3 and 1. Spending an extra unit early saves three later.",
  proof:
    "A valid matching gives exactly one ordered list of job IDs when read in worker order. There are n choices for the first worker, n − 1 for the next and so on. Every matching is reachable, and no job appears twice. The least complete sum must be optimal. Tied positions still represent different people and jobs.",
  cost: "The order search takes Θ(n!) time with one distance update per choice. A stack and an array of IDs need O(n) space. For this straight-road example, sorting both groups and matching in order is faster because uncrossing a pair never increases total distance. For arbitrary costs the sorting argument disappears. A subset DP can instead store the best cost for each set of assigned jobs.",
  challenge:
    "Try workers 1 2 and jobs 2 10. Compare the two assignments. If you know exactly which jobs have been taken, why can you infer whose turn comes next?",
  unit: "complete assignments",
  compare: (a) => [
    compare(
      "All assignments",
      "O(n!)",
      factorial(a.length),
      "One arrangement per job permutation.",
    ),
    compare(
      "Match sorted positions",
      "O(n log n)",
      1,
      "After sorting, one ordered pairing suffices on a straight line. The bars exclude sorting work.",
    ),
  ],
  practice: [
    [
      "Two developers must each take a different task. Minimize their combined completion times.",
      "Each row gives one developer’s hours for tasks A and B. Print the minimum total.",
      "2 3\n1 9",
      "4",
      "A then B costs 2 + 9. B then A costs 3 + 1. The first developer accepting the slower task prevents a costly assignment later.",
    ],
    [
      "Three students each need a distinct locker. How many allocations give nobody their forbidden locker?",
      "Read each student’s forbidden locker ID, starting at 1.",
      "1 2 3",
      "2",
      "The orders 2 3 1 and 3 1 2 work. Skip forbidden choices as soon as the corresponding student is reached.",
    ],
  ],
};
