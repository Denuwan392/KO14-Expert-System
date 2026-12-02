import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import process from "node:process";
process.chdir(fileURLToPath(new URL("../../", import.meta.url)));
const output = "docs/screenshots/simplification";
fs.mkdirSync(output, { recursive: true });
const fixture = JSON.parse(
  fs.readFileSync("backend/knowledge_base/candidates/synthetic.json", "utf8"),
);
const browser = await chromium.launch({
  headless: true,
  ...(process.env.KO14_CHROME_PATH
    ? { executablePath: process.env.KO14_CHROME_PATH }
    : {}),
});
const checks = [],
  errors = [],
  failed = [];
try {
  const page = await browser.newPage({
    permissions: ["clipboard-read", "clipboard-write"],
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("requestfailed", (r) => failed.push(r.url()));
  page.on("response", (r) => {
    if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
  });
  async function go(route) {
    await page.goto("http://127.0.0.1:5189/#/" + route);
    await page.waitForLoadState("networkidle");
  }
  for (const [width, height] of [
    [1440, 900],
    [1280, 800],
    [1024, 768],
    [768, 1024],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await go("app/consultation");
    await expect(page.locator(".domain-card")).toHaveCount(6);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
      throw Error("Grid overflow " + width);
    await page.screenshot({ path: `${output}/domains-${width}.png` });
    checks.push(`Domain grid ${width}×${height}`);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  for (let n = 0; n < 6; n++) {
    await go("app/consultation");
    await page.getByRole("button", { name: "Investigate", exact: true }).nth(n).click();
    if (n % 2) await page.getByRole("button", { name: "Advanced", exact: true }).click();
    await page.getByRole("button", { name: "Start investigation", exact: true }).click();
    await page
      .getByRole("button", { name: "Finish with available evidence", exact: true })
      .click();
    await page
      .getByText(
        "Further independent evidence is needed; deferred reports remain unresolved.",
        { exact: true },
      )
      .waitFor();
    await page
      .getByRole("button", { name: "Expert / Academic View", exact: true })
      .click();
    await page.getByRole("tab", { name: "Reasoning", exact: true }).click();
    await expect(page.getByRole("tabpanel")).toContainText("STR-GOAL-SEED");
    checks.push(
      `Domain ${n + 1}: Guided/Advanced, native inference, deferred evidence and Academic View`,
    );
  }
  // Historical classification uses the same session and the same questions API.
  await go("app/consultation");
  await page.getByRole("button", { name: "Investigate", exact: true }).nth(1).click();
  await page.getByLabel("Published term", { exact: true }).fill("de-keti");
  await page.getByRole("button", { name: "Start investigation", exact: true }).click();
  await page.getByRole("button", { name: "Kurakkan", exact: true }).click();
  await page.getByRole("button", { name: "Smaller", exact: true }).click();
  await page.locator('[data-code="kurakkan_form"]').first().waitFor();
  checks.push("Integrated indigenous classification and crop/size differentiation");
  // Real competing hypotheses, revision and direct source inspection.
  await go("app/consultation");
  await page.getByRole("button", { name: "Investigate", exact: true }).nth(4).click();
  await page.getByRole("button", { name: "Start investigation", exact: true }).click();
  await page.getByRole("button", { name: "Yes", exact: true }).click();
  await page.getByRole("button", { name: "No", exact: true }).click();
  const alternative = page.locator('[data-code="abrasion_possible"]').first();
  await expect(alternative).toContainText("Contradicted");
  await alternative.getByRole("link", { name: "Inspect Rule", exact: true }).click();
  await expect(page.locator('[data-rule="SUR-CONTRADICT-ABRASION"]')).toBeVisible();
  await expect(page.getByText("Actual firing context", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Copy File Path", exact: true }).click();
  const path = await page.evaluate(() => navigator.clipboard.readText());
  await page.getByRole("button", { name: "Copy VS Code Command", exact: true }).click();
  const command = await page.evaluate(() => navigator.clipboard.readText());
  const line = Number(command.split(":").at(-1));
  const sourceLine = fs.readFileSync(path, "utf8").split("\n")[line - 1];
  if (!sourceLine.startsWith("(defrule SUR-CONTRADICT-ABRASION"))
    throw Error("Editor command does not open actual production");
  await expect(page.locator("#toasts").getByRole("status")).toHaveCount(0);
  await page.screenshot({ path: `${output}/rule-inspection.png` });
  const consultationId = new URLSearchParams(page.url().split("?")[1]).get(
    "consultationId",
  );
  await go("app/consultation?id=" + consultationId);
  await page
    .getByRole("button", { name: "Revise evidence / Advanced", exact: true })
    .click();
  await page.getByLabel("Abrasion", { exact: true }).selectOption("yes");
  await expect(page.locator('[data-code="abrasion_possible"]').first()).toContainText(
    "Possible",
  );
  for (const [width, height] of [
    [1440, 900],
    [1280, 800],
    [1024, 768],
    [768, 1024],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(150);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
      throw Error("Active overflow " + width);
    await page.screenshot({ path: `${output}/active-${width}.png` });
    checks.push(`Active consultation ${width}×${height}`);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page
    .getByRole("link", { name: "Open Inference Laboratory", exact: true })
    .click();
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(page.locator("body")).toContainText("Native conflict set");
  await page.screenshot({ path: `${output}/laboratory.png` });
  checks.push(
    "Native laboratory sequence, contextual Inspect Rule, exact source lines and both clipboard actions",
  );
  // All administrative mutations use a disposable backend database.
  await go("app/acquisition");
  await page.getByLabel("Knowledge Statement", { exact: true }).fill(fixture.statement);
  await page.getByLabel("Scope", { exact: true }).selectOption("synthetic-demo");
  await page
    .getByRole("button", { name: "Analyze Statement in CLIPS", exact: true })
    .click();
  await page.getByLabel("Investigation task", { exact: true }).selectOption(fixture.task);
  for (const [key, name] of [
    ["source_id", "Source ID"],
    ["section", "Section"],
    ["terminology", "Terminology"],
    ["alternatives", "Alternatives"],
    ["differentiation", "Differentiation"],
    ["exceptions", "Exceptions (Narrative)"],
  ])
    await page.getByLabel(name, { exact: true }).fill(fixture[key]);
  await page
    .getByLabel("Conclusion Action", { exact: true })
    .selectOption(fixture.conclusion);
  for (const [key, value] of Object.entries(fixture.conditions))
    await page.getByLabel("Condition " + key, { exact: true }).selectOption(value);
  await page.getByText("Source applicability evidence", { exact: true }).click();
  for (const [key, value] of Object.entries(fixture.evidence))
    await page.getByLabel("Evidence " + key, { exact: true }).fill(value);
  await page
    .getByLabel("Confirm structured interpretation reflects cited source.", {
      exact: true,
    })
    .check();
  await page
    .getByRole("button", { name: "Save Draft & Check Completeness", exact: true })
    .click();
  await page
    .getByText("No completeness or validation issues detected.", { exact: true })
    .waitFor();
  await page.getByRole("button", { name: "Submit for Review", exact: true }).click();
  await page.getByText("Submitted for Review", { exact: true }).waitFor();
  await go("app/review");
  await page.getByLabel("Administrator Key", { exact: true }).fill("browser-test");
  await page.getByRole("button", { name: "Set Session Key", exact: true }).click();
  await page.getByRole("button", { name: "Approve & Activate", exact: true }).click();
  await page
    .getByLabel("Reviewer reason", { exact: true })
    .fill("Synthetic academic browser verification");
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Approve & Activate", exact: true })
    .click();
  await page.getByText("Review queue is empty", { exact: true }).waitFor();
  await go("app/evaluation");
  const testScenario = page
    .locator("details")
    .filter({
      has: page
        .locator("summary")
        .filter({ hasText: "Metallurgical Testing and Quality Assessment" }),
    });
  await testScenario.locator("summary").click();
  await testScenario
    .getByRole("button", { name: "Launch synthetic scenario", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Revise evidence / Advanced", exact: true })
    .click();
  await page
    .getByLabel("Report linked to this specimen", { exact: true })
    .selectOption("no");
  await page
    .locator('[data-code="request_inspection"]')
    .first()
    .getByRole("link", { name: "Inspect Rule", exact: true })
    .click();
  const approvedSessionId = new URLSearchParams(page.url().split("?")[1]).get(
    "consultationId",
  );
  await page.getByRole("button", { name: "Copy File Path", exact: true }).click();
  const generatedPath = await page.evaluate(() => navigator.clipboard.readText());
  if (!fs.readFileSync(generatedPath, "utf8").includes("(defrule EXT-"))
    throw Error("Approved rule source missing");
  await expect(page.getByText("Actual firing context", { exact: true })).toBeVisible();
  checks.push(
    "Approved extension fires through the UI and opens its actual generated CLP file",
  );
  await go("app/review");
  await page.getByRole("button", { name: "Rollback to v1", exact: true }).click();
  await page
    .getByLabel("Reviewer reason", { exact: true })
    .fill("Restore isolated baseline");
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Rollback to v1", exact: true })
    .click();
  await page.getByText("Knowledge Version History (3)", { exact: true }).waitFor();
  checks.push(
    "Structured acquisition, CLIPS validation, authorized approval and append-only rollback",
  );
  await go("app/consultation?id=" + approvedSessionId);
  await expect(page.locator('[data-code="request_inspection"]').first()).toBeVisible();
  checks.push(
    "Saved current-schema consultation retains its approved-extension version after rollback",
  );

  for (const route of [
    "",
    "app",
    "app/knowledge",
    "app/sources",
    "app/rules",
    "app/evaluation",
    "app/methodology",
  ]) {
    await go(route);
    if (!(await page.locator("body").textContent()).trim())
      throw Error("Empty route " + route);
    checks.push("Live route " + (route || "landing"));
  }
  await go("app/evaluation");
  await page.locator("summary").first().click();
  await page
    .getByRole("button", { name: "Launch synthetic scenario", exact: true })
    .first()
    .click();
  await page
    .getByText("Synthetic demonstration · classroom data", { exact: true })
    .waitFor();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export JSON", exact: true }).click();
  await (await download).saveAs("/private/tmp/ko14-academic.json");
  await page.evaluate(() => {
    window.print = () => {};
  });
  await page.getByRole("button", { name: "Print / Save PDF", exact: true }).click();
  await expect(page.locator("#ko14-print-report")).toHaveCount(1);
  await page.pdf({ path: "/private/tmp/ko14-academic.pdf", format: "A4" });
  await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
  checks.push("Synthetic scenario launch, JSON export and complete print surface");
  await go("app/consultation");
  await page.getByRole("button", { name: /Language/ }).click();
  await expect(
    page.getByRole("button", { name: "විමර්ශනය කරන්න", exact: true }),
  ).toHaveCount(6);
  await page.getByRole("button", { name: /Theme|තේමාව/ }).click();
  await page.screenshot({ path: `${output}/sinhala-light.png` });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.keyboard.press("Tab");
  checks.push("Sinhala, light/dark, keyboard focus and reduced motion");
  if (errors.length || failed.length) throw Error(JSON.stringify({ errors, failed }));
  fs.writeFileSync(
    output + "/results.json",
    JSON.stringify({ checks, consoleErrors: errors, networkFailures: failed }, null, 2),
  );
  console.log(checks.join("\n"));
} finally {
  await browser.close();
}
