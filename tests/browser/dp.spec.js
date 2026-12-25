import { expect, test } from "@playwright/test";

test("Fibonacci exposes repeated calls, cache hits and the bottom-up table", async ({
  page,
}) => {
  await page.goto("/#dp/fibonacci");
  await expect(
    page.getByRole("heading", { name: "Fibonacci", level: 1 }),
  ).toBeVisible();
  await page.getByLabel("Highlight state").selectOption("4");
  await page.getByRole("button", { name: "Next call" }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "Call F(4)" }),
  ).toContainText("called 1 time");
  const step = page.getByRole("slider", { name: "Playback step" });
  await step.press("End");
  await expect(page.locator(".dp-stats")).toContainText("Calls made67");

  await page.getByRole("button", { name: "Memoization" }).click();
  await step.press("End");
  await expect(page.locator(".dp-stats")).toContainText("Calls made15");
  await expect(page.locator(".dp-stats")).toContainText("Cache hits6");
  await expect(page.locator('.dp-tree [data-status="hit"]')).toHaveCount(6);

  await page.getByRole("button", { name: "Tabulation" }).click();
  await step.press("End");
  await expect(page.locator(".dp-caption")).toHaveText("F(8) = 21.");
  await page.getByRole("button", { name: "Previous step" }).click();
  await expect(page.locator(".dp-cell.dependency span")).toHaveText([
    "F(6)",
    "F(7)",
  ]);
});

test("Home and the DP guide reach Factorial at phone width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 850 });
  await page.goto("/#home");
  await page.getByRole("link", { name: "Explore Dynamic Programming" }).click();
  await page.getByRole("link", { name: "Start Factorial" }).click();
  await expect(
    page.getByRole("heading", { name: "Factorial", level: 1 }),
  ).toBeVisible();
  await expect(page.locator('#breadcrumb [aria-current="page"]')).toHaveText(
    "Factorial",
  );
  await page.getByLabel("Input n").fill("0");
  await page.getByRole("button", { name: "Apply" }).click();
  await page.getByRole("slider", { name: "Playback step" }).press("End");
  await expect(page.locator(".dp-caption")).toHaveText("fact(0) = 1.");
  await page.getByRole("link", { name: "Fibonacci", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Fibonacci", level: 1 }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(1);
  await page.getByRole("button", { name: "Navigation menu" }).click();
  const drawer = page.getByRole("dialog", { name: "DSA Labs" });
  await expect(drawer.locator('[aria-current="page"]')).toHaveText("Fibonacci");
});

test("the DP overview teaches the fixed Fibonacci example before the visualizers", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 850 });
  await page.goto("/#dp");
  const glossary = page.getByRole("region", {
    name: "Dynamic programming glossary",
  });
  await expect(page.locator(".dp-guide > section").first()).toHaveAttribute(
    "aria-labelledby",
    "dp-glossary-title",
  );
  await expect(glossary.locator("dt")).toContainText([
    "State",
    "Base case",
    "Recurrence",
    "Plain recursion",
    "Memoization",
    "Top-down",
    "Tabulation",
    "Bottom-up",
  ]);
  const grid = page.getByRole("table", { name: "Path counts for a 3 × 3 grid" });
  await expect(grid.getByRole("cell", { name: "6", exact: true })).toBeVisible();
  const preview = page.getByRole("figure", { name: "Follow F(4)" });
  await expect(preview.getByRole("status")).toContainText(
    "Each F(2) makes its own calls",
  );
  await preview.getByRole("button", { name: "Memoization" }).click();
  await expect(preview.getByRole("status")).toContainText(
    "two child calls disappear",
  );
  await expect(preview.locator(".dp-mini-children")).toHaveCount(1);
  await preview.getByRole("button", { name: "Tabulation" }).click();
  await expect(preview.locator(".dp-mini-table strong")).toHaveText([
    "0",
    "1",
    "1",
    "2",
    "3",
  ]);
  await expect(
    page.getByRole("heading", { name: "Compare with factorial" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Top-down with memoization" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Bottom-up with tabulation" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(1);
  await page.getByRole("link", { name: "Start Fibonacci" }).click();
  await expect(
    page.getByRole("heading", { name: "Fibonacci", exact: true, level: 1 }),
  ).toBeVisible();
});

test("Climbing Stairs shows all three routes and their last jumps", async ({
  page,
}) => {
  await page.goto("/#dp");
  await page.getByRole("link", { name: "Start Climbing Stairs" }).click();
  const lesson = page.getByRole("region", {
    name: "Climbing Stairs visualizer",
  });
  await lesson.getByRole("button", { name: "Tabulation" }).click();
  await page.getByRole("button", { name: "Jump to result" }).click();
  const jumps = page.getByRole("region", { name: "Jump decisions" });
  await expect(jumps).toContainText("Stair 2 → 3 (1 step) 2 routes");
  await expect(jumps).toContainText("Stair 1 → 3 (2 steps) 1 route");
  const routes = page.getByRole("region", { name: "Stair route animation" });
  await expect(routes).toContainText("3 ways to reach stair 3.");
  for (const name of ["Climb 1 + 1 + 1", "Climb 2 + 1", "Climb 1 + 2"]) {
    await expect(
      routes.getByRole("button", { name, exact: true }),
    ).toBeVisible();
  }
});

test("Frog 1 validates edits and sends the applied heights and selected code to Playground", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 850 });
  await page.goto("/#dp/frog-1");
  await page.getByRole("button", { name: "Jump to result" }).click();
  const jumps = page.getByRole("region", { name: "Jump decisions" });
  await expect(jumps).toContainText("30 + 20 = 50");
  await expect(jumps).toContainText("20 + 10 = 30 · Chosen");
  await expect(jumps).toContainText("Cheapest route 1 → 2 → 4");

  const heights = page.getByLabel("Stone heights");
  await heights.fill("10 0 25");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByRole("alert")).toContainText("Enter 2–12 heights");
  await expect(jumps).toContainText("Cheapest route 1 → 2 → 4");
  await heights.fill("10, 30, 11, 25");
  await page.getByRole("button", { name: "Apply" }).click();
  await page.getByRole("button", { name: "Tabulation" }).click();
  await page.getByRole("button", { name: "Jump to result" }).click();
  await expect(jumps).toContainText("Cheapest route 1 → 3 → 4");
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(1);

  await page.getByRole("button", { name: "View code" }).click();
  const code = page.getByRole("dialog", { name: "Frog 1 code" });
  await expect(code.locator("code")).toContainText("print(cost[-1])");
  await code.getByLabel("Language").selectOption("cpp");
  await expect(code.locator("code")).toContainText("std::min");
  await code.getByRole("link", { name: "Open in Playground" }).click();
  await expect(
    page.getByRole("main").getByRole("combobox", { name: "Language" }),
  ).toHaveValue("cpp");
  await expect(page.getByLabel("Program standard input")).toHaveValue(
    "4\n10 30 11 25\n",
  );
  await expect(
    page.getByRole("link", { name: "Back to Frog 1" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator("#stdout")).toHaveText("15", { timeout: 30_000 });
  await page.getByRole("link", { name: "Back to Frog 1" }).click();
  await expect(jumps).toContainText("Cheapest route 1 → 3 → 4");
});

