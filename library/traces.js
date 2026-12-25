import { essentials } from "./essentials/index.js";
import { searchSteps } from "./search.js";
import { sortSteps } from "./sorts.js";

function scan(values, target, maximum) {
  const frames = [];
  let best = 0;
  for (const [index, value] of values.entries()) {
    if (maximum) {
      if (value > values[best]) best = index;
      frames.push({
        active: [index],
        done: [best],
        text: `Read ${value}. The largest value through index ${index} is ${values[best]}.`,
      });
    } else if (value === target) {
      frames.push({
        done: [index],
        text: `Found the first ${target} at index ${index} after ${index + 1} checks.`,
      });
      return frames;
    } else {
      frames.push({
        active: [index],
        left: index,
        text: `${value} differs from ${target}. Rule out index ${index}.`,
      });
    }
  }
  frames.push(
    maximum
      ? {
          done: [best],
          text: `All values checked. The maximum is ${values[best]}.`,
        }
      : { left: values.length, text: `No element equals ${target}.` },
  );
  return frames;
}

function triples(values, target) {
  const frames = [];
  for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
      for (let k = j + 1; k < values.length; k++) {
        const sum = values[i] + values[j] + values[k];
        const match = sum === target;
        frames.push({
          active: [i, j, k],
          done: match ? [i, j, k] : [],
          text: `${values[i]} + ${values[j]} + ${values[k]} = ${sum}. ${match ? "Target reached." : "This triple misses the target."}`,
        });
        if (match) return frames;
      }
    }
  }
  frames.push({ text: "Every triple has been checked. No match exists." });
  return frames;
}

function subsets(values, target, countAll) {
  const frames = [];
  const chosen = [];
  let hits = 0;
  function visit(index, sum) {
    if (index === values.length) {
      const match = sum === target;
      if (match) hits++;
      frames.push({
        active: [...chosen],
        done: match ? [...chosen] : [],
        text: `${chosen.map((i) => values[i]).join(" + ") || "Empty set"} = ${sum}. ${match ? "Match!" : "Miss."} Matches so far · ${hits}.`,
      });
      return;
    }
    visit(index + 1, sum);
    if (!countAll && hits) return;
    chosen.push(index);
    visit(index + 1, sum + values[index]);
    chosen.pop();
  }
  visit(0, 0);
  if (countAll || !hits)
    frames.push({
      text: `All ${2 ** values.length} subsets checked. Matching subsets · ${hits}.`,
    });
  return frames;
}

function factors(values, prime) {
  const frames = [];
  const results = [];
  for (const [index, value] of values.entries()) {
    let count = 0;
    let divisor;
    for (let d = prime ? 2 : 1; d * d <= value; d++) {
      const divides = value % d === 0;
      if (divides) count += d * d === value ? 1 : 2;
      frames.push({
        active: [index],
        results: [...results],
        text: divides
          ? `${d} × ${value / d} = ${value}. ${prime ? "A factor proves this number is composite." : d * d === value ? "Count this square root once." : "Count both factors."}`
          : `${value} leaves remainder ${value % d} when divided by ${d}. Continue.`,
      });
      if (prime && divides) {
        divisor = d;
        break;
      }
    }
    results.push(prime ? (value > 1 && !divisor ? "prime" : "no") : count);
    frames.push({
      done: [index],
      results: [...results],
      text: prime
        ? `${value} is ${results[index] === "prime" ? "prime" : "not prime"}. ${value === 1 ? "A prime must be greater than 1." : divisor ? "It has a smaller factor." : "No factor from 2 through its square root divides it."}`
        : `${value} has ${count} positive divisors. Larger factors were already counted with their partners.`,
    });
  }
  return frames;
}

export function steps(id, values, target) {
  if (Object.hasOwn(essentials, id))
    return essentials[id].run(
      values,
      target,
      essentials[id].second ?? essentials[id].end,
    );
  switch (id) {
    case "binary":
    case "lower-bound":
      return searchSteps(values, target, id === "lower-bound");
    case "maximum":
    case "linear":
      return scan(values, target, id === "maximum");
    case "trial":
    case "divisors":
      return factors(values, id === "trial");
    case "triples":
      return triples(values, target);
    case "subsets":
    case "count":
      return subsets(values, target, id === "count");
    default:
      return sortSteps(values, id);
  }
}
