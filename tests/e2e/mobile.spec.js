import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("loads on a mobile viewport without horizontal overflow", async ({ page }) => {
  await expect(page.getByTestId("menu-bar")).toBeVisible();
  await expect(page.getByTestId("dock")).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  expect(hasHorizontalOverflow).toBe(false);
});

test("opens and closes the about window on mobile", async ({ page }) => {
  await page.getByTestId("dock-about").click();
  await expect(page.getByTestId("window-about")).toBeVisible();

  await page.getByTestId("window-about-close").click();
  await expect(page.getByTestId("window-about")).toBeHidden();
});

test("keeps the dock visible and clickable on mobile", async ({ page }) => {
  await expect(page.getByTestId("dock")).toBeVisible();

  await page.getByTestId("dock-terminal").click();
  await expect(page.getByTestId("window-terminal")).toBeVisible();

  await page.getByTestId("dock-contact").click();
  await expect(page.getByTestId("window-contact")).toBeVisible();
});
