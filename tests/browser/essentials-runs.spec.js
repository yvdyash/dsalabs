import { test, expect } from "@playwright/test";
import { essentials } from "../../library/essentials/index.js";

for (const lang of ["cpp", "java", "python"]) {
  test(`${lang} starters match the array and factorial lessons`, async ({ page }) => {
    test.setTimeout(450000);
    for (const [id, lesson] of Object.entries(essentials)) {
      await test.step(id, async () => {
        await page.goto("/#playground/pattern-" + id + "?lang=" + lang);
        await expect(page.locator("#pgAlgorithm")).toHaveText(lesson.title);
        await expect(page.locator("#visualizeRun")).toBeHidden();
        await page.locator("#run").click();
        await expect(page.locator("#runStatus")).toHaveText(
          /^(Finished|Stopped)$/,
          { timeout: 60000 },
        );
        expect(await page.locator("#stderr").textContent(), id).toBe("");
        const result = lesson
          .run(lesson.values, lesson.target, lesson.second ?? lesson.end)
          .at(-1).answer;
        const answer =
          id === "remove-duplicates" ? [result.length, ...result] : result;
        const expected = Array.isArray(answer)
          ? answer.join(" ")
          : String(answer);
        await expect(page.locator("#stdout")).toHaveText(expected);
      });
    }
  });
}
