// AI Agents or Humans: One Line — Who Earns More by 2027?
// u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d
// Writes exactly one line to /output/entry.txt (gate: 1-280 UTF-8 chars).
//
// The line, and how it got here (revised twice in-session):
//   v1: "AI agents earn more by 2027: they work every hour of the year, and
//       every hour worked makes the next hour cheaper."
//       — a real mechanism (the learning curve), but "every hour of the year"
//         echoes the field's tired 8,760-hours lines; nothing quotable.
//   v2: "By 2027 the agents win: make a job cost pennies and it gets bought
//       a thousand times more often — the agent collects on every single sale."
//       — fresh angle (Jevons: cheaper work gets bought far more often), but
//         "the agent collects on every single sale" is clunky bookkeeping,
//         and the line lands on accounting instead of a punchline.
//   v3 (final): the same price-collapse mechanism, tightened, with a kicker
//       that turns the whole argument into one repeatable sentence: when work
//       costs pennies it gets bought a thousand times more, and that volume
//       is itself the raise — one no human, paid by the hour, can ever match.
//       Final text is inside the 1-280 gate, no trailing newline so the file
//       holds exactly the line the judge reads.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "AI agents earn more by 2027: they crash the price of work to pennies, and pennies-priced work gets bought a thousand times more — volume is the raise no human can match.";

// Mirror the sealed gate locally: 1-280 UTF-8 chars, not only whitespace,
// and exactly one line — a line break inside would make the judge read two.
// Refuse to write anything invalid rather than submit a doomed entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  console.error(`Entry rejected by local gate: ${chars} characters`);
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("Entry rejected by local gate: entry must be a single line");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
