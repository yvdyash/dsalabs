import { treeNames } from "../trees/model.js";
import { essentials } from "./essentials/index.js";
import { catalog as graphs } from "../algorithms/index.js";
import { lessons } from "../dp/lessons.js";

function entry(id, title, time, space, goal, href = "#algorithms/" + id) {
  return { id, title, time, space, goal, href };
}

const graphCosts = {
  dfs: ["O(V + E)", "O(V)", "Follow one branch at a time and backtrack."],
  bfs: ["O(V + E)", "O(V)", "Find the fewest edges in an unweighted graph."],
  components: [
    "O(V + E)",
    "O(V)",
    "Group vertices that can reach each other in an undirected graph.",
  ],
  kahn: ["O(V + E)", "O(V)", "Order tasks so prerequisites come first."],
  bipartite: [
    "O(V + E)",
    "O(V)",
    "Split vertices into two teams with no internal edges.",
  ],
  zeroone: [
    "O(V + E)",
    "O(V + E)",
    "Find shortest paths with edge weights 0 and 1 using a deque.",
  ],
  dijkstra: [
    "O((V + E) log V)",
    "O(V + E)",
    "Find shortest paths with nonnegative costs using a binary heap on a simple graph.",
  ],
  kruskal: [
    "O(E log E + V)",
    "O(V + E)",
    "Build a minimum spanning forest by sorting edges and joining components.",
  ],
  floyd: [
    "O(n³)",
    "O(n²)",
    "Find all-pairs shortest paths. Here n counts vertices and space includes the distance table.",
  ],
};

export const entries = [
  ...Object.entries(essentials).map(([id, item]) =>
    entry(id, item.title, item.time, item.space, item.goal),
  ),
  entry(
    "modular",
    "Modular inverse",
    "O(log m)",
    "O(1)",
    "Use extended Euclid when the number and m share no factor above 1. For prime m, Fermat’s theorem also works under that condition.",
    "#math/modular",
  ),
  entry(
    "games",
    "Subtraction game",
    "O(nk)",
    "O(n)",
    "Classify n pile sizes with k possible moves using winning and losing states.",
    "#math/games",
  ),
  entry(
    "binary",
    "Binary search",
    "O(log n)",
    "O(1)",
    "Find a target in a sorted array by halving the search interval.",
  ),
  entry(
    "lower-bound",
    "Lower bound",
    "O(log n)",
    "O(1)",
    "Find the first value at least as large as a threshold, even with duplicates.",
  ),
  entry(
    "linear",
    "Linear search",
    "O(n)",
    "O(1)",
    "Find the first match in an unsorted sequence.",
  ),
  entry(
    "maximum",
    "Running maximum",
    "O(n)",
    "O(1)",
    "Track the largest value seen so far in one pass.",
  ),
  ...Object.entries(lessons).map(([id, lesson]) =>
    entry(
      id,
      lesson.title + " · tabulation",
      "O(n)",
      "O(n)",
      lesson.summary,
      "#dp/" + id + "?approach=table",
    ),
  ),
  entry(
    "merge",
    "Merge sort",
    "O(n log n)",
    "O(n)",
    "Build a sorted array by merging pairs of sorted runs.",
  ),
  entry(
    "inversions",
    "Count inversions",
    "O(n log n)",
    "O(n)",
    "Count out-of-order pairs while merging sorted runs.",
  ),
  entry(
    "trial",
    "Batch primality testing",
    "O(n√n)",
    "O(1)",
    "Test n numbers up to n for primality by trial division, reporting results as you go.",
  ),
  entry(
    "divisors",
    "Divisor counts by factor pairs",
    "O(n√n)",
    "O(1)",
    "Count divisors separately for each integer from 1 to n.",
  ),
  entry(
    "selection",
    "Selection sort",
    "O(n²)",
    "O(1)",
    "Choose the smallest remaining element for each position.",
  ),
  entry(
    "insertion",
    "Insertion sort",
    "O(n²)",
    "O(1)",
    "Insert each new value into a sorted prefix.",
  ),
  entry(
    "triples",
    "Three-sum by enumeration",
    "O(n³)",
    "O(1)",
    "Check triples of distinct indices for a target sum.",
  ),
  entry(
    "subsets",
    "Subset sum by recursion",
    "O(2ⁿ)",
    "O(n)",
    "Explore take and skip decisions while carrying the running sum.",
  ),
  entry(
    "count",
    "Count subsets by sum",
    "O(2ⁿ)",
    "O(n)",
    "Count index subsets whose values add up to a target.",
  ),
  ...Object.entries(treeNames).map(([id, title]) =>
    entry(
      id,
      title,
      "O(n)",
      "O(n)",
      {
        preorder: "Process parents before descendants.",
        postorder: "Finish child branches before the parent.",
        levelorder: "Visit a tree in waves with a queue.",
        depths: "Find the parent and distance from a chosen root.",
        subtrees: "Count every rooted subtree using tree DP.",
        diameter: "Join two downward paths to find the longest route.",
      }[id],
      "#trees/visualizer/" + id,
    ),
  ),
  ...Object.entries(graphCosts).map(([id, [time, space, goal]]) =>
    entry(
      id,
      graphs[id][0],
      time,
      space,
      goal,
      "#graphs/visualizer/example/" + id,
    ),
  ),
];

export function examplesFor(time) {
  return entries.filter(
    (entry) =>
      entry.time === time ||
      (time === "O(n!)" && entry.id === "next-permutation") ||
      (time === "O(n)" && ["O(n) average", "O(n + m)"].includes(entry.time)),
  );
}
