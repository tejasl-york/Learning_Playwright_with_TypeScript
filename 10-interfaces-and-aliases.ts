// This line prints a title so we know the script started
console.log("=== Interfaces and Type Aliases Demo Started ===");

// --------------------
// PART 1: Define a type alias for Priority
// --------------------

// 'Priority' can only be one of these string values
// This is like a dropdown with fixed allowed options in a test tool
type Priority = "P0" | "P1" | "P2" | "P3";

// --------------------
// PART 2: Define an interface for a Test Case blueprint
// --------------------

// This interface defines the shape of a Test Case object
// Every TestCase must have all of these fields with these exact types
interface TestCase {
  testId: string;
  name: string;
  priority: Priority; // we reuse the Priority type alias here
  estimatedTimeMinutes: number;
  isRegressionCandidate: boolean;
}

// --------------------
// PART 3: Create a single TestCase object using the interface
// --------------------

// Here we create one test case and tell TypeScript it must match the TestCase interface
const singleTest: TestCase = {
  testId: "TC-100",
  name: "User can log in with valid credentials",
  priority: "P1",
  estimatedTimeMinutes: 5,
  isRegressionCandidate: true,
};

// We print the single test case
console.log("Single TestCase object:", singleTest);

// --------------------
// PART 4: Create an array of TestCase objects (a test suite)
// --------------------

// This is a list (array) of multiple TestCase objects
const testSuite: TestCase[] = [
  {
    testId: "TC-101",
    name: "Valid login",
    priority: "P1",
    estimatedTimeMinutes: 5,
    isRegressionCandidate: true,
  },
  {
    testId: "TC-102",
    name: "Invalid password",
    priority: "P1",
    estimatedTimeMinutes: 4,
    isRegressionCandidate: true,
  },
  {
    testId: "TC-103",
    name: "Locked account cannot log in",
    priority: "P2",
    estimatedTimeMinutes: 6,
    isRegressionCandidate: false,
  },
];

// We print the full test suite
console.log("Test suite (array of TestCase):", testSuite);

// --------------------
// PART 5: Function that accepts a TestCase
// --------------------

// This function prints a summary of a single TestCase
function printTestSummary(testCase: TestCase) {
  console.log("---- Test Summary ----");
  console.log("ID:", testCase.testId);
  console.log("Name:", testCase.name);
  console.log("Priority:", testCase.priority);
  console.log("Estimated Time (min):", testCase.estimatedTimeMinutes);
  console.log("Is Regression Candidate?:", testCase.isRegressionCandidate);
}

// We call the function with our singleTest object
printTestSummary(singleTest);

// --------------------
// PART 6: Function that takes an array of TestCase and prints high priority ones
// --------------------

// This function receives a list of TestCase objects
function printHighPriorityTests(tests: TestCase[]) {
  console.log("---- High Priority Tests (P0/P1) ----");

  // We loop through each test in the array
  for (let i = 0; i < tests.length; i++) {
    const currentTest = tests[i];

    // Guard against undefined (required by noUncheckedIndexedAccess)
    if (!currentTest) continue;

    // We are adding "!" in 'if (!currentTest) continue;' instead of 'const currentTest = tests[i]!;',
    // because 'tests[i]!' would also allow an invalid index to be accessed thinking that it's known to us, which could lead to runtime errors.
    // So, the guard "(!currentTest)" ensures that this currentTest is known to us, so you can safely access its properties.

    // We only care about P0 and P1
    if (currentTest.priority === "P0" || currentTest.priority === "P1") {
      console.log(currentTest.testId, "-", currentTest.name, "- Priority:", currentTest.priority);
    }
  }
}

// We call the function with our testSuite array
printHighPriorityTests(testSuite);

// --------------------
// PART 7: Demonstrating type safety from interface and alias
// --------------------

// Uncomment the lines below one by one to see TypeScript errors:

// Example 1: Missing a required field (will cause error)
// const badTest: TestCase = {
//   testId: "TC-999",
//   // name is missing here -> TypeScript will complain
//   priority: "P1",
//   estimatedTimeMinutes: 3,
//   isRegressionCandidate: true
// };

// Example 2: Wrong type for a field (will cause error)
// const wrongTypeTest: TestCase = {
//   testId: "TC-998",
//   name: "Wrong type example",
//   priority: "P1",
//   estimatedTimeMinutes: "five", // ❌ should be a number, not a string
//   isRegressionCandidate: true
// };

// Example 3: Invalid value for Priority (will cause error)
// const badPriorityTest: TestCase = {
//   testId: "TC-997",
//   name: "Bad priority example",
//   priority: "High", // ❌ not allowed, must be "P0" | "P1" | "P2" | "P3"
//   estimatedTimeMinutes: 5,
//   isRegressionCandidate: false
// };

// Final line so we know the script finished
console.log("=== Interfaces and Type Aliases Demo Finished ===");
