// Keep the display independent of the algorithm's mutable stack.
import { row, compare } from "../essentials/trace.js";

export function history(
  a,
  structure,
  shouldPop = (old, incoming) => old <= incoming,
  isDeque = false,
) {
  const frames = [];
  let comparisons = 0;
  function compareTop(stack, i) {
    comparisons++;
    return shouldPop(a[stack.at(-1)], a[i]);
  }
  function step(
    text,
    i,
    indices,
    { result, label, span, mark, rect, stats } = {},
  ) {
    const pointer = isDeque ? { front: 0 } : { top: indices.length - 1 };
    const candidates = row(structure, indices, indices.length ? pointer : {});
    candidates.captions = indices.map((index) => "i=" + index);
    candidates.values = indices.map((index) => a[index]);
    const rows = [row("Values", a, { i }, span, mark), candidates];
    if (result) rows.push(row(label, result));
    frames.push({ text, rows, rect, stats });
  }
  function finish(answer) {
    frames.at(-1).answer = answer;
    frames.at(-1).comparisons = comparisons;
    return frames;
  }
  return { step, finish, compareTop };
}

// The same horizontal scale ties the index labels, highlighted range and rectangle together.
function chart(a) {
  const base = Math.min(0, ...a);
  const scale = 100 / Math.max(1, Math.max(0, ...a) - base);
  const zero = 20 - base * scale;
  return ({ rows, rect }) => {
    const { pointers, span, marked } = rows[0];
    const within = ([l, r], i) => l <= i && i <= r;
    const bars = a
      .map((v, i) => {
        const style = within(marked, i)
          ? "chosen"
          : within(span, i)
            ? "inside"
            : "";
        return `<div class="${style} ${pointers.i === i ? "current" : ""}">
        <b>${v}</b><div style="bottom:${zero + Math.min(0, v) * scale}px;height:${Math.abs(v) * scale}px"></div><small>${i}</small></div>`;
      })
      .join("");
    const box = rect
      ? `<i style="left:${(100 * rect.left) / a.length}%;width:${(100 * rect.width) / a.length}%;height:${rect.height * scale}px"></i>`
      : "";
    return `<div class="candidate-bars" style="--zero:${zero}px" aria-hidden="true">${bars}${box}</div>`;
  };
}

export function lesson(config) {
  return {
    time: "O(n)",
    space: "O(n)",
    category: "Monotonic stacks and deques",
    chart,
    unit: "comparisons between input values",
    ...config,
    compare(a, k, b, frames) {
      const { reason } = config;
      const direct = config.direct(a, k);
      const optimized = frames.at(-1).comparisons;
      return [
        compare("Scan again", config.baseline || "O(n²)", direct, reason),
        compare(
          config.structure || "Monotonic stack",
          "O(n)",
          optimized,
          "Each successful removal eliminates one index forever. Each incoming value can also make one comparison that stops removal. Index bounds and bookkeeping are excluded.",
        ),
      ];
    },
  };
}
