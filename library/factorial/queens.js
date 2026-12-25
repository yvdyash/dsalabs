import { compare } from "../essentials/trace.js";
import { factorial } from "./search.js";

function run([n]) {
  const frames = [],
    queens = [];
  const all = (1 << n) - 1;
  let count = 0,
    calls = 0,
    first;
  function record(text, safe = 0) {
    frames.push({
      text,
      safe,
      queens: [...queens],
      rows: [],
      stats: { Placed: queens.length, Calls: calls, Solutions: count },
    });
  }
  function search(cols, left, right) {
    calls++;
    if (queens.length === n) {
      count++;
      first ??= [...queens];
      record(
        `Solution ${count}. Each row and column has one queen and no diagonal is shared. Return to try the next choice.`,
      );
      frames.at(-1).event = "leaf";
      return;
    }
    let free = all & ~(cols | left | right);
    const row = queens.length;
    record(
      free
        ? `Row ${row}. Green squares are safe. Choose the leftmost remaining one first.`
        : `Row ${row} has no legal square. Stop here. No later queen could repair an attack on this row.`,
      free,
    );
    while (free) {
      const bit = free & -free;
      const column = Math.log2(bit);
      free ^= bit;
      queens.push(column);
      record(
        `Place a queen at row ${row}, column ${column}. Carry occupied columns straight down and shift diagonal attacks one column each way.`,
      );
      search(cols | bit, ((left | bit) << 1) & all, (right | bit) >> 1);
      queens.pop();
      record(
        `Remove the queen from row ${row}, column ${column}. ${free ? "Green squares are the untried choices." : "This row has no untried options. Return one level."}`,
        free,
      );
    }
  }
  search(0, 0, 0);
  if (first) queens.push(...first);
  record(
    `Found ${count} solution${count === 1 ? "" : "s"} after ${calls} calls. ${first ? "The first solution is shown." : "All branches ended early."}`,
  );
  frames.at(-1).answer = count;
  return frames;
}
function scene([n]) {
  return ({ queens = [], safe }) =>
    `<div class="queen-board" style="--side:${n}" aria-label="Queen columns ${queens.join(", ")}">${Array.from(
      { length: n * n },
      (_, i) => {
        const r = Math.floor(i / n),
          c = i % n;
        const piece = queens[r] === c;
        const legal = r === queens.length && safe & (1 << c);
        const attacked = queens.some(
          (q, j) => q === c || Math.abs(q - c) === Math.abs(j - r),
        );
        return `<span class="${(r + c) % 2 ? "dark" : ""} ${legal ? "legal" : ""}">${piece ? "♛" : legal ? "•" : r === queens.length && attacked ? "×" : ""}</span>`;
      },
    ).join(
      "",
    )}</div><small>Rows count down and columns count across from zero. × marks a column or diagonal attack on the next row.</small>`;
}
export const queens = {
  title: "N-Queens · pruning a factorial search",
  goal: "Count placements of n queens on an n × n board so that no two attack each other.",
  values: [4],
  firstLabel: "Board size n",
  time: "O(n!)",
  space: "O(n)",
  run,
  scene,
  hint: "Enter one board size from 1 to 6.",
  format:
    "Enter one integer n from 1 to 6. Print the number of legal placements.",
  stdin: (a) => a[0] + "\n",
  validate: (a) =>
    a.length !== 1 || a[0] < 1 || a[0] > 6
      ? "Choose a single board size from 1 to 6."
      : "",
  question:
    "Each queen can attack along a row, column or diagonal. Four queens on a four-by-four board look manageable, but testing every group of four squares wastes work. Which choices can we rule out before the board is full?",
  idea: "We need n queens on n rows. Since no row can hold two, each row must hold exactly one. Process rows in order and never reuse a column. Every candidate is now a permutation of column numbers. Check diagonal conflicts as you go. Abandoning a partial arrangement as soon as it cannot possibly work is called pruning.",
  walkthrough:
    "Try column 0 on row 0. On the second row, column 0 is occupied and column 1 lies on a diagonal. Placing at column 2 leaves the next row with no safe square. Undo it and try column 3. Eventually the whole first branch fails. Starting instead in column 1 leads to [1, 3, 0, 2], the first complete solution.",
  proof:
    "Two queens share a diagonal when the difference between their rows equals the absolute horizontal distance. Once a conflict exists, adding queens cannot remove it. Rejecting such a prefix is safe. Every legal board has one unique sequence of columns and its next queen always lies on a safe square. Trying all safe choices therefore counts every solution once.",
  cost: "The unpruned column search has n! leaves. The actual tree is smaller. Our implementation uses one bit per column. Occupied columns stay fixed, diagonal attacks shift by one for the next row, and free & −free isolates one available column. With masks fitting one machine word this takes constant work per branch, giving an O(n!) upper bound and O(n) stack space. Displaying a board is extra visualization work.",
  challenge:
    "Try n = 2, 3 and 4. A search with zero valid solutions can still visit many states. For n = 4, reflect [1, 3, 0, 2] across the vertical center. Does the second solution match?",
  unit: "recursive calls including the root",
  compare(a) {
    const n = a[0];
    let full = 1;
    for (let d = 1; d <= n; d++) full += factorial(n) / factorial(n - d);
    return [
      compare(
        "Distinct columns only",
        "O(n!)",
        full,
        "Test diagonals only after all queens are placed.",
      ),
      compare(
        "Reject attacked squares",
        "O(n!) upper bound",
        run(a).at(-1).stats.Calls,
        "Skip every subtree that would contain an attacking pair.",
      ),
    ];
  },
  practice: [
    [
      "Place four radio towers on a four-by-four grid. No two may share a row, column or diagonal. How many layouts work?",
      "Read the side length. Print the number of layouts.",
      "4",
      "2",
      "Read tower columns from top to bottom. The valid layouts are 1 3 0 2 and 2 0 3 1. Each is the reflection of the other.",
    ],
    [
      "Place three rooks on a three-by-three board so no two share a row or column. The center is blocked. How many layouts remain?",
      "Read n followed by the blocked zero-based square.",
      "3\n1 1",
      "4",
      "Ignore diagonal attacks. There are six column permutations. Two place the middle rook at the center, leaving four legal arrangements.",
    ],
  ],
};
