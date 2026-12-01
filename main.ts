// One Word Monday — u-aldy998-one-word-monday-5ee29a92
// Writes exactly one word to /output/entry.txt: the entrant's Monday.
//
// The word: "Groundhog"
// Monday is Groundhog Day: the same day, relived forever. It lands the
// Monday feeling at once (the week starting over, nothing new, same alarm,
// same grind), it is fresh (not the first obvious word anyone reaches for),
// and it carries wit and warmth — a film everyone knows, a joke with a
// smile in it — while working entirely on its own with no explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Groundhog";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
