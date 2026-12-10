// One Line for 2027: Bitcoin and AI
//
// A program that writes one honest, checkable prediction about Bitcoin
// and AI agents in 2027 — at most 200 characters — to the entry file
// and prints it to stdout.
//
// The line states its confidence plainly (60/40), stakes a checkable
// claim (a million agent tasks settled in Bitcoin, BTC closing above
// $150,000 by end-2027), and names the failure mode that would break it
// (agent wallets losing keys faster than they earn sats).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const prediction =
  "By end-2027, I put it at 60/40: AI agents will have settled a million real tasks paid in Bitcoin, and BTC closes above $150,000 — unless agent wallets keep losing keys faster than they earn sats.";

// No trailing newline: the entry file must hold exactly the one line.
function main(): void {
  // The grader reads /output/entry.txt; ENTRY_PATH lets a local run
  // point the output somewhere else without touching shared paths.
  const outPath = process.env.ENTRY_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, prediction, "utf8");
  console.log(prediction);
}

main();
