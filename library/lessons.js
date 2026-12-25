import { essentials } from "./essentials/index.js";
const sorted = [2, 4, 7, 7, 11, 16, 23];
const mixed = [8, 3, 6, 1, 9, 4, 2];
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const subset = [2, 3, 5, 7];

export const lessons = {
  ...essentials,
  binary: {
    values: sorted,
    target: 16,
    sorted: true,
    question:
      "A leaderboard lists scores in ascending order. Does anyone have exactly 16 points?",
    idea: "Keep a half-open interval [left, right). The left index is included and the right index is excluded. Initially every index is possible. Probe the middle with floor((left + right) / 2).",
    proof:
      "At index 3 the score is 7. Sorted order guarantees that indices 0 through 3 are also too small. Set left to 4. The next middle is index 5, where 16 matches. Each rejection removes the middle itself, so even a one-element interval shrinks. When left equals right, no candidates remain.",
    cost: "Each comparison at least halves the remaining range. Seven items need at most three probes and a million need at most twenty. The iterative search stores only the bounds and midpoint. Sorting an unsorted input first would add work.",
    challenge:
      "Try 8 and watch the interval become empty. Then try 7. Either matching index is valid here. Use Lower bound when the first occurrence matters.",
  },
  "lower-bound": {
    values: sorted,
    target: 7,
    sorted: true,
    question:
      "Which is the first score that qualifies for a prize worth at least 7 points?",
    idea: "Keep every index before left below the threshold and every index at or beyond right at least the threshold. Start with right equal to the array length. It also serves as the answer when nobody qualifies.",
    proof:
      "The middle 7 qualifies, but another 7 might occur earlier. Set right to the middle, keeping it as a possible answer. When a value is too small, move left past it. When the bounds meet, every earlier value is too small and you have the first valid index.",
    cost: "The undecided interval halves on each probe. Only a fixed number of indices is needed.",
    challenge:
      "Try 8, then 30. Compare the first qualifying index with the insertion point that would preserve sorted order.",
  },
  linear: {
    values: mixed,
    target: 4,
    question: "Find the first 4 in a list in arrival order.",
    idea: "Inspect entries from left to right. Stop as soon as the current value equals the target. Keep the original order because the question asks for the first position.",
    proof:
      "When you reach index 5, all five earlier values have failed the test. The 4 here must be the earliest match. If you reach the end, you have ruled out every position.",
    cost: "A missing target needs n comparisons. A match at the beginning needs just one. One index is enough to track progress.",
    challenge: "Try 8, then 10. Compare how many cells you inspect.",
  },
  maximum: {
    values: mixed,
    question:
      "Which reading is largest if you can inspect each reading only once?",
    idea: "Start with the first reading as the best seen. At each new reading keep the larger of it and the previous best.",
    proof:
      "After 8, 3, 6 and 1 the best is still 8. The next value, 9, replaces it. Every value in a prefix is either its last item or part of the earlier prefix, so these two candidates cover all possibilities.",
    cost: "The algorithm needs n − 1 comparisons and one best index, independent of input order.",
    challenge:
      "Try only negative numbers. Initializing the maximum to zero would give the wrong answer.",
  },
  merge: {
    values: mixed,
    question: "How can two already sorted lists help you sort a larger one?",
    idea: "Treat single values as sorted runs. Merge neighboring runs into a buffer by taking the smaller front value, then copy the result back. Double the run width after every pass.",
    proof:
      "The smallest unconsumed element of a sorted run is always at its front. Comparing the two fronts therefore gives the next output. For [3, 8] and [1, 6], take 1, then 3, then 6, then 8. Taking the left value on ties preserves original order.",
    cost: "Each pass processes at most n elements. Doubling run width needs about log₂ n passes. The temporary merged run can occupy n slots.",
    challenge:
      "Try seven values. Watch the last unpaired run wait until it has a partner.",
  },
  inversions: {
    values: [3, 5, 1, 4],
    question:
      "Each runner starts in bib order. If the array is their finish order, how many pairs reversed places?",
    idea: "An inversion is a pair of indices i < j with a[i] > a[j]. Checking every pair costs quadratic time. Instead, merge neighboring sorted runs and count a whole group of pairs whenever the right front is smaller.",
    proof:
      "Merge [3, 5] with [1, 4]. Taking 1 beats both 3 and 5, so add two. Take 3 next. Now 4 beats only 5, so add one. All three inversions are accounted for. Each pair lies across two runs being merged at just one merge level, when the two elements first join the same run.",
    cost: "Add the number of remaining left elements in one operation. Each merge pass still takes linear time and the run width doubles each pass. The temporary array holds up to n values.",
    challenge:
      "Try 4 3 2 1. Every pair is inverted. Then try 4 4 4 4 and see why ties must come from the left first.",
  },
  selection: {
    values: mixed,
    question:
      "How would you fill the next sorted position if swaps were expensive?",
    idea: "Scan the unsorted suffix, remembering the index of its smallest value. Swap that item into the first unfilled slot. Repeat on the remaining suffix.",
    proof:
      "The first scan finds 1 at index 3. Swap it with 8. Every unplaced item is at least 1, so this position is final. Repeating the same reasoning fixes one position per pass.",
    cost: "The scans take (n − 1) + (n − 2) + … + 1 comparisons, even on sorted data. At most n − 1 real swaps are needed and all work happens in place.",
    challenge:
      "Try a sorted array. Count comparisons and compare with insertion sort.",
  },
  insertion: {
    values: mixed,
    question: "How do you keep a hand of cards sorted as new cards arrive?",
    idea: "Grow a sorted prefix. Move the next value left across larger neighbors until it reaches its place. Leave equal neighbors in their original order.",
    proof:
      "Insert 6 into [3, 8]. It crosses 8 and stops after 3. All values to its left are now at most 6 and those it crossed are larger. The prefix stays sorted after every insertion.",
    cost: "In reverse order each item crosses every earlier item, giving n(n − 1)/2 swaps. Already sorted data takes linear time. Swapping neighbors needs constant extra space.",
    challenge:
      "Compare [1, 2, 3, 4] with [4, 3, 2, 1]. Which input produces more swaps?",
  },
  trial: {
    values: numbers,
    batch: true,
    question: "Which numbers in a batch are prime?",
    idea: "For each value x greater than 1, try divisors starting at 2 while d × d ≤ x. A zero remainder proves that x is composite. The number 1 is a special case.",
    proof:
      "If x = a × b and both factors exceeded √x, their product would exceed x. A composite number must therefore reveal a divisor by √x. For 9, testing 3 is essential because 3 × 3 equals 9.",
    cost: "One check takes at most O(√x) trials. For n values each at most n, this gives O(n√n) total work. A streaming implementation keeps one candidate divisor and the current value. The display retains results for comparison.",
    challenge:
      "Try nine copies of 7 and then nine copies of 8. Notice the early exit on even values.",
  },
  divisors: {
    values: numbers,
    batch: true,
    question:
      "How many positive divisors does each number from 1 through n have?",
    idea: "For each x, try d from 1 through floor(√x). When x is divisible by d, count both d and x/d. Count just one when the pair is equal.",
    proof:
      "For 9 the pairs are (1, 9) and (3, 3). The distinct divisors are 1, 3 and 9. Every positive divisor belongs to exactly one pair, so this visits every pair once.",
    cost: "At most √n trials for each of n values gives O(n√n). The running counter uses constant workspace when answers are emitted one at a time.",
    challenge:
      "Compare 8 and 9. Why does a perfect square have an odd divisor count?",
  },
  triples: {
    values: [2, 4, 1, 6, 8],
    target: 15,
    question: "Can you pick three different positions whose values total 15?",
    idea: "Choose indices i < j < k. Fix the first two and walk the third forward, then advance the second and finally the first. Stop at a match.",
    proof:
      "Every set of three positions has exactly one increasing order. This prevents reusing an index or checking the same group in six orders. In this example 1 + 6 + 8 reaches 15.",
    cost: "There are n(n − 1)(n − 2)/6 possible triples. Each test uses three indices and a sum, so the worst case is cubic with constant extra space.",
    challenge:
      "Try a target of 99 to force a complete search. Then try [5, 5, 5] with target 15.",
  },
  subsets: {
    values: subset,
    target: 10,
    question: "Can you spend exactly 10 using each price at most once?",
    idea: "For every item, branch into skipping it or taking it. Carry the sum into each child. Each animation step shows one complete set of choices, starting with the empty set.",
    proof:
      "Every subset makes one yes-or-no decision per position, so each appears exactly once. Stop as soon as one path reaches the target at a leaf. Taking 3 and 7 works here.",
    cost: "There are 2ⁿ leaves and at most 2ⁿ⁺¹ − 1 calls. Updating the running sum takes constant work per call. Only n decisions are pending along a path. Playback history is excluded.",
    challenge:
      "Try 18. How many subsets must you inspect before you can rule it out?",
  },
  count: {
    values: subset,
    target: 10,
    question: "How many different selections of items total exactly 10?",
    idea: "Branch on skipping or taking each item. At a leaf, contribute 1 for a matching sum and 0 otherwise. Continue after each match to count all solutions.",
    proof:
      "Selections using an item and selections skipping it are disjoint, so add their counts. Both 3 + 7 and 2 + 3 + 5 work. Equal values at different indices still represent separate choices.",
    cost: "Every one of the 2ⁿ subsets is checked. The running sum and count need constant work per call, and the recursion stack grows to depth n.",
    challenge:
      "Try [1, 1, 2] with target 2. Then add a zero and predict how the number of choices changes.",
  },
};
