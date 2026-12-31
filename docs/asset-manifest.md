# Marketing website production asset manifest

Baseline: deployed normalization commit `e22fb77a4f8238a0f8469113e5aca859562fc8dc` (2026-12-17). Its artwork remains recoverable via Git history. Earlier embedded originals recoverable from `9f260994f1b9754f3daead86cb7bdb475b874b6b`.

All four illustrations carry true alpha transparency and use normal compositing over warm ivory #F8F6F0. Cropped versions retain their visible pixels and original aspect ratios of the artwork, with a two-pixel safety margin to preserve antialiasing. Imperceptible alpha=1 noise outside the hero's visible bounds was excluded. Logo and emblem source were initially untouched. The browser favicon now has a square canvas, as recorded below. Production filenames remain stable; content-hash query parameters invalidate stale cached images when their bytes change.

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
| `assets/images/icons/website.svg` | 24 × 24 viewBox | 261 | `006a6c1ecbdd949eed3e595452ba63eef366c8028ee1fa3ad6ad904275287c6c` |
| `assets/images/icons/events.svg` | 24 × 24 viewBox | 314 | `98994577c3e6aeaf22d2f0858751ee07e7c3835e8b35e10e1a7557b0c8553dd1` |
| `assets/images/icons/communications.svg` | 24 × 24 viewBox | 252 | `c5757e3d4813a34404ab620fb7bf09870c42a0fb5fe5da7d73d1278aa9cc65fc` |
| `assets/images/icons/compliance.svg` | 24 × 24 viewBox | 306 | `c221b350601f623d3baf6f69cf42f7f354dd544e5bc45dae450f6e16afe55294` |
| `assets/images/icons/professional-services.svg` | 24 × 24 viewBox | 357 | `cc94a366c5a151a4691bf6734069a2c83cfdc2d8a7dc018676b2e03647921e4b` |

All production paths are stable (no version suffixes). Release QC: approved desktop preview, exact source/glyph verification, transparent crop and encoding check, markup, local references and JS checks; live desktop verified the 410 × 317 rendered console without distortion, visible glyphs, all six tabs and consistent wrapper alignment. Independent mobile visual review remains outstanding.

## Who We Serve (approved 2026-12-18)

The six full-color engraved sector illustrations match the approved V2 preview exactly, with only their labels and order updated. Source masters retained in design library: `Six engraved emblems of expertise.png` (1536 × 1024; SHA-256 `60b1b6f911a723663daffa7ffe771669342a6fa602556fd80949cbb3dc5d7919`; Library ID `libfile_39830edcedb4819193497c55b0f439c1`) and the replacement civic image `Compact classical town hall.png` (1254 × 1254; SHA-256 `0056288adf2eebd60a9f2626f99906a2ea4c01f34547861d0587182906c868b7`; Library ID `libfile_691a5f50dfe08191bf38fd65c820e026`). Cropped to meaningful alpha bounds (>4) plus a seven-pixel safety margin; quality 94 WebP with transparent alpha. Sector illustrations live separately from module glyphs, with stable filenames based on the approved labels.

| Active asset | Dimensions | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| `assets/images/sectors/accounting-finance.webp` | 443 × 381 | 72,530 | `ee71fe20f23d60198641150f4ee7cd0d43745f0e814774a2fc63a405148be368` |
| `assets/images/sectors/architecture-engineering.webp` | 365 × 444 | 39,478 | `67666677e9ca9fd6142abf1b1b98b9c56a9b80f8ab942d3a876b874d566ce1df` |
| `assets/images/sectors/civic-community.webp` | 1140 × 751 | 269,658 | `a67d2b99d8396571aede90491ebcaf56c177c0da0b8d28e7cf893ddb95252059` |
| `assets/images/sectors/education.webp` | 475 × 398 | 77,220 | `9581a40314e8f6ae40a50b5d0967212a80e92dd851f1a6e89fefcacd63740edb` |
| `assets/images/sectors/law.webp` | 431 × 424 | 63,434 | `765bbc04100fd00a89e3501af80e5e504c44c18534fe225862236703f408fcc3` |
| `assets/images/sectors/medical-dental.webp` | 411 × 437 | 68,160 | `eb5c5802127f13c5d7546cc90240cc01199183d00ecc40c22851a4f609a0ed46` |