test("each DP lesson shows three code approaches and opens the selected approach in Playground", async ({
  page,
}) => {
  const lessons = [
    ["factorial", "Factorial", "factorial(n - 1)", "fact[i - 1]"],
    ["fibonacci", "Fibonacci", "fib(n - 1)", "value[i - 1]"],
    ["stairs", "Climbing Stairs", "ways(n - 1)", "ways[stair - 1]"],
    ["frog-1", "Frog 1", "cost(i - 1, height)", "cost[i - 1]"],
  ];
  for (const [id, title, recursiveCall, dependency] of lessons) {
    await page.goto(`/#dp/${id}`);
    await page.getByRole("button", { name: "View code" }).click();
    const dialog = page.getByRole("dialog", { name: `${title} code` });
    const source = dialog.locator("code");
    const highlighted = source.locator("mark");
    await dialog.getByRole("button", { name: "Simple recursion" }).click();
    await expect(source).toContainText(recursiveCall);
    await expect(highlighted).toHaveCount(0);
    await dialog.getByRole("button", { name: "Tabulation" }).click();
    await expect(source).toContainText(dependency);
    await expect(highlighted).toHaveCount(0);
    await dialog.getByRole("button", { name: "Memoization" }).click();
    await expect(highlighted.filter({ hasText: "is not None" })).toHaveCount(1);
    await expect(highlighted.filter({ hasText: "memo = [None]" })).toHaveCount(1);
    await expect(highlighted.filter({ hasText: "ValueError" })).toHaveCount(0);
    const addedArguments = highlighted.filter({ hasText: /^, memo$/ });
    await expect(addedArguments).toHaveCount(id === "factorial" ? 3 : 4);
    await expect(addedArguments.first()).toHaveCSS("display", "inline");
    await dialog.getByLabel("Language").selectOption("cpp");
    await expect(highlighted.filter({ hasText: "!= -1" })).toHaveCount(1);
    await expect(highlighted.filter({ hasText: "#include <vector>" })).toHaveCount(id === "frog-1" ? 0 : 1);
    await expect(highlighted.filter({ hasText: "std::cin" })).toHaveCount(0);
    await expect(
      highlighted.filter({ hasText: /^memo\[[in]\] =$/ }),
    ).toHaveCount(1);
    await dialog.getByLabel("Language").selectOption("java");
    await expect(highlighted.filter({ hasText: "Arrays.fill(memo, -1)" })).toHaveCount(1);
    await expect(highlighted.filter({ hasText: "import java.util.Scanner" })).toHaveCount(0);
    await expect(highlighted.filter({ hasText: /^, long\[\] memo$/ })).toHaveCount(1);
    const preview = await source.textContent();
    await dialog.getByRole("link", { name: "Open in Playground" }).click();
    await expect(page.locator("#pgAlgorithm")).toHaveText(`${title} · Memoization`);
    await expect(page.locator("#code")).toHaveValue(preview);
    await expect(page).toHaveURL(/approach=memo$/);
  }
});

