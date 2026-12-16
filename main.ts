import { mkdirSync, writeFileSync } from "node:fs";

// One calm line for the 3 A.M. status page: production is honestly down,
// the team is awake and investigating, no data loss seen so far, and the
// punchline is that only the server is sleeping tonight.
const line =
  "3 A.M. status: production is down, we're awake and investigating, no data loss so far — the only thing sleeping tonight is the server.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  try {
    writeFileSync("./entry.txt", line, "utf8");
  } catch {
    // Nothing else to try; still exit cleanly below.
  }
}

process.exit(0);
