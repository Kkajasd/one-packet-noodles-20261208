// One Packet, One Genius Upgrade — make.fun bounty entry.
// Writes one vivid sentence (<=180 chars) naming the single best
// real-world upgrade for a packet of instant noodles to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Swirl a spoonful of smoky black garlic oil through the broth until it turns ink-dark and fragrant, then crown the noodles with crackling garlic chips and spring onion.";

// Gate self-check: the scorer requires UTF-8 text of 1-180 chars, one line,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 180 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
