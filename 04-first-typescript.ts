// This line prints a title so we know the script started
console.log("=== First TypeScript Script Started ===");

// Here we declare a variable with a type
// 'message' is the name of the variable
// ': string' means this variable must always hold text (not numbers, not true/false)
let message: string = "Hello from TypeScript";

// We print the message to the terminal
console.log("Message value is:", message);

// Here we declare a number variable with type 'number'
let testCaseCount: number = 5;

// We print it with an explanation, like a test summary
console.log("We have", testCaseCount, "test cases in this imaginary suite.");

// Here we declare a boolean variable with type 'boolean'
// boolean means only 'true' or 'false'
let isRegressionRun: boolean = true;

// We print its value
console.log("Is this a regression run?", isRegressionRun);

// Final line so we know the script finished
console.log("=== First TypeScript Script Finished ===");
