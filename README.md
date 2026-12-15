# MariMap brand

![MariMap logo, white on navy](docs/hero.png)

The MariMap logo system: the globe icon, the Mona Sans wordmark and the lockups that join them. Every file in [`dist/`](dist) is built from source with `npm run build`, so sizes, colours and spacing stay exact across formats.

## Design system

[Shared CSS and usage](design/README.md) · [Tokens](design/foundation.css) · [H3 loading animation](design/loading.css) · [Interactive examples](design/index.html)

Open the interactive examples locally after cloning. Switch between website and application settings, light and dark surfaces, and reduced motion. The sample uses the same CSS distributed here.

## Brand library

**[Browse all 377 icons on GitHub](library/ICONS.md)** · [Usage and maintenance](library/README.md)

After cloning or extracting the repository, open [the local catalogue](library/index.html) in a browser to browse MariMap lockups, marine illustrations and app symbols. The [icon guide](library/README.md) covers palette pairs, sizing, source files and verification. [Machine-readable catalogue](library/catalog.json).

## Logo variants

![The logo in colour on sand, navy on white and white on navy](docs/variants.png)

| Variant | Use it on | Icon | Wordmark |
| --- | --- | --- | --- |
| **Colour** | White, sand and other light grounds | `#4469aa` | `#4469aa` |
| **White** | Navy, abyss and dark photography | `#ffffff` | `#ffffff` |
| **Navy mono** | One-colour print, and light grounds where the blue is not available | `#112641` | `#112641` |

Pick the variant by the ground, not by taste: colour on light, white on dark. If a photo is busy behind the logo, choose a calmer crop rather than adding a box or a shadow.

## Lockups

| Lockup | When to use it |
| --- | --- |
| **Horizontal** (primary) | The default: site navigation, documents, slides, email signatures |
| **Stacked** | Square and near-square slots: profile pictures, social cards, merchandise |
| **Icon** | When the name is already on screen, and for favicons and app tiles |
| **Wordmark** | When the icon appears elsewhere in the same view |

## Construction and clear space

![Construction of the horizontal lockup with clear space](docs/construction.png)

All proportions are fractions of the globe diameter, **D**.

- **Wordmark size:** cap height 0.37 D.
- **Gap:** 0.19 D from the edge of the globe to the first stem of the M.
- **Vertical position:** the optical centre of the wordmark sits on the centre line of the globe. The optical centre is the centre of the letters' ink above the baseline, so the wordmark sits a touch lower than a plain box-centre alignment would put it, which reads as level.
- **Clear space:** keep **X = 0.37 D** (the cap height) free on every side of a lockup, and 0.25 D around the icon alone.

The proportions came from a comparison of three candidates against the legacy lockup, kept in [`docs/proportions.png`](docs/proportions.png). The middle candidate won: at 0.33 D the wordmark read as a caption to the icon, and at 0.47 D it crowded the globe and turned the icon into a bullet point. When the wordmark moved to the heavier weight 770, the middle candidate was re-tuned from 0.40 D to 0.37 D (gap 0.20 D to 0.19 D), so the darker letters keep the same balance with the globe. The stacked lockup's wordmark went from 1.6 D to 1.54 D wide for the same reason.

### Minimum sizes

| Asset | Screen | Print |
| --- | --- | --- |
| Horizontal lockup | 24 px tall | 8 mm tall |
| Stacked lockup | 64 px tall | 20 mm tall |
| Icon | 16 px (favicon), 24 px elsewhere | 6 mm |
| Wordmark | 12 px tall | 4 mm tall |

The icon is detailed artwork. Below 24 px its coral and seagrass merge into texture, which is acceptable for a favicon but not for anything a reader should study.

## Colour

| | Name | Hex | Role |
| --- | --- | --- | --- |
| <img src="docs/swatches/4469aa.png" width="20" height="20" alt=""> | Brand blue | `#4469aa` | The icon and the wordmark in the colour logo |
| <img src="docs/swatches/112641.png" width="20" height="20" alt=""> | Navy | `#112641` | The navy mono logo, and the dark ground for the white logo |
| <img src="docs/swatches/ffffff.png" width="20" height="20" alt=""> | White | `#ffffff` | The logo on dark grounds |
| <img src="docs/swatches/7992c2.png" width="20" height="20" alt=""> | Blue light | `#7992c2` | The favicon in dark browser themes |
| <img src="docs/swatches/f1ebdf.png" width="20" height="20" alt=""> | Sand | `#f1ebdf` | Warm light ground |
| <img src="docs/swatches/020e11.png" width="20" height="20" alt=""> | Abyss | `#020e11` | Darkest website surface |
| <img src="docs/swatches/4db8d1.png" width="20" height="20" alt=""> | Seaglass | `#4db8d1` | Interactive accent on the website, never in the logo |

