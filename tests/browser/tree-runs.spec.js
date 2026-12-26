import { test, expect } from "@playwright/test";
import { treeNames } from "../../trees/model.js";
const results = {
  preorder: "Order: 1 2 4 5 3 6 7",
  postorder: "Order: 4 5 2 6 7 3 1",
  levelorder: "Order: 1 2 3 4 5 6 7",
  depths: "Parents: -1 1 1 2 2 3 3 Depths: 0 1 1 2 2 2 2",
  subtrees: "Sizes: 7 3 3 1 1 1 1",
  diameter: "Diameter: 4 edges",
};
for (const lang of ["cpp", "java", "python"]) {
  test(
    lang + " tree starters replay the reference decisions",
    async ({ page }) => {
      test.setTimeout(240000);
      await page.goto("/#playground");
      await page.locator("#language").selectOption(lang);
      for (const [id, name] of Object.entries(treeNames)) {
        await test.step(name, async () => {
          await page.locator("#browseStarters").click();
          await page
            .locator("#starterLibrary button")
            .filter({ hasText: name })
            .click();
          await expect(page.locator("#pgAlgorithm")).toHaveText(name);
          await page.locator("#visualizeRun").click();
          await expect(page.locator("#runStatus")).toHaveText(
            /^(Finished|Stopped)$/,
            { timeout: 60000 },
          );
          expect(await page.locator("#stderr").textContent()).toBe("");
          await expect(page.locator("#stdout")).toHaveText(results[id]);
          await page.locator("#replay .compare").click();
          await expect(page.locator("#replay .comparison")).toContainText(
            "The recorded decisions match.",
          );
          await page.getByRole("button", { name: "Back to code" }).click();
        });
      }
    },
  );
}
