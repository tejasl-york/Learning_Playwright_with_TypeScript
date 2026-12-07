import { test, expect } from "@playwright/test";
import { allure } from "allure-playwright";
import { PracticePage } from "../pages/PracticePage.js";
import { generatePracticeFormData } from "../utils/test-data.js";

test.describe("Allure Reporting Demo", () => {
  test("fill form with Faker data and verify success @smoke", async ({ page }) => {
    // Allure metadata
    allure.severity("critical");
    allure.feature("Practice Form");
    allure.story("Form Submission");
    allure.description(
      "Fills the practice form with random Faker data and verifies successful submission.",
    );

    const practicePage = new PracticePage(page);
    const formData = generatePracticeFormData();

    await allure.step("Navigate to practice page", async () => {
      await practicePage.goto();
    });

    await allure.step("Fill the form with random data", async () => {
      await practicePage.fillForm(formData);
    });

    await allure.step("Verify form values", async () => {
      await expect(practicePage.nameInput).toHaveValue(formData.name);
      await expect(practicePage.emailInput).toHaveValue(formData.email);
      await expect(practicePage.genderSelect).toHaveValue(formData.gender);
    });

    await allure.step("Submit the form", async () => {
      await practicePage.submit();
    });

    await allure.step("Verify success message", async () => {
      await expect(practicePage.successAlert).toBeVisible();
      await expect(practicePage.successAlert).toContainText("Success");

      // Attach a screenshot as evidence
      const screenshot = await page.screenshot();
      allure.attachment("Success Screenshot", screenshot, "image/png");
    });
  });

  test("verify entrepreneur radio is disabled @regression", async ({ page }) => {
    allure.severity("normal");
    allure.feature("Practice Form");
    allure.story("Disabled Elements");
    allure.description("Verifies that the Entrepreneur radio button is disabled on the form.");

    const practicePage = new PracticePage(page);

    await allure.step("Navigate to practice page", async () => {
      await practicePage.goto();
    });

    await allure.step("Assert entrepreneur radio is disabled", async () => {
      await expect(practicePage.entrepreneurRadio).toBeDisabled();
    });
  });

  test("verify dropdown has correct options @regression", async ({ page }) => {
    allure.severity("minor");
    allure.feature("Practice Form");
    allure.story("Gender Dropdown");
    allure.description("Verifies the gender dropdown has exactly 2 options: Male and Female.");

    await allure.step("Navigate to practice page", async () => {
      await page.goto("https://rahulshettyacademy.com/angularpractice/");
    });

    await allure.step("Verify dropdown options", async () => {
      const genderSelect = page.locator("#exampleFormControlSelect1");
      const options = genderSelect.locator("option");

      await expect(options).toHaveCount(2);
      await expect(options.nth(0)).toHaveText("Male");
      await expect(options.nth(1)).toHaveText("Female");
    });
  });
});
