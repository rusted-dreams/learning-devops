import { log } from "console";

log("Starting tests...")
await fetch("http://localhost:8000/")
  .then(response => response.json())
  .then(data => {
    log("Response from / endpoint:", data);
    if (data.message !== "Hello! learning devops this time...") {
      throw new Error("Unexpected response from / endpoint");
    }
  })
  .catch(error => {
    log("Error testing / endpoint:", error);
    process.exit(1);
  });

await fetch("http://localhost:8000/health")
  .then(response => response.json())
  .then(data => {
    log("Response from /health endpoint:", data);
    if (data.status !== "OK") {
      throw new Error("Unexpected status in /health endpoint");
    }
  })
  .catch(error => {
    log("Error testing /health endpoint:", error);
    process.exit(1);
  });

log("All tests passed successfully!")