Pax approved the desktop preview and final taxonomy; verified byte-for-byte against the approved preview, dimensions, alpha, reference integrity and title order. Mobile layout defined as two columns at the shared mobile breakpoint; independent mobile visual review outstanding.

## Who We Are (approved 2026-12-18)

Approved navy engraved portrait illustrations, separate from HTML; masters retained privately in the design library (James: `Refined engraved portrait of James.png`, Library ID `libfile_18de508dbc1c8191a6442eead90f4cba`, SHA-256 `86a1e9bd5f9589d8a2226ac86724c51acf1d1f5049740e654c269c74fb4f0570`; William: `William in a navy knit sweater.png`, Library ID `libfile_e858d5cbf9048191903317d96b5fd00d`, SHA-256 `9e207bf56da7580ce7623eb49de0c26c82846628c454e18f5554f7a211badbbf`). Cropped to meaningful alpha bounds plus four-pixel guard and downsampled to a 432 × 540 maximum bounding box; quality-94 WebP with full alpha. Exact approved preview encoding; no recoloring, new generation or distortion. The emblem reuses `assets/images/favicon.webp` at its existing 913 × 1025 native dimensions.

| Active asset | Dimensions | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| `assets/images/founders/james.webp` | 432 × 533 | 77,276 | `a9bd88d2973833028b294becf8d1e70ff5607dc6477384cf659aac4b47f3d783` |
| `assets/images/founders/william.webp` | 432 × 540 | 89,632 | `2dc911f763392566c1d7808f22154a15ac56a173c61491053bb4d2c17bd9568e` |

QC: user reviewed desktop preview and approved unchanged portrait sizing. Source validation confirmed exact portrait bytes and alpha, intrinsic dimensions, shared CSS and navigation; independent pre-deployment browser rendering unavailable. Live desktop QC passed after commit 05cea4e68a2e50c6fdf1924a1344b15f4350274b (1363 × 936 CSS viewport): both portraits loaded at 108px width without distortion, emblem and wordmark loaded, 900px shared wrappers aligned. Mobile breakpoint CSS verified at source level; independent mobile browser review remains outstanding.

## Careers and Contact (approved 2026-12-18)

Approved engraved illustrations are cropped to alpha > 4 plus a four-pixel safety guard and scaled proportionally to a maximum 920px dimension; WebP quality 94 with alpha. Source masters retained in the design library: `Open Architectural Doorway with Steps.png` (SHA-256 `0e62d4ded8a627775123951471a2b8efbf5cd92bd60925dd46eb71dc7ab4ee56`) and `Engraved Envelope with Blank Correspondence Card.png` (SHA-256 `cf59a70b81891a6a3da7e41eb211974d80f49393a48a4aee754b06a53136e019`).

| Active asset | Dimensions | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| `assets/images/careers-doorway.webp` | 799 × 920 | 262,134 | `5ba3e5e3df772235f7d2825f49cbc078d5c76000b886a2dcd0bf7225396cc196` |
| `assets/images/contact-correspondence.webp` | 920 × 742 | 191,008 | `8a79ea34b72f891ab4223617c04287e45d4cfdc7d641044de855e2d2eb3445ee` |

Exact approved preview encodings retained; no existing production illustrations replaced.

## Browser favicon

`assets/images/favicon.png` is a 64 × 64 transparent square derivative of the unchanged 913 × 1025 WebP emblem. The source is padded to 1025 × 1025 before proportional downsampling; artwork is not stretched. All six active pages use the PNG with a content hash. SHA-256: `4f75a5d51ec1f17eb40749b6425d6696e73144a44b5ce53d0bf1d0141c378031`. The original WebP remains the Who We Are emblem and source of the favicon.

## Who We Are guiding principles (approved 2026-12-30)

Three approved full-color engraved principle glyphs, distinct from monochrome navigation icons: handshake (Trust), clock (Efficiency), lighthouse (Peace of Mind). Standalone transparent PNG masters remain private in the design library. WebP quality 94, alpha quality 100; proportional downsampling to approximately 3× the approved rendered sizes. In this case the original transparent canvas is retained intentionally to preserve the approved optical sizing and CSS offsets. No regenerated or recolored artwork.

