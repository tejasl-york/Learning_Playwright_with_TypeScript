// This line prints a title so we know the script started
console.log("=== JavaScript Flexibility Demo Started ===");

// In JavaScript, we can create a variable without any type
let testId = 101;

// We print its value and type
console.log("Initial testId value:", testId, "| typeof =", typeof testId);

// Now we accidentally assign a string to the same variable
// In a real test framework, this might represent a mistake
testId = "TC-101";

// We print its new value and type
console.log("After reassignment, testId value:", testId, "| typeof =", typeof testId);

// JavaScript allows this without any error
console.log("JavaScript did not complain, but this might hide bugs in automation!");

// Final line to show script finished
console.log("=== JavaScript Flexibility Demo Finished ===");