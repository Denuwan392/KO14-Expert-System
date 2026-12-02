import { expect, test } from "@playwright/test";

test.describe("KO14 Migrated Frontend E2E", () => {
  test("landing page renders hero and enters workspace", async ({ page }) => {
    await page.goto("/#/");
    await expect(page.getByText("Ancient roots.")).toBeVisible();
    await expect(page.getByText("Living knowledge.")).toBeVisible();
    await page
      .getByRole("link", { name: /enter workspace/i })
      .first()
      .click();
    await expect(page).toHaveURL(/#\/app/);
    await expect(page.getByText("Engineering Intelligence Workspace")).toBeVisible();
  });

  test("consultation runs against live CLIPS backend and opens Inference Lab", async ({
    page,
  }) => {
    await page.goto("/#/app/consultation");
    await page.getByRole("button", { name: /start consultation/i }).click();
    await expect(page.getByText("Next evidence question", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: /^Yes$/i }).click();
    await page.getByRole("link", { name: /Open Inference Laboratory/i }).click();
    await expect(page.getByText(/Strategy: BREADTH \+ Salience/i)).toBeVisible();
  });

  test("rule explorer shows real CLIPS rule and relative path", async ({ page }) => {
    await page.goto("/#/app/rules?id=QST-MATERIAL-KNOWN-001");
    await expect(
      page.getByText("expert_system/rules/questioning/rules.clp"),
    ).toBeVisible();
  });
});
