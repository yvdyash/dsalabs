// This experiment only counts possible results. It never materializes n! arrays.
export function mountGrowth(host) {
  host.insertAdjacentHTML(
    "beforeend",
    `
    <section class="order-growth">
      <h2>When does an extra item become expensive?</h2>
      <p>A subset answers “who participates?” An order answers “who comes first, second and so on?” With three people there are eight subsets but only six full orders. Move to four people and the comparison flips.</p>
      <label>Number of distinct items <b data-size></b>
        <input aria-label="Number of distinct items" type="range" min="1" max="20" value="10">
      </label>
      <div aria-live="polite" data-totals></div>
      <p>At ten items, 10! gives 3,628,800 orders. At twelve, 12! gives 479,001,600. Adding only two items makes an exhaustive search 132 times as large. In a contest, check the largest n and the total across test cases before choosing this technique.</p>
      <h3>What does the question require?</h3>
      <p><b>Just the count?</b> Multiply the integers from 1 to n. This takes a linear number of arithmetic operations. For large n the result itself needs more bits, so a multiplication may also get more expensive. <a href="#dp/factorial">Follow the factorial calculation</a>.</p>
      <p><b>Every valid order?</b> Choose, recurse and undo. Test restrictions as soon as a prefix makes them impossible. <a href="#algorithms/n-queens">Watch N-Queens prune branches</a>.</p>
      <p><b>Only the cheapest order?</b> Ask whether different histories leave exactly the same future choices. If so, cache the cheapest remaining cost. <a href="#algorithms/tsp">Compare tours with bitmask DP</a>.</p>
    </section>`,
  );
  const slider = host.querySelector(".order-growth input");
  function update() {
    const n = BigInt(slider.value);
    let total = 1n;
    for (let i = 2n; i <= n; i++) total *= i;
    host.querySelector("[data-size]").textContent = String(n);
    const values = [
      ["Subsets · 2ⁿ", 2n ** n],
      ["Full orders · n!", total],
      ["Values printed · n × n!", n * total],
    ];
    host.querySelector("[data-totals]").innerHTML = values
      .map(
        ([name, number]) =>
          `<div>${name}<strong>${number.toLocaleString("en-US")}</strong></div>`,
      )
      .join("");
  }
  slider.oninput = update;
  update();
}
