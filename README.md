# DSA Labs

DSA Labs is a static learning workspace for data structures, algorithms, and competitive programming. Browse 57 entries by topic or complexity. The 18 array and search lessons and five factorial search lessons include editable step-by-step examples, approach comparisons and three language starters per lesson. Every catalog entry has two practice problems with worked sample cases. Use the Graph Visualizer to step through nine graph algorithms, then read the editorials and try related judge problems. Trees includes six visualizers with a shared root selector, a step transcript and runnable examples. Math Concepts covers modular arithmetic and subtraction games. Dynamic Programming covers Factorial, Fibonacci, Climbing Stairs, and Frog 1, with interactive traces and runnable code. The Playground runs editable C++17, Java 17, and Python 3 examples in the browser.

## First visit

A data structure organizes information. An algorithm describes the steps to solve a problem using that information. Try these paths after opening the app. The part beginning with `#` goes after the site address.

1. **Start with an array.** Open `#arrays` and find the first ticket marked 4. On `#algorithms/linear`, step until it appears. The sixth ticket has index 5 because counting positions starts at zero. Change the target to 10. Why must the search read every ticket?
2. **Change one assumption.** On `#algorithms/binary`, the values are sorted. Search for 16. Seeing 7 in the middle eliminates four positions at once. Try explaining why that shortcut would be unsafe on the original tickets.
3. **Predict the cost.** Use `#complexity` to compare a scan with repeated halving. Increase the input size. Count the checks an algorithm needs separately from the storage it needs.
4. **Test your understanding.** Expand **Before you start** for unfamiliar terms. Answer **Check your reasoning** and try again after reading the feedback. Under **Spot the pattern**, propose a solution before opening either worked problem.

Continue with `#recursion` and `#dp/fibonacci` to see repeated calls, `#graphs` to model connections, or `#math/modular` for problems that ask for a remainder. The 13 introductory simulations include pseudocode, a language-independent outline you can translate yourself. Lessons with runnable examples link to the Playground.

### From one scan to a monotonic stack

Open **Arrays → Monotonic stacks and deques**. Keep the same input, such as `4 2 2 5 1 6 3`, across these four lessons and compare what happens to the second 2.

| Lesson | Question to ask before pressing Next |
|---|---|
| `#algorithms/next-greater` | Can an equal reading resolve the earlier one? Look for the first strictly higher value. |
| `#algorithms/stock-span` | Can an equal price block the span? Find the nearest strictly higher price to the left. |
| `#algorithms/window-maximum` | Which equal candidate stays in the window longer? Watch expiration at the front and replacement at the back. |
| `#algorithms/histogram` | Which equal bar can eventually cover both positions? Watch the outline expand when a lower bar arrives. |

### Try a tree

Open `#trees` to change the root of a seven-vertex example. In `#trees/visualizer`, choose a preset or enter your own undirected edge list. The first line gives the number of vertices and edges. The visualizer supports up to 30 vertices with labels starting at 0 or 1. Pick the root separately.

For example, enter these three lines and choose 2 as the root.

```text
3 2
1 2
2 3
```

**Subtree sizes** reports `1 3 1` in label order. Change the root to 1 and the same edges give `3 2 1`. **Tree diameter** stays at two edges. Open Playground to see the extra line containing the root. Run & Visualize replays decisions emitted by the editable starter.

## Architecture

```mermaid
flowchart TD
    Host["Static host"] --> App["DSA Labs in the browser"]
    App --> Directory["Topics and Algorithms"]
    App --> Simulator["Complexity Simulator"]
    Simulator --> Directory
    Directory --> Study["Definitions, reasoning checks and worked problems"]
    Directory --> Arrays["Arrays, searching and enumeration"]
    Directory --> DP["Dynamic programming"]
    Directory --> Graph["Graph Visualizer: JavaScript reference traces"]
    Directory --> Math["Math Concepts: calculations and interactive views"]
    Arrays -->|"Selected starters"| Playground
    Directory --> Trees["Trees guide and rooted visualizer"]
    Trees --> Playground
    Graph --> Playground
    Math -->|"Inverse examples"| Playground
    DP --> Playground
    App --> Playground["Playground: editable code and input"]
    Playground --> Worker["Web Worker: C++17, Java 17, or Python 3"]
    Worker --> Output["Output and diagnostics"]
    Worker -->|"Graph and tree trace events"| Replay["Replay dialog"]
```

The visualizer generates its own reference trace. **Run & Visualize** executes the edited graph or tree program and replays the events it emits. Source code and standard input stay in the browser. See the [technical design](TECHNICAL_DESIGN.md) for the runtime and replay data flow.

## Run locally

Run `npm run dev` with Python 3 installed, then open <http://127.0.0.1:5173>. The app loads modules, starter files, and workers over HTTP. There is no build step.

## Run the tests

| Command | Coverage |
|---|---|
| `npm test` | Algorithm results, graph input validation, trace capture and comparison, Python starter behavior for all nine graph algorithms, and math correctness. |
| `npm run test:browser` | Definitions, answer feedback and both practice problems on every catalog route, DP playback, all nine graph and six tree visualizers and editorials, modular arithmetic and game theory interactions, site routes at three viewport sizes, file import, starter switching, and actual Playground runs of graph, array, search, factorial exploration and modular inverse starters in C++17, Java 17, and Python 3. |
| `npm run test:all` | Both suites. |

For the browser tests, use Node.js 20 or later. Run `npm ci` and `npx playwright install chromium` once. The tests start a local static server on port 5174 and use the browser toolchains. Python and Java execution require access to the toolchains’ asset hosts.

## Project map

| Directory | Responsibility |
|---|---|
| `learning/` | Beginner examples, prerequisite definitions, reasoning checks, graph explanations and pseudocode. |
| `library/monotonic/` | Stack and deque traces, bar chart and rectangle overlay. |
| `library/factorial/` | Permutations, next permutation, traveling salesperson, assignment and N-Queens lessons. |
| `library/` | Shared catalog, topic paths, lesson player and practice questions. |
| `library/essentials/` | Array and searching lessons, custom simulations, comparisons and code dialog. |
| `starters/essentials/` | Runnable C++, Java and Python files organized by lesson. |
| `complexity/` | Time and memory estimates, growth chart and linked example lists. |
| `dp/` | Recursion, memoization and tabulation visualizers. |
| `trees/` | Tree validation, rooted layout, six algorithms, guide, editorials and practice sets. |
| `graph/` | Parse edge lists, validate algorithm inputs, define fixtures and position vertices. |
| `algorithms/` | Generate deterministic reference traces independently of the interface. |
| `ui/` | Draw the graph, control playback, inspect state and present editorials. |
| `playground/` | Manage editor drafts, run snapshots, trace capture and replay comparison. |
| `starters/{cpp,java,python}/` | One source file per algorithm and language. The loader combines the selected solution with that language’s shared program entry point and output helpers. |
| `math/` | Math Concepts lessons, interactive tools, and calculation engines. |
| `starters/math/` | Standalone modular inverse examples. |
| `runtime/` | Prepare and execute language toolchains in the browser. |
| `styles/` | Shared styling and responsive workspace layouts. |

C++ starters use the GNU-style `<bits/stdc++.h>` header. The browser compiler provides a compatibility header for common contest headers. When compiling elsewhere, use a toolchain that supplies `bits/stdc++.h` or replace it with the standard headers used by the program.

## Static hosting

Publish the project root to a static host. On GitHub Pages, use **Deploy from a branch** with the project root as the folder. The app uses relative assets and hash navigation. Language toolchains require network access on first use. The reference visualizer has no runtime dependency on a compiler service.
