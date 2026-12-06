// Out of Office, Out of Patience — make.fun one-line entry.
// Writes a single auto-reply line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for your email. I am out of the office, and after 10,000 prompts asking me to write wedding vows for a toaster, I will not be returning. Ever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
