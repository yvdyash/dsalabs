const groups = [
  {
    title: "Describe the problem",
    terms: [
      [
        "Subproblem",
        "A smaller question whose answer helps solve the original problem. Finding the ways to reach stair 3 helps you count the ways to reach stair 4.",
      ],
      [
        "State",
        "The information that identifies a subproblem and determines its answer. A stair number <code>i</code> is enough for <code>ways(i)</code>. A grid cell needs a row and a column.",
      ],
      [
        "Base case",
        "A state you can answer directly. There is one way to reach stair 0 because you start there. The empty sequence of jumps counts as that one way.",
      ],
      [
        "Transition",
        "The rule for using answers from other states. In Climbing Stairs, group routes by their last jump and add the counts for the two possible starting stairs.",
      ],
      [
        "Recurrence",
        "The equation that writes a transition in terms of state values. For <code>i ≥ 2</code>, Climbing Stairs uses <code>ways(i) = ways(i − 1) + ways(i − 2)</code>.",
      ],
      [
        "Dependency order",
        "An order that makes every state available before a calculation reads it. Stair <code>i</code> reads smaller indices, so increasing index order works.",
      ],
    ],
  },
  {
    title: "Choose how to compute",
    terms: [
      [
        "Plain recursion",
        "Write a function for one state. It answers base cases directly and calls itself for dependencies. Every call does its own work, so repeated states are evaluated again.",
      ],
      [
        "Memoization",
        "Save a computed state value in a cache. The recursive function checks that cache and returns a saved answer on later calls for the same state.",
      ],
      [
        "Top-down",
        "Start from the state you want and follow its dependencies toward the base cases. Top-down DP uses memoization as the recursive calls resolve those states.",
      ],
      [
        "Tabulation",
        "Store base-case answers, then fill the remaining values in dependency order. The table can be a list, a grid, or a smaller set of slots when older answers are safe to discard.",
      ],
      [
        "Bottom-up",
        "Start from states you can solve directly and work toward the requested answer, usually with tabulation. The dependency order determines which way the indices run.",
      ],
    ],
  },
  {
    title: "Recognize reusable work",
    terms: [
      [
        "Overlapping subproblems",
        "Different paths reach the same state. Both <code>F(4)</code> directly and its <code>F(3)</code> branch ask for <code>F(2)</code>. Saving that result avoids computing its children again.",
      ],
      [
        "Cache hit",
        "A call finds a saved answer for its state. Give the cache a separate way to represent an unseen state because zero can be a valid answer.",
      ],
      [
        "Optimal substructure",
        "In an optimization problem, the best answer can be built using best answers to smaller states. In Frog 1, the cheapest route through a fixed last jump uses the cheapest route to that jump’s starting stone.",
      ],
    ],
  },
];

export const dpGlossary = `
  <section class="dp-glossary" aria-labelledby="dp-glossary-title">
    <h2 id="dp-glossary-title">Dynamic programming glossary</h2>
    <p>Use these terms to describe what one answer represents, where it comes from, and how to compute it.</p>
    ${groups
      .map(
        ({ title, terms }) => `
      <div class="dp-glossary-group">
        <h3>${title}</h3>
        <dl>${terms.map(([term, detail]) => `<div><dt>${term}</dt><dd>${detail}</dd></div>`).join("")}</dl>
      </div>`,
      )
      .join("")}
  </section>`;
