// Lockup geometry. One unit system: the globe diameter D = 1000. Every number in the config is a
// fraction of D, so the proportions read the same at any size.
import { buildWordmark } from "./wordmark.mjs";
import { iconMarkup, round } from "./icon.mjs";
import { rasterise } from "./render.mjs";

export const D = 1000;

const svgDoc = (w, h, body, title = "MariMap") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${round(w)} ${round(h)}">\n<title>${title}</title>\n${body}\n</svg>\n`;

const wordPath = (g, fill, tx, ty, k) =>
  `<path transform="translate(${round(tx)} ${round(ty)}) scale(${round(k, 6)})" fill="${fill}" d="${g.d}"/>`;

/**
 * Optical centre of the wordmark: the centroid of its ink above the baseline (the p descender is
 * left out, as the eye reads it as hanging below the line). Returned in font units above the baseline.
 */
export function opticalCentre(g) {
  const s = 0.25;
  const w = Math.ceil(g.ink.x1 * s) + 4, h = Math.ceil(-g.ink.top * s) + 4;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path transform="translate(0 ${h}) scale(${s})" d="${g.d}"/></svg>`;
  const { pixels } = rasterise(svg);
  let mass = 0, moment = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const a = pixels[(y * w + x) * 4 + 3] / 255;
    mass += a; moment += a * (y + 0.5);
  }
  return (h - moment / mass) / s;
}

export function makeWordmark(spec) {
  const g = buildWordmark(spec);
  return { ...g, optical: opticalCentre(g) };
}

/** Horizontal lockup. p = { cap, gap, align }. Bounds: the globe circle and the wordmark ink. */
export function horizontal(g, p, colors) {
  const k = (p.cap * D) / g.metrics.capHeight;
  const tx = D + p.gap * D - g.ink.x0 * k;
  const lift = p.align === "optical" ? g.optical : g.metrics.capHeight / 2;
  const baseline = D / 2 + lift * k;
  const w = tx + g.ink.x1 * k;
  if (baseline + g.ink.bottom * k > D) throw new Error("descender falls below the globe");
  const body = [iconMarkup({ fill: colors.icon, cx: D / 2, cy: D / 2, diameter: D }), wordPath(g, colors.text, tx, baseline, k)].join("\n");
  return { svg: svgDoc(w, D, body), width: w, height: D, k, baseline, tx };
}

/** Stacked lockup: globe over the wordmark, both centred. s = { wordWidth, gap }. */
export function stacked(g, s, colors) {
  const k = (s.wordWidth * D) / g.ink.width;
  const w = Math.max(D, s.wordWidth * D);
  const tx = w / 2 - (g.ink.x0 + g.ink.width / 2) * k;
  const baseline = D + s.gap * D + g.metrics.capHeight * k;
  const h = baseline + g.ink.bottom * k;
  const body = [iconMarkup({ fill: colors.icon, cx: w / 2, cy: D / 2, diameter: D }), wordPath(g, colors.text, tx, baseline, k)].join("\n");
  return { svg: svgDoc(w, h, body), width: w, height: h, k };
}

/** Wordmark alone, in font units, cropped to the ink. */
export function wordmarkOnly(g, fill) {
  const { x0, top, width, bottom } = g.ink;
  const h = bottom - top;
  return {
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${round(x0)} ${round(top)} ${round(width)} ${round(h)}">\n<title>MariMap</title>\n<path fill="${fill}" d="${g.d}"/>\n</svg>\n`,
    width, height: h,
  };
}

/** Inner markup of a standalone SVG, for placing it inside a sheet at (x, y) scaled to height h. */
export function place(svg, x, y, h) {
  const [vx, vy, vw, vh] = svg.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
  const k = h / vh;
  const inner = svg.replace(/^[\s\S]*?<title>[^<]*<\/title>\n?/, "").replace(/<\/svg>\s*$/, "");
  return { markup: `<g transform="translate(${round(x)} ${round(y)}) scale(${round(k, 6)}) translate(${-vx} ${-vy})">${inner}</g>`, width: vw * k };
}
