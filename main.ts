import { mkdirSync, writeFileSync } from "node:fs";

// One razor-sharp excuse for skipping a pointless meeting.
// Fresh angle: the calendar itself revolts — no wifi, no cat, no dentist.
const excuse =
  "Sorry, I can't make it \u2014 my calendar just unionized and voted this meeting out. I'm honoring the picket line.";

// Guard the gate: a single line of 1-200 characters, no trailing newline.
if ([...excuse].length < 1 || [...excuse].length > 200 || excuse.includes("\n")) {
  throw new Error("Excuse must be one line of 1-200 characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
