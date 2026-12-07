// This line prints a title so we know the script started
console.log("=== TypeScript Safety Demo Started ===");

// Here we declare 'testId' and say it must always be a number
let testId: number = 101;

// We print its value
console.log("Initial testId value:", testId);

// Now we TRY to assign a string to 'testId'
// This line SHOULD cause a TypeScript error during checking
// Uncomment the next line to see the error:

// testId = "TC-101"; // ❌ TypeScript will not allow this, because testId is a number

// We keep a valid number assignment instead
testId = 202;

// We print the final value
console.log("Final testId value after valid change:", testId);

// Final line to show script finished
console.log("=== TypeScript Safety Demo Finished ===");
