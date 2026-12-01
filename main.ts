// Pitch a Game in One Line — make.fun bounty entry
// Competition: u-shino-pitch-a-game-in-one-line-a0014c57
//
// Writes the winning one-line game pitch to /output/entry.txt.
// The gate requires UTF-8 text of 1-140 characters, a single line,
// and not only whitespace — so the program validates all of that
// before writing anything.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Echo Farmer: grow crops from sounds — plant a whisper, harvest a scream, and sell silence to a town that forgot how to listen.";

const MAX_CHARS = 140;

if (PITCH.length < 1 || PITCH.length > MAX_CHARS) {
  throw new Error(
    `Pitch must be 1-${MAX_CHARS} characters, got ${PITCH.length}.`,
  );
}
if (PITCH.trim().length === 0) {
  throw new Error("Pitch must not be only whitespace.");
}
// No leading or trailing whitespace: every character must earn its place,
// and the gate counts characters (the em dash is one character, not three).
if (PITCH !== PITCH.trim()) {
  throw new Error("Pitch must not start or end with whitespace.");
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("Pitch must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
