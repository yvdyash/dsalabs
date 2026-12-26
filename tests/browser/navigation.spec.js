import { expect, test } from "@playwright/test";

const pages = [
  ["#home", "See how algorithms solve problems."],
  ["#graphs", "Graphs"],
  ["#graphs/visualizer", "Graph Visualizer"],
  ["#graphs/visualizer/playground", "Playground"],
  ["#playground", "Playground"],
  ["#math", "Math Concepts"],
  ["#math/modular", "Modular Arithmetic"],
  ["#math/games", "Game Theory"],
  ["#arrays", "Arrays"],
  ["#searching", "Searching and sorting"],
  ["#recursion", "Recursion and enumeration"],
  ["#algorithms", "Algorithms"],
  ["#algorithms/binary", "Binary search"],
  ["#complexity", "Complexity Simulator"],
  ["#about", "About DSA Labs"],
];

for (const width of [360, 768, 1440]) {
  test(`every page displays at ${width}px without page overflow`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const [route, title] of pages) {
      await page.goto("/" + route);
      const heading = page.getByRole("heading", {
        name: title,
        level: 1,
        exact: true,
      });
      await expect(heading, route).toBeVisible();
      await expect(page.locator("main:visible")).toHaveCount(1);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, route).toBeLessThanOrEqual(1);
    }
    expect(errors).toEqual([]);
  });
}

test("home preview, drawer, and breadcrumbs agree with the active page", async ({
  page,
}) => {
  await page.goto("/#home");
  const preview = page.getByRole("region", { name: /Live preview/ });
  await preview.getByRole("button", { name: "Next step" }).click();
  await expect(preview.getByRole("slider")).toHaveValue("1");
  await preview
    .getByRole("link", { name: "Open the full BFS visualizer" })
    .click();
  await expect(page.locator("#algorithm")).toHaveValue("bfs");
  await expect(page.locator("#practiceContext")).toBeHidden();

  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  await breadcrumb.getByRole("link", { name: "Graphs", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Graphs", level: 1 }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Navigation menu" }).click();
  const drawer = page.getByRole("dialog", { name: "DSA Labs" });
  await drawer.getByRole("link", { name: "Modular Arithmetic" }).click();
  await expect(drawer).toBeHidden();
  await expect(breadcrumb.locator('a[aria-current="page"]')).toHaveText(
    "Modular Arithmetic",
  );
  await breadcrumb.getByRole("link", { name: "Math Concepts" }).click();
  await expect(breadcrumb.locator('a[aria-current="page"]')).toHaveText(
    "Math Concepts",
  );
  await page.getByRole("link", { name: "Open Game Theory" }).click();
  await expect(breadcrumb.locator('a[aria-current="page"]')).toHaveText(
    "Game Theory",
  );
});

test("Home and About have consistent actions and the shared footer", async ({
  page,
}) => {
  await page.goto("/#home");
  const hero = page.locator(".learning-hero");
  const graphs = hero.getByRole("link", { name: "Explore Graphs" });
  const math = hero.getByRole("link", { name: "Explore Math Concepts" });
  await expect(graphs).toHaveCSS("background-color", "rgb(8, 99, 84)");
  await expect(math).toHaveCSS("background-color", "rgb(8, 99, 84)");
  await expect(math).toHaveAttribute("href", "#math");

  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText("© 2026 DSA Labs");
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/yvdyash/dsalabs",
  );
  await footer.getByRole("link", { name: "About us" }).click();

  const about = page.getByRole("main");
  for (const name of [
    "Read the Graphs guide",
    "Explore Math Concepts",
    "Explore Dynamic Programming",
    "Open the Playground",
  ]) {
    const action = about.getByRole("link", { name });
    await expect(action).toHaveCSS("background-color", "rgb(8, 99, 84)");
    await expect(action).toHaveCSS("color", "rgb(255, 255, 255)");
  }
  await expect(about).toContainText("Climbing Stairs");
  await about
    .getByRole("link", { name: "Explore Dynamic Programming" })
    .click();
  await expect(page).toHaveURL(/#dp$/);
  await expect(footer).toBeVisible();
});

test("About still shows its content when the learning script does not render it", async ({
  page,
}) => {
  await page.route("**/ui/learning-pages.js?*", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: "export function mountLearningPages() { return { play() {}, pause() {} }; }",
    }),
  );
  await page.goto("/#about");
  const about = page.getByRole("main");
  await expect(
    about.getByRole("heading", { name: "About DSA Labs" }),
  ).toBeVisible();
  await expect(
    about.getByRole("heading", { name: "Dynamic Programming" }),
  ).toBeVisible();
  await expect(
    about.getByRole("link", { name: "Explore Dynamic Programming" }),
  ).toHaveAttribute("href", "#dp");
});

