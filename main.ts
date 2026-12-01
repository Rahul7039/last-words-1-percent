// Last Words at 1 Percent — a phone's farewell at 1% battery.
// Writes one line to /output/entry.txt (or argv[2] when the harness passes it).
import { mkdirSync, writeFileSync } from "node:fs";

// The phone says goodbye first, then spends its last percent on the one
// correction it held back for years: finally writing what you meant.
const FAREWELL = "Goodbye.";
const LAST_ACT =
  "My final 1% goes to autocorrecting 'ducking' to what you actually meant.";

const LINE = `${FAREWELL} ${LAST_ACT}`;

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
