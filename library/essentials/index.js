import { permutations } from "../factorial/permutations.js";
import { nextOrder } from "../factorial/next.js";
import { queens } from "../factorial/queens.js";
import { tsp, assignment } from "../factorial/optimization.js";
import { rotate } from "./rotate.js";
import { missing } from "./missing.js";
import { upper, capacity } from "./bounds.js";
import { majority } from "./majority.js";
import { unique } from "./unique.js";
import { partition } from "./partition.js";
import { prefix, fixed, variable } from "./ranges.js";
import { kadane } from "./kadane.js";
import { mergeLists } from "./merge.js";
import { twoSum, sortedSum } from "./pairs.js";

import { nextGreater } from "../monotonic/next-greater.js";
import { stockSpan } from "../monotonic/stock-span.js";
import { windowMaximum } from "../monotonic/window.js";
import { histogram } from "../monotonic/histogram.js";

export const essentials = {
  kadane,
  "merge-lists": mergeLists,
  "two-sum": twoSum,
  "sorted-two-sum": sortedSum,
  "prefix-sum": prefix,
  "fixed-window": fixed,
  "variable-window": variable,
  "next-greater": nextGreater,
  "stock-span": stockSpan,
  "window-maximum": windowMaximum,
  histogram,
  "sort-colors": partition,
  majority,
  "remove-duplicates": unique,
  rotate,
  "missing-number": missing,
  "upper-bound": upper,
  "binary-answer": capacity,
  permutations,
  "next-permutation": nextOrder,
  tsp,
  assignment,
  "n-queens": queens,
};
