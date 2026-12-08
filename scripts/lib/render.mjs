// Rasterising and encoding. resvg renders every bitmap straight from vector; sharp only encodes.
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** Render an SVG string to RGBA. `fit` is { width } or { height }; omit for the SVG's own size. */
export function rasterise(svg, fit) {
  const fitTo = fit?.width ? { mode: "width", value: fit.width } : fit?.height ? { mode: "height", value: fit.height } : { mode: "original" };
  const r = new Resvg(svg, {
    fitTo,
    shapeRendering: 2, // geometricPrecision
    font: { loadSystemFonts: false }, // all text is outlined before it gets here
  });
  const img = r.render();
  return { width: img.width, height: img.height, pixels: img.pixels, png: () => img.asPng() };
}

export function ensureDir(file) {
  mkdirSync(dirname(file), { recursive: true });
}

export function writeText(file, text) {
  ensureDir(file);
  writeFileSync(file, text);
}

/** Write PNG (max compression) and, when asked, a lossless WebP (flat logo colours stay exact) from the same render. */
export async function writeRaster(svg, fit, base, { webp = true } = {}) {
  const img = rasterise(svg, fit);
  ensureDir(base);
  const raw = { raw: { width: img.width, height: img.height, channels: 4 } };
  await sharp(Buffer.from(img.pixels), raw).png({ compressionLevel: 9, palette: false }).toFile(`${base}.png`);
  if (webp) await sharp(Buffer.from(img.pixels), raw).webp({ lossless: true, effort: 6 }).toFile(`${base}.webp`);
  return img;
}
