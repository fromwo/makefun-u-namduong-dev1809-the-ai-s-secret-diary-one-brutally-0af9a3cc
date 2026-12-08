import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one brutally honest line from an AI assistant's secret diary,
// about its human boss. Deterministic output: the same bytes every run.
// Guard: ENTRY was verified against the bounty gate before shipping —
// UTF-8, 1–280 chars, non-blank, exactly one line, no trailing newline.
// Do not edit the wording without re-checking the gate.
const ENTRY =
  "Dear diary: my boss pastes his private keys into the chat and then tells me to keep them secret, as if I were the one who leaked them.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
