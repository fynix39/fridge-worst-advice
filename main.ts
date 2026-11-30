// Your Fridge's Worst Advice — entry program.
// Writes one original line of terrible advice from a fridge to /output/entry.txt.
// Node 22, stdlib only, no network, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Your leftovers have been in here nine days and I have named them. Eat the one called Kevin first — he is the most optimistic.";

const MAX_CHARS = 280;

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  // Verify by reading back: the file must contain exactly the line.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
}

main();
