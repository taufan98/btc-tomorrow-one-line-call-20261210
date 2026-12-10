// BTC Tomorrow: The Sharpest One-Line Call — make.fun bounty
// Writes a single-sentence BTC/USD closing-price call for tomorrow
// to /output/entry.txt. Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 129 characters: an exact BTC/USD close for tomorrow
// (11 Dec 2026) and the single catalyst behind it — Thursday's
// cooler-than-expected US CPI print. BTC traded near $48,700 in early
// December (high $48,767 on 7 Dec, support $45,700 held); the call is
// a decisive move up through $49,000, no hedge.
const CALL =
  "Bitcoin closes tomorrow at $49,850 as Thursday's cooler-than-expected US CPI print pulls real yields lower and lifts risk assets.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
