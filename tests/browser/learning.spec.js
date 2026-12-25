import { test, expect } from "@playwright/test";
import { entries } from "../../library/catalog.js";
import { checks } from "../../learning/checks.js";
import { concepts } from "../../learning/concepts.js";

test("all lessons explain prerequisites and allow another attempt", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 360, height: 810 });
  for (const { id, href } of entries) {
    await test.step(id, async () => {
      await page.goto("/" + href);
      const [keys, correct, question, a, b, reason] = checks[id];
      const start = page.locator("main:visible .study-start:visible");
      await start.locator("summary").click();
      for (const key of keys.split(" ")) {
        await expect(start.locator("dl")).toContainText(concepts[key][1]);
      }
      const quiz = page.locator("main:visible .study-check:visible");
      await expect(quiz).toContainText(question);
      const choices = quiz.locator("button");
      await expect(choices).toHaveText([a, b]);
      await choices.nth(1 - correct).click();
      const result = quiz.locator("[aria-live]");
      await expect(result).toHaveText("Try again. " + reason);
      await choices.nth(correct).click();
      await expect(result).toHaveText("Correct. " + reason);
      await expect(quiz.locator("[aria-pressed=true]")).toHaveCount(1);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(360);
    });
  }
});

test("first lesson continues the ticket example", async ({ page }) => {
  await page.goto("/#home");
  await page.getByText("New to DSA?", { exact: false }).click();
  await page.getByText("Step through the search", { exact: false }).click();
  await expect(page).toHaveURL(/#algorithms\/linear$/);
  await expect(page.locator("main:visible .study-example pre")).toContainText(
    "return i",
  );
});

test("Playground walkthrough runs the sample and its variation", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.goto("/#playground");
  await page.locator("main:visible .study-help summary").click();
  await page.getByText("Python maximum subarray starter").click();
  await expect(page.locator("#language")).toHaveValue("python");
  for (const [values, answer] of [
    ["-5 4 3", "7"],
    ["-5 -4 3", "3"],
  ]) {
    await page.locator("#stdin").fill("3\n" + values);
    await page.locator("#run").click();
    await expect(page.locator("#stdout")).toHaveText(answer, {
      timeout: 40000,
    });
  }
});
