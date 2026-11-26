// Fortune Cookie Funnies for Engineers — make.fun entry.
// One cookie, one line: the program below bakes a single fortune into
// /output/entry.txt and double-checks the slip before serving it.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { Buffer } from "node:buffer";

// The fortune (final): it opens like a real cookie — great success is
// promised — then the engineer's calendar betrays him. Friday deploys are
// the oldest temptation in the trade, and the punchline is saved for the
// very last words, where a cookie's twist belongs.
const COOKIE_LINE =
  "Great success awaits you today, moments after your Friday deploy quietly breaks production.";

const LIMIT = 120;
const TARGET_DIR = "/output";
const TARGET_PATH = "/output/entry.txt";

function checkCookie(text: string): void {
  const chars = [...text].length;
  if (chars === 0) throw new Error("Empty fortune: a blank cookie helps no one.");
  if (chars > LIMIT) throw new Error(`Fortune is ${chars} chars; the cap is ${LIMIT}.`);
  if (/[\r\n]/.test(text)) throw new Error("A fortune cookie slip holds exactly one line.");
  if (text.trim() !== text) throw new Error("Fortune has stray edge whitespace.");
}

async function bake(): Promise<void> {
  checkCookie(COOKIE_LINE);
  await mkdir(TARGET_DIR, { recursive: true });
  // No trailing newline: write the string exactly as composed.
  await writeFile(TARGET_PATH, COOKIE_LINE, { encoding: "utf8" });

  const served = await readFile(TARGET_PATH, "utf8");
  if (served !== COOKIE_LINE) throw new Error("Slip came back different from the oven.");
  const bytes = Buffer.byteLength(served, "utf8");
  console.log(`Fortune served: ${[...served].length} chars, ${bytes} bytes, one line.`);
}

await bake();
