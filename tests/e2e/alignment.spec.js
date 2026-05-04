import { expect, test } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const evidenceDir = path.resolve(".sisyphus/evidence");
const alignedDesktopScreenshot = path.join(evidenceDir, "official-kit-task-5-aligned-desktop.png");
const labelRegressionEvidence = path.join(evidenceDir, "official-kit-task-5-label-regression.txt");

const menuLabels = ["Adrian's Portfolio", "Projects", "Testimonials", "Contact", "Resume"];
const heroLabels = ["Apple MacOS", "Portfolio"];
const desktopLabels = ["Project 1", "SnapCast", "Project 2", "Converso", "Project 3", "PrepWise", "Resume.pdf"];
const dockLabels = ["Finder", "Safari", "Photos", "Contact", "Resume", "Terminal", "Trash"];

const waitForDesktopToSettle = async (page) => {
  await page.getByTestId("menu-bar").waitFor({ state: "visible" });
  await page.getByTestId("dock").waitFor({ state: "visible" });
  await page.waitForTimeout(3000);
};

const attachConsoleErrorCapture = (page) => {
  const consoleErrors = [];

  page.on("pageerror", (error) => {
    consoleErrors.push(error.message);
  });

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });

  return consoleErrors;
};

const expectNoHorizontalOverflow = async (page) => {
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const documentWidth = document.documentElement.clientWidth;
        const bodyScrollWidth = document.body.scrollWidth;
        const documentScrollWidth = document.documentElement.scrollWidth;

        return Math.max(bodyScrollWidth, documentScrollWidth) <= documentWidth;
      }),
    )
    .toBe(true);
};

const expectLabelsPresent = async (page, labels) => {
  for (const label of labels) {
    await expect(page.getByText(label, { exact: true }).first()).toBeAttached();
  }
};

test.describe("visual alignment regression", () => {
  test("keeps the desktop labels aligned and launchable", async ({ page }) => {
    test.setTimeout(45000);

    mkdirSync(evidenceDir, { recursive: true });
    const consoleErrors = attachConsoleErrorCapture(page);

    await page.setViewportSize({ width: 1440, height: 1024 });
    await page.goto("/");
    await waitForDesktopToSettle(page);

    await expect(page.getByTestId("menu-bar")).toBeVisible();
    await expect(page.getByTestId("dock")).toBeVisible();
    await expectLabelsPresent(page, [...menuLabels, ...heroLabels, ...desktopLabels, ...dockLabels]);

    await page.getByTestId("desktop-icon-project-1").click();
    await expect(page.getByTestId("window-projects")).toBeVisible();
    await expect(page.getByTestId("project-card").first()).toBeVisible();

    const popupPromise = page.waitForEvent("popup");
    const resumeRequestPromise = page.context().waitForEvent("request", {
      predicate: (request) => request.url().includes("/files/resume.pdf"),
    });
    await page.getByTestId("desktop-icon-resume").click();
    const [popup, resumeRequest] = await Promise.all([popupPromise, resumeRequestPromise]);
    expect(resumeRequest.url()).toContain("/files/resume.pdf");
    await popup.close();

    await expectNoHorizontalOverflow(page);

    await page.screenshot({
      path: alignedDesktopScreenshot,
      fullPage: true,
      mask: [page.locator(".menu-bar__status")],
    });

    writeFileSync(
      labelRegressionEvidence,
      [
        "Official kit task 5 label regression evidence",
        `Viewport: 1440x1024`,
        `Menu labels: ${menuLabels.join(", ")}`,
        `Hero labels: ${heroLabels.join(", ")}`,
        `Desktop labels: ${desktopLabels.join(", ")}`,
        `Dock labels: ${dockLabels.join(", ")}`,
        "Desktop icon launch: Project 1 opened the Projects window",
        "Resume icon launch: Resume.pdf opened a popup and requested /files/resume.pdf",
        "Horizontal overflow: none",
        "Console errors: none",
      ].join("\n"),
    );

    expect(consoleErrors).toEqual([]);
  });

  test("keeps the mobile layout readable and launchable", async ({ page }) => {
    const consoleErrors = attachConsoleErrorCapture(page);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await waitForDesktopToSettle(page);

    await expect(page.getByText("Apple MacOS", { exact: true })).toBeVisible();
    await expect(page.getByText("Portfolio", { exact: true })).toBeVisible();
    await expect(page.getByTestId("dock")).toBeVisible();

    await page.getByTestId("dock-terminal").click();
    await expect(page.getByTestId("window-terminal")).toBeVisible();
    await expectNoHorizontalOverflow(page);

    expect(consoleErrors).toEqual([]);
  });
});
