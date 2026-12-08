// One-off, kept for provenance: turns the legacy Illustrator export into the clean source icon.
// Lossless: path data and the clip circle are copied byte for byte. Only editor markup is dropped
// (ids, data-name, CSS classes, the xlink namespace, empty groups) plus one white group that is
// clipped to a circle outside the artboard and so never renders.
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync(new URL("../src/legacy/marimap_color_icon.svg", import.meta.url), "utf8");

const viewBox = src.match(/viewBox="([^"]+)"/)[1];
const clip = src.match(/<clipPath id="clippath">\s*<circle[^>]*cx="([^"]+)" cy="([^"]+)" r="([^"]+)"/);
// Visible artwork only: paths in the brand blue (cls-2). The cls-1 white paths sit in the off-canvas clip.
const body = src.slice(src.indexOf("</defs>"), src.indexOf('<g class="cls-4">'));
const paths = [...body.matchAll(/<path class="cls-2" d="([^"]+)"\/>/g)].map((m) => m[1]);
const clipped = /<g class="cls-5">\s*<path class="cls-2" d="([^"]+)"/.exec(body)[1];
if (paths[0] !== clipped) throw new Error("expected the clipped canopy path first");

const out = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">`,
  `<defs><clipPath id="mm-globe"><circle cx="${clip[1]}" cy="${clip[2]}" r="${clip[3]}"/></clipPath></defs>`,
  `<g fill="#4469aa">`,
  `<path clip-path="url(#mm-globe)" d="${paths[0]}"/>`,
  ...paths.slice(1).map((d) => `<path d="${d}"/>`),
  `</g>`,
  `</svg>`,
  "",
].join("\n");

writeFileSync(new URL("../src/icon/marimap-icon.svg", import.meta.url), out);
console.log(`clean icon: ${paths.length} paths, ${out.length} bytes (legacy ${src.length})`);
