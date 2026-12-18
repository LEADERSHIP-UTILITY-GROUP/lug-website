# LUG marketing website — shared operating standard
Status: approved operating decisions; canonical repository copy. This document supersedes conflicting design and workflow guidance in the historical deployment process. No production authorization is implied.

## Ownership and workflow
- Pax is product owner, creative approver and sole production authorizer. LUG owns the repository, assets and documentation. Personal AI accounts are acceptable for now; restrict repository permissions to what is needed.
- AI-agnostic: ChatGPT leads design, copy and creative assets; Claude currently leads infrastructure and engineering execution. Either may prepare or execute an approved change where capable. No mandatory AI intermediary.
- Repository is canonical: LEADERSHIP-UTILITY-GROUP/lug-website. Read current files, standards and status before work; update documentation and asset manifest in the same change as implementation. Record decisions, exceptions, verification results and next steps. Do not rely on chat memory.
- Retain GitHub Pages, Cloudflare, static HTML and current URLs. No framework or build step required. Verify actual configuration rather than assuming historical documentation is correct.
- Express permission from Pax is required before changing published code. Direct main commits are permitted for approved changes; preview branches are optional for substantive work. No additional human approval hierarchy. Prepare and validate before publishing; verify live after deployment and retain rollback commit reference.

## Design baseline
- Cardo headings, Inter body; heading line-height 1.05, body 1.35. Navy #091843, gold #CFB53B, warm ivory #F8F6F0, muted slate #53657D. Other tokens, sizing and spacing to be audited against approved homepage, not inherited from historical Claude specification.
- Two principal responsive layouts: centered constrained desktop and mobile. 1100px is the content-width candidate for the next homepage refinement; compare actual renders at 1280x800 and 1920x1080 before treating it as a permanent design token. Test 768x1024, 390x844, 360x640 and mobile landscape. Breakpoint based on content fit. Mobile default: section break, headline, illustration, body; exceptions require design rationale. Compact accessible mobile navigation.
- Preserve approved four compositions and logo. Hero starts with yourself; current order yourself, profession, members, mission; timing refinements pending. No image regeneration without approval. Crop transparent canvas to visible artwork plus a small interpolation guard; retain original masters.
- Production images separate under /assets/images/; descriptive lowercase hyphenated filenames, WebP with alpha where appropriate. Preserve original masters. Use versioned filenames or cache invalidation for replacements. Update references atomically. No base64 production illustrations; standalone prototypes may embed assets.
- Shared CSS and JS permitted and preferred for reusable behavior; no build framework needed. UTF-8 with charset declaration; diagnose historical mojibake before retiring temporary workaround. Do not blindly entity-encode JavaScript or CSS.

## QC and release record
- Inspect actual repo and deployed site before editing. Scope changes; preserve unrelated assets, copy and URLs. Use automated checks for links, image dimensions/alpha, overflow, encoding, console errors, accessibility and layout shifts. Inspect rendered screenshots at test viewports. Record actual results, blockers and accepted exceptions; do not claim unperformed tests passed.
- Before production: present proposed change and QC results to Pax, obtain express permission. After production: confirm deployment, check live page and asset freshness, record commit and verification. Revert or seek approval for corrective action if necessary.
- Suggested canonical docs: docs/operating-standard.md, docs/design-system.md, docs/asset-manifest.md, docs/acceptance-checklist.md, docs/status.md, docs/illustration-playbook.md. Keep small and nonduplicative; link from README. Record current asset paths, source/master identity, hashes, dimensions, approval status and version.

## Documentation ownership
- README is the entry point and current status; operating-standard.md is the durable decision record; asset-manifest.md records the specific production artwork and validation.
- Keep the baseline compact. Maintain extra design, illustration or test documents as their contents justify independent files; link them from README.
- Both AIs read these documents before changes and record material decisions in the same approved commit. No separate ChatGPT and Claude standards.
