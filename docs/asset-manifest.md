# Marketing website production asset manifest

Baseline: deployed normalization commit `e22fb77a4f8238a0f8469113e5aca859562fc8dc` (2026-12-17). Its artwork remains recoverable via Git history. Earlier embedded originals recoverable from `9f260994f1b9754f3daead86cb7bdb475b874b6b`.

All four illustrations carry true alpha transparency and use normal compositing over warm ivory #F8F6F0. Cropped versions retain their visible pixels and original aspect ratios of the artwork, with a two-pixel safety margin to preserve antialiasing. Imperceptible alpha=1 noise outside the hero's visible bounds was excluded. Logo and favicon untouched. Production filenames remain stable; content-hash query parameters invalidate stale cached images when their bytes change.

| Active asset | Dimensions | Bytes | Derived from / change | SHA-256 |
| --- | --- | ---: | --- | --- |
| `assets/images/01-hero.webp` | 1127 × 972 | 632,908 | 01-hero.webp; cropped to alpha > 1 plus 2px guard | `480191406031f95a43106635dd3f2bc8440fb51e95dc891ffa3a5bf918901170` |
| `assets/images/02-hourglass.webp` | 763 × 1258 | 816,062 | 02-hourglass-v2.webp; cropped to alpha > 0 plus 2px guard | `c7c3f73cceab4b79d730efffb1ddc2394cc064b7d7eb841ed967282f1bbfc50d` |
| `assets/images/03-executive-view.webp` | 1427 × 836 | 685,046 | 03-executive-view-v2.webp; cropped to alpha > 0 plus 2px guard | `98b4471818196b9520793adcb55fa32ab1ca9314889855f7d359bf271cbb5d27` |
| `assets/images/04-closing-cta.webp` | 1411 × 770 | 773,646 | 04-closing-cta-v2.webp; cropped to alpha > 0 plus 2px guard | `dbe6c2ee6ad835130700eba33ab179a87e3e9e1c59dad7ed4c7341d0775bf040` |
| `assets/images/favicon.webp` | 913 × 1025 | 45,816 | unchanged from prior production | `69ca858a148c46599c0a7e867faea149b81e1a3e20c5c1f090a5e630fa98f85e` |
| `assets/images/lug-wordmark.png` | 726 × 154 | 49,017 | unchanged from prior production | `0c4f6460df30b1675bc7ab53296f479e966bdcbd05da877b031c62299cfb9914` |

## QC

- Previous release: live page visually inspected; all illustrations loaded and no rectangular background visible.
- This revision: checked all image references, MIME types and dimensions, compared nontransparent decoded pixels and alpha against their source crop, verified original copy/link text and desktop single-row alternating grid order and top-alignment rules, and checked JS syntax.
- Preview is standalone HTML for review. Production uses external shared CSS and JS with stable asset filenames.
- Pax reviewed the standalone layout preview and approved publication with the final sticky-header change. Automated source validation completed; independently rendered pre-deployment screenshots unavailable because the local Chromium binary is absent. Live desktop verification completed 2026-12-17 after commit d138796: measured six 900px-wide wrappers with identical left edge, four 48px section gutters, sticky header remaining at viewport top with fully transparent border after scrolling, successful dropdown opening/closing, and all five page images loaded. Mobile-browser visual and interaction QC remains outstanding.
- Original resolutions are preserved in lossless WebP. File-weight optimization is pending and distinct from cropping.

## What We Do (approved 2026-12-18)

The approved taller console illustration is a stylized product representation, not a screenshot. Source master: `WWD-taller-console.png` (1536 × 1210, SHA-256 `3f61a111d44d3b2319dbab1070450fb6eb03781f4288f33db5e105a4c3f909c5`; editable projection master `WWD-taller-console.svg` retained in the design library). Cropped to alpha bounds plus two-pixel guard, no resampling; WebP quality 94 with unchanged alpha. Production encoding checked at intended 410px display width against the approved source. Glyphs are separately stored, reusable 24-unit SVGs, 1.65-unit monochrome rounded stroke, inherited color through CSS masks. Exact SVG bytes match the approved glyph preview.

| Active asset | Dimensions | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| `assets/images/wwd-console.webp` | 1496 × 1157 | 344,426 | `2e7f1fd9205b2fd14a70d6f476290bc2b75b74c0d7dfbe5aba9af50491be3bcd` |
| `assets/images/icons/membership.svg` | 24 × 24 viewBox | 306 | `abba0596086a4442f8795fb42df3b975420871b1f95b58a61bd52df61214b41d` |
| `assets/images/icons/financial.svg` | 24 × 24 viewBox | 332 | `079d0c5a2b7f1465851f963351639625714a58352bca7f47a6c4faf376021516` |
| `assets/images/icons/events.svg` | 24 × 24 viewBox | 314 | `98994577c3e6aeaf22d2f0858751ee07e7c3835e8b35e10e1a7557b0c8553dd1` |
| `assets/images/icons/communications.svg` | 24 × 24 viewBox | 252 | `c5757e3d4813a34404ab620fb7bf09870c42a0fb5fe5da7d73d1278aa9cc65fc` |
| `assets/images/icons/compliance.svg` | 24 × 24 viewBox | 306 | `c221b350601f623d3baf6f69cf42f7f354dd544e5bc45dae450f6e16afe55294` |
| `assets/images/icons/professional-services.svg` | 24 × 24 viewBox | 357 | `cc94a366c5a151a4691bf6734069a2c83cfdc2d8a7dc018676b2e03647921e4b` |

All production paths are stable (no version suffixes). Release QC: approved desktop preview, exact source/glyph verification, transparent crop and encoding check, markup, local references and JS checks; live desktop verified the 410 × 317 rendered console without distortion, visible glyphs, all six tabs and consistent wrapper alignment. Independent mobile visual review remains outstanding.
