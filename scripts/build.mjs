// npm run build: src/ -> dist/ (logos) and docs/ (README images). Deterministic; safe to re-run.
import { rmSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { DIST, SRC } from "./lib/paths.mjs";
import { writeRaster, writeText, ensureDir } from "./lib/render.mjs";
import { config, logos, appIcons, wordmark, chosen } from "./lib/brand.mjs";
import { buildDocs } from "./lib/docs.mjs";

const t0 = Date.now();
rmSync(DIST, { recursive: true, force: true });
const all = logos();
let files = 0;
const svg = (path, text) => { writeText(join(DIST, path), text); files++; };
const raster = async (s, fit, base) => { await writeRaster(s, fit, join(DIST, base)); files += 2; };

for (const [variant, s] of Object.entries(all.icon)) {
  svg(`icon/marimap-icon-${variant}.svg`, s);
  for (const px of config.sizes.icon) await raster(s, { width: px }, `icon/png/marimap-icon-${variant}-${px}`);
}
for (const kind of ["horizontal", "stacked"]) {
  for (const [variant, s] of Object.entries(all[kind])) {
    svg(`lockup-${kind}/marimap-${kind}-${variant}.svg`, s);
    for (const h of config.sizes.lockup) await raster(s, { height: h }, `lockup-${kind}/png/marimap-${kind}-${variant}-h${h}`);
  }
}
for (const [variant, s] of Object.entries(all.wordmark)) {
  svg(`wordmark/marimap-wordmark-${variant}.svg`, s);
  for (const h of config.sizes.wordmark) await raster(s, { height: h }, `wordmark/png/marimap-wordmark-${variant}-h${h}`);
}

const app = appIcons();
svg("favicon/favicon.svg", app.faviconSvg);
await writeRaster(app.faviconPng, { width: 32 }, join(DIST, "favicon/favicon-32"), { webp: false });
await writeRaster(app.tile, { width: 180 }, join(DIST, "favicon/apple-touch-icon-180"), { webp: false });
await writeRaster(app.tile, { width: 1024 }, join(DIST, "avatar/marimap-avatar-1024"));
files += 4;

ensureDir(join(DIST, "tokens/x"));
copyFileSync(join(SRC, "tokens/colors.json"), join(DIST, "tokens/colors.json"));

await buildDocs();
console.log(`dist: ${files + 1} files in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
console.log(`wordmark: wght ${config.wordmark.wght}, wdth ${config.wordmark.wdth}, optical centre ${wordmark.optical.toFixed(0)} units above baseline (cap ${wordmark.metrics.capHeight})`);
console.log(`lockup ${config.lockup.chosen}: cap ${chosen.cap} D, gap ${chosen.gap} D, ${chosen.align}`);
