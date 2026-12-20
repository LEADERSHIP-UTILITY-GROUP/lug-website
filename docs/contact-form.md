# Contact form operations

The static site posts JSON to the same-origin `/api/contact` endpoint. Cloudflare Worker `lug-contact-form` handles `lug.io/api/contact*`. The static form uses the public LUG-Contact-Form Turnstile widget. Its secret must exist only as the Worker secret `TURNSTILE_SECRET_KEY`. Do not add secrets to the repository.

## Worker configuration (Cloudflare dashboard)

- `EMAIL`: Email Service (send_email binding).
- `CONTACT_RATE_LIMITER`: Rate limiter, namespace 1001, 5 requests per 60 seconds.
- Verified sending domain: `notifications.lug.io`. Configure the existing fixed sender and recipient privately as Worker secrets `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL`. Use the visitor email only as Reply-To. Do not place mailbox addresses in public files, responses, logs or version control.
- Leave existing root-domain MX and Google Workspace records alone; Email Sending DNS is scoped to the notifications subdomain.
- Managed Turnstile widget authorizes lug.io and www.lug.io. Action: contact.

Reference source: `workers/contact/worker.mjs`, with the temporary test form removed. The updated reference requires both mailbox secrets; configure them before deploying it in Cloudflare. The public UI now maps HTTP error statuses to generic text rather than displaying Worker messages. Retry verification without clearing entered form values. Claude reported redeployment of the Worker from commit `5092d2a` as version `0be4486a` on 2026-12-19 after configuring both mailbox secrets and preserving all existing bindings. The reference is not an independent byte-for-byte audit of the live dashboard code. Before subsequent changes, compare the actual Worker source and bindings with this reference. Static GitHub Pages deployments do not deploy the Worker.

## Verification and maintenance

Run `node workers/contact/test.mjs` against the reference implementation. The Worker fails closed when verification, rate limiting or email service is unavailable. Do not log submitted content or the Turnstile secret. Successful inbox delivery was manually confirmed by Pax on 2026-12-19 using the temporary test page. Pax also confirmed successful end-to-end delivery through the ordinary live Contact page after the corrective deployment on 2026-12-19. Claude reported a fake-token POST was rejected with HTTP 403 and GET requests, including `?test=1`, returned HTTP 405. These negative tests do not independently establish delivery; the successful live submission supplies that acceptance evidence. For subsequent releases, repeat the real-form test; check inbox arrival, Reply-To, errors and mobile layout (independent mobile visual review remains outstanding). The temporary GET test form is removed; ordinary POST endpoint remains active. Contact HTML is covered by the edge-bypass and browser-revalidation rules documented in the [shared operating standard](operating-standard.md); `/api/` is excluded. Claude reported the Contact page returned HTTP 200, `Cache-Control: no-cache`, and `CF-Cache-Status: DYNAMIC`. Verify the ordinary URL without a cache-busting query after releases; use hashed asset references and purge affected resources if stale. Never use production visitor data for testing.
