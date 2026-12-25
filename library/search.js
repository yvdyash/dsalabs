export function searchSteps(values, target, lowerBound) {
  const frames = [];
  let probes = 0;
  let left = 0;
  let right = values.length;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    const value = values[mid];
    probes++;
    const window = { left, right, probes, active: [mid] };
    frames.push({
      ...window,
      text: `Check index ${mid} in [${left}, ${right}). Compare ${value} with ${target}.`,
    });
    if (!lowerBound && value === target) {
      frames.push({
        ...window,
        done: [mid],
        text: `Found ${target} at index ${mid}. One match is enough.`,
      });
      return frames;
    }
    let text;
    if (value < target) {
      left = mid + 1;
      text = `${value} < ${target}. Everything through index ${mid} is too small. Move left to ${left}.`;
    } else {
      right = mid;
      text = lowerBound
        ? `${value} ≥ ${target}. Keep index ${mid} as a candidate and search earlier positions.`
        : `${value} > ${target}. Everything from index ${mid} onward is too large. Move right to ${mid}.`;
    }
    frames.push({ left, right, probes, text });
  }
  const found = lowerBound && left < values.length;
  frames.push({
    left,
    right,
    probes,
    done: found ? [left] : [],
    text: found
      ? `The first qualifying value is ${values[left]} at index ${left}.`
      : lowerBound
        ? `No value qualifies. The insertion index is ${left}, past the last element.`
        : `The interval is empty. ${target} is absent.`,
  });
  return frames;
}
