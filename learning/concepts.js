// Plain-language definitions stay available without leaving the current example.
export const concepts = {
  rooted: [
    "Rooted tree",
    "A tree is connected and has no cycles. Choose one vertex as the root. Each other vertex has one parent on its route to the root. Following children downward from a vertex gives its subtree, including the vertex itself.",
    "Explore the guide",
    "#trees",
  ],
  height: [
    "Depth and height",
    "Depth counts edges up to the root. Height counts the longest downward route to a leaf. In a chain 1 → 2 → 3 rooted at 1, vertex 3 has depth 2 and height 0.",
  ],
  monotonic: [
    "Monotonic order",
    "A sequence is monotonic when it moves in only one direction. The values 8, 5, 5, 2 never increase. For strictly decreasing order, ties must also go. Store positions so you can recover each value and its distance from the current item.",
  ],
  area: [
    "Width and area",
    "Bars 2 through 4 occupy three slots because both ends count. At height 5, their rectangle has area 3 × 5 = 15. If one bar is only 2 tall, the entire rectangle must fit below 2.",
  ],
  index: [
    "Array index",
    "An array stores values in numbered slots. With zero-based numbering, [8, 3, 6] has indices 0, 1 and 2. The value a[1] is 3. For n items the last valid index is n − 1.",
    "Arrays guide",
    "#arrays",
  ],
  scan: [
    "One pass",
    "A scan visits each position in turn. After reading 8, 3, 6, the largest value seen so far is still 8. A single variable can remember this even if you forget the earlier values.",
    "Try linear search",
    "#algorithms/linear",
  ],
  order: [
    "Sorted order",
    "Ascending means every value is at least the one before it. In [2, 4, 4, 9], a middle 4 tells you everything to its left is at most 4. A comparison can eliminate a whole group.",
    "Searching and sorting guide",
    "#searching",
  ],
  interval: [
    "Range boundaries",
    "In [2, 5) include index 2 and stop before 5. The indices are 2, 3, 4. The length is 5 − 2. In [2, 5] include both ends, giving four items. An empty [i, i) has length zero.",
  ],
  prefix: [
    "Prefix and suffix",
    "Split [8, 3, 6, 1] after 3. The part from the beginning, [8, 3], is a prefix. The part ending at the last element, [6, 1], is a suffix. Either part may be empty.",
  ],
  contiguous: [
    "Subarray",
    "A subarray is a consecutive stretch. In [5, −2, 4], taking 5 and 4 together requires including −2. A subsequence can skip the middle value while keeping the order.",
    "Arrays guide",
    "#arrays",
  ],
  pointer: [
    "Two pointers",
    "A pointer here is a variable holding a position. If left = 1, reading a[left] looks in the second slot. Moving left to 2 changes which slot you inspect. It does not move any values.",
    "See two pointers merge lists",
    "#algorithms/merge-lists",
  ],
  map: [
    "Hash table",
    "A dictionary stores a value under a key. After storing price 7 → index 2, looking up 7 returns 2. Keys need not be consecutive. Lookup usually takes constant time, though collisions can slow it down.",
  ],
  swap: [
    "Swap in place",
    "To exchange 8 and 3, save 8 temporarily, put 3 in the first slot and restore 8 into the second. If you overwrite 8 before saving it, both slots end up holding 3. In place means using the original storage.",
  ],
  binary: [
    "Binary search",
    "Split ordered possibilities in half. When the middle value is too small, the entire earlier half is also too small. Repeat on what remains. A range of 16 candidates shrinks to at most 8, then 4, 2 and 1.",
    "Trace binary search",
    "#algorithms/binary",
  ],
  decision: [
    "Monotone test",
    "Suppose a truck of capacity 6 can meet a deadline. A truck of capacity 7 can copy its schedule. Ordered by capacity, the answers look like no, no, yes, yes. You can search for the first yes.",
    "Trace upper bound",
    "#algorithms/upper-bound",
  ],
  loop: [
    "Nested loops",
    "If a loop visits 4 positions and starts a full 4-position scan each time, the inner operation runs 16 times. If it only scans later positions, the count is 3 + 2 + 1 + 0 = 6.",
    "Compare input sizes",
    "#complexity",
  ],
  bit: [
    "Bits and XOR",
    "A binary digit is 0 or 1. From right to left the places are worth 1, 2, 4, 8 and so on. Read 101 as 4 + 0 + 1 = 5. XOR compares corresponding digits, producing 1 only where they differ. For example 101 XOR 011 = 110, or 6. Repeating the same toggle twice restores the starting value.",
  ],
  factor: [
    "Factors and remainders",
    "A factor divides a number exactly. Dividing 14 by 3 gives four full groups with 2 left over, written 14 % 3 = 2. In contrast, 14 % 7 = 0, so 7 is a factor.",
  ],
  root: [
    "Square root",
    "The square root of 36 is 6 because 6 × 6 = 36. If two positive whole numbers both exceed 6, their product exceeds 36. That is why a factor search only needs to try the smaller partner.",
  ],
  function: [
    "Function call",
    "A function is a named set of instructions. Calling double(3) starts those instructions with input 3. If it returns 6, the caller can use 6 in place of double(3). A call can pause while another call finishes.",
  ],
  recurse: [
    "Recursion",
    "A function can call itself on a smaller question. For example, to compute 3! (3 × 2 × 1), ask for 2! (2 × 1) before multiplying by 3. A base case gives an answer without another call. Each step must get closer to one.",
    "Trace a chain of calls",
    "#dp/factorial",
  ],
  stack: [
    "Stack",
    "A stack returns the most recent unfinished item first. If a visit to 1 pauses to explore 2, which pauses to explore 4, finishing 4 resumes 2 before 1. The call stack does this for function calls.",
  ],
  subset: [
    "Subset",
    "A subset chooses which positions to include. For [2, 3], the choices are nothing, 2, 3, or both. Reversing the order does not produce a new subset. Each extra position doubles the count.",
    "Explore subsets",
    "#algorithms/subsets",
  ],
  orders: [
    "Permutations and n!",
    "A permutation puts all the items in an order. For three distinct items there are 3 choices for first place, 2 for the next place and 1 for the last. Multiply to get 3! = 6. The exclamation mark means factorial.",
    "Calculate a factorial",
    "#dp/factorial",
  ],
  backtrack: [
    "Backtracking",
    "Try one choice, explore what it allows, then undo its effect before trying the next choice. In a race, after listing every podium starting with runner 1, release runner 1 for the other places.",
    "See the decision tree",
    "#algorithms/permutations",
  ],
  dp: [
    "DP state",
    "A state names a smaller question whose answer you can reuse. In a stair count, ways(3) always asks how many routes reach stair 3. Calling it twice need not mean solving it twice.",
    "Read the DP guide",
    "#dp",
  ],
  min: [
    "Minimum cost",
    "When choosing a final jump, compare the entire trips. Reaching a stone for 9 and jumping for 1 costs 10. Reaching another for 2 and jumping for 4 costs only 6. The cheapest last jump can lose overall.",
  ],
  graph: [
    "Vertices and edges",
    "A vertex is a place or state. An edge is one allowed move. In 1 → 2 → 3 the trip takes two edges, or hops. A directed edge permits travel only along its arrow.",
    "Learn to read a graph",
    "#graphs",
  ],
  queue: [
    "Queue",
    "A queue serves the earliest arrival first. Append 2, then 3. Removing the front returns 2, leaving 3. This is called first in, first out or FIFO.",
  ],
  bfs: [
    "Breadth-first search",
    "BFS visits a start vertex, then its neighbors, then those two hops away. It minimizes the number of edges when every move counts equally.",
    "Trace BFS",
    "#graphs/visualizer/example/bfs",
  ],
  indegree: [
    "Indegree",
    "Count the arrows entering a vertex. If 1 → 3 and 2 → 3 represent tasks, task 3 has two prerequisites. Its remaining indegree drops from two to one when the first prerequisite finishes.",
  ],
  weight: [
    "Weights and relaxation",
    "An edge weight is its cost. If the best cost to 2 is 8, but getting to 3 costs 2 and the edge from 3 to 2 costs 1, update the cost of 2 to 3. This improvement is called relaxing an edge.",
  ],
  heap: [
    "Priority queue",
    "A minimum priority queue serves the item with the smallest key first. In a shortest path problem the key is the tentative cost. A binary heap maintains this order with logarithmic insertion and removal.",
  ],
  deque: [
    "Deque",
    "A double-ended queue lets you add or remove at either end. From [2, 3], adding 4 at the front gives [4, 2, 3]. Adding it at the back gives [2, 3, 4].",
  ],
  union: [
    "Disjoint sets",
    "Give each connected group a representative. Find tells which group a vertex belongs to. Union combines two groups. If two endpoints already have the same representative, another link between them would close a cycle.",
    "Explore connected components",
    "#graphs/visualizer/example/components",
  ],
  matrix: [
    "Distance table",
    "A matrix is a table with rows and columns. In d[2][5] the row is the start, 2, and the column is the destination, 5. An infinity symbol means no route has been found yet.",
  ],
  cost: [
    "Time and extra space",
    "Let n count input items. O(n) work grows roughly with n. O(1) extra space means a fixed number of working slots, even as the input grows. A visualizer stores additional snapshots so that you can rewind.",
    "Try the complexity simulator",
    "#complexity",
  ],
};
