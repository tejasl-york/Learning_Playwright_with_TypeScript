import { test, expect } from "@playwright/test";

test.describe("Visual Regression Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
  });

  test("full page visual snapshot @visual", async ({ page }) => {
    // Wait for the page to be fully loaded and stable
    await page.waitForLoadState("networkidle");

    // Take a full page screenshot and compare against baseline
    // First run: creates the baseline (test will fail with "missing snapshot")
    // Second run: compares against the saved baseline
    await expect(page).toHaveScreenshot("practice-page-full.png", {
      maxDiffPixelRatio: 0.05, // allow 5% pixel difference (for minor rendering differences)
    });
  });

  test("form section visual snapshot @visual", async ({ page }) => {
    await page.waitForLoadState("networkidle");

    // Screenshot only the form element (more stable than full page)
    const form = page.locator("form");
    await expect(form).toHaveScreenshot("practice-form-section.png", {
      maxDiffPixelRatio: 0.05,
    });
  });

  test("form with filled data visual snapshot @visual", async ({ page }) => {
    await page.waitForLoadState("networkidle");

    const form = page.locator("form");

    // Fill the form with known data (not random — visual tests need consistency)
    await form.locator('input[name="name"]').first().fill("Kunal Deore");
    await form.locator('input[name="email"]').fill("kunal@example.com");
    await page.locator("#exampleInputPassword1").fill("Secret123!");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.locator("#exampleFormControlSelect1").selectOption({ label: "Male" });
    await page.locator("#inlineRadio1").check();

    // Screenshot the filled form
    await expect(form).toHaveScreenshot("practice-form-filled.png", {
      maxDiffPixelRatio: 0.05,
    });
  });

  test("navbar visual snapshot @visual", async ({ page }) => {
    await page.waitForLoadState("networkidle");

    // Screenshot just the navbar
    const navbar = page.locator("nav");
    await expect(navbar).toHaveScreenshot("practice-navbar.png", {
      maxDiffPixelRatio: 0.05,
    });
  });
});
