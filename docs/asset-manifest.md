# Homepage production asset manifest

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
