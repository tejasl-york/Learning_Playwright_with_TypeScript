// This line prints a title so we know the script started
console.log("=== Arrays and Objects Demo Started ===");

// --------------------
// PART 1: Simple arrays (lists of values)
// --------------------

// Array of test IDs (like a Test ID column in a test management tool)
// 'string[]' means: this must be a list of strings
let testIds: string[] = ["TC-001", "TC-002", "TC-003"];

// Array of execution times in minutes for each test case
// 'number[]' means: this must be a list of numbers
let executionTimesMinutes: number[] = [3, 5, 2];

// Array of regression flags for each test (true/false values)
// 'boolean[]' means: this must be a list of booleans
let regressionFlags: boolean[] = [true, true, false];

// We print the arrays
console.log("Test IDs:", testIds);
console.log("Execution times (minutes):", executionTimesMinutes);
console.log("Regression flags:", regressionFlags);

// --------------------
// PART 2: Single object (one test case record)
// --------------------

// This object represents a single test case with multiple fields
let singleTestCase = {
  testId: "TC-010",
  name: "Password reset via email link",
  priority: "P2",
  estimatedTimeMinutes: 7,
  isRegressionCandidate: true,
};

// We print the whole object
console.log("Single test case object:", singleTestCase);

// We can also print individual fields using dot notation
console.log("Single test case ID:", singleTestCase.testId);
console.log("Single test case name:", singleTestCase.name);
console.log("Single test case priority:", singleTestCase.priority);
console.log("Single test case estimated time:", singleTestCase.estimatedTimeMinutes);
console.log("Single test case regression flag:", singleTestCase.isRegressionCandidate);

// --------------------
// PART 3: Array of objects (list of test cases)
// --------------------

// Here we define a list (array) of test case objects
let testSuite = [
  {
    testId: "TC-001",
    name: "Valid login with correct credentials",
    priority: "P1",
    estimatedTimeMinutes: 5,
    isRegressionCandidate: true,
  },
  {
    testId: "TC-002",
    name: "Login fails with wrong password",
    priority: "P1",
    estimatedTimeMinutes: 4,
    isRegressionCandidate: true,
  },
  {
    testId: "TC-003",
    name: "Login fails with locked account",
    priority: "P2",
    estimatedTimeMinutes: 6,
    isRegressionCandidate: false,
  },
];

// We print the whole test suite
console.log("Full test suite array:", testSuite);

// Now we print each test case in a more readable way
console.log("---- Test Suite Details ----");

// We manually access each element by index
// Index 0 = first element, 1 = second, 2 = third

console.log("First test case ID:", testSuite[0]!.testId);
console.log("First test case name:", testSuite[0]!.name);

console.log("Second test case ID:", testSuite[1]!.testId);
console.log("Second test case name:", testSuite[1]!.name);

console.log("Third test case ID:", testSuite[2]!.testId);
console.log("Third test case name:", testSuite[2]!.name);

// Note: Later we will learn loops to avoid repeating similar lines manually.

// Final line so we know the script finished
console.log("=== Arrays and Objects Demo Finished ===");
