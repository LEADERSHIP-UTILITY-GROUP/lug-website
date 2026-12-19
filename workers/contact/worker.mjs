// LUG contact endpoint. Secrets are configured only in Cloudflare.
// Change to false after the end-to-end delivery test.
const ENABLE_TEST_FORM = false;
const SITE_KEY = "0x4AAAAAAG3c-8wYRMDP-mXo";
const ORIGINS = new Set(["https://lug.io", "https://www.lug.io"]);
const INQUIRIES = {
  "association-management": "Association management",
  "partnerships": "Partnerships",
  "careers": "Careers",
  "other": "Other"
};
const MAX_BYTES = 24000;

function json(status, message) {
  return new Response(JSON.stringify({ ok: status === 200, message }), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

async function readBody(request) {
  const length = request.headers.get("Content-Length");
  if (length && Number(length) > MAX_BYTES) throw new Error("too large");
  if (!request.body) throw new Error("missing body");
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0, body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) throw new Error("too large");
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

function field(data, name, max, optional = false) {
  const value = data[name];
  if (optional && value === undefined) return "";
  if (typeof value !== "string" || value.length > max) throw new Error("invalid");
  const clean = value.trim();
  if (!optional && !clean) throw new Error("missing");
  return clean;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!ORIGINS.has(url.origin) || url.pathname !== "/api/contact")
      return json(404, "Not found.");
    if (request.method === "GET" && ENABLE_TEST_FORM && url.search === "?test=1")
      return new Response(testPage(), {
        headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff" }
      });
    if (request.method !== "POST") return json(405, "Method not allowed.");
    if (request.headers.get("Origin") !== url.origin) return json(403, "Invalid origin.");
    if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json")
      return json(415, "Unsupported submission.");
    const ip = request.headers.get("CF-Connecting-IP");
    if (!ip || !env.TURNSTILE_SECRET_KEY || !env.EMAIL || !env.CONTACT_RATE_LIMITER)
      return json(503, "Contact service temporarily unavailable. Please try again later.");
    try {
      const limit = await env.CONTACT_RATE_LIMITER.limit({ key: ip });
      if (!limit.success) return json(429, "Too many attempts. Please wait a minute and try again.");
    } catch { return json(503, "Contact service temporarily unavailable."); }

    let name, email, organization, inquiry, message, token;
    try {
      const data = await readBody(request);
      if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("invalid");
      if (field(data, "website", 200, true)) return json(400, "Unable to submit this inquiry.");
      name = field(data, "name", 150);
      email = field(data, "email", 254);
      organization = field(data, "organization", 200, true);
      inquiry = field(data, "inquiry", 40);
      message = field(data, "message", 4000);
      token = field(data, "token", 2048);
      if (!Object.hasOwn(INQUIRIES, inquiry) || !/^[^\s@<>(),;:"\\\[\]]+@[^\s@<>(),;:"\\\[\]]+\.[^\s@<>(),;:"\\\[\]]+$/.test(email) ||
          /[\r\n\u0000-\u001f\u007f]/.test(email))
        throw new Error("invalid");
    } catch { return json(400, "Please check the required fields and complete verification."); }

    try {
      const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
        signal: AbortSignal.timeout(10000)
      });
      if (!result.ok) return json(503, "Verification temporarily unavailable. Please try again.");
      const verification = await result.json();
      if (!verification.success || verification.hostname !== url.hostname || verification.action !== "contact")
        return json(403, "Verification expired or unsuccessful. Please try again.");
    } catch { return json(503, "Verification temporarily unavailable. Please try again."); }

    try {
      const result = await env.EMAIL.send({
        from: { email: "website@notifications.lug.io", name: "LUG Website" },
        to: "info@lug.io",
        replyTo: email,
        subject: "LUG website inquiry: " + INQUIRIES[inquiry],
        text: ["Name: " + name, "Email: " + email, "Organization: " + (organization || "Not provided"),
          "Inquiry type: " + INQUIRIES[inquiry], "", "Message:", message].join("\n")
      });
      if (!result?.messageId) throw new Error("No message ID");
      return json(200, "Thank you. Your message has been sent.");
    } catch (error) {
      // Just the provider error code, never submitted content or address.
      console.error("LUG contact delivery failed", typeof error?.code === "string" ? error.code : "unknown");
      return json(502, "We couldn't send your message. Please try again later or email info@lug.io.");
    }
  }
};

function testPage() {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>LUG Contact Test</title>
<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
<style>body{font:16px system-ui;margin:30px auto;padding:0 16px;max-width:480px;color:#11204a;background:#f6f5ef}label{display:block;margin:12px 0}input,textarea,select{display:block;width:100%;box-sizing:border-box;font:inherit;padding:8px}button{font:inherit;padding:10px 16px;margin-top:10px}#status{white-space:pre-wrap}</style>
</head><body><h1>LUG Contact Test</h1>
<p>Send one test inquiry to info@lug.io to confirm the production delivery path.</p>
<form id="form"><label>Name<input name="name" required maxlength="150"></label>
<label>Email<input type="email" name="email" required maxlength="254"></label>
<label>Organization<input name="organization" maxlength="200"></label>
<label>Inquiry type<select name="inquiry"><option value="other">Other</option><option value="careers">Careers</option><option value="partnerships">Partnerships</option><option value="association-management">Association management</option></select></label>
<label>Message<textarea name="message" required maxlength="4000">LUG contact form delivery test.</textarea></label>
<div class="cf-turnstile" data-sitekey="${SITE_KEY}" data-action="contact"></div>
<button type="submit">Send test inquiry</button><p id="status" role="status"></p></form>
<script>document.getElementById("form").addEventListener("submit",async e=>{
e.preventDefault();const form=e.currentTarget,button=form.querySelector("button"),status=document.getElementById("status"),data=Object.fromEntries(new FormData(form));data.token=data["cf-turnstile-response"];delete data["cf-turnstile-response"];if(!data.token){status.textContent="Complete verification first.";return;}button.disabled=true;try{const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});const j=await r.json();status.textContent=r.status+" "+j.message;if(j.ok)form.reset();}catch{status.textContent="Network error.";}finally{window.turnstile?.reset();button.disabled=false;}
});</script></body></html>`;
}