The full palette, matching the website tokens, is in [`dist/tokens/colors.json`](dist/tokens/colors.json) in the W3C Design Tokens format.

## Type

- **[Mona Sans](https://github.com/github/mona-sans)** for display and text ([Google Fonts](https://fonts.google.com/specimen/Mona+Sans)). The wordmark is Mona Sans at weight 770 and width 116, with -0.02 em tracking and hand-set kerning. The weight matches the stem thickness of the legacy Poppins Bold wordmark (stem 0.24 of the cap height); the width is the one the largest headlines on the website use. It is outlined to paths, so it renders the same everywhere and needs no font.
- **[Martian Mono](https://github.com/evilmartians/mono)** for labels, coordinates and data ([Google Fonts](https://fonts.google.com/specimen/Martian+Mono)).

Do not set "MariMap" in a live font as a stand-in for the logo. In running text, write the name as one word with two capitals: MariMap.

## Do

- Use the files in `dist/` as they are.
- Keep the clear space, and respect the minimum sizes.
- Use the horizontal lockup unless the slot is square.
- Use the supplied avatar and app tile for round and rounded-square crops.

## Don't

- Retype, redraw or respace the wordmark, or set it in another typeface.
- Recolour the logo beyond the three variants, or split the wordmark into two colours. The two-tone legacy wordmark is retired.
- Stretch, skew or rotate the logo, or add outlines, shadows, glows or gradients.
- Change the size or the gap between the icon and the wordmark.
- Put the colour logo on navy or on mid-tone images. Use the white logo.
- Place the icon inside another shape, badge or frame.

## Files

Names follow `marimap-<lockup>-<variant>[-<size>].<ext>`. Variants are `color`, `white` and `navy`. PNG and WebP files are transparent (apart from the avatar and app tile) and rendered straight from the SVG at each size.

```
dist/
├── icon/                  square icon, 0.08 D padding
│   ├── *.svg              color, white, navy
│   └── png/               16 to 4096 px, PNG and WebP
├── lockup-horizontal/     primary lockup
│   ├── *.svg
│   └── png/               64 to 2048 px tall, PNG and WebP
├── lockup-stacked/        icon over wordmark
│   ├── *.svg
│   └── png/               64 to 2048 px tall, PNG and WebP
├── wordmark/              wordmark alone
│   ├── *.svg
│   └── png/               64 to 512 px tall, PNG and WebP
├── favicon/               favicon.svg, favicon-32.png, apple-touch-icon-180.png
├── avatar/                1024 px icon on navy, safe for a circular crop
└── tokens/colors.json     brand colours as design tokens
```

### Favicon

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon-180.png">
```

`favicon.svg` switches to blue light (`#7992c2`) when the browser is in a dark theme.

## Building

Requires Node 20 or later.

```sh
npm install
npm run build    # src/ to dist/ and docs/
npm run verify   # proves the icon geometry matches the legacy artwork, pixel for pixel
```

| Path | What it holds |
| --- | --- |
| `src/icon/marimap-icon.svg` | The icon geometry. Never edited by hand |
| `src/brand.config.json` | Colours, wordmark instance, kerning, lockup proportions and export sizes |
| `src/fonts/` | Mona Sans and Martian Mono, with their OFL licences |
| `src/legacy/` | The previous artwork, kept for the geometry check and the comparison sheets |
| `scripts/` | The build. `clean-icon.mjs` records how the icon source was derived from the legacy file |

`node scripts/review.mjs <folder>` writes a review sheet with every variant on sand, white and navy, small sizes at true pixels, and the legacy lockup beside the new one.

## Licence

The MariMap logos are trademarks of MariMap, all rights reserved. You may use them unmodified to refer to MariMap. The build code is MIT. Mona Sans and Martian Mono are under the SIL Open Font License 1.1. Details in [LICENSE.md](LICENSE.md).
