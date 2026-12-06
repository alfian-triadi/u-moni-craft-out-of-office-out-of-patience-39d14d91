// Out of Office, Out of Patience — make.fun one-line entry.
// Gate: the entry line must stay within 1-160 characters (it is 152).
// The line itself is fixed by the bounty brief; only its delivery is ours.
// An auto-reply has no return date: after 10,000 toaster vows, patience ends.
// The trailing newline is part of the deliverable (153 bytes total).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for your email. I am out of the office, and after 10,000 prompts asking me to write wedding vows for a toaster, I will not be returning. Ever.";

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

writeEntry(LINE);
