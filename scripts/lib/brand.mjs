// Loads the config once and builds every logo SVG as a string. No file I/O beyond reading src/.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SRC } from "./paths.mjs";
import { iconSquareSvg } from "./icon.mjs";
import { makeWordmark, horizontal, stacked, wordmarkOnly } from "./lockup.mjs";

export const config = JSON.parse(readFileSync(join(SRC, "brand.config.json"), "utf8"));
export const wordmark = makeWordmark(config.wordmark);
export const chosen = config.lockup.candidates[config.lockup.chosen];

/** Every logo, keyed by kind then variant: { icon: { color: svg, ... }, horizontal: {...}, ... } */
export function logos() {
  const out = { icon: {}, horizontal: {}, stacked: {}, wordmark: {} };
  for (const [name, c] of Object.entries(config.variants)) {
    out.icon[name] = iconSquareSvg({ fill: c.icon, pad: config.icon.pad });
    out.horizontal[name] = horizontal(wordmark, chosen, c).svg;
    out.stacked[name] = stacked(wordmark, config.lockup.stacked, c).svg;
    out.wordmark[name] = wordmarkOnly(wordmark, c.text).svg;
  }
  return out;
}

export function appIcons() {
  const { favicon, tile } = config.icon;
  return {
    faviconSvg: iconSquareSvg({ fill: config.colors.icon, pad: favicon.pad, darkFill: config.colors.iconOnDark }),
    faviconPng: iconSquareSvg({ fill: config.colors.icon, pad: favicon.pad }),
    tile: iconSquareSvg({ fill: tile.fill, pad: tile.pad, background: tile.background }),
  };
}
