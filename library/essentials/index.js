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

export const essentials = {
  kadane,
  "merge-lists": mergeLists,
  "two-sum": twoSum,
  "sorted-two-sum": sortedSum,
  "prefix-sum": prefix,
  "fixed-window": fixed,
  "variable-window": variable,
  "sort-colors": partition,
  majority,
  "remove-duplicates": unique,
  rotate,
  "missing-number": missing,
  "upper-bound": upper,
  "binary-answer": capacity,
};
