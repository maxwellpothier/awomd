/**
 * Turns the drawn rank numerals (assets/numerals/1.png … 10.png, black on a
 * cream square) into email-ready marks: the cream made transparent, the ink
 * set to the letter's ink colour, and the empty margin trimmed.
 *
 * Every numeral is cut to the same vertical band (the tallest digit's), so
 * set at one height in the letter they share a baseline, and drawn at the
 * left of one shared canvas width, so the letter can give them all the same
 * dimensions (`numeralSize` in blocks/email.tsx).
 *
 * Writes public/brand/numerals/<n>.png, drawn at 3x the height the letter
 * shows them. Run it again only if the
 * drawings change: `npm run numerals`.
 */
import { readdirSync, statSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { color } from "../src/design/tokens.ts";

const path = (p: string) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const sourceDir = path("assets/numerals");
const outputDir = path("public/brand/numerals");

/** Output height in pixels: 3x the 56px the letter sets them at. */
const height = 168;
/** Transparent room kept around the ink, in source pixels. */
const pad = 6;
/** Solid pixels a row or column needs to count as part of the numeral. */
const minInk = 4;
/** Border cleared on every side: some exports carry a dark line at the edge. */
const frame = 8;

const hex = color.ink.replace("#", "");
const ink = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));

interface Mark {
  name: string;
  width: number;
  height: number;
  alpha: Buffer;
  box: { left: number; right: number; top: number; bottom: number };
}

/** Alpha from darkness: the cream ground goes to 0, solid black to 255. */
async function load(name: string): Promise<Mark> {
  const { data, info } = await sharp(`${sourceDir}/${name}`)
    .removeAlpha()
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const ground = data[0]; // the corner is always cream
  const alpha = Buffer.alloc(data.length);
  const rows = new Array<number>(info.height).fill(0);
  const cols = new Array<number>(info.width).fill(0);
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = y * info.width + x;
      const edge = Math.min(x, y, info.width - 1 - x, info.height - 1 - y) < frame;
      const a = edge
        ? 0
        : Math.max(0, Math.min(255, Math.round(((ground - data[i]) / ground) * 255)));
      alpha[i] = a;
      if (a > 128) {
        rows[y]++;
        cols[x]++;
      }
    }
  }
  // A row or column counts as ink only with a few solid pixels in it, so a
  // stray speck in the scan doesn't stretch the box.
  const inked = (n: number) => n >= minInk;
  const box = {
    left: cols.findIndex(inked),
    right: cols.findLastIndex(inked),
    top: rows.findIndex(inked),
    bottom: rows.findLastIndex(inked),
  };
  return { name, width: info.width, height: info.height, alpha, box };
}

const names = readdirSync(sourceDir).filter((f) => /^\d+\.png$/.test(f));
const marks = await Promise.all(names.map(load));

const top = Math.max(0, Math.min(...marks.map((m) => m.box.top)) - pad);
const bottom = Math.min(marks[0].height - 1, Math.max(...marks.map((m) => m.box.bottom)) + pad);

await mkdir(outputDir, { recursive: true });

const trims: { name: string; data: Buffer; width: number }[] = [];

for (const m of marks) {
  const rgba = Buffer.alloc(m.width * m.height * 4);
  for (let i = 0; i < m.alpha.length; i++) {
    rgba[i * 4] = ink[0];
    rgba[i * 4 + 1] = ink[1];
    rgba[i * 4 + 2] = ink[2];
    rgba[i * 4 + 3] = m.alpha[i];
  }
  const left = Math.max(0, m.box.left - pad);
  const right = Math.min(m.width - 1, m.box.right + pad);
  const trimmed = await sharp(rgba, { raw: { width: m.width, height: m.height, channels: 4 } })
    .extract({ left, top, width: right - left + 1, height: bottom - top + 1 })
    .resize({ height })
    .png()
    .toBuffer({ resolveWithObject: true });
  trims.push({ name: m.name, data: trimmed.data, width: trimmed.info.width });
}

// One canvas width for all ten, the widest numeral's, each drawn at the left.
// Email needs an image's width up front, and the letter then sets every
// numeral at the same size; the spare canvas on the right is transparent.
const canvas = Math.max(...trims.map((t) => t.width));
for (const t of trims) {
  const out = `${outputDir}/${t.name}`;
  await sharp({ create: { width: canvas, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: t.data, left: 0, top: 0 }])
    .png({ palette: true, colours: 64, effort: 10, compressionLevel: 9 })
    .toFile(out);
  const kb = (statSync(out).size / 1024).toFixed(1);
  console.log(`numerals: ${t.name} ${canvas}x${height} (ink ${t.width} wide), ${kb} KB`);
}
