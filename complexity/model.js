// Logarithms keep exponential estimates finite even for very large inputs.
// Sum logs for small inputs, including all visible factorial chart points.
// Interpolate between neighboring integers for the continuous plot only.
const logs = [0];
for (let i = 1; i <= 256; i++) logs.push(logs[i - 1] + Math.log10(i));

export function logFactorial(n) {
  if (n < logs.length - 1) {
    const i = Math.floor(n);
    return logs[i] + (n - i) * Math.log10(i + 1);
  }
  // Stirling with the first correction. Constant work even when n = 10^9.
  return (
    (n * (Math.log(n) - 1) + Math.log(2 * Math.PI * n) / 2 + 1 / (12 * n)) /
    Math.LN10
  );
}

export const models = [
  [
    "O(log n)",
    "Binary search",
    (n) => Math.log10(Math.floor(Math.log2(n)) + 1),
  ],
  ["O(n)", "One scan", Math.log10],
  ["O(n log n)", "Sorting", (n) => Math.log10(n * Math.log2(n))],
  [
    "O(n√n)",
    "Trial division up to √n for each item",
    (n) => 1.5 * Math.log10(n),
  ],
  ["O(n²)", "All ordered pairs", (n) => 2 * Math.log10(n)],
  ["O(n³)", "Three nested loops", (n) => 3 * Math.log10(n)],
  ["O(2ⁿ)", "All subsets", (n) => n * Math.log10(2)],
  ["O(n!)", "All orderings", logFactorial],
];

export function timeEstimates(n, cases, seconds, millions) {
  const budget = seconds * millions * 1e6;
  return models.map(([name, example, growth]) => {
    const logWork = growth(n) + Math.log10(cases);
    const logRatio = logWork - Math.log10(budget);
    return { name, example, logWork, logRatio, fits: logRatio <= 1e-12 };
  });
}

export function storage(rows, columns, bytes, copies) {
  const rowBytes = BigInt(columns) * BigInt(bytes) * BigInt(copies);
  return {
    full: BigInt(rows) * rowBytes,
    rolling: BigInt(Math.min(rows, 2)) * rowBytes,
  };
}
