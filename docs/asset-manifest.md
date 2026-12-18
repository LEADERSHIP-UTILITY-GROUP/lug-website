# Homepage production asset manifest

Source baseline: homepage v8, commit `9f260994f1b9754f3daead86cb7bdb475b874b6b`. The original v8 illustrations remain recoverable from this commit. Source images matched embedded production bytes. A prepared normalization package supplied by ChatGPT provides lossless WebP versions of the three lower illustrations.

The homepage uses warm ivory #F8F6F0 as the page background. All illustrations now support alpha compositing. Removed the multiply blend rule. No other page design, copy, navigation, animation, or layout changes are included.

| Asset | Dimensions | Bytes | Change | SHA-256 |
| --- | --- | ---: | --- | --- |
| `assets/images/01-hero.webp` | 1254 × 1254 | 254,204 | unchanged bytes from deployed v8 | `047cd25e3d831a03bd540ffd093068f49322a28fe60abac2d130af7e29de35e1` |
| `assets/images/02-hourglass-v2.webp` | 1024 × 1536 | 835,146 | v2; true transparent background, same composition and dimensions | `54390f353cdfe9f3ca297f5553b47c9cd3c5cff6e452bddab0c9e2587aff6439` |
| `assets/images/03-executive-view-v2.webp` | 1536 × 1024 | 682,130 | v2; true transparent background, same composition and dimensions | `bacf2e4f555fb457a8433aa3f1ce407e5e686c7e2fd53008d1319e3bb6dcf6e8` |
| `assets/images/04-closing-cta-v2.webp` | 1536 × 1024 | 771,608 | v2; true transparent background, same composition and dimensions | `c16484f330568dbe194d3868eba41e5a866693d6cbfad6091a17e61bbd380bcd` |
| `assets/images/favicon.webp` | 913 × 1025 | 45,816 | unchanged bytes from deployed v8 | `69ca858a148c46599c0a7e867faea149b81e1a3e20c5c1f090a5e630fa98f85e` |
| `assets/images/lug-wordmark.png` | 726 × 154 | 49,017 | unchanged bytes from deployed v8 | `0c4f6460df30b1675bc7ab53296f479e966bdcbd05da877b031c62299cfb9914` |

## QC

- All six image references resolve to staged files; MIME types and dimensions checked.
- All three lower illustrations have fully transparent perimeter pixels. Fully opaque pixels are identical to the original.
- Original hero, wordmark and favicon bytes preserved.
- Visual before/after comparison at representative display sizes inspected; no significant subject loss or rectangular backdrop apparent.
- Live release e22fb77 was visually inspected on 2026-12-17: all artwork loaded at intended dimensions and all background blocks were removed.
- Responsive layout refinement, trimming transparent padding and optimization of high-resolution image download size remain pending. The active asset inventory above describes the deployed files, not proposed replacements.
