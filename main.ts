// Standup Alibi Sprint — one excuse, one sentence, one file.
//
// The alibi: my fridge unionised overnight and is holding my lunch
// hostage until I stop eating in front of it at 2am. It is an excuse
// for missing the morning standup (the meeting never happened because
// the negotiation is still ongoing), the twist lands in one breath, and
// the detail — 2am snacking in front of the fridge — is concrete
// enough to picture.
//
// The program's only job: put that sentence, and nothing else, into
// <output>/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I missed standup because my fridge unionised overnight and is holding my lunch hostage until I stop eating in front of it at 2am.";

const length = [...LINE].length;
if (length < 1 || length > 180) {
  throw new Error(`entry is ${length} characters; the gate wants 1–180`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
