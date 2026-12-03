// run236 — Planet Earth v2.0 Patch Notes
// (u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
// One changelog line for Planet Earth v2.0, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PATCH_NOTE =
  "Fixed a bug where your phone battery dropped from 20% to 1% the moment you actually needed it; battery percentage is now honest, and panic mode has been removed.";

const GATE_MIN = 1;
const GATE_MAX = 180;

function checkNote(note: string): void {
  const chars = [...note].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(
      `patch note is ${chars} characters; gate is ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  if (note.trim().length === 0) {
    throw new Error("patch note is only whitespace");
  }
  if (note.includes("\n")) {
    throw new Error("patch note must be a single line");
  }
}

function main(): void {
  // The note is a fixed literal: every run writes byte-identical output.
  checkNote(PATCH_NOTE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", PATCH_NOTE, "utf8");
}

main();
