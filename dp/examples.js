import { lessons } from "./lessons.js?v=2";
import { parseHeights } from "./jump-lessons.js";

export const dpLanguages = {
  cpp: { label: "C++17", filename: "main.cpp" },
  java: { label: "Java 17", filename: "Main.java" },
  python: { label: "Python 3", filename: "main.py" },
};

export const dpCodeApproaches = {
  recursive: {
    label: "Simple recursion",
    description:
      "Start with the base case and translate the recurrence directly into calls.",
  },
  memo: {
    label: "Memoization",
    description:
      "Keep the same base case and recursive calls. Check the cache before computing a state, then store its answer.",
  },
  table: {
    label: "Tabulation",
    description:
      "Fill the table from the base cases upward so every dependency is ready when you read it.",
  },
};

const limits = {
  factorial: { recursive: 20, memo: 20, table: 20 },
  fibonacci: { recursive: 30, memo: 92, table: 92 },
  stairs: { recursive: 30, memo: 45, table: 45 },
  "frog-1": { recursive: 25, memo: 500, table: 100_000 },
};

export function dpCodeApproach(value) {
  return Object.hasOwn(dpCodeApproaches, value) ? value : "table";
}

export function dpInputFormat(id, approach) {
  const max = limits[id][approach].toLocaleString("en-US");
  if (id === "frog-1")
    return `Enter the number of stones (2–${max}) on the first line and the space-separated heights on the second.`;
  if (id === "fibonacci") return `Enter a zero-based index from 0 to ${max}.`;
  if (id === "stairs") return `Enter the number of stairs from 0 to ${max}.`;
  return `Enter one integer n from 0 to ${max}.`;
}

export function hasDpExample(id) {
  return (
    typeof id === "string" &&
    id.startsWith("dp-") &&
    Object.hasOwn(lessons, id.slice(3))
  );
}

export function dpPlaygroundLink(id, language, input, approach) {
  const params = new URLSearchParams({
    lang: language,
    input: String(input),
    approach: dpCodeApproach(approach),
  });
  return `#playground/dp-${id}?${params}`;
}

function exampleInput(lesson, custom) {
  if (custom === null || custom === undefined) return lesson.initial;
  if (lesson.jump === "frog") {
    try {
      return parseHeights(custom);
    } catch {
      return lesson.initial;
    }
  }
  const value = Number(custom);
  return /^\d{1,2}$/.test(custom) && value <= lesson.max
    ? value
    : lesson.initial;
}

export async function loadDpExample(id, language, custom, approach = "table") {
  const lesson = lessons[id];
  const input = exampleInput(lesson, custom);
  const filename = dpLanguages[language].filename;
  const folder = approach === "table" ? id : `${id}/${approach}`;
  const response = await fetch(
    new URL(`../starters/dp/${folder}/${filename}?v=2`, import.meta.url),
  );
  if (!response.ok) throw new Error("Could not load this DP starter.");
  return {
    title: lesson.title,
    approach: dpCodeApproaches[approach].label,
    filename,
    code: await response.text(),
    stdin: Array.isArray(input)
      ? `${input.length}\n${input.join(" ")}\n`
      : `${input}\n`,
    format: dpInputFormat(id, approach),
    returnHash: "#dp/" + id,
  };
}
