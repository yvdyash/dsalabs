export function sortSteps(input, method) {
  const values = [...input];
  const frames = [];
  function record(active, text, done = []) {
    frames.push({ values: [...values], active, text, done });
  }
  const counting = method === "inversions";
  if (method === "merge" || counting) {
    let inversions = 0;
    for (let width = 1; width < values.length; width *= 2) {
      for (let start = 0; start + width < values.length; start += 2 * width) {
        const left = values.slice(start, start + width);
        const right = values.slice(start + width, start + 2 * width);
        let i = 0,
          j = 0;
        const group = Array.from(
          { length: left.length + right.length },
          (_, k) => start + k,
        );
        const output = [];
        while (i < left.length || j < right.length) {
          const takeLeft =
            j === right.length || (i < left.length && left[i] <= right[j]);
          const index = takeLeft ? start + i : start + width + j;
          const added = takeLeft ? 0 : left.length - i;
          inversions += added;
          output.push(takeLeft ? left[i++] : right[j++]);
          const explanation =
            counting && added
              ? `${values[index]} is smaller than ${left.slice(i).join(", ")}. Add ${added} → ${inversions} inversions so far.`
              : `Take ${values[index]} from the ${takeLeft ? "left" : "right"} run. Merged so far → ${output.join(", ")}.`;
          record([index], explanation);
        }
        values.splice(start, output.length, ...output);
        record([], "Copy the merged run back into the array.", group);
      }
    }
    const summary = counting
      ? `Finished. Total inversions · ${inversions}.`
      : values.length === 1
        ? "A single element is already sorted."
        : "One sorted run covers the whole array.";
    record(
      [],
      summary,
      values.map((_, i) => i),
    );
  } else {
    for (let i = 0; i < values.length; i++) {
      if (method === "selection") {
        let min = i;
        for (let j = i + 1; j < values.length; j++) {
          if (values[j] < values[min]) min = j;
          record(
            [min, j],
            `Inspect ${values[j]}. The smallest seen in this pass is ${values[min]} at index ${min}.`,
          );
        }
        [values[i], values[min]] = [values[min], values[i]];
      } else {
        let j = i;
        while (j > 0 && values[j] < values[j - 1]) {
          record(
            [j - 1, j],
            `${values[j]} belongs before ${values[j - 1]}. Swap these neighbors.`,
          );
          [values[j], values[j - 1]] = [values[j - 1], values[j]];
          j--;
        }
      }
      record(
        [],
        `Indices 0 through ${i} are now in sorted order.`,
        values.slice(0, i + 1).map((_, k) => k),
      );
    }
  }
  return frames;
}
