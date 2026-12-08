// Design review sheet (not shipped): every variant on sand, white and navy; small sizes at true
// pixels with a nearest-neighbour zoom; legacy against new. Usage: node scripts/review.mjs <outdir>
import { readFileSync, copyFileSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";
import { SRC, DOCS } from "./lib/paths.mjs";
import { writeRaster, ensureDir } from "./lib/render.mjs";
import { place } from "./lib/lockup.mjs";
import { config, logos } from "./lib/brand.mjs";
import { INK, label, heading, rect, doc, pixelZoom, pngImage } from "./lib/sheet-kit.mjs";

const out = resolve(process.argv[2] ?? "review");
ensureDir(join(out, "x"));
const all = logos();
const W = 1600, parts = [];
const img = (z, x, y) => `<image x="${x}" y="${y}" width="${z.width}" height="${z.height}" xlink:href="${z.href}"/>`;
const grounds = [["sand", INK.sand, INK.muted], ["white", INK.white, INK.muted], ["navy", INK.navy, INK.haze]];
const variants = ["color", "navy", "white"];
let y = 0;

parts.push(rect(0, 0, W, 96, INK.white), heading("MariMap logo system: review sheet", 40, 58, { size: 26 }));
y = 96;

// 1. Every variant on every ground.
const cw = W / 3, ch = 250;
for (const [g, fill, ink] of grounds) {
  for (const [i, v] of variants.entries()) {
    const x = i * cw;
    const ok = { color: ["sand", "white"], navy: ["sand", "white"], white: ["navy"] }[v].includes(g);
    parts.push(rect(x, y, cw, ch, fill), label(`${v} on ${g}${ok ? "" : "  / not approved"}`, x + 24, y + 26, { fill: ok ? ink : "#e0837f" }));
    parts.push(place(all.horizontal[v], x + 24, y + 48, 56).markup, place(all.wordmark[v], x + 24, y + 132, 24).markup, place(all.icon[v], x + 24, y + 180, 52).markup);
    parts.push(place(all.stacked[v], x + 300, y + 48, 170).markup);
  }
  y += ch;
}

// 2. Small sizes at true pixels (left) and zoomed (right).
for (const [g, fill, ink, v] of [["sand", INK.sand, INK.muted, "color"], ["navy", INK.navy, INK.haze, "white"]]) {
  const h = 250;
  parts.push(rect(0, y, W, h, fill), label(`small sizes, ${v} on ${g}: 1x, then zoomed`, 24, y + 26, { fill: ink }));
  let x = 24;
  for (const px of [16, 24, 32]) {
    const z1 = await pixelZoom(all.icon[v], { width: px }, 1), z4 = await pixelZoom(all.icon[v], { width: px }, 4);
    parts.push(img(z1, x, y + 50), label(`${px} px`, x + px + 8, y + 50 + px / 2 + 4, { fill: ink }), img(z4, x, y + 90));
    x += Math.max(z4.width, px + 60) + 24;
  }
  for (const hpx of [24, 40]) {
    const z1 = await pixelZoom(all.horizontal[v], { height: hpx }, 1);
    parts.push(img(z1, x, y + 50), label(`h${hpx}`, x + z1.width + 10, y + 50 + hpx / 2 + 4, { fill: ink }));
    if (hpx === 24) { const z3 = await pixelZoom(all.horizontal[v], { height: 24 }, 3); parts.push(img(z3, x, y + 120)); }
    x += Math.max(z1.width, hpx === 24 ? z1.width * 3 : 0) + 40;
  }
  y += h;
}

// 3. Legacy against new, same globe height.
const G = 160, h3 = 300;
const old = await sharp(readFileSync(join(SRC, "legacy/marimap_color_text.png"))).trim().resize({ height: G * 2 }).png().toBuffer();
const om = await sharp(old).metadata();
parts.push(rect(0, y, W, h3, INK.white), label("legacy", 24, y + 30), label("new", 800, y + 30));
parts.push(await pngImage(old, 24, y + 70, (om.width * G) / om.height, G), place(all.horizontal.color, 800, y + 70, G).markup);
y += h3;

await writeRaster(doc(W, y, parts.join("")), { width: W }, join(out, "contact-sheet"), { webp: false });
copyFileSync(join(DOCS, "proportions.png"), join(out, "proportions.png"));
console.log(`review: ${join(out, "contact-sheet.png")} (${W}x${y})`);
