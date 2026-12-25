// The existing visualizers use the same statement-only practice cards as the array lessons.
export const relatedProblems = {
  binary: [
    [
      "An archive keeps unique serial numbers in increasing order. Did it receive the requested parcel?",
      "Read the sorted serials and the requested number. Print its zero-based slot or −1.",
      "2 6 9 15 20\n15",
      "3",
      "The middle serial 9 is too small. All earlier serials are even smaller. Search the remaining two entries to find 15 at position 3.",
    ],
    [
      "A courier has a sorted list of valid delivery minutes. Can the courier arrive at exactly the requested minute?",
      "Read possible minutes, then the request. Print YES or NO.",
      "3 6 8 10\n7",
      "NO",
      "The search ends between 6 and 8. Having a later slot is not enough because an exact match is required.",
    ],
  ],
  "lower-bound": [
    [
      "A library shelves books by thickness. Which is the first book thick enough to support a display?",
      "Read sorted thicknesses followed by a minimum. Return its zero-based index or the list length.",
      "1 2 4 4 7\n4",
      "2",
      "Equality is acceptable. Keep the middle 4 while checking whether an earlier qualifying book exists.",
    ],
    [
      "Count the athletes who failed to reach a minimum height.",
      "Read sorted heights and a cutoff. Print the number strictly below it.",
      "140 149 150 150 165\n150",
      "2",
      "The first eligible athlete is at position 2. All earlier positions fail, so the boundary itself is the count.",
    ],
  ],
  linear: [
    [
      "A log lists unsorted server IDs. When did server 7 first respond?",
      "Read the IDs in time order, then the requested ID. Print the first zero-based position or −1.",
      "9 3 7 1 7\n7",
      "2",
      "Nothing about 9 or 3 rules out a future 7. Stop at the first matching entry and ignore later repeats.",
    ],
    [
      "Find the first room warm enough for a seedling.",
      "Read room temperatures, then the minimum. Print the first qualifying index or −1.",
      "12 16 23 19\n18",
      "2",
      "Test the predicate temperature ≥ 18 in input order. The third room is the first success even though another room also qualifies.",
    ],
  ],
  maximum: [
    [
      "Report the largest altitude reached on a dive, measured relative to sea level.",
      "Read signed altitudes. Print the highest value.",
      "-20 -7 -11",
      "-7",
      "Initialize with the first reading. Starting at sea level would invent a height the diver never reached.",
    ],
    [
      "A stadium display announces only new records. How many announcements occur, including the first result?",
      "Read scores in arrival order and print the count of strict improvements.",
      "4 7 7 2 9",
      "3",
      "The record changes at 4, 7 and 9. A tie leaves it unchanged. Increment a counter only when the maximum changes.",
    ],
  ],
  merge: [
    [
      "Publish all finish times in ascending order, preserving the arrival order for equal times.",
      "Read times in registration order. Print the sorted times.",
      "8 3 5 3",
      "3 3 5 8",
      "Sort the halves into 3, 8 and 3, 5. On the first tie take the left 3 so the earlier registration remains first.",
    ],
    [
      "A printer can only combine two sorted bundles at a time. How many full rounds are needed to sort seven separate tickets if neighboring bundles merge simultaneously?",
      "Read the ticket count and print the rounds.",
      "7",
      "3",
      "Seven runs become four, then two, then one. An unpaired bundle waits for the next round.",
    ],
  ],
  inversions: [
    [
      "Runners started in numerical order. How many pairs finished in the reverse order?",
      "Read bibs in finish order. Print the number of reversed pairs.",
      "3 1 4 2",
      "3",
      "The reversed pairs are (3,1), (3,2) and (4,2). Count across sorted halves whenever the right front wins.",
    ],
    [
      "A robot can swap only neighboring books. How many swaps are needed at minimum to sort their labels?",
      "Read labels and print the minimum swap count.",
      "4 2 2 1",
      "5",
      "The 4 exceeds three later values. Both 2s exceed 1. Each adjacent exchange of a reversed pair removes exactly one inversion. Equal labels do not need exchanging.",
    ],
  ],
  selection: [
    [
      "A robot must place the lightest remaining package into each next slot. Show the belt after two passes.",
      "Read distinct weights. Swap the chosen package with the first unfinished position on each pass.",
      "6 4 2 5 1",
      "1 2 4 5 6",
      "Swap 1 with 6, then 2 with 4. The sorted prefix grows by one each time.",
    ],
    [
      "A class announces the three shortest times in order. Avoid fully sorting the list.",
      "Read at least three times. Print the three smallest.",
      "9 2 6 1 4",
      "1 2 4",
      "Select a minimum from the unchosen suffix three times. The rest need no ordering.",
    ],
  ],
  insertion: [
    [
      "An ordered book shelf receives one new volume on the right. How many older books must shift right to insert it?",
      "The final number is the new volume. Print the shift count.",
      "1 4 6 8 5",
      "2",
      "Only 8 and 6 exceed 5. Stop at 4 and insert 5 after it.",
    ],
    [
      "A scoreboard is updated in order after each arrival. Print the sorted scores after each of three arrivals.",
      "Read three scores and print the three sorted prefixes.",
      "5 2 4",
      "5\n2 5\n2 4 5",
      "Insert 2 before 5, then slide 5 right to insert 4. Every displayed prefix is already sorted before the next score arrives.",
    ],
  ],
  trial: [
    [
      "A tile count is special if it can form only a single-row rectangle. Report special counts greater than one.",
      "Read counts and print those with no factor other than one and themselves.",
      "1 2 3 4 5 6",
      "2 3 5",
      "Four permits 2 × 2 and six permits 2 × 3. Check potential short sides through the square root. One is excluded explicitly.",
    ],
    [
      "A club wants team sizes that cannot be split into equal smaller teams of at least two players each.",
      "Read candidate sizes greater than one. Print how many qualify.",
      "9 11 13 15",
      "2",
      "Three divides 9 and 15. The candidates 11 and 13 have no divisor between 2 and their square roots.",
    ],
  ],
  divisors: [
    [
      "How many group sizes split twelve students evenly?",
      "Read the class size and print the number of positive divisors.",
      "12",
      "6",
      "Pair 1 with 12, 2 with 6 and 3 with 4. Each distinct factor can serve as the group size.",
    ],
    [
      "How many different rectangles use exactly nine square tiles if rotations count as identical?",
      "Read the tile count and print the number of unordered side pairs.",
      "9",
      "2",
      "The pairs are 1 × 9 and 3 × 3. Count the square once and stop before the short side exceeds the long side.",
    ],
  ],
  triples: [
    [
      "Three different crates must exactly fill a truck. Can it leave?",
      "Read weights, then the capacity. Print YES or NO.",
      "1 4 6 7\n12",
      "YES",
      "Choose 1, 4 and 7. Increasing indices avoid testing those three crates in all six possible orders.",
    ],
    [
      "How many committees of three members have a combined experience of six years?",
      "Read years per member. Count distinct triples of members.",
      "1 2 3 3",
      "2",
      "Either member with three years can join the first two. Index triples distinguish people with identical experience.",
    ],
  ],
  subsets: [
    [
      "Can a collection of indivisible vouchers exactly pay an invoice without change?",
      "Read voucher amounts then the invoice. Print YES or NO.",
      "4 7 8\n11",
      "YES",
      "Use 4 and 7 and skip 8. Each coupon gives a binary decision and cannot be reused.",
    ],
    [
      "Can two children split a bag of indivisible gifts into piles of equal value?",
      "Read gift values and print YES or NO.",
      "2 3 7",
      "NO",
      "The total is 12. A balanced division needs a subset worth 6. All gifts except 7 sum to only 5, while taking 7 already exceeds the target.",
    ],
  ],
  count: [
    [
      "How many teams have exactly five combined skill points?",
      "Read each person's skill points and the desired total. Print the number of teams.",
      "2 3 3 5\n5",
      "3",
      "The player with 5 works alone. The player with 2 can join either player with 3. Equal scores still represent different people.",
    ],
    [
      "How many ways can a buyer spend exactly four credits when one optional item is free?",
      "Read item prices followed by a target. Each item is available once.",
      "0 1 3 4\n4",
      "4",
      "Both 4 alone and 1 plus 3 reach the target. The free item doubles the choices. Stopping immediately at a matching partial sum can miss solutions.",
    ],
  ],
};
