const cacheSetup = new Set(["#include <vector>", "import java.util.Arrays;"]);

// Match items in order, preferring exact lines over pairs of similar lines.
function matchingPairs(before, after, matchScore) {
  const scores = before.map((left) =>
    after.map((right) => matchScore(left, right)),
  );
  const best = Array.from({ length: before.length + 1 }, () =>
    new Float64Array(after.length + 1),
  );
  for (let i = before.length - 1; i >= 0; i--) {
    for (let j = after.length - 1; j >= 0; j--) {
      best[i][j] = Math.max(
        best[i + 1][j],
        best[i][j + 1],
        scores[i][j] + best[i + 1][j + 1],
      );
    }
  }

  const pairs = [];
  let i = 0;
  let j = 0;
  while (i < before.length && j < after.length) {
    if (scores[i][j] > 0 && best[i][j] === scores[i][j] + best[i + 1][j + 1]) {
      pairs.push([i++, j++]);
    } else if (best[i][j] === best[i][j + 1]) {
      j++;
    } else {
      i++;
    }
  }
  return pairs;
}

function sourceLines(source) {
  return source.split("\n").map((text) => ({
    text,
    tokens: [...text.matchAll(/\bmemo\[[^\]]+\]|[A-Za-z_]\w*|\d+|\S/g)],
    usesCache: /\bmemo\b/.test(text) || cacheSetup.has(text.trim()),
  }));
}

function matchingTokens(before, after) {
  return matchingPairs(before, after, ([left], [right]) =>
    Number(left === right),
  );
}

function lineScore(before, after) {
  if (before.text === after.text) return 2;
  if (!after.usesCache) return 0;

  const shared = matchingTokens(before.tokens, after.tokens).length;
  const similarity = (2 * shared) / (before.tokens.length + after.tokens.length);
  return similarity >= 0.5 ? similarity : 0;
}

function appendDiff(host, line, original) {
  const matches = matchingTokens(original?.tokens ?? [], line.tokens);
  const unchanged = new Set(matches.map(([, index]) => index));
  let cursor = 0;
  let index = 0;

  while (index < line.tokens.length) {
    if (unchanged.has(index)) {
      index++;
      continue;
    }
    const start = line.tokens[index].index;
    do {
      index++;
    } while (index < line.tokens.length && !unchanged.has(index));
    const last = line.tokens[index - 1];
    const end = last.index + last[0].length;
    const mark = document.createElement("mark");
    mark.textContent = line.text.slice(start, end);
    host.append(line.text.slice(cursor, start), mark);
    cursor = end;
  }
  host.append(line.text.slice(cursor));
}

export function renderMemoCode(host, memoSource, recursiveSource) {
  const before = sourceLines(recursiveSource);
  const after = sourceLines(memoSource);
  const originals = new Map(
    matchingPairs(before, after, lineScore).map(([i, j]) => [j, before[i]]),
  );
  const code = document.createDocumentFragment();
  for (const [index, line] of after.entries()) {
    if (index > 0) code.append("\n");
    if (line.usesCache) appendDiff(code, line, originals.get(index));
    else code.append(line.text);
  }
  host.replaceChildren(code);
}
