// The icon: geometry read from src/icon/marimap-icon.svg and never edited. Every placement is a
// translate + uniform scale around the globe circle, so the artwork itself is identical everywhere.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SRC } from "./paths.mjs";

const svg = readFileSync(join(SRC, "icon", "marimap-icon.svg"), "utf8");
const [, ccx, ccy, cr] = svg.match(/<circle cx="([^"]+)" cy="([^"]+)" r="([^"]+)"/).map(Number);
const paths = [...svg.matchAll(/<path( clip-path="url\(#mm-globe\)")? d="([^"]+)"\/>/g)].map((m) => ({ clipped: !!m[1], d: m[2] }));

/** The globe circle in source units: every layout measures from this, not from the ink box. */
export const GLOBE = { cx: ccx, cy: ccy, r: cr, d: cr * 2 };


/** Icon markup whose globe circle has centre (cx, cy) and the given diameter. */
export function iconMarkup({ fill, cx, cy, diameter, id }) {
  const clipId = id ?? "mm-globe";
  const k = diameter / GLOBE.d;
  const t = `translate(${round(cx)} ${round(cy)}) scale(${round(k, 6)}) translate(${-GLOBE.cx} ${-GLOBE.cy})`;
  return [
    `<g transform="${t}" fill="${fill}">`,
    `<clipPath id="${clipId}"><circle cx="${GLOBE.cx}" cy="${GLOBE.cy}" r="${GLOBE.r}"/></clipPath>`,
    ...paths.map((p) => `<path${p.clipped ? ` clip-path="url(#${clipId})"` : ""} d="${p.d}"/>`),
    `</g>`,
  ].join("\n");
}

/**
 * Square icon file in the source coordinate system (no transform at all): the viewBox is a square
 * centred on the globe. `pad` is the margin on each side as a fraction of the globe diameter.
 */
export function iconSquareSvg({ fill, pad, background, darkFill }) {
  const side = GLOBE.d * (1 + 2 * pad);
  const x = round(GLOBE.cx - side / 2), y = round(GLOBE.cy - side / 2), s = round(side);
  const style = darkFill ? `<style>@media (prefers-color-scheme:dark){.mm{fill:${darkFill}}}</style>` : "";
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${s} ${s}">`,
    `<title>MariMap</title>`,
    style,
    background ? `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${background}"/>` : "",
    `<defs><clipPath id="mm-globe"><circle cx="${GLOBE.cx}" cy="${GLOBE.cy}" r="${GLOBE.r}"/></clipPath></defs>`,
    `<g${darkFill ? ' class="mm"' : ""} fill="${fill}">`,
    ...paths.map((p) => `<path${p.clipped ? ' clip-path="url(#mm-globe)"' : ""} d="${p.d}"/>`),
    `</g>`,
    `</svg>`,
    "",
  ].filter(Boolean).join("\n");
}

export function round(n, p = 2) {
  const f = 10 ** p;
  return Math.round(n * f) / f;
}
