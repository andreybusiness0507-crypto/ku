const axios = require("axios");

// Your Vercel API endpoint
const VERCEL_URL = "http://coredeal.vercel.app/api/remote-module";

// Run for 10 minutes = 600,000 ms
const TOTAL_RUNTIME_MS = 10 * 60 * 1000;

// How often to call the API (every 10 seconds here)
const CALL_INTERVAL_MS = 10 * 1000;

async function testVercelAPI() {
  try {
    const res = await axios.post(VERCEL_URL, { test: true });
    console.log("Vercel Response:", res.data);
  } catch (err) {
    console.error("Error calling Vercel:", err.message);
  }
}

function main() {
  console.log("Starting Vercel API test loop (10 minutes)...");

  // Call immediately
  testVercelAPI();

  // Call repeatedly every CALL_INTERVAL_MS
  const interval = setInterval(testVercelAPI, CALL_INTERVAL_MS);

  // Stop after 10 minutes
  setTimeout(() => {
    clearInterval(interval);
    console.log("Finished 10-minute test.");
    process.exit(0);
  }, TOTAL_RUNTIME_MS);
}

main();