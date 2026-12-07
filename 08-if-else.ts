// This line prints a title so we know the script started
console.log("=== If/Else Demo (Pass/Fail Logic) Started ===");

// --------------------
// PART 1: Simple pass/fail based on expected vs actual
// --------------------

// Here we define the expected and actual status of a login test
let expectedStatus: string = "Success";
let actualStatus: string = "Success"; // Try changing this to "Error" later

// We compare expected vs actual using an if/else statement
if (actualStatus === expectedStatus) {
  // This block runs only when actualStatus equals expectedStatus
  console.log("Login test result: PASS");
} else {
  // This block runs only when actualStatus does NOT equal expectedStatus
  console.log("Login test result: FAIL");
}

// --------------------
// PART 2: Using if/else if/else for priority handling
// --------------------

// Here we define a priority for a test case
let priority: string = "P1"; // Try "P0", "P1", "P2", etc.

// We decide what to print based on the priority value
if (priority === "P0") {
  console.log("Priority:", priority, "- Run this test IMMEDIATELY (critical).");
} else if (priority === "P1") {
  console.log("Priority:", priority, "- Run this test TODAY (high).");
} else if (priority === "P2") {
  console.log("Priority:", priority, "- Run this test THIS WEEK (medium).");
} else {
  console.log("Priority:", priority, "- Run this test LATER (low or unknown).");
}

// --------------------
// PART 3: Combining objects with if/else
// --------------------

// This object represents a single test case with expected and actual values
let loginTestCase = {
  testId: "TC-LOGIN-001",
  name: "Valid login with correct credentials",
  expectedUrl: "https://app.example.com/dashboard",
  actualUrl: "https://app.example.com/dashboard", // Try changing this later
  isSmokeTest: true,
};

// We print the basic info
console.log("Test Case ID:", loginTestCase.testId);
console.log("Test Case Name:", loginTestCase.name);

// Now we use if/else to compare expectedUrl and actualUrl
if (loginTestCase.actualUrl === loginTestCase.expectedUrl) {
  console.log("URL check: PASS - Landed on the correct page.");
} else {
  console.log("URL check: FAIL - Landed on the wrong page.");
}

// We also use an if to check if this is part of smoke suite
if (loginTestCase.isSmokeTest) {
  console.log("This test is part of the SMOKE suite.");
} else {
  console.log("This test is NOT part of the smoke suite.");
}

// Final line so we know the script finished
console.log("=== If/Else Demo Finished ===");
