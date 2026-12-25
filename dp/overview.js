import { mountFibonacciPreview } from "./preview.js";
import { dpGlossary } from "./glossary.js";

export function mountDpOverview(host, lessons) {
  host.innerHTML = `
    <header class="dp-header dp-introduction">
      <h1>Dynamic Programming</h1>
      <p>Suppose you can climb one or two stairs at a time. To reach stair 5, your last move must come from 4 or 3. But counting routes to 4 also requires counting routes to 3. Why do that work twice?</p>
      <p>Dynamic programming (DP) gives each smaller question a name, such as ways(3), and reuses its answer. The question must capture everything that affects that answer. If two long jumps in a row were forbidden, you would also need to remember the previous jump. Follow the same idea below with Fibonacci.</p>
    </header>
    <div class="dp-guide">
      ${dpGlossary}
      <section aria-labelledby="dp-recursion">
        <h2 id="dp-recursion">Start with the recursive calls</h2>
        <div class="dp-guide-approaches">
          <div>
            <p>What is the fifth Fibonacci term if we start counting at zero? The first two terms are <code>F(0) = 0</code> and <code>F(1) = 1</code>. Every later term adds the previous two, so <code>F(4) = F(3) + F(2)</code>. The computer pauses <code>F(4)</code> while those smaller calls return.</p>
            <p>Look at the two branches. To find <code>F(3)</code>, the left branch already calculates <code>F(2)</code>. The right branch asks for <code>F(2)</code> again. Ordinary recursion goes through its child calls a second time. Even in this small example, <strong>nine recursive calls cover just five distinct inputs</strong>.</p>
          </div>
          <div data-dp-preview></div>
        </div>
        <aside class="dp-guide-note">
          <h3>Compare with factorial</h3>
          <p><code>4!</code> asks only for <code>3!</code>, which asks for <code>2!</code>, then <code>1!</code>, then <code>0! = 1</code>. Each argument appears once. On the way back, each caller multiplies the returned value by its own argument, giving <code>1, 1, 2, 6, 24</code>. Caching won’t save work within that single calculation because every call already has a different input.</p>
        </aside>
      </section>

      <section aria-labelledby="dp-definition">
        <h2 id="dp-definition">Recognize when dynamic programming helps</h2>
        <p>Look at a choice you can make and ask whether different sequences of choices can lead to the same remaining question. In Climbing Stairs, taking jumps <code>1 + 1</code> or taking one jump of <code>2</code> leaves you on stair 2. From there, the possible jumps to the top depend only on your current stair. You can count those continuations once and reuse the count.</p>
        <p>Check that the state records everything that changes the answer. In a grid with a budget for removing obstacles, two routes can arrive at the same cell with different budgets left. The row, column, and remaining budget together identify the subproblem.</p>
      </section>

      <section aria-labelledby="dp-approaches">
        <h2 id="dp-approaches">Top-down and bottom-up on the same example</h2>
        <div class="dp-guide-approaches">
          <article>
            <h3>Top-down with memoization</h3>
            <p>Start at the answer you want, <code>F(4)</code>. Let recursion ask for the states it needs. <strong>Memoization</strong> means saving a computed answer under its state. On each call, check the cache first.</p>
            <ol>
              <li>The left branch computes <code>F(2) = 1</code> and stores it under index 2.</li>
              <li>The right branch calls <code>F(2)</code> and finds that entry. This <strong>cache hit</strong> returns 1 immediately.</li>
              <li>Combine <code>F(3) = 2</code> and <code>F(2) = 1</code> to finish <code>F(4) = 3</code>.</li>
            </ol>
            <p>Top-down visits states the requested answer actually needs. An unseen entry must be distinguishable from a stored zero, since zero can be a valid answer.</p>
          </article>
          <article>
            <h3>Bottom-up with tabulation</h3>
            <p>Start with the base cases and fill a <strong>table</strong> in an order that makes every dependency available before you read it.</p>
            <ol>
              <li>Write <code>F(0) = 0</code> and <code>F(1) = 1</code>.</li>
              <li>Fill <code>F(2) = 1</code> and <code>F(3) = 2</code> from their two predecessors.</li>
              <li>Read the finished entries for <code>F(2)</code> and <code>F(3)</code> to fill <code>F(4) = 3</code>.</li>
            </ol>
            <p>The Fibonacci table runs from left to right. On a grid the dependencies may come from above and to the left, so you can often fill it row by row.</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="dp-choose">
        <h2 id="dp-choose">Which approach should you reach for?</h2>
        <p><strong>Start with the recurrence.</strong> Plain recursion is often the easiest way to express your first idea. Write a function that answers one question, list its base cases, then let the smaller calls answer the pieces. Try it on a tiny input until you can explain why every choice is covered.</p>
        <p><strong>Use top-down DP when the choices are natural to write recursively.</strong> Add a cache when those calls repeat the same states. This is especially handy when the answer only needs a small fraction of the possible states.</p>
        <p><strong>Use bottom-up DP when the dependencies give you a clear order.</strong> A grid that reads above and left already suggests a row-by-row loop. A loop also avoids a deep call stack and often lets you keep just a row or a few previous values. Work backward through the indices if each state depends on larger indices.</p>
      </section>

      <section aria-labelledby="dp-derive">
        <h2 id="dp-derive">Derive a recurrence for grid paths</h2>
        <p>Start in the top-left corner of a grid and move only right or down. Count the different routes to the bottom-right corner. Think about the <strong>last move</strong> into a cell. It comes from above or from the left, and each route belongs to exactly one of those groups.</p>
        <div class="dp-guide-approaches dp-grid-example">
          <ol>
            <li><strong>State.</strong> <code>ways(r, c)</code> is the number of paths from the start to row <code>r</code>, column <code>c</code>.</li>
            <li><strong>Base cases.</strong> <code>ways(0, 0) = 1</code> for the empty path. A cell outside the grid contributes zero.</li>
            <li><strong>Recurrence.</strong> Every other cell uses <code>ways(r, c) = ways(r − 1, c) + ways(r, c − 1)</code>.</li>
            <li><strong>Order.</strong> Fill each row left to right, starting with the top row. For the last cell, add <code>3 + 3</code> to get <code>6</code>.</li>
          </ol>
          <table class="dp-grid-counts">
            <caption>Path counts for a 3 × 3 grid</caption>
            <thead><tr><th scope="col">Row</th><th scope="col">Col 0</th><th scope="col">Col 1</th><th scope="col">Col 2</th></tr></thead>
            <tbody>
              <tr><th scope="row">0</th><td>1</td><td>1</td><td>1</td></tr>
              <tr><th scope="row">1</th><td>1</td><td>2</td><td class="dp-grid-dependency">3</td></tr>
              <tr><th scope="row">2</th><td>1</td><td class="dp-grid-dependency">3</td><td class="dp-grid-answer"><strong>6</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p>Counting uses addition because every valid route contributes. In <strong>Frog 1</strong>, the question asks for the cheapest route, so compare the total cost of each valid last jump and take the minimum.</p>
      </section>

      <section aria-labelledby="dp-cost">
        <h2 id="dp-cost">Count states to understand the speedup</h2>
        <p>For ordinary Fibonacci recursion, the call count follows <code>T(n) = 1 + T(n−1) + T(n−2)</code>. That grows exponentially. <code>O(2ⁿ)</code> is an upper bound because a call branches at most twice. With memoization or tabulation there are <code>n + 1</code> distinct states and each takes constant work once its dependencies are ready, so both approaches take <strong>O(n) time</strong>.</p>
        <p>A useful estimate is <strong>number of states evaluated × work per state</strong>. Grid paths take constant work per cell, so a grid with <code>R</code> rows and <code>C</code> columns takes <code>O(R × C)</code> time. If a transition tries <code>K</code> choices at each cell, account for that extra work.</p>
        <p>Include storage as well. Memoized Fibonacci uses <code>O(n)</code> space for its cache and up to <code>O(n)</code> for its call stack. A bottom-up version can keep two previous values and use <code>O(1)</code> auxiliary space when only the final term is needed.</p>
      </section>
    </div>

    <section class="learning-section dp-guide-examples" aria-labelledby="dp-examples">
      <h2 id="dp-examples">Deep dive with visualizers</h2>
      <div class="topic-grid">
        ${["fibonacci", "factorial", "stairs", "frog-1"]
          .map(
            (id) => `
          <article class="learn-card">
            <h3>${lessons[id].title}</h3><p>${lessons[id].summary}</p>
            <a href="#dp/${id}">Start ${lessons[id].title}</a>
          </article>`,
          )
          .join("")}
      </div>
    </section>`;
  mountFibonacciPreview(host.querySelector("[data-dp-preview]"));
}
