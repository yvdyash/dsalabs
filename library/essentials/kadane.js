import { compare, recorder, row } from "./trace.js";

function run(a) {
  const { step, finish } = recorder();
  let start = 0,
    lo = 0,
    hi = 0;
  let sum = a[0],
    best = sum;
  const history = [];
  const rows = (i) => [
    row("Ending here", a, { i }, [start, i]),
    row("Best so far", a, {}, [], [lo, hi]),
    row("Best sum ending at each index", history),
  ];
  const totals = () => ({
    "Current sum": sum,
    Record: best,
    "Best indices": lo + "–" + hi,
  });
  for (let i = 0; i < a.length; i++) {
    if (i) {
      const extend = sum + a[i];
      step(
        `To finish at ${i}, either start with ${a[i]} or extend the previous run for ${sum} + (${a[i]}) = ${extend}. Which is larger?`,
        [
          row("Previous run and next value", a, { i }, [start, i - 1]),
          row("Best so far", a, {}, [], [lo, hi]),
        ],
        totals(),
      );
      if (sum < 0) start = i;
      sum = Math.max(a[i], extend);
    }
    const improved = sum > best;
    if (improved) {
      lo = start;
      hi = i;
      best = sum;
    }
    history.push(sum);
    const decision = !i
      ? "Start with the first value. The run must be nonempty."
      : start === i
        ? "Restart. Carrying a negative sum would make this value smaller."
        : "Extend. The previous sum helps or breaks even.";
    step(
      decision +
        (improved
          ? " This sets a new record."
          : i
            ? " Keep the earlier record."
            : ""),
      rows(i),
      totals(),
    );
  }
  return finish(
    best,
    `The best nonempty run is [${a.slice(lo, hi + 1).join(", ")}]. Its sum is ${best}. The winning run need not reach the last index.`,
    [row("Winning run", a, {}, [], [lo, hi]), row("Ending sums", history)],
    totals(),
  );
}

export const kadane = {
  title: "Maximum subarray sum · Kadane’s algorithm",
  time: "O(n)",
  space: "O(1)",
  goal: "Find the largest sum of a nonempty contiguous part of an array.",
  values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
  run,
  question:
    "A shop records profit or loss each day. You must report one unbroken period of at least one day. Which period earns the most? You can choose its endpoints, but you must include every loss between them.",
  idea: "Trying every start and end repeats almost the same additions. Change the question. If today must be the last day, what is the best total I can achieve? A period ending today is either today alone or a period ending yesterday followed by today. Of yesterday’s possibilities, only the largest sum can help. Call that number ending. Update ending = max(x, ending + x), then best = max(best, ending).",
  proof:
    "Suppose two periods ending yesterday earned 5 and 2. Adding exactly the same future days preserves the three-point gap. We can discard the smaller one forever. A negative ending sum is even worse than starting fresh, so discarding it cannot hurt. Every possible answer ends somewhere. Taking the largest ending sum over all positions therefore considers the true optimum.",
  walkthrough:
    "Just before the 4, the best ending sum is −2. Extending earns 2, so restart at 4. The next loss of 1 leaves 3. Keep going because 3 is still useful. Adding 2 and 1 reaches 6. The later loss takes the running total down to 1, but the record stays 6. The two highlighted strips answer different questions.",
  cost: "The scan stores two sums and a few endpoints. The history row shows how a full DP table would look. In code, yesterday’s entry is the only one needed. Initialize both sums with the first value. Starting the record at zero incorrectly allows an empty period.",
  challenge:
    "Try −8 −3 −6. Which single day wins? Then try 5 −1 5. Explain why restarting after every negative element loses the answer.",
  compare(a) {
    let cubic = 0,
      quadratic = 0,
      linear = 0;
    for (let i = 0; i < a.length; i++) {
      for (let j = i; j < a.length; j++) {
        for (let k = i; k <= j; k++) cubic++;
        quadratic++;
      }
      if (i) linear++;
    }
    return [
      compare(
        "Recompute every interval",
        "O(n³)",
        cubic,
        "Start at zero and add every element between each pair of endpoints.",
      ),
      compare(
        "Reuse each starting sum",
        "O(n²)",
        quadratic,
        "Fix the start. Moving the end right needs just one more addition.",
      ),
      compare(
        "Kadane",
        "O(n)",
        linear,
        "Initialize from the first value. Compute just one possible extension at each later index.",
      ),
    ];
  },
  unit: "sum additions",
  practice: [
    [
      "A cyclist must ride at least one consecutive road segment. Each segment either charges or drains the battery. Find the greatest net charge possible.",
      "Each integer is a signed charge change. Print the best net gain.",
      "-5 4 -1 3 -7",
      "6",
      "Starting after the first drain gives 4. Paying the small cost of 1 lets you reach the next charger with a positive balance. The final drain erases that advantage. The best consecutive block is 4, −1, 3.",
    ],
    [
      "A reviewer must publish one uninterrupted excerpt. Every sentence has a negative score. What is the highest score any valid excerpt can receive?",
      "Read sentence scores in order. Print the maximum total.",
      "-8 -2 -6",
      "-2",
      "Joining two negative scores only lowers the total. The second sentence alone wins. This is why zero is an invalid initial record.",
    ],
  ],
};

// Alternative traces reveal exactly which repeated addition each optimization removes.
function enumerate(a, reuse) {
  const { step, finish } = recorder();
  let best = -Infinity,
    saved = [],
    additions = 0;
  for (let l = 0; l < a.length; l++) {
    let sum = 0;
    for (let r = l; r < a.length; r++) {
      if (!reuse) sum = 0;
      for (let i = reuse ? r : l; i <= r; i++) {
        sum += a[i];
        additions++;
        if (i === r && sum > best) {
          best = sum;
          saved = [l, r];
        }
        const how =
          i !== l
            ? reuse
              ? "Reuse the previous sum."
              : "Continue adding."
            : "Start at zero.";
        step(
          `${how} Add ${a[i]} for a sum of ${sum}. ${i === r ? "The full interval is ready to compare." : "Finish the interval before comparing."}`,
          [
            row("Interval under consideration", a, { i }, [l, r]),
            row("Best complete interval", a, {}, [], saved),
          ],
          { Additions: additions, "Interval sum": sum, Best: best },
        );
      }
    }
  }
  return finish(
    best,
    `All intervals tested. The maximum is ${best} after ${additions} additions.`,
    [row("Best interval", a, {}, [], saved)],
  );
}

kadane.approaches = [
  ["Kadane · O(n)", run],
  ["Reuse each start · O(n²)", (a) => enumerate(a, true)],
  ["Recompute · O(n³)", (a) => enumerate(a, false)],
];
