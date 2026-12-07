import { test, expect } from "@playwright/test";
import { PracticePage } from "../pages/PracticePage.js";

// --------------------
// SUITE-LEVEL HOOKS (run once for the entire file)
// --------------------

test.beforeAll(async () => {
  console.log("=== Starting AngularPractice Test Suite ===");
});

test.afterAll(async () => {
  console.log("=== Finished AngularPractice Test Suite ===");
});

// --------------------
// GROUP 1: Form Tests
// --------------------

test.describe("Form Tests", () => {
  let practicePage: PracticePage;

  // This beforeEach runs ONLY before tests inside "Form Tests"
  test.beforeEach(async ({ page }) => {
    practicePage = new PracticePage(page);
    await practicePage.goto();
  });

  test("fill form and verify success @smoke", async () => {
    await practicePage.fillForm({
      name: "Tejas",
      email: "tejas@example.com",
      password: "Passkarna!",
      gender: "Male",
      dob: "2000-01-01",
      loveIceCream: true,
      employment: "student",
    });

    await practicePage.submit();

    await expect(practicePage.successAlert).toBeVisible();
    await expect(practicePage.successAlert).toContainText("Success");
  });

  test("verify name is required validation @regression", async () => {
    //const form = page.locator("form");
    //const nameInput = form.locator('input[name="name"]').first();

    await practicePage.nameInput.click();
    await practicePage.nameInput.blur();

    await expect(practicePage.nameRequiredAlert).toBeVisible();

    // Fix the name
    await practicePage.nameInput.fill("Tejas");
    await expect(practicePage.nameRequiredAlert).toBeHidden();
  });

  test("verify checkbox can be checked and unchecked @regression", async () => {
    await expect(practicePage.iceCreamCheckbox).not.toBeChecked();
    await practicePage.iceCreamCheckbox.check();
    await expect(practicePage.iceCreamCheckbox).toBeChecked();
    await practicePage.iceCreamCheckbox.uncheck();
    await expect(practicePage.iceCreamCheckbox).not.toBeChecked();
  });
});

// --------------------
// GROUP 2: Disabled Elements Tests
// --------------------

test.describe("Disabled Elements Tests", () => {
  let practicePage: PracticePage;

  test.beforeEach(async ({ page }) => {
    practicePage = new PracticePage(page); //We should not use 'const', once we use 'let'
    await practicePage.goto();
  });

  test("entrepreneur radio should be disabled @smoke", async () => {
    await expect(practicePage.entrepreneurRadio).toBeDisabled();
  });

  // Example of test.skip: skip a test that is not ready yet
  test.skip("verify disabled dropdown option @regression", async () => {
    // This test is skipped because the feature doesn't exist on this page yet
    // It will show as "skipped" in reports
  });
});

// --------------------
// GROUP 3: Navigation Tests
// --------------------

test.describe("Navigation Tests", () => {
  let practicePage: PracticePage;

  test.beforeEach(async ({ page }) => {
    practicePage = new PracticePage(page);
    await practicePage.goto();
  });

  test("navigate to Shop page @smoke", async ({ page }) => {
    // Attach the URL wait before clicking to avoid racing the route change.
    await Promise.all([
      page.waitForURL("**/angularpractice/shop", {
        //waitUntil: "domcontentloaded",
      }),
      practicePage.shopLink.click(),
    ]);

    await expect(page).toHaveURL(/shop/);
  });
});
