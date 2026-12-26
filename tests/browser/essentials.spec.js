import { test, expect } from "@playwright/test";
import { entries } from "../../library/catalog.js";
import { essentials } from "../../library/essentials/index.js";
import { memberships } from "../../library/topics.js";

test("all catalog lessons have topic links and two worked problems", async ({
  page,
}) => {
  test.setTimeout(90000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 360, height: 810 });
  for (const entry of entries) {
    await test.step(entry.id, async () => {
      expect(memberships(entry.id).length).toBeGreaterThan(0);
      await page.goto("/" + entry.href);
      const problems = page.locator("main:visible .pattern-practice:visible");
      const buttons = problems.locator(":scope > button");
      await expect(buttons).toHaveCount(2);
      for (let i = 0; i < 2; i++) {
        await buttons.nth(i).click();
        const popover = problems.locator("article:popover-open");
        await expect(popover).toHaveAttribute(
          "id",
          "problem-" + entry.id + "-" + i,
        );
        await expect(popover.locator("pre")).toHaveCount(2);
        await expect(popover).toContainText("Explanation");
        const box = await popover.boundingBox();
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(360);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.y + box.height).toBeLessThanOrEqual(810);
        await page.keyboard.press("Escape");
        await expect(popover).toHaveCount(0);
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(361);
    });
  }
  expect(errors).toEqual([]);
});

test("all Phase 1 visualizers play, rewind and finish on a tablet", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 960 });
  for (const [id, lesson] of Object.entries(essentials)) {
    await page.goto("/#algorithms/" + id);
    const main = page.locator(".pattern-layout");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      lesson.title,
    );
    await expect(main.getByRole("alert")).toBeEmpty();
    const bar = main.locator(".progress");
    await main.getByRole("button", { name: "Play", exact: true }).click();
    await main.getByRole("button", { name: "Pause" }).click();
    await bar.press("End");
    const frames = lesson.run(
      lesson.values,
      lesson.target,
      lesson.second ?? lesson.end,
    );
    await expect(main.getByRole("status")).toHaveText(frames.at(-1).text);
    await main.getByRole("button", { name: "Previous step" }).click();
    await expect(bar).toHaveValue(String(frames.length - 1));
    await main.getByRole("button", { name: "Restart" }).click();
    await expect(bar).toHaveValue("0");
    await expect(main.locator("[data-comparison] meter").first()).toBeVisible();
  }
});

test("shared DP lesson compares all approaches and carries a custom example into Playground", async ({
  page,
}) => {
  await page.goto("/#dp");
  await page
    .locator("#dpView .paths")
    .getByText(/Maximum subarray/)
    .click();
  const lab = page.locator(".pattern-layout");
  await lab.getByLabel("Values").fill("-8 -3 -6");
  await lab.getByText("Apply", { exact: true }).click();
  for (let index = 0; index < 3; index++) {
    await lab.locator("[data-approach]").selectOption({ index });
    await lab.locator(".progress").press("End");
    await expect(lab.getByRole("status")).toContainText("-3");
  }
  await lab.getByRole("button", { name: "View code" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Language").selectOption("python");
  await expect(dialog.locator("code")).toContainText("ending = best");
  await dialog.getByText("Open in Playground").click();
  await expect(page.locator("#stdin")).toHaveValue("3\n-8 -3 -6\n");
  await page.locator("#pgBack").click();
  await expect(lab.getByLabel("Values")).toHaveValue("-8 -3 -6");
  await page.getByRole("link", { name: "Arrays guide" }).click();
  await page.getByRole("link", { name: /Filter Algorithms by Arrays/ }).click();
  await expect(page.locator(".algo-list")).toContainText("Kadane");
  await expect(page.locator(".algo-list")).not.toContainText("Kruskal");
});

test("motion follows moving intervals and copies while the next button stays put", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 360, height: 820 });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const id of Object.keys(essentials)) {
    await page.goto("/#algorithms/" + id);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      essentials[id].title,
    );
    const result = await page
      .locator('.pattern-layout [aria-label="Next step"]')
      .evaluate((next) => {
        const start = next.getBoundingClientRect().top;
        const stage = document.querySelector(".pattern-layout .algo-stage");
        let moved = false,
          count = 0;
        while (!next.disabled && count++ < 300) {
          next.click();
          if (start !== next.getBoundingClientRect().top)
            return "controls shifted";
          if (document.documentElement.scrollWidth > 361) return "overflow";
          moved ||= stage.getAnimations({ subtree: true }).length > 0;
        }
        return next.disabled && moved ? "ok" : "missing animation";
      });
    expect(result, id).toBe("ok");
  }
  expect(errors).toEqual([]);
});

test("histogram shows the winning rectangle and window edits keep the last valid trace", async ({
  page,
}) => {
  await page.goto("/#algorithms/histogram");
  const lab = page.locator(".pattern-layout");
  await lab.getByLabel("Values").fill("2 2 2");
  await lab.getByRole("button", { name: "Apply" }).click();
  await lab.locator(".progress").press("End");
  await expect(lab.getByRole("status")).toContainText("3 × 2 = 6");
  await expect(lab.locator(".candidate-bars i")).toBeVisible();
  await page.goto("/#algorithms/window-maximum");
  await lab.getByLabel("Window size k").fill("2");
  await lab.getByRole("button", { name: "Apply" }).click();
  await lab.locator(".progress").press("End");
  await expect(lab.locator(".pattern-lane").last().locator("b")).toHaveText([
    "3",
    "3",
    "-1",
    "5",
    "5",
    "6",
  ]);
  await lab.getByLabel("Window size k").fill("8");
  await lab.getByRole("button", { name: "Apply" }).click();
  await expect(lab.getByRole("alert")).toContainText("Choose k");
  await expect(lab.locator(".pattern-lane").last().locator("b")).toHaveCount(6);
});