test("the directory and global tools reach the same simulator", async ({
  page,
}) => {
  await page.goto("/#home");
  const directory = page.locator(".home-directory");
  const links = (locator) =>
    locator.locator("a").evaluateAll((nodes) => nodes.map((node) => node.hash));
  expect(await links(directory)).toEqual(await links(page.locator(".top nav")));
  await directory.getByText("Open Complexity Simulator").click();
  const main = page.locator("#complexityView");
  await expect(main).toContainText("400,000 bytes");
  await expect(main).not.toContainText("Two rolling rows");
  await main.getByRole("button", { name: "Grid DP" }).click();
  await expect(main).toContainText("200,000,000 bytes");
  await expect(main).toContainText("Two rolling rows");
  await main.getByLabel("Limit (MiB)").fill("128");
  await expect(main.locator(".sim-memory.over")).toContainText(
    "Full allocation",
  );
  await main.getByLabel("Input size (n)", { exact: true }).fill("1000000000");
  await expect(main.getByLabel("Rows", { exact: true })).toHaveValue(
    "1000000000",
  );
  await expect(main).not.toContainText(/NaN|Infinity/);
  await main.getByLabel("Rows", { exact: true }).fill("0");
  await expect(main.locator("[data-memory]")).not.toContainText(
    "Full allocation",
  );
  await main.getByRole("button", { name: "Reset" }).click();
  await expect(main).toContainText("400,000 bytes");
  await page.locator(".top").getByText("Playground").click();
  await expect(page).toHaveURL(/#playground$/);
  await page.getByRole("button", { name: "Navigation menu" }).click();
  await page
    .locator("#siteMenu [data-tools]")
    .getByText("Complexity Simulator")
    .click();
  await expect(main).toBeVisible();
});

test("simulator examples lead to searchable lessons and the advertised DP approach", async ({
  page,
}) => {
  await page.goto("/#complexity");
  const groups = page.locator(".sim-examples");
  await expect(groups).toHaveCount(8);
  for (const group of await groups.all()) {
    expect(await group.locator("a").count()).toBeGreaterThanOrEqual(2);
  }
  const log = groups.filter({ hasText: "Binary search" });
  const trigger = page.getByRole("button", { name: "Examples for O(log n)" });
  const nextRow = page.locator(".sim-row").nth(1);
  const rowPosition = () => nextRow.evaluate((row) => row.offsetTop);
  const initialY = await rowPosition();
  await trigger.click();
  await expect(log).toBeVisible();
  expect(await rowPosition()).toBe(initialY);
  await page.keyboard.press("Escape");
  await expect(log).toBeHidden();
  await trigger.click();
  await log.getByRole("link", { name: /Binary search/ }).click();
  await expect(log).toBeHidden();
  const lab = page.locator(".algo-lab");
  await lab.locator(".progress").press("End");
  await expect(lab).toContainText("Found 16 at index 5");
  await expect(lab).toContainText("Probes 2");
  await lab.getByLabel("Target").fill("8");
  await lab.getByText("Apply").click();
  await lab.locator(".progress").press("End");
  await expect(lab).toContainText("8 is absent");
  await page.goto("/#algorithms");
  const directory = page.locator("#algorithmsView");
  await directory.getByLabel("Find an algorithm").fill("Fibonacci");
  await directory.getByLabel("Time complexity").selectOption("O(n)");
  await directory.getByLabel("Extra space").selectOption("O(n)");
  await directory.locator(".algo-list a").click();
  await expect(
    page.locator('#dpView [data-method="table"]:visible'),
  ).toHaveAttribute("aria-pressed", "true");
});

test("factorial examples open a branching tree and compare counts without enumeration", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#complexity");
  const preset = page.getByRole("button", { name: "Permutation search · O(n!)" });
  await expect(preset).toBeInViewport();
  const jump = page.getByRole("button", { name: "Jump to O(n!) estimate" });
  await jump.click();
  const factorial = page.locator(".sim-row").filter({ hasText: "O(n!)" });
  await expect(factorial).toBeInViewport();
  await expect(factorial.locator("button")).toBeFocused();
  await expect(factorial.locator(":scope > div").nth(1)).toHaveText("Very large");
  await expect(factorial.locator(":scope > div").last()).toHaveText(
    /Very large\s*Over budget/,
  );
  await preset.click();
  await expect(factorial).toContainText("3,628,800");
  await expect(factorial).toContainText("Within budget");
  await expect(factorial).not.toContainText("Very large");
  await page
    .getByRole("button", { name: "Examples for O(n!)", exact: true })
    .click();
  await page
    .getByRole("link", { name: /Permutations by backtracking/ })
    .click();
  const main = page.locator("main:visible");
  await expect(main.locator(".order-tree g")).toHaveCount(16);
  await main.getByRole("button", { name: "Next result" }).click();
  await expect(main.locator(".orders")).toHaveText("1 2 3");
  await main.getByRole("button", { name: "Jump to end" }).click();
  await expect(main.locator(".orders span")).toHaveCount(6);
  await main.getByLabel("Values").fill("1 1 2");
  await main.getByText("Apply", { exact: true }).click();
  await expect(main.getByRole("alert")).toContainText("distinct");
  await main.getByLabel("Number of distinct items").press("End");
  await expect(main.locator("[data-totals]")).toContainText(
    "2,432,902,008,176,640,000",
  );
  await main
    .getByRole("link", { name: "Follow the factorial calculation" })
    .click();
  await expect(
    page.getByRole("link", { name: "Explore the permutation tree" }),
  ).toBeVisible();
});
