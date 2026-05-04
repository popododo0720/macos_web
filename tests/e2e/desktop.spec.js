import { expect, test } from "@playwright/test";

const testIds = {
  dock: "dock",
  dockAbout: "dock-about",
  dockContact: "dock-contact",
  dockProjects: "dock-projects",
  menuBar: "menu-bar",
  windowAbout: "window-about",
  windowAboutClose: "window-about-close",
  windowAboutFrame: "window-about-frame",
  windowAboutTitlebar: "window-about-titlebar",
  windowContact: "window-contact",
  windowProjects: "window-projects",
};

const uncaughtErrors = [];

test.beforeEach(async ({ page }) => {
  uncaughtErrors.length = 0;

  page.on("pageerror", (error) => {
    uncaughtErrors.push(error.message);
  });

  page.on("console", (message) => {
    if (message.type() === "error") {
      uncaughtErrors.push(message.text());
    }
  });

  await page.goto("/");
});

test.afterEach(() => {
  expect(uncaughtErrors).toEqual([]);
});

test("loads the desktop shell", async ({ page }) => {
  await expect(page.getByTestId(testIds.menuBar)).toBeVisible();
  await expect(page.getByTestId(testIds.dock)).toBeVisible();
});

test("opens and closes the about window from the dock", async ({ page }) => {
  await page.getByTestId(testIds.dockAbout).click();
  await expect(page.getByTestId(testIds.windowAbout)).toBeVisible();

  await page.getByTestId(testIds.windowAboutClose).click();
  await expect(page.getByTestId(testIds.windowAbout)).toBeHidden();
});

test("keeps multiple app windows visible", async ({ page }) => {
  await page.getByTestId(testIds.dockAbout).click();
  await page.getByTestId(testIds.dockProjects).click();

  await expect(page.getByTestId(testIds.windowAbout)).toBeVisible();
  await expect(page.getByTestId(testIds.windowProjects)).toBeVisible();
});

test("raises the about window z-index when its titlebar receives focus", async ({ page }) => {
  const aboutFrame = page.getByTestId(testIds.windowAboutFrame);

  await page.getByTestId(testIds.dockAbout).click();
  await page.getByTestId(testIds.dockProjects).click();

  const initialZIndex = await aboutFrame.evaluate((element) => Number.parseInt(getComputedStyle(element).zIndex, 10));

  await page.getByTestId(testIds.windowAboutTitlebar).click();

  await expect.poll(async () => aboutFrame.evaluate((element) => Number.parseInt(getComputedStyle(element).zIndex, 10))).toBeGreaterThan(initialZIndex);
});

test("drags the about window by its titlebar", async ({ page }) => {
  const aboutFrame = page.getByTestId(testIds.windowAboutFrame);
  const titlebar = page.getByTestId(testIds.windowAboutTitlebar);

  await page.getByTestId(testIds.dockAbout).click();
  const before = await aboutFrame.boundingBox();
  const titlebarBox = await titlebar.boundingBox();

  expect(before).not.toBeNull();
  expect(titlebarBox).not.toBeNull();

  await page.mouse.move(titlebarBox.x + titlebarBox.width / 2, titlebarBox.y + titlebarBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(titlebarBox.x + titlebarBox.width / 2 + 90, titlebarBox.y + titlebarBox.height / 2 + 45, { steps: 8 });
  await page.mouse.up();

  await expect.poll(async () => {
    const after = await aboutFrame.boundingBox();

    return Math.abs(after.x - before.x) + Math.abs(after.y - before.y);
  }).toBeGreaterThan(0);
});

test("renders project cards in the projects window", async ({ page }) => {
  await page.getByTestId(testIds.dockProjects).click();
  await expect(page.getByTestId(testIds.windowProjects)).toBeVisible();
  await expect.poll(async () => page.getByTestId("project-card").count()).toBeGreaterThan(2);
});

test("renders a valid contact link in the contact window", async ({ page }) => {
  await page.getByTestId(testIds.dockContact).click();
  await expect(page.getByTestId(testIds.windowContact)).toBeVisible();

  const contactHref = await page.getByTestId("contact-link").getAttribute("href");

  expect(contactHref).toMatch(/^(mailto:|https?:\/\/).+/);
});