test("Climbing Stairs animates routes independently of the DP timeline", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#dp/stairs");
  const step = page.getByRole("slider", { name: "Playback step" });
  await expect(step).toHaveValue("0");
  await page.getByRole("button", { name: "Climb 2 + 1" }).click();
  const actor = page.locator(".dp-motion-actor");
  expect(await actor.evaluate((node) => node.getAnimations().length)).toBe(1);
  await expect(page.locator(".dp-motion-status")).toHaveText(
    /Jumps of 2 \+ 1.*Landings: 2 → 3/,
  );
  await expect
    .poll(() => actor.evaluate((node) => node.style.left))
    .toBe("87.5%");
  expect(await actor.evaluate((node) => node.getAnimations().length)).toBe(0);
  await expect(step).toHaveValue("0");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Play routes" }).click();
  await expect(page.locator(".dp-motion-status")).toContainText(
    "Route 3 of 3.",
  );
  await expect(step).toHaveValue("0");
  await page.getByRole("button", { name: "Tabulation" }).click();
  await expect(page.locator(".dp-motion-status")).toContainText(
    "Route 3 of 3.",
  );
  await page.getByLabel("Number of stairs").fill("12");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(
    page.getByRole("region", { name: "Stair route animation" }),
  ).toContainText(
    "233 ways to reach stair 12. The animation shows the first 8 routes.",
  );
});

test("Frog replay uses stone heights and respects the motion preference", async ({
  page,
}) => {
  await page.goto("/#dp/frog-1");
  const stops = page.locator(".dp-motion-stop");
  const first = await stops.nth(0).boundingBox();
  const tallest = await stops.nth(2).boundingBox();
  expect(tallest.y).toBeLessThan(first.y);
  const timeline = page.getByRole("slider", { name: "Playback step" });
  const routes = page.getByRole("region", { name: "Frog route animation" });
  await expect(routes).toContainText(
    "3 routes across the pond. Minimum total cost is 30.",
  );
  await routes.getByRole("button", { name: "Replay cheapest route" }).click();
  await expect(timeline).toHaveValue("0");
  await expect(page.locator(".dp-motion-status")).toContainText("1 → 2 → 4");
  await expect(page.locator(".dp-motion-status")).toContainText(
    "Total cost 30",
  );
  const actor = page.locator(".dp-motion-actor");
  expect(await actor.evaluate((node) => node.getAnimations().length)).toBe(0);
  expect(await actor.evaluate((node) => node.style.left)).toBe("87.5%");

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.getByRole("button", { name: "Replay cheapest route" }).click();
  expect(await actor.evaluate((node) => node.getAnimations().length)).toBe(1);
  await expect(page.locator(".dp-motion-status")).toContainText(
    "Running cost 20",
  );
  await expect
    .poll(() => actor.evaluate((node) => node.style.left))
    .toBe("87.5%");
  await expect(timeline).toHaveValue("0");
});

for (const scenario of [
  {
    lesson: "stairs",
    dependencies: ["ways(1)", "ways(2)"],
    explanation:
      "To reach stair 3, extend 2 ways from stair 2 and 1 way from stair 1. That gives 3 ways in total.",
  },
  {
    lesson: "frog-1",
    dependencies: ["cost(2)", "cost(3)"],
    explanation:
      "To reach stone 4, from stone 3, pay 30 + 20 = 50 or from stone 2, pay 20 + 10 = 30. Keep the minimum, 30, via stone 2.",
  },
]) {
  test(`${scenario.lesson} explains which previous entries feed the next DP value`, async ({
    page,
  }) => {
    await page.goto(`/#dp/${scenario.lesson}`);
    await page.getByRole("button", { name: "Tabulation" }).click();
    await page.getByRole("button", { name: "Jump to result" }).click();
    await page.getByRole("button", { name: "Previous step" }).click();
    await expect(page.locator(".dp-jump-table .dependency span")).toHaveText(
      scenario.dependencies,
    );
    await expect(page.locator(".dp-table-explanation")).toHaveText(
      scenario.explanation,
    );
  });
}
