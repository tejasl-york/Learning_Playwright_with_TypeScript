/////////////By Default Config/////////////

// import { defineConfig, devices } from '@playwright/test';

// /**
//  * Read environment variables from file.
//  * https://github.com/motdotla/dotenv
//  */
// // import dotenv from 'dotenv';
// // import path from 'path';
// // dotenv.config({ path: path.resolve(__dirname, '.env') });

// /**
//  * See https://playwright.dev/docs/test-configuration.
//  */
// export default defineConfig({
//   testDir: './tests',
//   /* Run tests in files in parallel */
//   fullyParallel: true,
//   /* Fail the build on CI if you accidentally left test.only in the source code. */
//   forbidOnly: !!process.env.CI,
//   /* Retry on CI only */
//   retries: process.env.CI ? 2 : 0,
//   /* Opt out of parallel tests on CI. */
//   ...(process.env.CI ? { workers: 1 } : {}),
//   /* Reporter to use. See https://playwright.dev/docs/test-reporters */
//   reporter: 'html',
//   /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
//   use: {
//     /* Base URL to use in actions like `await page.goto('')`. */
//     // baseURL: 'http://localhost:3000',

//     /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
//     trace: 'on-first-retry',
//   },

//   /* Configure projects for major browsers */
//   projects: [
//     {
//       name: 'chromium',
//       use: { ...devices['Desktop Chrome'] },
//     },

//     {
//       name: 'firefox',
//       use: { ...devices['Desktop Firefox'] },
//     },

//     {
//       name: 'webkit',
//       use: { ...devices['Desktop Safari'] },
//     },

//     /* Test against mobile viewports. */
//     // {
//     //   name: 'Mobile Chrome',
//     //   use: { ...devices['Pixel 5'] },
//     // },
//     // {
//     //   name: 'Mobile Safari',
//     //   use: { ...devices['iPhone 12'] },
//     // },

//     /* Test against branded browsers. */
//     // {
//     //   name: 'Microsoft Edge',
//     //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
//     // },
//     // {
//     //   name: 'Google Chrome',
//     //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
//     // },
//   ],

//   /* Run your local dev server before starting the tests */
//   // webServer: {
//   //   command: 'npm run start',
//   //   url: 'http://localhost:3000',
//   //   reuseExistingServer: !process.env.CI,
//   // },
// });

////////////Customised Config/////////////
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // WHERE to find test files
  testDir: "./tests",

  // TIMEOUT: max time per test (in milliseconds)
  // If a test takes longer than this, it fails
  timeout: 30000, // 30 seconds

  // EXPECT TIMEOUT: max time for each assertion to auto-retry
  expect: {
    timeout: 5000, // 5 seconds per assertion
  },

  // RETRIES: how many times to retry a failed test
  // 0 = no retries (fail immediately)
  // 2 = retry up to 2 times before marking as failed
  retries: 1,

  // WORKERS: how many tests run in parallel
  // workers: undefined,  // Playwright decides (default: half CPU cores)
  //  workers: 1,          // Sequential: one test at a time
  //  workers: 4,          // Use exactly 4 parallel workers
  //  workers: "50%",      // Use 50% of CPU cores
  workers: 1,

  // REPORTER: how test results are displayed
  // "html" = generates an HTML report you can open in browser
  // "list" = simple terminal output
  // You can use multiple reporters at once
  reporter: [["list"], ["html"], ["allure-playwright"]],

  // USE: shared settings for all tests
  use: {
    // BASE URL: prefix for all page.goto("/path") calls
    // If set, page.goto("/login") becomes page.goto("https://yourapp.com/login")
    // baseURL: "https://rahulshettyacademy.com",

    // ACTION TIMEOUT: max time for each action (click, fill, etc.)
    actionTimeout: 10000, // 10 seconds

    // NAVIGATION TIMEOUT: max time for page.goto() and waitForURL()
    navigationTimeout: 15000, // 15 seconds

    // TRACE: record a trace for debugging failed tests
    // "on-first-retry" = only record trace when a test is retried
    // "on" = always record (useful for debugging, but slower)
    // "off" = never record
    trace: "on-first-retry",

    // SCREENSHOT: capture screenshots
    // "only-on-failure" = screenshot only when test fails
    // "on" = screenshot after every test
    // "off" = no screenshots
    screenshot: "only-on-failure",

    // VIDEO: record video of test execution
    // "on-first-retry" = record video only on retry
    // "on" = always record (slower, larger files)
    // "off" = no video
    //"retain-on-failure" — record always but keep only for failed tests
    video: "on-first-retry",
  },

  // PROJECTS: define which browsers/devices to test on
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    // {
    //   name: "firefox",
    //   use: { ...devices["Desktop Firefox"] },
    // },
    // {
    //   name: "webkit",
    //   use: { ...devices["Desktop Safari"] },
    // },
    // Mobile example:
    // {
    //   name: "mobile-chrome",
    //   use: { ...devices["Pixel 5"] },
    // },
  ],
});

// /////////////For Practice Config (Parallel Testing)/////////////
// import { defineConfig, devices } from "@playwright/test";

// export default defineConfig({
//   testDir: "./tests",
//   timeout: 30000,
//   expect: {
//     timeout: 5000,
//   },
//   retries: 1,
//   workers: 2, // Run 2 tests in parallel
//   fullyParallel: true, // All tests run in parallel (even within same file)
//   reporter: [["html"], ["list"]],
//   use: {
//     actionTimeout: 10000,
//     navigationTimeout: 15000,
//     trace: "on", // Always record traces (for learning)
//     screenshot: "only-on-failure",
//     video: "on-first-retry",
//   },
//   projects: [
//     {
//       name: "chromium",
//       use: { ...devices["Desktop Chrome"] },
//     },
//   ],
// });
