import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { catalog, hasSource, trace } from "../algorithms/index.js";
import { presets } from "../graph/presets.js";
import { parseGraph } from "../graph/input.js";
import { dpCodeApproaches, loadDpExample } from "../dp/examples.js";
import { lessons } from "../dp/lessons.js";
import { dpTrace } from "../dp/trace.js";
import { capture } from "../playground/capture.js";
import { compare } from "../playground/compare.js";
import { starter } from "../starters/index.js";

// Load the same static files the browser editor fetches over HTTP.
test("each Python starter agrees with the reference decisions on its own fixture", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async (url) => new Response(await readFile(url)),
  );
  for (const [algorithm, entry] of Object.entries(catalog)) {
    const fixture = presets[entry[3]];
    const graph = parseGraph(fixture.text, fixture);
    const source = await starter("python", algorithm, graph);
    const input = fixture.text + (hasSource(algorithm) ? "\n1" : "") + "\n";
    const result = spawnSync("python3", ["-c", source], {
      input,
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    const recorded = capture(graph);
    recorded.write(result.stdout);
    recorded.finish();
    const comparison = compare({
      frames: recorded.frames,
      reference: trace(algorithm, graph, 1),
      algorithm,
    });
    assert.equal(
      comparison.index,
      undefined,
      algorithm + ": " + comparison.message,
    );
  }
});

test("each Python DP starter computes the same result as its lesson", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async (url) => new Response(await readFile(url)),
  );
  for (const [id, lesson] of Object.entries(lessons)) {
    const baseInput = lesson.jump === "frog" ? [7, 7] : 0;
    for (const approach of Object.keys(dpCodeApproaches)) {
      for (const input of [baseInput, lesson.initial]) {
        const { code, stdin } = await loadDpExample(
          id,
          "python",
          String(input),
          approach,
        );
        const result = spawnSync("python3", ["-c", code], {
          input: stdin,
          encoding: "utf8",
        });
        assert.equal(result.status, 0, result.stderr);
        const { events } = dpTrace(lesson, approach, input);
        assert.equal(
          result.stdout.trim(),
          String(events.at(-1).value),
          `${id} ${approach} with input ${input}`,
        );
      }
    }
  }
});
