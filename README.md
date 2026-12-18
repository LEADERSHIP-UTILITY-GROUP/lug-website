# LUG marketing website

Live site: [lug.io](https://lug.io/). Repository: LEADERSHIP-UTILITY-GROUP/lug-website.

## Start here (ChatGPT, Claude, and other collaborators)

- [Shared operating standard](docs/operating-standard.md) — authoritative workflow, brand decisions, deployment permission and QC.
- [Production asset manifest](docs/asset-manifest.md) — artwork versions, dimensions, source identity and verification.
- Read the repository before starting any change. Check the latest commit and current live site; do not rely on a prior chat or a local copy as the source of truth.
- Record changes and remaining work in this README and relevant supporting documents. Both AIs use the same files; no required handoff between AIs.

## Repository structure

- `index.html` — homepage.
- `assets/css/site.css` — reusable marketing website styles and responsive layout.
- `assets/js/site.js` — shared navigation, homepage headline animation and temporary placeholder link behavior.
- `assets/images/` — production images with stable descriptive filenames. Ordinal prefixes are permitted; no version suffixes. Git history retains prior versions.
- `docs/` — canonical design and operating records.
- `our-story/`, `team/`, and `privacy/` — pre-existing pages, not yet reconciled with the new marketing site.

## Current work and priorities

1. Background normalization: deployed and visually verified on 2026-12-17 (prior commit `e22fb77`). Images have real alpha; no background-blend workaround.
2. Homepage refinement: single shared 900px desktop maximum content width for the header, every section, footer and future pages; consistent mobile gutters and a 600px mobile maximum; sticky header with anchor offset and top-only divider; standard dropdown chevron and consistent split-section gutters; compact intro internal grid; trimmed illustration canvas; alternate artwork right/left/right/left; top-aligned headline ink/artwork; mobile headline → image → body; shared styles and JS. Deployed and desktop-verified 2026-12-17 (commit d138796f509d55bd6abbc2b6754f1d1c60d69b6c): 900px shared wrapper, equal 48px desktop section gaps, transparent header border while scrolling, working dropdown, all imagery loaded. Header spacing refined on 2026-12-18: add 10px beneath navigation and recover 10px from hero top padding; check live deployment. Prior homepage refinement commit: 53d9652d2a6b528e572e8825d6aee9d2df1b5669 (rollback baseline for navigation and spacing refinements).
3. **What We Do**: first standalone draft prepared for copy review, not committed or published. Next draft uses a compact capability selector, finance first, followed by membership, events, communications, documents/compliance and proposed management services. One console illustration and module glyphs are planned; copy, labels and draft interaction remain subject to review.
4. Then Who We Serve, Who We Are, Careers and Contact. Footer/navigation links and pricing/sign-in will be handled at the appropriate stage. No premature availability/pricing promises.
5. Finish multi-viewport QC and performance pass, including optimized image encodings. Do not regenerate approved illustrations without authorization.

## Production

Static HTML, CSS and JavaScript. GitHub Pages deployed from `main`, with Cloudflare retained. No build framework. Only publish after Pax's express permission; use one atomic commit with assets and references together. Confirm actual deployment and roll back to the prior commit if needed.
