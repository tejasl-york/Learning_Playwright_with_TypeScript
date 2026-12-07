// This line prints a title so we know the script started
console.log("=== Classes and Objects Demo Started ===");

// --------------------
// PART 1: Define a type for allowed statuses
// --------------------

// We define allowed statuses for a test result
type TestStatus = "NOT_RUN" | "PASS" | "FAIL";

// --------------------
// PART 2: Define a TestCase class
// --------------------

// This class represents a test case with data AND behavior
class TestCase {
  // These are the fields (properties) every TestCase object will have
  testId: string;
  name: string;
  priority: string;
  expectedStatus: string;
  actualStatus: string;
  status: TestStatus; // current result of the test (NOT_RUN, PASS, or FAIL)

  // The constructor runs when we create a new TestCase with "new TestCase(...)"
  constructor(testId: string, name: string, priority: string, expectedStatus: string) {
    // 'this.testId' refers to the field on the object
    // 'testId' (on the right) is the constructor parameter
    this.testId = testId;
    this.name = name;
    this.priority = priority;
    this.expectedStatus = expectedStatus;

    // We start with empty actualStatus and mark status as NOT_RUN
    this.actualStatus = "";
    this.status = "NOT_RUN";
  }

  // This method sets the actual status (like the actual result of execution)
  setActualStatus(actualStatus: string) {
    this.actualStatus = actualStatus;
  }

  // This method evaluates the test (PASS/FAIL) based on expected vs actual
  evaluate() {
    if (this.actualStatus === this.expectedStatus) {
      this.status = "PASS";
    } else {
      this.status = "FAIL";
    }
  }

  // This method prints a summary of the test case
  printSummary() {
    console.log("---- Test Case Summary ----");
    console.log("ID:", this.testId);
    console.log("Name:", this.name);
    console.log("Priority:", this.priority);
    console.log("Expected Status:", this.expectedStatus);
    console.log("Actual Status:", this.actualStatus || "(not set)");
    console.log("Final Result Status:", this.status);
  }
}

// --------------------
// PART 3: Create objects (instances) of TestCase and use them
// --------------------

// We create a test case for valid login
const loginSuccessTest = new TestCase(
  "TC-201",
  "Valid login with correct credentials",
  "P1",
  "Success",
);

// We create a test case for invalid password
const invalidPasswordTest = new TestCase(
  "TC-202",
  "Login fails with wrong password",
  "P1",
  "Error",
);

// At this point, actualStatus is empty and status is NOT_RUN
loginSuccessTest.printSummary();
invalidPasswordTest.printSummary();

// --------------------
// PART 4: Simulate running the tests
// --------------------

// Now we "execute" the loginSuccessTest by setting its actualStatus
// and then calling evaluate to decide PASS/FAIL
loginSuccessTest.setActualStatus("Success"); // Try changing this to "Error"
loginSuccessTest.evaluate(); // This updates status to PASS or FAIL

// We do the same for invalidPasswordTest
invalidPasswordTest.setActualStatus("Error"); // Try changing this to "Success"
invalidPasswordTest.evaluate();

// Print summaries again to see updated status
loginSuccessTest.printSummary();
invalidPasswordTest.printSummary();

// --------------------
// PART 5: Array of TestCase objects
// --------------------

// We can put our TestCase objects into an array, like a test suite
const classBasedTestSuite: TestCase[] = [loginSuccessTest, invalidPasswordTest];

// This function prints only failed tests from the suite
function printFailedTests(tests: TestCase[]) {
  console.log("---- Failed Tests ----");

  for (let i = 0; i < tests.length; i++) {
    const currentTest = tests[i];

    // Extra safety in case strict indexing or future changes
    if (!currentTest) continue;

    if (currentTest.status === "FAIL") {
      console.log(
        currentTest.testId,
        "-",
        currentTest.name,
        "// Expected:",
        currentTest.expectedStatus,
        "| Actual:",
        currentTest.actualStatus,
      );
    }
  }
}

// We call the function with our array
printFailedTests(classBasedTestSuite);

// Final line so we know the script finished
console.log("=== Classes and Objects Demo Finished ===");
