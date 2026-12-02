import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import process from "node:process";
process.chdir(fileURLToPath(new URL("../../", import.meta.url)));
const fixture = JSON.parse(
  fs.readFileSync("backend/knowledge_base/candidates/synthetic.json", "utf8"),
);
(async () => {
  const browser = await chromium.launch({
    ...(process.env.KO14_CHROME_PATH
      ? { executablePath: process.env.KO14_CHROME_PATH }
      : {}),
    headless: true,
  });
  const records = [],
    errors = [],
    failed = [],
    httpErrors = [];
  try {
    const page = await browser.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("requestfailed", (r) => failed.push(r.url()));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) httpErrors.push(`${r.status()} ${r.url()}`);
    });
    await page.addInitScript(() =>
      sessionStorage.setItem("ko14_admin_key", "browser-test"),
    );
    async function go(route) {
      await page.goto("http://127.0.0.1:5189/#/" + route);
      await page.waitForLoadState("networkidle");
    }
    for (const [w, h] of [
      [1440, 900],
      [1280, 800],
      [1024, 768],
      [768, 1024],
      [390, 844],
    ]) {
      await page.setViewportSize({ width: w, height: h });
      await page.waitForTimeout(200);
      await go("app/technical");
      await page
        .getByRole("button", { name: "Investigate", exact: true })
        .first()
        .waitFor();
      if ((await page.locator(".domain-card").count()) !== 6)
        throw Error("Domain card count");
      await expect(page.locator(".domain-card svg")).toHaveCount(6);
      await page.evaluate(() => document.fonts.ready);
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
        throw Error("Overflow " + w);
      await page.screenshot({
        path: "docs/screenshots/consolidation/after-" + w + ".png",
        fullPage: false,
      });
      records.push("Grid " + w + "x" + h + " passed");
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    for (let i = 0; i < 6; i++) {
      await go("app/technical");
      await page.getByRole("button", { name: "Investigate", exact: true }).nth(i).click();
      if (i === 1) {
        await page.getByText("Historical classification", { exact: true }).click();
        await page.getByLabel("Historical term").fill("de-keti");
        await page.getByLabel("Crop", { exact: true }).selectOption("kurakkan");
        await page.getByLabel("Relative size").selectOption("smaller");
        await page
          .getByRole("button", { name: "Classify historical term", exact: true })
          .click();
        await page.locator('[data-code="kurakkan_form"]').waitFor();
        records.push("Embedded historical classification passed");
      }
      if (i % 2)
        await page.getByRole("button", { name: "Advanced", exact: true }).click();
      await page
        .getByRole("button", { name: "Start investigation", exact: true })
        .click();
      await page
        .getByRole("button", { name: "Finish with available evidence", exact: true })
        .waitFor();
      await page.getByRole("tab", { name: "Reasoning", exact: true }).click();
      if (!(await page.locator("pre").first().textContent()).includes("STR-"))
        throw Error("Native strategy trace missing");
      await page
        .getByRole("button", { name: "Expert / Academic View", exact: true })
        .click();
      await page.getByRole("tab", { name: "Overview", exact: true }).click();
      await page
        .getByRole("button", { name: "Finish with available evidence", exact: true })
        .click();
      await page
        .getByText(
          "Further independent evidence is needed; deferred reports remain unresolved.",
          {
            exact: false,
          },
        )
        .waitFor();
      records.push(
        "Domain " +
          (i + 1) +
          " guided/advanced, native trace and deferred completion passed",
      );
    }

    await go("app/technical");
    await page.getByRole("button", { name: "Investigate", exact: true }).nth(4).click();
    await page.getByRole("button", { name: "Start investigation", exact: true }).click();
    await page.getByRole("button", { name: /^yes$/i }).click();
    await page.locator('[data-code="abrasion_possible"]').first().waitFor();
    await page.getByRole("button", { name: /^no$/i }).click();
    await expect(page.locator('[data-code="abrasion_possible"]').first()).toContainText(
      "Contradicted",
    );
    await page
      .getByRole("button", { name: "Revise evidence / Advanced", exact: true })
      .click();
    await page.getByLabel("Abrasion", { exact: true }).selectOption("yes");
    await page.waitForLoadState("networkidle");
    await page
      .getByRole("button", { name: "Expert / Academic View", exact: true })
      .click();
    for (const [width, height] of [
      [1440, 900],
      [1280, 800],
      [1024, 768],
      [768, 1024],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(200);
      await expect(page.locator("#root header")).toHaveCount(1);
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
        throw Error("Active overflow " + width);
      await page.screenshot({
        path: "docs/screenshots/consolidation/active-" + width + ".png",
      });
      records.push("Active layout " + width + "x" + height + " passed");
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.screenshot({ path: "docs/screenshots/consolidation/active-academic.png" });
    await page
      .getByRole("link", { name: "Open Inference Laboratory", exact: true })
      .click();
    await page.getByLabel("Play trace").waitFor();
    if (!(await page.locator("pre").first().textContent()).includes("technical-input"))
      throw Error("Native technical memory missing");
    records.push(
      "Surface competition, differentiation, observation revision and native technical Laboratory verified",
    );
    await page.screenshot({
      path: "docs/screenshots/consolidation/laboratory.png",
      fullPage: false,
    });
    for (const route of [
      "",
      "app",
      "app/inference",
      "app/knowledge",
      "app/rules",
      "app/acquisition",
      "app/review",
      "app/sources",
      "app/evaluation",
    ]) {
      await go(route);
      if (!(await page.locator("body").textContent()).trim())
        throw Error("Empty route " + route);
      records.push("Live browser route " + (route || "landing") + " opened");
    }

    // Complete acquisition and review through visible controls in the isolated database.
    await go("app/acquisition");
    await page.getByLabel("Knowledge Statement", { exact: true }).fill(fixture.statement);
    await page.locator("#acqScope").selectOption("synthetic-demo");
    await page
      .getByRole("button", { name: "Analyze Statement in CLIPS", exact: true })
      .click();
    await page.getByLabel("Source ID", { exact: true }).fill(fixture.source_id);
    await page.getByLabel("Section", { exact: true }).fill(fixture.section);
    await page.getByLabel("Tool", { exact: true }).selectOption(fixture.tool);
    await page
      .getByLabel("Conclusion Action", { exact: true })
      .selectOption(fixture.conclusion);
    for (const [key, name] of [
      ["terminology", "Terminology"],
      ["alternatives", "Alternatives"],
      ["differentiation", "Differentiation"],
      ["exceptions", "Exceptions (Narrative)"],
    ])
      await page.getByLabel(name, { exact: true }).fill(fixture[key]);
    for (const [key, value] of Object.entries(fixture.conditions))
      await page.getByLabel("Condition " + key, { exact: true }).selectOption(value);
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
      .fill("Synthetic browser acceptance exercise only");
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Approve & Activate", exact: true })
      .click();
    await page.getByText("Review queue is empty", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Rollback to v1", exact: true }).click();
    await page
      .getByLabel("Reviewer reason", { exact: true })
      .fill("Restore isolated browser baseline");
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Rollback to v1", exact: true })
      .click();
    await page.getByText("Knowledge Version History (3)", { exact: true }).waitFor();
    records.push(
      "Synthetic acquisition, structured editing, CLIPS validation, submission, authorized activation and append-only rollback passed in browser",
    );
    await page.screenshot({ path: "docs/screenshots/consolidation/review.png" });
    await go("app/evaluation");
    await page
      .locator("section")
      .filter({
        has: page.getByRole("heading", {
          name: "Technical demonstrations · Synthetic data",
          exact: true,
        }),
      })
      .locator("summary")
      .first()
      .click();
    await page
      .getByRole("button", { name: "Launch synthetic scenario", exact: true })
      .first()
      .click();
    await page
      .getByRole("button", { name: "Finish with available evidence", exact: true })
      .waitFor();
    records.push("Synthetic scenario launch passed");
    await go("app/technical");
    await page.getByRole("button", { name: /Language/ }).click();
    await page.waitForTimeout(200);
    if (
      (await page.getByRole("button", { name: "විමර්ශනය කරන්න", exact: true }).count()) !== 6
    )
      throw Error("Sinhala grid");
    await page.screenshot({
      path: "docs/screenshots/consolidation/sinhala.png",
      fullPage: false,
    });
    await page.getByRole("button", { name: /Theme|තේමාව/ }).click();
    await page.waitForTimeout(200);
    await page.screenshot({
      path: "docs/screenshots/consolidation/light.png",
      fullPage: false,
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.keyboard.press("Tab");
    records.push("Sinhala, theme switch, reduced motion and keyboard focus exercised");
    // Existing saved assessments and the original Inference Laboratory use their real backend data.
    const c = await (
      await fetch("http://127.0.0.1:18999/api/v1/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tool: "mammoty",
          observations: { deformation: "yes", persistent: "yes" },
        }),
      })
    ).json();
    await page.evaluate(() => localStorage.setItem("ko14_locale", "en"));
    await go("app/consultation/" + c.id + "/explanation");
    await page
      .getByRole("button", { name: "Expert / Academic View", exact: true })
      .click();
    await page.getByRole("button", { name: "User View", exact: true }).click();
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Export JSON", exact: true }).click();
    await (await downloadPromise).saveAs("/private/tmp/ko14-consolidation-export.json");
    await page.evaluate(() => {
      window.print = () => {
        document.body.dataset.printInvoked = "yes";
      };
    });
    await page.getByRole("button", { name: "Print / Save PDF", exact: true }).click();
    await expect(page.locator("#ko14-print-report")).toHaveCount(1);
    await page.pdf({ path: "/private/tmp/ko14-consolidation-print.pdf", format: "A4" });
    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    await go("app/inference?consultationId=" + c.id);
    records.push(
      "Pinned implement explanation, User/Academic views, print PDF and native laboratory opened",
    );
    if (errors.length) throw Error(errors.join("\n"));
    if (failed.length) throw Error("Failed requests " + failed.join("\n"));
    if (httpErrors.length) throw Error("HTTP failures " + httpErrors.join("\n"));
    fs.writeFileSync(
      "docs/screenshots/consolidation/browser-results.json",
      JSON.stringify(
        { records, consoleErrors: errors, networkFailures: failed, httpErrors },
        null,
        2,
      ),
    );
    console.log(records.join("\n"));
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
