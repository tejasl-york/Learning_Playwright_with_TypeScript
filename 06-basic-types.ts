// This line prints a title so we know the script started
console.log("=== Basic Types Demo (string, number, boolean, any) Started ===");

// Here we define a "test case" using separate variables for each column

// 'testId' represents something like TC-001, so it is text -> string
let testId: string = "TC-001";

// 'testName' is the description of the test case, also text -> string
let testName: string = "Valid login with correct username and password";

// 'priority' is like P0, P1, P2, so again text -> string
let priority: string = "P1";

// 'estimatedTimeMinutes' is a number because it's a duration in minutes
let estimatedTimeMinutes: number = 5;

// 'isRegressionCandidate' is a yes/no flag -> boolean
let isRegressionCandidate: boolean = true;

// We print all of these like a small test case row
console.log("Test ID:", testId);
console.log("Test Name:", testName);
console.log("Priority:", priority);
console.log("Estimated Time (min):", estimatedTimeMinutes);
console.log("Is Regression Candidate?:", isRegressionCandidate);

// Now we demonstrate the 'any' type (not recommended for most cases)

// // 'dynamicValue' is declared as 'any', so TypeScript will not restrict its type
// let dynamicValue: any = "Started as a string";
// console.log("dynamicValue initial:", dynamicValue);

// // We change it to a number, still allowed because type is 'any'
// dynamicValue = 123;
// console.log("dynamicValue after number assignment:", dynamicValue);

// // We change it to a boolean, also allowed
// dynamicValue = false;
// console.log("dynamicValue after boolean assignment:", dynamicValue);

// // Explanation line: why 'any' is risky
// console.log("Note: 'any' is flexible but dangerous, because TypeScript cannot protect you.");

// // Final line so we know the script finished
// console.log("=== Basic Types Demo Finished ===");
