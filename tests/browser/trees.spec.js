import { test, expect } from "@playwright/test";
import { treeNames } from "../../trees/model.js";
test("Trees guide, all tree lessons and editorials fit phone, tablet and desktop", async ({
  page,
}) => {
  test.setTimeout(60000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/#home");
    await page.getByText("Explore Trees", { exact: false }).first().click();
    await page.locator("#treesGuide select").selectOption("5");
    await expect(page.locator("#treesGuide svg")).toHaveAttribute(
      "aria-label",
      "Tree rooted at 5",
    );
    await page.getByText("Open Tree Visualizer").click();
    const main = page.locator("#treeView");
    for (const [id, title] of Object.entries(treeNames)) {
      await main.locator("#treeAlgorithm").selectOption(id);
      await main.locator(".progress").press("End");
      await expect(main.locator(".pill")).toHaveText("Result");
      await main.getByText("Read editorial").click();
      await expect(main.getByRole("dialog")).toContainText(title);
      await main.getByText("View a decision in my run").click();
      await expect(main.locator(".pill")).not.toHaveText("Result");
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
  }
  expect(errors).toEqual([]);
});
test("custom trees retain input, root and playback on return from Playground", async ({
  page,
}) => {
  await page.goto("/#trees/visualizer/subtrees");
  const main = page.locator("#treeView");
  await main.locator("textarea").fill("3 2\n1 2\n1 2");
  await main.getByText("Apply", { exact: true }).click();
  await expect(main.getByRole("alert")).toContainText("disconnected");
  await expect(main.locator(".stage-meta")).toContainText("7 vertices");
  await main.locator("[name=base]").selectOption("0");
  await main.locator("textarea").fill("3 2\n0 1\n1 2");
  await main.getByText("Apply", { exact: true }).click();
  await main.locator("#treeRoot").selectOption("2");
  await main.locator(".progress").press("End");
  await expect(main.getByRole("status")).toHaveText("Sizes: 1 2 3");
  await main.getByText("Open Playground").click();
  await expect(page.locator("#stdin")).toHaveValue("3 2\n0 1\n1 2\n2\n");
  await page.locator("#pgBack").click();
  await expect(main.getByRole("status")).toHaveText("Sizes: 1 2 3");
  await expect(main.locator("#treeRoot")).toHaveValue("2");
});

test("tree drawer, catalog, presets and graph navigation stay independent", async ({
  page,
}) => {
  await page.goto("/#home");
  await page.locator("#openSiteMenu").click();
  await page
    .locator("#treesMenu")
    .getByText("Visualizer", { exact: true })
    .click();
  await expect(page).toHaveURL(/#trees\/visualizer$/);
  await page.locator("#treePreset").selectOption("single");
  await expect(page.locator("#treeView .stage-meta")).toHaveText(
    "1 vertex · 0 edges",
  );
  await page.locator("#graphSubnav a").first().click();
  await page.getByText("Try Tree diameter", { exact: false }).click();
  await expect(page.locator("#treeView .stage-meta")).toHaveText(
    "7 vertices · 6 edges",
  );
  await page.locator("#treeView .progress").press("End");
  await expect(page.locator("#treeView [role=status]")).toHaveText(
    "Diameter: 4 edges",
  );
  await page.goto("/#algorithms?topic=trees");
  await expect(page.locator(".algo-list a")).toHaveCount(6);
  await page.goto("/#graphs/visualizer");
  await expect(page.locator("#graphSubnav a").last()).toHaveText(
    "Graph Visualizer",
  );
  await expect(page.locator("#algorithm")).toHaveValue("dfs");
});
