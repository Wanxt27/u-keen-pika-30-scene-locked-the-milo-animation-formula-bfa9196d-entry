import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a scene-locked animation formula for "Milo the Orange Cat
// and the Rain Lantern". One TEXT constant; the program only validates,
// writes and verifies it byte-for-byte.
const TEXT = `MILO ANIMATION FORMULA — Scene-Locked
Template (paste verbatim in every scene prompt):
[CHAR] Milo, orange tabby cat, green eyes, red scarf, lantern in paw.
[SOUND] soft rain loop, warm lantern hum, no dialogue.
[LOOK] warm amber grade, volumetric light, 24fps, 16:9.
Workflow:
1. Lock a reference sheet: Milo, scarf, lantern, palette.
2. Keyframes from the sheet (image model, fixed seed).
3. Animate scene by scene, same seed and negative prompt.
4. Sound pass: rain loop + lantern hum in every scene.
5. Grade pass: amber grade, grain, upscale.
6. Drift check: eyes, scarf knot, lantern glow in every scene; if any differ, re-paste the locks and regenerate.
Settings: fixed seed, one negative prompt (no extra animals, no text, no warped paws), 24fps, 16:9, upscale + light grain.
Scenes: 1. Rainy street, Milo walks, lantern dark. 2. Milo finds the lantern, glow flickers on. 3. Lantern lights the alley, rain sparkles amber. 4. Finale: Milo holds the lantern high, street glows warm.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only whitespace.
function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} outside 1-1000 chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

function main(): void {
  validate(TEXT);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // Never delete the output dir itself; only its known contents.
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  rmSync(outPath, { force: true });
  writeFileSync(outPath, TEXT, "utf8");
  // Verify: read back and require byte-identical content, no trailing newline.
  const back = readFileSync(outPath, "utf8");
  if (back !== TEXT) {
    throw new Error("entry.txt read-back mismatch");
  }
  console.log(`wrote ${outPath} (${TEXT.length} chars)`);
}

main();
