# MariMap icon library

[Browse the illustrated index](ICONS.md) · [Manifest](catalog.json) · [Brand guide](../README.md)

The library contains 327 interface symbols and 50 illustrations in 20 categories. Each asset has four colour variants, a scalable SVG and transparent PNGs. The logo files remain in [dist](../dist).

## Find a file

Open [the catalogue](index.html) locally. Keep the parent folder structure so the logo tab can read the original [logo exports](../dist) and the local typeface. Search by role, choose a palette, then select an asset to see its available downloads.

For direct access, read the item's group, ID and sizes from the manifest. Use `{variant}/{group}/{id}.svg` or `{variant}/{group}/{id}-{size}.png`. For example, [project](navy/scopes/project.svg), [organisation](navy/organisation/organisation.svg), [network](navy/navigation/network.svg) and [funding portfolio](navy/scopes/funding-portfolio.svg) represent different scopes.

## Two scales

- **Interface symbols** use the 32-unit drawing grid, a rounded 2.15-unit stroke and a second ink for landmarks, joints, nodes or field marks. Use SVG for navigation and tools. Use the 24, 48, 64, 256 or 1024 px transparent PNG for consumers that cannot render SVG. Keep a generous hit target around a small symbol.
- **Marine illustrations** preserve recognisable silhouettes and require more space. Use SVG, 64, 256 or 1024 px PNG on survey cards, habitat selectors and reports. The collection combines original vector artwork with traced interpretations. Do not use them to identify a species, infer site conditions or represent evidence.

## Coastal illustrations

| Use | Illustration | Related interface symbol |
|---|---|---|
| Reef habitat | [Fringing reef](lagoon/habitat/fringing-reef.svg) | [Coral reef](navy/restoration/coral-reef.svg) |
| Submerged meadow | [Seagrass meadow](lagoon/habitat/seagrass-meadow.svg) | [Seagrass](navy/restoration/seagrass.svg) |
| Intertidal forest | [Mangrove](lagoon/habitat/mangrove.svg) and [underwater nursery](lagoon/habitat/mangrove-nursery.svg) | [Prop roots](navy/restoration/mangrove-roots.svg) |

The mangrove plate replaces the earlier trace at the same public path. Its original trace remains in the source archive. The habitat collection also includes salt marsh, sandy bottom and rocky shore. The wildlife collection adds manatee, spotted eagle ray, queen angelfish, parrotfish, nurse shark, blue heron, flamingo, long-spined urchin, queen conch, jellyfish, butterflyfish and lionfish. These illustrations are visual references. Availability in this library says nothing about a sighting, local range or enabled survey type.

## Palette

| Folder | Main | Secondary | Intended use |
|---|---|---|---|
| blue | #4469aa | #7992c2 | Default light interface |
| navy | #112641 | #4469aa | Light surfaces and dense displays |
| white | #ffffff | #7992c2 | Dark surfaces |
| lagoon | #112641 | #4db8d1 | Illustrative highlights on light surfaces |

Use the [shared token source](../src/tokens/colors.json). Drawings use two paints. Complex illustrations layer those inks at different opacities to retain modelling. Anti-aliasing and opacity produce intermediate raster values. Keep both inks when changing themes. Use Navy or White for critical controls and test contrast at the actual size and ground. Do not rely on a pale accent to carry state. Pair an icon with a name, hide decorative SVGs from assistive technology and give each icon-only button an accessible action label.

## Paths and reuse

Read [catalog.json](catalog.json) for the available names, categories and sizes. An example use is [blue/restoration/coral-outplant.svg](blue/restoration/coral-outplant.svg) or [white/restoration/coral-outplant-64.png](white/restoration/coral-outplant-64.png). Keep a stable semantic ID in the consuming app, then resolve the variant once in a shared component. Never copy icon path literals into individual features. Only include the required files in application bundles.

The symbols are separate from the official [globe](../dist/icon). The catalogue links to existing official files in place. A logo build refreshes those files without clearing this icon library. The website and product retain their existing icons until separately integrated.

## Choosing a symbol

Choose **Workspace essentials** for the most common project, organisation, network, protected-area and funding controls. This collection references existing files. The all-icons view counts each ID once. Both US and UK spelling work in search.

Use the singular ID for the active selection, the plural for the directory, and the new- prefix for creation. A project folder represents files. A project flag identifies the project. Network membership, organisation administration and funding allocation have separate meanings and permissions. Always display text with scientific, financial and verification states.

The product additions are generated from [product symbols](../src/pictograms/product-symbols.mjs). Preserve their IDs through palette or layout changes.

## Maintainers

Start with Node.js 20 or later and run `npm ci` in the repository root on a fresh checkout. The build reads the checked-in geometry. No access to the original illustration collection is needed.

| File | Purpose |
|---|---|
| [Symbol families](../src/pictograms/symbols.mjs) | Common controls, navigation, surveys, imagery and data |
| [Field symbols](../src/pictograms/field-symbols.mjs) | Restoration, organisation and settings |
| [Product symbols](../src/pictograms/product-symbols.mjs) | Workspace, field, map, governance and analysis tools |
| [Coastal plates](../src/pictograms/coastal.mjs) | Original habitat and wildlife paths, including the replacement mangrove |
| [Illustration sources](../src/pictograms/originals.json) | Selected input names and hashes for the traced geometry |
| [Guide generator](../scripts/library/guide.mjs) | Category order, descriptions and Markdown index |
| [Catalogue template](../scripts/library/catalog.html) | Search, display names, categories and download controls |

The optional one-time illustration importer, `scripts/library/trace.mjs`, requires Potrace on the path and both original artwork folders. It rewrites traced geometry and input hashes. Skip it for normal builds.

For a new icon, choose a unique lower-case hyphenated ID in the appropriate family. Define strokes and fills in primary and companion ink order. For a new category, register it in the guide generator and catalogue template. Rebuild and check the index, palette variants and exports together. Keep the existing paths stable for consumers. Review the catalogue at actual size on light and dark surfaces.

From the full branding checkout with its locked dependencies installed, edit [symbol geometry](../src/pictograms/symbols.mjs) or [restoration and organisation symbols](../src/pictograms/field-symbols.mjs) or the traced drawing data under [src/pictograms](../src/pictograms). Run these commands from the repository root.

```sh
node scripts/library/build.mjs
node scripts/library/check.mjs
npm run verify
```

The build only writes the owned assets in this folder. Verification rejects stale exports, duplicate renders, missing prototype IDs, external images, single-ink files, off-palette paints and clipped artwork. The original logo check is independent.

[Source provenance](../src/pictograms/originals.json) contains the selected names and input hashes. The traced illustrations were adapted from the owner's marine artwork, including a mangrove from the archived MariMap assets. Original sources remain external. The optional [source importer](../scripts/library/trace.mjs) needs Potrace 1.16 and the two source directories named at the top of that file. Routine builds only need the stored vector contours. Review generated geometry visually before accepting any import. Do not import unrelated marks or a whole historical folder by default. Rights to source artwork remain with their owners. See [repository licensing](../LICENSE.md).
