// Store a snapshot, so scrubbing backwards never replays mutations.
export function row(label, items, pointers = {}, span = [], marked = []) {
  return { label, items: [...items], pointers, span, marked };
}

export function recorder() {
  const frames = [];
  function step(text, rows, stats = {}) {
    frames.push({ text, rows, stats });
  }
  function finish(answer, text, rows, stats) {
    step(text, rows, stats);
    frames.at(-1).answer = answer;
    return frames;
  }
  return { step, finish };
}

export function compare(label, time, work, explanation) {
  return { label, time, work, explanation };
}
