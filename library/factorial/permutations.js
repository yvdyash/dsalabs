import { mountGrowth } from "./growth.js";
import { compare, row } from "../essentials/trace.js";
import { distinct, enumerate, factorial } from "./search.js";

function trace(a) {
  const frames = [],
    orders = [];
  const total = factorial(a.length);
  enumerate(a, (event, items, depth, leaves, calls, removed) => {
    const prefix = items.slice(0, depth);
    const undo = event === "undo";
    const value = items[depth - 1];
    if (event === "leaf") orders.push(prefix.join(" "));
    const left = a.length - depth;
    const text =
      event === "leaf"
        ? `Order ${leaves} of ${total} is complete. Record [${prefix.join(", ")}] once, then return to the caller.`
        : undo
          ? `Undo the choice of ${removed} for slot ${depth}. Swap back to restore the free suffix. ${leaves === total ? "No more orders remain." : "The next branch can use that value again."}`
          : `Choose ${value} for slot ${depth - 1}. ${left ? `The remaining ${left} items can finish this prefix in ${left}! = ${factorial(left)} ways.` : "Every slot is fixed. The next call reaches the base case."}`;
    frames.push({
      text,
      prefix,
      event,
      leaves,
      stats: { Calls: calls, Free: left, Orders: leaves + " / " + total },
      rows: [
        row(
          "Green · fixed prefix   /   White · available",
          items,
          {},
          [],
          [0, depth - 1],
        ),
      ],
    });
  });
  frames.push({
    text: `All ${total} orders have been visited in ${frames.at(-1).stats.Calls} calls. The root is empty again, and the original array is restored.`,
    prefix: [],
    event: "finish",
    leaves: total,
    rows: [row("Restored input", a)],
    stats: frames.at(-1).stats,
    answer: orders.join("\n"),
  });
  return frames;
}

// Layout leaves in traversal order, then center each parent over its children.
function tree(a, frames) {
  const completed = frames.filter((f) => f.event === "leaf");
  const width = 480,
    gap = 66;
  const nodes = new Map();
  for (const [i, frame] of completed.entries()) {
    for (let d = 0; d <= a.length; d++) {
      const path = frame.prefix.slice(0, d);
      const key = path.join(",");
      if (!nodes.has(key)) nodes.set(key, { path, first: i });
      nodes.get(key).last = i;
    }
  }
  for (const node of nodes.values()) {
    node.x = (width * (node.first + node.last + 1)) / (2 * completed.length);
    node.y = 23 + node.path.length * gap;
  }
  return (frame) => {
    const prefix = frame.prefix || [];
    const count = frame.leaves || 0;
    const active = prefix.join(",");
    const lines = [],
      labels = [];
    for (const [key, node] of nodes) {
      const { path, x, y, last } = node;
      const current = key === active;
      const selected = path.every((v, i) => v === prefix[i]);
      const cls = current
        ? "here"
        : selected
          ? "path"
          : last < count
            ? "visited"
            : "";
      if (path.length) {
        const parent = nodes.get(path.slice(0, -1).join(","));
        lines.push(
          `<line class="${cls}" x1="${parent.x}" y1="${parent.y}" x2="${x}" y2="${y}"/>`,
        );
      }
      const label =
        a.length <= 3 && a.every((x) => x >= 0 && x <= 9)
          ? path.join("")
          : path.at(-1);
      labels.push(
        `<g class="${cls}" transform="translate(${x},${y})"><rect x="-30" y="-18" width="60" height="36" rx="9"/><text y="6">${label || (label === 0 ? 0 : "∅")}</text></g>`,
      );
    }
    return `<svg class="order-tree" viewBox="0 0 480 ${gap * a.length + 48}" aria-label="Decision tree. Current prefix ${active || "empty"}">${lines.join("")}${labels.join("")}</svg>`;
  };
}

function scene(a, frames) {
  const compact = a.length > 3;
  const draw = !compact && tree(a, frames);
  const orders = frames
    .filter((f) => f.event === "leaf")
    .map((f) => f.prefix.join(" "));
  return (frame) => {
    const count = frame.leaves || 0;
    const path = frame.prefix || [];
    const remaining = a.length - path.length;
    return `<div class="order-title">${a.length}! = ${a.map((_, i) => a.length - i).join(" × ")} = ${orders.length} orders</div>
      ${compact ? `<p class="order-branch">Active branch · ∅ → ${path.join(" → ") || "choose a first item"}<br>${remaining} free · ${factorial(remaining)} orders below this prefix</p>` : draw(frame)}
      <small>${compact ? "Showing one branch at a time. Use three items to see the whole tree." : "Amber marks the current call. Green branches have been explored. ∅ is the empty prefix. Read down one branch to see the choices."}</small>
      <div class="orders">${
        orders
          .slice(Math.max(0, count - 6), count)
          .map((x) => `<span>${x}</span>`)
          .join("") || "Completed orders will appear here."
      }</div>`;
  };
}

