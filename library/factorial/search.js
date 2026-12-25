export function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

// Each recursive call owns one prefix. All choices come from the free suffix.
// Swapping back restores both membership and order for the next sibling.
export function enumerate(input, visit) {
  const items = [...input];
  let leaves = 0,
    calls = 0;
  function walk(depth) {
    calls++;
    if (depth === items.length) {
      visit("leaf", items, depth, ++leaves, calls);
      return;
    }
    for (let i = depth; i < items.length; i++) {
      [items[depth], items[i]] = [items[i], items[depth]];
      visit("choose", items, depth + 1, leaves, calls + 1);
      walk(depth + 1);
      [items[depth], items[i]] = [items[i], items[depth]];
      visit("undo", items, depth, leaves, calls, items[i]);
    }
  }
  walk(0);
}

export function distinct(a) {
  if (a.length > 5 || new Set(a).size !== a.length)
    return "Choose 1–5 distinct integers. Five already produce 120 different orders.";
}
