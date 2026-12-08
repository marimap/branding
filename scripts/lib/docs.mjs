// README images in docs/: hero, variants on light and dark, construction and clear space, proportions.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { DOCS, SRC } from "./paths.mjs";
import { writeRaster } from "./render.mjs";
import { D, horizontal, place } from "./lockup.mjs";
import { iconSquareSvg } from "./icon.mjs";
import { config, logos, wordmark } from "./brand.mjs";
import { INK, label, heading, rect, doc, pngImage } from "./sheet-kit.mjs";

const line = (x1, y1, x2, y2, stroke = INK.guide, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="1" ${extra}/>`;

async function hero(all) {
  const W = 1600, H = 720;
  const x = 120, y = (H - 176) / 2;
  const ghost = iconSquareSvg({ fill: "#1a3152", pad: 0 });
  const body = [
    `<clipPath id="frame"><rect x="24" y="24" width="${W - 48}" height="${H - 48}"/></clipPath>`,
    `<g clip-path="url(#frame)">${place(ghost, 1010, -150, 980).markup}</g>`,
    rect(24, 24, W - 48, H - 48, "none", `stroke="${INK.haze}" stroke-opacity="0.18"`),
    place(all.horizontal.white, x, y, 176).markup,
    label("MariMap / brand system", 56, 72, { fill: INK.haze }),
    label("Logo 2.0", W - 56, 72, { fill: INK.haze, anchor: "end" }),
    label(`Mona Sans ${config.wordmark.wght} / wdth ${config.wordmark.wdth}`, 56, H - 58, { fill: INK.haze }),
    label("#4469aa  #112641  #ffffff", W - 56, H - 58, { fill: INK.haze, anchor: "end" }),
  ].join("");
  await writeRaster(doc(W, H, body, INK.navy), { width: W }, join(DOCS, "hero"), { webp: false });
}

async function variants(all) {
  const W = 1600, H = 760, pw = W / 3;
  const panels = [["color", INK.sand, INK.muted], ["navy", INK.white, INK.muted], ["white", INK.navy, INK.haze]];
  const body = panels.map(([v, ground, ink], i) => {
    const x0 = i * pw, cx = x0 + pw / 2;
    const h = place(all.horizontal[v], 0, 0, 84), s = place(all.stacked[v], 0, 0, 230), ic = place(all.icon[v], 0, 0, 96);
    return [
      rect(x0, 0, pw, H, ground),
      label(config.variants[v].label, x0 + 40, 56, { fill: ink }),
      place(all.horizontal[v], cx - h.width / 2, 140, 84).markup,
      place(all.stacked[v], cx - s.width / 2, 310, 230).markup,
      place(all.icon[v], cx - ic.width / 2, 610, 96).markup,
    ].join("");
  }).join("");
  await writeRaster(doc(W, H, body), { width: W }, join(DOCS, "variants"), { webp: false });
}

async function construction(all) {
  const W = 1600, H = 820, G = 240; // globe size in px
  const c = config.lockup.candidates[config.lockup.chosen];
  const L = horizontal(wordmark, c, config.variants.color);
  const sc = G / D, lockW = L.width * sc, X = c.cap * G; // clear space = cap height
  const x0 = Math.round((W - lockW) / 2), y0 = 330;
  const capTop = y0 + (L.baseline - wordmark.metrics.capHeight * L.k) * sc, base = y0 + L.baseline * sc;
  const soft = 'stroke-opacity="0.55"';
  const g = [
    heading("Construction and clear space", 56, 88, { size: 30 }),
    label("All measures are fractions of the globe diameter D", 56, 120),
    rect(x0 - X, y0 - X, lockW + 2 * X, G + 2 * X, "none", `stroke="${INK.guide}" stroke-dasharray="6 6"`),
    rect(x0, y0, lockW, G, "none", `stroke="${INK.guide}" ${soft}`),
    `<circle cx="${x0 + G / 2}" cy="${y0 + G / 2}" r="${G / 2}" fill="none" stroke="${INK.guide}" ${soft}/>`,
    line(x0 - X, y0 + G / 2, x0 + lockW + X, y0 + G / 2, INK.guide, soft),
    line(x0 + G, capTop, x0 + lockW + X, capTop, INK.guide, soft),
    line(x0 + G, base, x0 + lockW + X, base, INK.guide, soft),
    line(x0 + G, y0 + G + 14, x0 + G + c.gap * G, y0 + G + 14, INK.brand),
    line(x0 - X, y0 + G + X / 2, x0, y0 + G + X / 2, INK.brand),
    place(all.horizontal.color, x0, y0, G).markup,
    label("D", x0 + G / 2, y0 - 12, { anchor: "middle", fill: INK.brand }),
    label(`cap ${c.cap} D`, x0 + lockW + X + 14, (capTop + base) / 2 + 4, { fill: INK.brand }),
    label(`gap ${c.gap} D`, x0 + G + (c.gap * G) / 2, y0 + G + 36, { anchor: "middle", fill: INK.brand }),
    label("X", x0 - X / 2, y0 + G + X / 2 - 10, { anchor: "middle", fill: INK.brand }),
    label("optical centre", x0 - X - 14, y0 + G / 2 + 4, { anchor: "end", fill: INK.brand }),
    label("The optical centre of the wordmark sits on the centre line of the globe.", x0 - X, y0 + G + X + 40, { fill: INK.muted }),
    label(`Clear space X = cap height = ${c.cap} D on every side. Icon alone: X = 0.25 D.`, x0 - X, y0 + G + X + 62, { fill: INK.muted }),
  ].join("");
  await writeRaster(doc(W, H, g, INK.sand), { width: W }, join(DOCS, "construction"), { webp: false });
}

/** The three lockup candidates and the legacy lockup, with guides, at large and small sizes. */
export async function proportions(outBase) {
  const W = 1600, G = 180, rowH = 300, ids = Object.keys(config.lockup.candidates);
  const old = await sharp(readFileSync(join(SRC, "legacy/marimap_color_text.png"))).trim().resize({ height: G * 2 }).png().toBuffer();
  const oldMeta = await sharp(old).metadata();
  const rows = [];
  const H = 140 + rowH * (ids.length + 1);
  rows.push(heading("Lockup proportions", 56, 80, { size: 30 }), label("Guides: globe centre, cap height, baseline. Small sizes at true pixels.", 56, 110));
  const drawRow = async (i, title, detail, artFor, guides) => {
    const y = 140 + i * rowH, x = 56;
    rows.push(rect(0, y, W, rowH, i % 2 ? INK.sand : "#ece4d4"), label(title, x, y + 34, { fill: INK.navy, wght: 600 }), label(detail, x, y + 54));
    rows.push(guides(x, y + 80), await artFor(x, y + 80, G), await artFor(x + 1000, y + 100, 40), await artFor(x + 1000, y + 180, 24));
  };
  await drawRow(0, "Legacy (reference)", "Poppins Bold, cap 0.27 D, gap 0.18 D, box centre", async (x, y, h) =>
    pngImage(h === G ? old : await sharp(old).resize({ height: h }).png().toBuffer(), x, y, (oldMeta.width * h) / oldMeta.height, h), () => "");
  for (const [n, id] of ids.entries()) {
    const c = config.lockup.candidates[id];
    const L = horizontal(wordmark, c, config.variants.color);
    const mark = id === config.lockup.chosen ? "  (chosen)" : "";
    await drawRow(n + 1, `${id}  ${c.name}${mark}`, `cap ${c.cap} D, gap ${c.gap} D, ${c.align === "optical" ? "optical centre" : "box centre"}`,
      async (x, y, h) => place(L.svg, x, y, h).markup,
      (x, y) => {
        const sc = G / D, w = L.width * sc, capTop = y + (L.baseline - wordmark.metrics.capHeight * L.k) * sc, base = y + L.baseline * sc;
        return [line(x - 8, y + G / 2, x + w + 8, y + G / 2, INK.guide, 'stroke-opacity="0.7"'), line(x + G, capTop, x + w + 8, capTop, "#e0837f", 'stroke-opacity="0.6"'), line(x + G, base, x + w + 8, base, "#e0837f", 'stroke-opacity="0.6"')].join("");
      });
  }
  await writeRaster(doc(W, H, rows.join(""), INK.sand), { width: W }, outBase, { webp: false });
}

/** 20 px colour chips for the README colour table. */
async function swatches() {
  const hexes = ["#4469aa", "#7992c2", "#112641", "#ffffff", "#f1ebdf", "#020e11", "#4db8d1"];
  for (const hex of hexes) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><rect x="0.5" y="0.5" width="19" height="19" rx="4" fill="${hex}" stroke="#b0c4cb" stroke-opacity="0.6"/></svg>`;
    await writeRaster(svg, { width: 40 }, join(DOCS, "swatches", hex.slice(1)), { webp: false });
  }
}

export async function buildDocs() {
  const all = logos();
  await swatches();
  await hero(all);
  await variants(all);
  await construction(all);
  await proportions(join(DOCS, "proportions"));
}
