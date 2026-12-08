// Small toolkit for presentation sheets: outlined Martian Mono labels, grounds, embedded rasters.
import sharp from "sharp";
import { textPath } from "./wordmark.mjs";
import { MARTIAN, MONA } from "./paths.mjs";
import { rasterise } from "./render.mjs";

export const INK = { sand: "#f1ebdf", white: "#ffffff", navy: "#112641", abyss: "#020e11", muted: "#3a5462", haze: "#b0c4cb", guide: "#4db8d1", brand: "#4469aa" };

/** Instrument-style label (Martian Mono, uppercase, tracked), outlined so sheets render without fonts. */
export function label(text, x, y, { size = 11, fill = INK.muted, anchor = "start", upper = true, wght = 400 } = {}) {
  return textPath(upper ? text.toUpperCase() : text, { x, y, size, fill, font: MARTIAN, wght, wdth: 100, tracking: 0.06, anchor }).svg;
}

/** Mona Sans text for headings inside sheets. */
export function heading(text, x, y, { size = 28, fill = INK.navy, wght = 560, wdth = 112, anchor = "start" } = {}) {
  return textPath(text, { x, y, size, fill, font: MONA, wght, wdth, tracking: -0.02, anchor }).svg;
}

export const rect = (x, y, w, h, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;

export const doc = (w, h, body, bg) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bg ? rect(0, 0, w, h, bg) : ""}${body}</svg>`;

/** Render an SVG at true pixel size, then enlarge it with nearest-neighbour so single pixels stay visible. */
export async function pixelZoom(svg, fit, zoom) {
  const img = rasterise(svg, fit);
  const png = await sharp(Buffer.from(img.pixels), { raw: { width: img.width, height: img.height, channels: 4 } })
    .resize(img.width * zoom, img.height * zoom, { kernel: "nearest" }).png().toBuffer();
  return { href: `data:image/png;base64,${png.toString("base64")}`, width: img.width * zoom, height: img.height * zoom, native: img };
}

export async function pngImage(buf, x, y, w, h) {
  return `<image x="${x}" y="${y}" width="${w}" height="${h}" xlink:href="data:image/png;base64,${buf.toString("base64")}"/>`;
}
