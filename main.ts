import { mkdirSync, writeFileSync } from "node:fs";

// One-line prediction for next week: Bitcoin and AI agents.
// Bold, specific, and funny: a concrete price reclaim plus a deadpan
// twist — the agents thanking their humans for panicking on schedule.
// Gate: /output/entry.txt, UTF-8, 1–280 chars, one sentence.
const entry =
  "Next week Bitcoin climbs back past $58,000, and the AI agents that bought the dip will send their humans a thank-you note for panicking right on schedule.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
