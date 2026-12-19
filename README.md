# LUG marketing website

Live site: [lug.io](https://lug.io/). Repository: LEADERSHIP-UTILITY-GROUP/lug-website.

## Start here (ChatGPT, Claude, and other collaborators)

- [Shared operating standard](docs/operating-standard.md) — authoritative workflow, brand decisions, deployment permission and QC.
- [Production asset manifest](docs/asset-manifest.md) — artwork versions, dimensions, source identity and verification.
- Read the repository before starting any change. Check the latest commit and current live site; do not rely on a prior chat or a local copy as the source of truth.
- Record changes and remaining work in this README and relevant supporting documents. Both AIs use the same files; no required handoff between AIs.

## Repository structure

- `index.html` — homepage.
- `what-we-do/index.html`, `page.css`, `page.js` — product capabilities and optional professional services, with desktop tabs and mobile accordion.
- `who-we-serve/index.html`, `page.css` — representative professional and civic sectors, with responsive illustrated grid.
- `who-we-are/index.html`, `page.css` — origin story, name and emblem, and founder bios.
- `careers/index.html`, `page.css` — three upcoming opportunities.
- `contact/index.html`, `page.css`, `page.js` — inquiry form with Turnstile and a same-origin API.
- `workers/contact/` — Cloudflare contact endpoint reference source and automated tests; deployment configuration and steps in [contact form operations](docs/contact-form.md).
- `assets/css/site.css` — reusable marketing website styles and responsive layout.
- `assets/js/site.js` — shared navigation, homepage headline animation and temporary placeholder link behavior.
- `assets/images/` — production images with stable descriptive filenames. Ordinal prefixes are permitted; no version suffixes. Git history retains prior versions.
- `assets/images/icons/` — reusable monochrome module glyphs (SVG), named for their function.
- `assets/images/sectors/` — approved full-color sector illustrations (transparent WebP), distinct from functional glyphs.
- `assets/images/founders/` — approved navy engraved founder portraits (transparent WebP).
- `docs/` — canonical design and operating records.
- `our-story/`, `team/`, and `privacy/` — pre-existing pages, not yet reconciled with the new marketing site.

## Current work and priorities

1. Background normalization: deployed and visually verified on 2026-12-17 (prior commit `e22fb77`). Images have real alpha; no background-blend workaround.
2. Homepage refinement: single shared 900px desktop maximum content width for the header, every section, footer and future pages; consistent mobile gutters and a 600px mobile maximum; sticky header with anchor offset and top-only divider; standard dropdown chevron and consistent split-section gutters; compact intro internal grid; trimmed illustration canvas; alternate artwork right/left/right/left; top-aligned headline ink/artwork; mobile headline → image → body; shared styles and JS. Deployed and desktop-verified 2026-12-17 (commit d138796f509d55bd6abbc2b6754f1d1c60d69b6c): 900px shared wrapper, equal 48px desktop section gaps, transparent header border while scrolling, working dropdown, all imagery loaded. Header spacing refined on 2026-12-18: add 10px beneath navigation and recover 10px from hero top padding; Live desktop verification: 86px navigation height, 10px bottom padding, 58px hero top padding, 25px space beneath the wordmark, and sticky header with transparent scroll-state divider (commit a0d043bfd9db7f45635502a19c939d816f67299c). Prior homepage refinement commit: 53d9652d2a6b528e572e8825d6aee9d2df1b5669 (rollback baseline for navigation and spacing refinements).
3. **What We Do**: approved for publication 2026-12-18; canonical route `/what-we-do/`. Final product-sheet copy and desktop tabs / mobile accordion: Membership, Financial, Events, Communications, Compliance, Professional Services. One transparent engraved console illustration and six reusable SVG glyphs. Homepage navigation and Explore what we do link to the new page. Only unfinished planned-page links remain explicitly marked placeholders; shared placeholder notice wording is page-neutral. Pax reviewed and approved the desktop preview; source validation and asset encoding QC completed. Published in commit dd7cb62. Live desktop verified: 900px aligned wrappers, no horizontal overflow, both images loaded at their correct aspect ratios, all six glyphs rendered and tabs switched correctly, homepage navigation and Explore link resolved to the new page. Wider desktop headline required a 53px cap to preserve the approved three-line wrap; corrected in the follow-up. Independent mobile-browser visual review remains outstanding.
4. **Who We Serve**: approved for publication 2026-12-18; canonical route `/who-we-serve/`. Six representative sectors in alphabetical order by display label: Accounting & Finance, Architecture & Engineering, Civic & Community, Education, Law, Medical & Dental. Three-column desktop and two-column mobile grid, six approved transparent illustrations and a CTA to What We Do. Homepage and What We Do navigation now link to this page; all three active marketing pages link to the homepage, What We Do and Who We Serve, with active-page treatment on the two interior pages. Approved desktop preview and pre-publication source/asset/link QC completed. Independent mobile visual review remains outstanding.
5. **Who We Are**: approved for publication 2026-12-18; canonical route `/who-we-are/`. Origin story retained, name explanation refined, balanced first-name-only founder bios with technology management and SMB technology sales expertise. Original approved navy portraits at 108px desktop with native aspect ratios; 96px mobile, 80px on narrow mobile. Reuse existing emblem, shared header/footer and 900px wrapper; all four active marketing pages now have reciprocal navigation. Approved desktop preview, source and asset integrity checks completed; independent browser rendering before deployment unavailable (local browser executable absent). Published in commit 05cea4e68a2e50c6fdf1924a1344b15f4350274b; GitHub Pages deployment succeeded (run 50434321561). Live desktop checked at 1363 × 936 CSS px: five consistently aligned 900px wrappers; no horizontal overflow; all four images loaded with intrinsic aspect ratios, including 108 × 133 and 108 × 135 portraits; sticky header and current-page marking correct. Fresh requests confirmed all three existing pages link to Who We Are and Who We Are links back. Cached homepage and Who We Serve initially retained the placeholder; a release-query refresh returned the correct link. Independent mobile visual review remains outstanding (browser has no controllable viewport).
6. **Careers and Contact**: approved 2026-12-18; routes `/careers/` and `/contact/`. Three coming-soon roles, approved illustrations, reciprocal navigation across all six active pages, unified hero top spacing and mobile illustration alignment. Contact uses Cloudflare Turnstile, rate limiting and Email Sending. Pax confirmed successful real test submission and delivery to info@lug.io on 2026-12-19. Browser confirmation of the final integrated page and independent mobile visual review remain outstanding. Privacy, Terms, pricing and sign-in remain to be reconciled or built; legacy pages are not part of active navigation. No premature availability/pricing promises.
7. Finish multi-viewport QC and performance pass, including optimized image encodings. Do not regenerate approved illustrations without authorization.

## Production

Static HTML, CSS and JavaScript. GitHub Pages deployed from `main`, with Cloudflare retained. No build framework. Only publish after Pax's express permission; use one atomic commit with assets and references together. Confirm actual deployment and roll back to the prior commit if needed.
