import { expect, test } from "@playwright/test";

test.describe("KO14 academic interface", () => {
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
    await page.getByRole("button", { name: "Investigate", exact: true }).nth(4).click();
    await page.getByRole("button", { name: "Start investigation", exact: true }).click();
    await expect(
      page.getByText("Guided evidence question", { exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: /^Yes$/i }).click();
    await page.getByRole("link", { name: /Open Inference Laboratory/i }).click();
    await expect(page.getByText(/Strategy: BREADTH \+ Salience/i)).toBeVisible();
  });

  test("rule explorer shows real CLIPS rule and relative path", async ({ page }) => {
    await page.goto("/#/app/rules?id=QST-TASK-EVIDENCE");
    await expect(
      page.getByText(/backend\/expert_system\/rules\/questioning.clp:/),
    ).toBeVisible();
  });
});
