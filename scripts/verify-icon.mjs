// Proof that the clean icon has the legacy geometry: render both at 1024 px wide and diff every RGBA byte.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { rasterise } from "./lib/render.mjs";
import { SRC } from "./lib/paths.mjs";

const read = (p) => readFileSync(join(SRC, p), "utf8");
const clean = read("icon/marimap-icon.svg");
const pairs = [
  ["colour", read("legacy/marimap_color_icon.svg"), clean],
  ["white", read("legacy/marimap_white_icon.svg"), clean.replace('fill="#4469aa"', 'fill="#fff"')],
];

let worst = 0;
for (const [name, legacy, next] of pairs) {
  const a = rasterise(legacy, { width: 1024 });
  const b = rasterise(next, { width: 1024 });
  if (a.width !== b.width || a.height !== b.height) throw new Error(`${name}: size differs`);
  let max = 0, sum = 0, changed = 0;
  for (let i = 0; i < a.pixels.length; i++) {
    const d = Math.abs(a.pixels[i] - b.pixels[i]);
    if (d > max) max = d;
    if (d) changed++;
    sum += d;
  }
  worst = Math.max(worst, max);
  console.log(`${name}: ${a.width}x${a.height}, max diff ${max}/255, mean ${(sum / a.pixels.length).toFixed(6)}, bytes changed ${changed}`);
}
process.exit(worst === 0 ? 0 : 1);
