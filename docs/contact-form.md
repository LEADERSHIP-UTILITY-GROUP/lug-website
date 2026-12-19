# Contact form operations

The static site posts JSON to the same-origin `/api/contact` endpoint. Cloudflare Worker `lug-contact-form` handles `lug.io/api/contact*`. The static form uses the public LUG-Contact-Form Turnstile widget. Its secret must exist only as the Worker secret `TURNSTILE_SECRET_KEY`. Do not add secrets to the repository.

## Worker configuration (Cloudflare dashboard)

- `EMAIL`: Email Service (send_email binding).
- `CONTACT_RATE_LIMITER`: Rate limiter, namespace 1001, 5 requests per 60 seconds.
- Verified sending domain: `notifications.lug.io`; sender `website@notifications.lug.io`, recipient `info@lug.io`, visitor email as Reply-To.
- Leave existing root-domain MX and Google Workspace records alone; Email Sending DNS is scoped to the notifications subdomain.
- Managed Turnstile widget authorizes lug.io and www.lug.io. Action: contact.

Reference source: `workers/contact/worker.mjs`, with the temporary test form disabled. The Worker was manually deployed in Cloudflare with Claude's assistance; the reference is not a byte-for-byte audit of the live dashboard code. Before subsequent changes, compare the actual Worker source and bindings with this reference. Static GitHub Pages deployments do not deploy the Worker.

## Verification and maintenance

Run `node workers/contact/test.mjs` against the reference implementation. The Worker fails closed when verification, rate limiting or email service is unavailable. Do not log submitted content or the Turnstile secret. Successful inbox delivery was manually confirmed by Pax on 2026-12-19 using the temporary test page. The normal form must be tested on lug.io after publication; check inbox arrival, Reply-To, errors and mobile layout. Disable the temporary GET test form after testing; ordinary POST endpoint remains active. Never use production visitor data for testing.
