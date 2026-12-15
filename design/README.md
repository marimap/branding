# MariMap design system

Use one identity across the website, monitoring application and future products. The website gives a story room to breathe. The application keeps measurements aligned and puts the next field action in reach. Both share typography, colour roles, controls, illustrations and motion.

[Foundation CSS](foundation.css) · [Loading CSS](loading.css) · [Icon guide](../library/README.md) · [Brand rules](../README.md)

After cloning, open [index.html](index.html) locally. Toggle between layouts, switch theme and replay the real loading indicator. The page has no external dependencies. Its display controls and specimen layout belong to this example.

## Adoption

Load the styles once. Keep the relative path to [the fonts](../src/fonts) or resolve those assets in the consumer’s build. Set the attributes on a single page root. Pass the same mode to portals and overlays. Choose the initial theme from the user's saved choice or system preference before first paint.

```html
<link rel="stylesheet" href="design/foundation.css">
<link rel="stylesheet" href="design/loading.css">
<main data-mm="app" data-theme="light">
  <h1 class="mm-title">Field visits</h1>
  <section class="mm-panel">
    <h2 class="mm-heading">Survey effort</h2>
    <p class="mm-number">74 of 200 points</p>
  </section>
</main>
```

Use `data-mm="site"` for editorial pages. New products start with the app preset. Choose `data-density="compact"` only for dense desktop data. Keep the existing app token generator and website theme adapter as the only points where local styles consume these roles. Pin a reviewed branding revision. Compare role values and screens before changing an adapter. No consumer is migrated automatically by updating this repository.

## Typography

All sizes below assume a 16 px browser default. Respect browser zoom. Use Mona Sans for page and section headings, controls, numbers and prose. Use Martian Mono sparingly for short labels and identifiers. Load additional script coverage for languages outside the shipped Latin files. Keep the official wordmark as an asset.

| Role | Application | Website | Class |
|---|---|---|---|
| Page title | 24 px, weight 560, line height 1.10, tracking −0.03 em | 44–92 px, 600, 1.02, −0.045 em, 106% width. Small screens 34–44 px | `.mm-title` |
| Section | 18 px, 560, 1.25, −0.015 em | 22–28 px, 560, 1.25, −0.015 em | `.mm-heading` |
| Body | 14 px, 400, 1.45 | 17 px, 400, 1.55 | Root default |
| Small label | 12 px, 500, 1.4, +0.08 em | Same | `.mm-label` |
| Control | 14 px, 600, 1.3 | Same | `.mm-button` |
| Numeric value | Tabular numerals, 500 | Same | `.mm-number` |

Use sentence case and one page title. Keep units in table headers. Align comparable values on the right, with consistent precision and room for minus signs. Keep unavailable values, observed zeros and withheld results distinct. Show text with icons for scientific status, access and funding decisions.

## Space, edges and elevation

| Decision | Shared baseline |
|---|---|
| Spacing | 4 px rhythm. Use 4 between a label and its value, 8 between icon and text, 12 between related controls and 16 between form groups. |
| Layout | App panel padding 20, column gap 24 and section gap 32. Website 32, 32 and 64. At 44 rem and below use 16, 16 and 24. |
| Density | Standard data row 48 px, compact desktop 40. Allow growth for translations. Keep 44 px interaction targets and 48 px rows on coarse pointers. |
| Shape | Controls 6 px, cards 12, dialogs 20. Reserve 32 for large editorial media. Avoid pills for generic buttons. |
| Borders | One 1 px outline around each surface. Separate related rows with a single divider. Put a table inside the same panel border. Use the stronger control line for interactive field boundaries. |
| Shading | Default cards are flat. Use `--mm-tint` for quiet grouping and `--mm-float` for a raised menu or dialog. Keep text clear of photographs. |
| Focus | Maintain a 2 px visible ring and 3 px offset. Never clip focus at a scroll boundary. Keep labels readable when colours are overridden. |

The [brand palette](../src/tokens/colors.json) supplies identity colours. The foundation assigns page, surface, text, muted, line, control-line, action, on-action, focus and highlight roles. The app uses mist, the website uses sand, and both use abyss and trench in dark mode. Use the supplied foreground for every action. Preserve contrast when introducing a new surface. Keep scientific map legends and data scales separately validated.

## Loading

Use the seven-cell H3 motif. It is an abstract mark with no geographic or progress meaning. The centre and six neighbours echo the map. The globe stays separate with its original clearance.

1. For a route change, keep the navigation and page shell. Mark the updating content `aria-busy="true"`. If the wait passes one second, insert the status into a sibling outside the busy content. Set `--mm-wait-height` to the available content height. Keep the previous view visible when it remains valid.
2. A 360 ms outline is followed by 600 ms of fill with a 40 ms stagger. The last cell settles at 1,200 ms. The sweep never loops. Do not delay content for the animation. Manual `data-motion="reduced"` and system reduced motion both show a static mark.
3. For an in-place refresh add `mm-wait--inline`. A loading region has one status announcement. Localise the action label. At ten seconds, show measured progress if available or an honest explanation with a recovery action. Never estimate from animation timing.
4. On completion clear busy state, remove the loader and preserve the user's focus. For failure replace it with an actionable error. Never leave a static loader as the sole failure state.

```html
<div role="status" class="mm-wait">
<svg viewBox="0 0 96 92" aria-hidden="true" focusable="false">
  <polygon transform="translate(48 46)" points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" pathLength="100"/>
  <polygon transform="translate(77 46)" points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" pathLength="100"/>
  <polygon transform="translate(62.5 71)" points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" pathLength="100"/>
  <polygon transform="translate(33.5 71)" points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" pathLength="100"/>
  <polygon transform="translate(19 46)" points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" pathLength="100"/>
  <polygon transform="translate(33.5 21)" points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" pathLength="100"/>
  <polygon transform="translate(62.5 21)" points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" pathLength="100"/>
</svg>
  <span>Loading surveys…</span>
</div>
```

## Maintenance

Keep the CSS, token mappings and examples in the same revision. Update the brand palette before changing identity colours. Run `node scripts/library/check-design.mjs` and the [library checks](../library/README.md#maintainers). Inspect both presets at narrow phone, tablet and desktop widths with system and manual reduced motion. Check real keyboard navigation, forced colours, text wrapping and focus before adopting the styles in a product.