| Active asset | Dimensions | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| `assets/images/principles/trust-handshake.webp` | 480 × 320 | 40,760 | `877cfba297a3b498ca8cb816118bc44aeb4bbde1f0d2d13a00e86c15a6746d48` |
| `assets/images/principles/efficiency-clock.webp` | 360 × 360 | 35,394 | `a3d897fce6fecde7951438fad5d736a80ce973a5cfe0ae316c58e56f948d312c` |
| `assets/images/principles/peace-of-mind-lighthouse.webp` | 360 × 360 | 23,006 | `5cf7a47ee54459436eafc4384c70712951f681d2eb8698f45324a04a490367d3` |

Private masters (SHA-256):
- `trust-handshake.png` : `349432ad6192c81d146e74fc292c9d6d5b9364d532b1c1207ef1ca7610cc41fd`
- `efficiency-clock.png` : `671ed7d274aa8fa05969321b6a1a9b32711d6fa4c3b60e78016d4073209cb866`
- `peace-of-mind-lighthouse.png` : `44f0bba1caf9c193f5cd6a6e11bab17933df6d2a33f972ea7bebc2121f59d998`

Pax approved the page preview. Three-column editorial layout on desktop, one-column principle rows with left-side glyphs at <=820px; narrower glyph/text tracks at <=360px. New production images use intrinsic aspect ratios and content-hash URLs. Source and encoding checks completed. Post-deployment live responsive test (2026-12-30): 36/36 checks passed in headless Chromium via Playwright at 1280×800, 1024×768, 768×1024, 390×844, 360×640 and 844×390, across Home, What We Do, Who We Serve, Who We Are, Careers and Contact. Verified HTTP 200, no horizontal document overflow, loaded images, aligned wrappers, responsive grids, mobile menu interactions, What We Do tabs/accordion, and contact field layout. Screenshot contact sheets visually reviewed. Native Safari/physical-device testing and a new contact delivery test were not performed; contact verification remained pending in automated Chromium. [QA run](https://github.com/LEADERSHIP-UTILITY-GROUP/lug-website/actions/runs/52891341960). This supersedes earlier mobile-review caveats for the six active marketing pages.

## Website module (approved 2026-12-31)

Added the approved globe glyph (`assets/images/icons/website.svg`) as a reusable 24-unit, 1.65-unit rounded-stroke SVG mask, matching the existing functional glyph taxonomy. Exact approved glyph bytes; no changes to other artwork. The SVG hash is `006a6c1ecb` and updated What We Do stylesheet hash is `4b1f1cca77`. Published in `828149b`; deployed glyph and CSS verified byte-for-byte by SHA-256. [Live responsive QA](https://github.com/LEADERSHIP-UTILITY-GROUP/lug-website/actions/runs/53028042592) passed 7/7 Chromium viewport checks (1920×1080, 1280×800, 1024×768, 768×1024, 390×844, 360×640, 844×390) on both pages, testing all seven module selections per viewport, exact Website copy and bullet list, glyph load, image proportions, wrapper alignment, mobile navigation, no horizontal overflow or page errors. Screenshot contact sheets visually reviewed; post-click full-page captures include the sticky header at its scrolled position. No layout changes needed. Native Safari and physical devices not retested; no contact form changes.

## Legal advisor (approved 2026-12-31)

Joshua Billstein’s approved illustration uses the same navy engraved portrait treatment as the founders, with suit and tie and a transparent background. Source master PNG (1122 × 1402, SHA-256 `959db5f62f8f26ec5e2e2813b7d66753042823d3e756c7dad376846e9e879ce3`) retained privately; the supplied photographic reference is not a production asset. Optimized proportional downsample to 432 × 540, quality-94 WebP, alpha quality 100; approved framing preserved without distortion. Verified composite on warm ivory and asset dimensions/transparency.

| Active asset | Dimensions | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| `assets/images/advisors/joshua.webp` | 432 × 540 | 72,632 | `ec475340ffa308d4338d2d40ad45dc0d403836a93bb8495fe3909f57b1298827` |

Initial live 7/7 viewport QA passed. One Cloudflare regional edge cached a 404 from an early pre-deployment probe of the exact new image URL, although the unqueried and fresh-query asset responses returned matching WebP bytes. Extend the content-hash reference to `?h=ec475340ffa308d4` without changing the image bytes; final live verification pending.
