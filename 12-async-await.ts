// This line prints a title so we know the script started
console.log("=== Async/Await Demo (Simulated UI Waits) Started ===");

// --------------------
// PART 1: A helper that returns a Promise after some time
// --------------------

// This function simulates an async operation (like waiting for a page to load)
// It returns a Promise that resolves (completes) after 'ms' milliseconds
function waitFor(ms: number): Promise<void> {
  return new Promise((resolve) => {
    // setTimeout waits for 'ms' milliseconds and then calls resolve()
    setTimeout(() => {
      resolve();
    }, ms);
  });
}

// --------------------
// PART 2: An async function that uses 'await' to pause
// --------------------

// We mark this function as 'async' so we can use 'await' inside it
async function simulateLoginFlow() {
  console.log("Step 1: Open login page");

  // We simulate waiting for the login page to load
  console.log("Waiting for login page to load...");
  await waitFor(1000); // wait for 1 second (1000 milliseconds)

  console.log("Step 2: Enter username and password");

  // Simulate a small wait between typing and clicking login
  console.log("Waiting before clicking login button...");
  await waitFor(500); // wait for 0.5 seconds

  console.log("Step 3: Click login button");

  // Now we simulate waiting for the dashboard page after login
  console.log("Waiting for dashboard to load...");
  await waitFor(1500); // wait for 1.5 seconds

  console.log("Step 4: Dashboard loaded, ready to verify widgets.");
}

// --------------------
// PART 3: Another async function that simulates an API call
// --------------------

// This function simulates an API call that returns a "status" string after some delay
function fakeApiCall(): Promise<string> {
  return new Promise((resolve) => {
    console.log("API: Sending request to /login-status ...");

    // Simulate network delay of 800 milliseconds
    setTimeout(() => {
      const fakeResponseStatus = "SUCCESS"; // Try changing this to "ERROR"
      console.log("API: Received response with status:", fakeResponseStatus);
      resolve(fakeResponseStatus);
    }, 800);
  });
}

// This async function uses await to wait for the API response, then decide pass/fail
async function checkLoginStatusViaApi() {
  console.log("Checking login status via API...");

  // Wait for the fake API call to finish and give us a status string
  const status = await fakeApiCall();

  // Now we decide pass/fail based on the returned status
  const expectedStatus = "SUCCESS";

  if (status === expectedStatus) {
    console.log("API Check Result: PASS (status matched expected)");
  } else {
    console.log("API Check Result: FAIL (status did NOT match expected)");
  }
}

// --------------------
// PART 4: Main async function to run the whole flow in order
// --------------------

// This is like your main test that calls other async steps
async function runAsyncDemo() {
  console.log(">>> Starting simulated login flow...");
  await simulateLoginFlow(); // wait until the whole login flow is done

  console.log(">>> Now checking login status via API...");
  await checkLoginStatusViaApi(); // wait until API check is done

  console.log(">>> Async demo finished.");
}

// We call the main async function
// Note: top-level 'await' is not allowed in plain TypeScript without special config,
// so we just call the async function and ignore the returned Promise.
runAsyncDemo();

// Final line so we know the script file itself reached the end
console.log("=== Async/Await Demo Script Reached End (async steps may still run) ===");
