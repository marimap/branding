// The MariMap wordmark: Mona Sans outlined to a single path with fontkit, at a fixed instance of the
// variable font, with the font's own kerning plus hand corrections per pair.
import * as fontkit from "fontkit";
import { MONA } from "./paths.mjs";

const r2 = (n) => Math.round(n * 100) / 100;

/** Path commands from fontkit (font units, y up) to SVG path data (y down), offset by x. */
function toSvgPath(commands, dx) {
  const pt = (x, y) => `${r2(x + dx)} ${r2(-y)}`;
  return commands
    .map(({ command, args: a }) => {
      switch (command) {
        case "moveTo": return `M${pt(a[0], a[1])}`;
        case "lineTo": return `L${pt(a[0], a[1])}`;
        case "quadraticCurveTo": return `Q${pt(a[0], a[1])} ${pt(a[2], a[3])}`;
        case "bezierCurveTo": return `C${pt(a[0], a[1])} ${pt(a[2], a[3])} ${pt(a[4], a[5])}`;
        case "closePath": return "Z";
        default: throw new Error(`unknown path command ${command}`);
      }
    })
    .join("");
}

/**
 * @param {object} spec { text, wght, wdth, tracking (em), kern: { "Ma": units, ... } }
 * @returns geometry in font units with the baseline at y = 0 (y down): { d, advance, ink, metrics }
 */
const fonts = new Map();
function instance(file, wght, wdth) {
  const key = `${file}|${wght}|${wdth}`;
  if (!fonts.has(key)) {
    if (!fonts.has(file)) fonts.set(file, fontkit.openSync(file));
    fonts.set(key, fonts.get(file).getVariation({ wght, wdth }));
  }
  return fonts.get(key);
}

export function buildWordmark(spec) {
  const font = instance(spec.font ?? MONA, spec.wght, spec.wdth);
  const run = font.layout(spec.text, { kern: true, liga: false });
  const upm = font.unitsPerEm;
  const track = (spec.tracking ?? 0) * upm;

  let x = 0;
  const parts = [];
  const pens = [];
  run.glyphs.forEach((glyph, i) => {
    const pos = run.positions[i];
    const pair = spec.text.slice(i - 1, i + 1);
    if (i > 0) x += track + (spec.kern?.[pair] ?? 0);
    pens.push(x);
    parts.push(toSvgPath(glyph.path.commands, x + pos.xOffset));
    x += pos.xAdvance;
  });

  // Ink box from the outlines themselves (fontkit bbox in font units, y up).
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  run.glyphs.forEach((g, i) => {
    if (!g.path.commands.length) return;
    const b = g.path.bbox;
    x0 = Math.min(x0, b.minX + pens[i]); x1 = Math.max(x1, b.maxX + pens[i]);
    y0 = Math.min(y0, -b.maxY); y1 = Math.max(y1, -b.minY);
  });

  return {
    d: parts.join(""),
    advance: x,
    pens,
    ink: { x0, x1, top: y0, bottom: y1, width: x1 - x0 },
    metrics: { upm, capHeight: font.capHeight, xHeight: font.xHeight },
    glyphNames: run.glyphs.map((g) => g.name),
    gposKern: run.positions.map((p, i) => (i ? p.xAdvance - run.glyphs[i].advanceWidth : 0)),
  };
}

/** Outlined label text for sheets and previews: returns a <path> at (x, baseline y) with a font size in px. */
export function textPath(text, { x, y, size, fill, font, wght = 400, wdth = 100, tracking = 0, anchor = "start" }) {
  const g = buildWordmark({ text, font, wght, wdth, tracking });
  const k = size / g.metrics.upm;
  const dx = anchor === "middle" ? -g.advance * k / 2 : anchor === "end" ? -g.advance * k : 0;
  return { svg: `<path transform="translate(${r2(x + dx)} ${r2(y)}) scale(${r2(k * 1000) / 1000})" fill="${fill}" d="${g.d}"/>`, width: g.advance * k };
}