export const permutations = {
  supplement: mountGrowth,
  title: "Permutations by backtracking",
  time: "O(n!)",
  space: "O(n)",
  goal: "Arrange n distinct items in every possible order. Follow each choice, the recursive call it creates and the undo step that makes the next choice possible.",
  values: [1, 2, 3],
  run: trace,
  scene,
  validate: distinct,
  hint: "Use 1–5 distinct integers from −99 to 99. Up to three show the entire tree.",
  question:
    "Three runners finish a race without ties. Which podiums are possible? A podium with 1 first and 2 second differs from one with those places reversed, even if the same people finish. Try predicting all six before pressing Play.",
  idea: "A permutation uses every item exactly once. Fill the podium from left to right. The prefix consists of places already decided. The suffix holds everyone still available. With three runners you have three choices for first place. Each choice leaves two for second and one for third. The multiplication rule gives 3 × 2 × 1 = 6. For n runners the product is n!, pronounced n factorial.",
  walkthrough:
    "Start with [1, 2, 3]. Fix 1, then 2, then 3. The recursive call for the empty suffix has one job, to report the finished order. Return to the caller and undo that last choice. There is no other candidate for third, so return again. Second place can now go to 3. Swap it into position 1, leaving 2 available for third. That produces [1, 3, 2]. Only after both are finished should the first runner change.",
  proof:
    "At depth d the first d slots are fixed and contain different items. Swap each available item into slot d in turn, recursively arrange the rest, then swap back. The two swaps restore exactly the array the caller received. Each branch has a different item in slot d, so their answers cannot overlap. Every valid order needs one of these items here. Together the branches are exhaustive. At depth n there is one completion, the empty continuation. This explains 0! = 1.",
  cost: "There are n! leaves. At depth d there are n!/(n − d)! calls. Across all levels the count is n! × (1 + 1/1! + 1/2! + … + 1/n!), less than 3n!. Each edge takes constant swap work. This gives Θ(n!) for traversal with constant work per leaf. The sample code prints n values per leaf, so its total output time is Θ(n · n!). Only n stack levels and one working array are live. Keeping every answer would take Θ(n · n!) storage.",
  challenge:
    "Try four items. How many orders begin with 2? Fixing the first place leaves 3! = 6. Now imagine two identical runners’ labels. Swapping equal labels would duplicate outputs. A general solution can skip values already tried at the current depth. This visualizer keeps labels distinct so each branch is visible.",
  unit: "basic actions for different tasks",
  compare(a) {
    const n = a.length,
      total = factorial(n);
    return [
      compare(
        "Calculate n!",
        "O(n)",
        n - 1,
        "Multiply the integers from 2 to n. This gives the count without constructing any order.",
      ),
      compare(
        "Visit each subset",
        "O(2ⁿ)",
        2 ** n,
        "Each item is either in or out. Changing order does not make another subset.",
      ),
      compare(
        "Visit each order",
        "O(n!)",
        total,
        "Count completed arrangements. A new item has n + 1 insertion positions in every old arrangement.",
      ),
      compare(
        "Print every order",
        "O(n · n!)",
        n * total,
        "Count individual values written. Faster recursion cannot remove the cost of the required output.",
      ),
    ];
  },
  practice: [
    [
      "Four different delivery stops can be visited in any order. How many routes begin at stop 2 and end at stop 4?",
      "Read n, then the required first and last stops. Print the number of legal orders.",
      "4\n2 4",
      "2",
      "The two endpoints are fixed. Fill the remaining slots with 1 and 3. The complete routes are 2 1 3 4 and 2 3 1 4. In general only (n − 2)! orders remain.",
    ],
    [
      "Three talks must be scheduled. Talk 1 must come before talk 3. How many schedules work?",
      "Read n and one required precedence pair. Print the number of valid schedules.",
      "3\n1 3",
      "3",
      "The legal schedules are 1 2 3, 1 3 2 and 2 1 3. During backtracking, skip a choice of 3 until 1 is fixed. This avoids exploring any completion of an invalid prefix.",
    ],
  ],
};
