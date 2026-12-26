// Ordered groups double as a suggested path. A lesson can belong to several topics.
export const topics = {
  arrays: {
    label: "Arrays",
    intro:
      "An array stores values at numbered positions. Start by scanning from left to right. Then ask what information you can keep so the next step needs less work.",
    groups: [
      [
        "Scan once",
        "Which facts about the earlier values will still matter at the next index?",
        ["linear", "maximum", "majority", "missing-number"],
      ],
      [
        "Find a partner",
        "Compare looking up a missing value with eliminating impossible pairs in sorted order.",
        ["two-sum", "sorted-two-sum", "triples"],
      ],
      [
        "Work with consecutive values",
        "A subarray cannot skip positions. Choose a method based on whether its endpoints, length or cost are fixed.",
        ["prefix-sum", "fixed-window", "variable-window", "kadane"],
      ],
      [
        "Monotonic stacks and deques",
        "Start with the next higher value. Then find a barrier to the left, keep a moving maximum and measure a rectangle.",
        ["next-greater", "stock-span", "window-maximum", "histogram"],
      ],
      [
        "Rearrange in place",
        "Keep track of the part already finished and the part that remains unread.",
        ["remove-duplicates", "sort-colors", "rotate"],
      ],
      [
        "Combine ordered lists",
        "Begin with two sorted inputs, then see how sorting creates those inputs.",
        ["merge-lists", "merge", "inversions"],
      ],
    ],
  },
  searching: {
    label: "Searching and sorting",
    intro:
      "Order lets you rule out many choices with a single comparison. Learn when to build that order, how to exploit it and when a simple scan is enough.",
    groups: [
      [
        "Find a boundary",
        "Find one match, the first match, the position after the last match or the first feasible answer.",
        ["linear", "binary", "lower-bound", "upper-bound", "binary-answer"],
      ],
      [
        "Search for a pair",
        "The same target sum calls for different techniques depending on the input order.",
        ["two-sum", "sorted-two-sum"],
      ],
      [
        "Walk through sorted arrangements",
        "Move from one ordering to its immediate successor.",
        ["next-permutation", "permutations"],
      ],
      [
        "Build sorted order",
        "Compare selecting one minimum, growing a sorted prefix and partitioning a small set of categories.",
        ["selection", "insertion", "sort-colors"],
      ],
      [
        "Merge and count",
        "Follow two front pointers and discover how a single comparison can count many inverted pairs.",
        ["merge-lists", "merge", "inversions"],
      ],
    ],
  },
  recursion: {
    label: "Recursion and enumeration",
    intro:
      "Break a problem into smaller choices. Look at how many branches each choice creates, then ask whether different branches ever solve the same problem.",
    groups: [
      [
        "Explore the possibilities",
        "Start with three distinct indices. Then let every position decide independently whether to participate.",
        ["triples", "subsets", "count"],
      ],
      [
        "Factorial search and backtracking",
        "Start with all possible orders, then constrain the choices or minimize their cost. Compare n! orders with computing a single number.",
        [
          "permutations",
          "next-permutation",
          "assignment",
          "n-queens",
          "tsp",
          "factorial",
        ],
      ],
      [
        "From calls to saved results",
        "Compare a single chain with a branching tree. Choose Recursion to start and switch approaches on the same input.",
        ["factorial", "fibonacci", "stairs", "frog-1"],
      ],
    ],
  },
  dp: {
    label: "Dynamic Programming",
    groups: [
      [
        "States and transitions",
        "Look for a result you can reuse at the next step.",
        ["factorial", "fibonacci", "stairs", "frog-1"],
      ],
      [
        "DP in disguise",
        "A best ending sum needs just one previous state. In a game, a winning state depends on which losing states you can reach.",
        ["kadane", "games", "tsp"],
      ],
      [
        "Tree DP",
        "Combine one result per child after every branch has returned.",
        ["subtrees", "diameter"],
      ],
    ],
  },
  trees: {
    label: "Trees",
    groups: [
      [
        "Traversal orders",
        "Compare when each vertex appears.",
        ["preorder", "postorder", "levelorder"],
      ],
      [
        "Rooted trees",
        "Follow a parent link or combine children.",
        ["depths", "subtrees", "diameter"],
      ],
    ],
  },
  graphs: {
    label: "Graphs",
    groups: [
      [
        "Traversal and structure",
        "Choose a ready-to-run graph and examine the order in which its vertices are visited.",
        ["dfs", "bfs", "components", "bipartite", "kahn"],
      ],
      [
        "Distances and networks",
        "Compare edge costs, path costs and the cost of connecting a whole network.",
        ["zeroone", "dijkstra", "floyd", "kruskal", "tsp"],
      ],
      [
        "When the graph is a tree",
        "Use unique paths to assign parents and process each branch.",
        ["depths", "preorder", "postorder", "levelorder"],
      ],
    ],
  },
  math: {
    label: "Math Concepts",
    groups: [
      [
        "Number theory and bits",
        "Use factors, cancellation and remainders to avoid unnecessary work.",
        ["trial", "divisors", "missing-number", "modular"],
      ],
      ["Games", "Work backward from positions with no legal move.", ["games"]],
    ],
  },
};

export const guides = Object.keys(topics).filter((key) => topics[key].intro);
export function memberships(id) {
  return Object.keys(topics).filter((key) =>
    topics[key].groups.some(([, , ids]) => ids.includes(id)),
  );
}
