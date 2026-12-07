// This line prints a title so we know the script started
console.log("=== Functions Demo (Reusable Test Logic) Started ===");

// --------------------
// PART 1: Simple function without parameters
// --------------------

// This function just prints a generic header for our test run
function printRunHeader() {
  // This line is the body of the function, it runs when we call printRunHeader()
  console.log("---- Starting Test Run ----");
}

// We call the function so it actually runs
printRunHeader();

// --------------------
// PART 2: Function with parameters (like reusable step with inputs)
// --------------------

// This function logs the result of a test case
// 'testId' and 'status' are parameters that must be provided when we call the function
function logTestResult(testId: string, status: string) {
  console.log("Test", testId, "->", status);
}

// We call the function multiple times with different arguments
logTestResult("TC-001", "PASS");
logTestResult("TC-002", "FAIL");
logTestResult("TC-003", "BLOCKED");

// --------------------
// PART 3: Function that returns a value (true/false)
// --------------------

// This function compares expected and actual status and returns true if they match
function isTestPassed(expectedStatus: string, actualStatus: string): boolean {
  // The '===' compares the two strings and returns true or false
  let result: boolean = expectedStatus === actualStatus;

  // We return that boolean result to whoever called this function
  return result;
}

// We use the function to check a login test
let expectedStatusLogin: string = "Success";
let actualStatusLogin: string = "Success"; // Try changing to "Error"

let loginPassed: boolean = isTestPassed(expectedStatusLogin, actualStatusLogin);

// We can now decide what to log based on the returned value
if (loginPassed) {
  logTestResult("TC-LOGIN-001", "PASS");
} else {
  logTestResult("TC-LOGIN-001", "FAIL");
}

// --------------------
// PART 4: Function that uses if/else inside and does not return
// --------------------

// This function decides how urgent a test is based on its priority
function printPriorityAction(priority: string) {
  if (priority === "P0") {
    console.log("Priority:", priority, "- Run IMMEDIATELY (critical).");
  } else if (priority === "P1") {
    console.log("Priority:", priority, "- Run TODAY (high).");
  } else if (priority === "P2") {
    console.log("Priority:", priority, "- Run THIS WEEK (medium).");
  } else {
    console.log("Priority:", priority, "- Run LATER (low or unknown).");
  }
}

// We call this function with different priorities
printPriorityAction("P0");
printPriorityAction("P1");
printPriorityAction("P3");

// --------------------
// PART 5: Function that takes an object as input
// --------------------

// This object represents a single test case with expected and actual URLs
let urlTestCase = {
  testId: "TC-URL-001",
  name: "User lands on dashboard after login",
  expectedUrl: "https://app.example.com/dashboard",
  actualUrl: "https://app.example.com/dashboard", // Try changing this later
};

// This function accepts a 'testCase' object and checks its URLs
function checkUrlTest(testCase: {
  testId: string;
  name: string;
  expectedUrl: string;
  actualUrl: string;
}) {
  console.log("Checking URL test:", testCase.testId, "-", testCase.name);

  if (testCase.actualUrl === testCase.expectedUrl) {
    console.log("URL check: PASS - Landed on correct page.");
    logTestResult(testCase.testId, "PASS");
  } else {
    console.log("URL check: FAIL - Landed on wrong page.");
    logTestResult(testCase.testId, "FAIL");
  }
}

// We call the function with our urlTestCase object
checkUrlTest(urlTestCase);

// Final line so we know the script finished
console.log("=== Functions Demo Finished ===");
