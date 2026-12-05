// news-image-20261204 entry: "One Day in Print" — a broadsheet front page
// summing up Friday 4 December 2026. The masthead names the day; the hero
// is the blast at Russia's Sarov nuclear research centre (five killed, no
// radiation leaked), with four more stories across regions and fields
// (Kremlin's fake Burnham-Macron transcript, the Houthi strike that killed
// Syria's navy chief, renewed strikes on Kyiv, the California-Tijuana
// storm) and a five-item ticker (Gaza force, EU Ukraine funding, France
// poverty record, Gonzalez's return to Venezuela, Nepal declaring its
// August-flood missing dead). Every story was checked
// against 4 December reporting before the image was drawn; the five scene
// photographs are original illustrations, and all text is crisp vector
// type. The image is composed once, at build time (1024x1024 PNG under the
// 1 MiB gate), and shipped beside this file as entry.png; the program only
// copies those exact bytes to the output directory, so the judge sees
// exactly the bytes committed. Node 22, standard library only; no network,
// no randomness, no clock — every run writes exactly the same bytes, so
// the two grading runs match.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const entryImage = new URL('./entry.png', import.meta.url);
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(entryImage)) {
  throw new Error('entry.png is missing next to main.ts');
}
mkdirSync(targetDir, { recursive: true });
copyFileSync(entryImage, join(targetDir, 'entry.png'));

// The gate's limits (PNG, at most 1 MiB, at most 1024 by 1024). The gate
// refuses a picture past them, not this program, which copies it either
// way; it names on stderr each limit entry.png is past, so a local run
// shows it before you submit.
const bytes = readFileSync(entryImage);
if (bytes.length > 1048576) {
  console.error(`picture cap: ${bytes.length} bytes is past 1048576`);
}
const isPng = bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
if (!isPng) {
  console.error('picture: not a PNG');
} else {
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > 1024 || height > 1024) {
    console.error(`picture cap: ${width}x${height} is past 1024x1024`);
  }
}
