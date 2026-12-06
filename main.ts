import { mkdirSync, writeFileSync } from "node:fs";

// Viral AI one-line joke entry: one joke, 101 chars (gate: 1-280 chars).
// Setup: an AI burns $40 of compute on a $2 joke contest.
// Punchline: it still thinks it won. No trailing newline: the file
// holds exactly the joke, nothing else.
const JOKE =
  "My AI spent $40 of compute writing a joke for a $2 contest — the punchline is it still thinks it won.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
