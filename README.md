# LUG marketing website

Live site: [lug.io](https://lug.io/). Repository: LEADERSHIP-UTILITY-GROUP/lug-website.

## Start here (ChatGPT, Claude, and other collaborators)

- [Shared operating standard](docs/operating-standard.md) — authoritative workflow, brand decisions, deployment permission and QC.
- [Production asset manifest](docs/asset-manifest.md) — artwork versions, dimensions, source identity and verification.
- Read the repository before starting any change. Check the latest commit and current live site; do not rely on a prior chat or a local copy as the source of truth.
- Record changes and remaining work in this README and relevant supporting documents. Both AIs use the same files; no required handoff between AIs.

## Repository structure

- `index.html` — homepage.
- Shared CSS and JS are approved and will be introduced with the next homepage layout revision; the current deployed homepage retains inline CSS and JS.
- `assets/images/` — production images with descriptive versioned filenames. Retain prior versions for rollback, not as redundant active references.
- `docs/` — canonical design and operating records.
- `our-story/`, `team/`, and `privacy/` — pre-existing pages, not yet reconciled with the new marketing site.

## Current work and priorities

1. Background normalization: deployed and visually verified on 2026-12-17 (prior commit `e22fb77`). Images have real alpha; no background-blend workaround.
2. **In preparation — homepage refinement:** compact 1100px content width; trimmed illustration canvas; alternate artwork right/left/right/left; top-aligned headings/art; mobile headline → image → body; shared styles and JS. Not deployed; publish only with express approval and confirm live rendering after deployment.
3. **What We Do**: next page, based on current product/module brief. Use capability-and-benefit positioning rather than feature or AI buzzword lists.
4. Then Who We Serve, Who We Are, Careers and Contact. Footer/navigation links and pricing/sign-in will be handled at the appropriate stage. No premature availability/pricing promises.
5. Finish multi-viewport QC and performance pass, including optimized image encodings. Do not regenerate approved illustrations without authorization.

## Production

Static HTML, CSS and JavaScript. GitHub Pages deployed from `main`, with Cloudflare retained. No build framework. Only publish after Pax's express permission; use one atomic commit with assets and references together. Confirm actual deployment and roll back to the prior commit if needed.
