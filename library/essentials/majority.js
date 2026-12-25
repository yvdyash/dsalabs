import { compare, recorder, row } from "./trace.js";

function run(a) {
  const { step, finish } = recorder();
  let candidate,
    balance = 0,
    votes = 0;
  const history = [];
  for (const [i, x] of a.entries()) {
    let reason;
    if (!balance) {
      candidate = x;
      balance = 1;
      reason = `No unmatched votes remain. Nominate ${x}.`;
    } else if (candidate === x) {
      balance++;
      reason = `${x} supports the candidate. Add one unmatched vote.`;
    } else {
      balance--;
      reason = `${x} cancels one ${candidate}. Discard this unequal pair.`;
    }
    history.push(balance);
    step(
      reason,
      [
        row("Pass 1 · cancel pairs", a, { i }),
        row("Balance after each vote", history),
      ],
      { Candidate: balance ? candidate : "none", Balance: balance },
    );
  }
  if (!balance)
    return finish(
      null,
      "Every vote was canceled by a different vote. A strict majority could not disappear this way.",
      [row("Balance", history)],
    );
  const marked = [];
  for (const [i, x] of a.entries()) {
    if (candidate === x) votes++;
    marked.push(x === candidate ? "✓" : "·");
    step(
      `Verify ${candidate} from scratch. ${x === candidate ? "Count this vote." : "Skip this vote."} We need at least ${Math.floor(a.length / 2) + 1}.`,
      [row("Pass 2 · count actual votes", a, { i }), row("Matches", marked)],
      { Candidate: candidate, Votes: votes },
    );
  }
  const winner = votes * 2 > a.length;
  return finish(
    winner ? candidate : null,
    `${candidate} has ${votes} of ${a.length} votes. ${winner ? "A strict majority is confirmed." : "That is not more than half. No majority."}`,
    [row("Verified matches", marked)],
  );
}

export const majority = {
  title: "Majority element · Boyer–Moore voting",
  goal: "Find a value occurring strictly more than half the time, or report that none exists.",
  time: "O(n)",
  space: "O(1)",
  values: [2, 2, 1, 1, 1, 2, 2],
  run,
  question:
    "A committee needs an absolute majority to approve a candidate. You can read the vote list twice but cannot afford a counter per candidate. Can you identify a winner without storing the vote distribution?",
  idea: "Cancel any two different votes. If someone had more votes than all opponents combined, losing one supporter along with one opponent cannot erase that lead. Represent the unmatched group by a candidate and a balance. At zero, let the next vote start a fresh group. A match adds support and a mismatch cancels one.",
  walkthrough:
    "The first two votes build a balance of 2 for candidate 2. Two votes for 1 cancel it completely. The next 1 becomes the new candidate, then loses its only supporter. The final 2 survives with a balance of 1. This is not the frequency. A fresh pass counts four 2s among seven votes.",
  proof:
    "At every point the processed votes can be partitioned into unequal canceled pairs and a residue of identical votes. A strict majority must survive cancellation because every pair removes at most one of its votes. The converse fails. With three different votes one can survive despite having only one supporter. Verify the survivor against the original size.",
  cost: "At most two full passes use a candidate and two integer counters. A frequency map takes up to n keys but records richer information. If the problem guarantees a majority, the second pass is optional. If you seek the most frequent item with no majority guarantee, the first pass alone is insufficient.",
  challenge:
    "Try 1 2 3 and watch the second pass. Then try 1 1 2 2. Why is a tie never a strict majority?",
  unit: "values read",
  compare(a) {
    let c,
      count = 0;
    for (const x of a) {
      if (!count) c = x;
      count += x === c ? 1 : -1;
    }
    return [
      compare(
        "Frequency map",
        "O(n) average",
        a.length,
        "One pass, with a counter per distinct value.",
      ),
      compare(
        "Pair cancellation",
        "O(n)",
        a.length * (count ? 2 : 1),
        "Spend up to one extra pass to avoid the frequency table.",
      ),
    ];
  },
  practice: [
    [
      "A network accepts a reported status only when strictly more than half the machines agree. Return that status or NONE.",
      "Read integer status codes. Print a status or NONE.",
      "4 1 4 2 4",
      "4",
      "A 4 and 1 cancel, then a 4 and 2 cancel. The remaining 4 is verified against the full list. It occurs three times out of five.",
    ],
    [
      "A district grants a mandate only above 50% of ballots. Decide whether a mandate exists even if one party has the largest share.",
      "Read party IDs. Print YES or NO.",
      "1 2 3 3 4",
      "NO",
      "Party 3 leads with two votes but needs three. Cancellation narrows the search to one candidate. Counting actual support rules out an unearned mandate.",
    ],
  ],
};
