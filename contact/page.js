// Turnstile is verified server-side before the Worker attempts mail delivery.
(() => {
  const form = document.getElementById('inquiry-form');
  const button = document.getElementById('send-message');
  const feedback = document.getElementById('form-feedback');
  const container = document.getElementById('turnstile-widget');
  if (!form || !button || !feedback || !container) return;
  let token = '', widget = null, sending = false;
  let loadTimer;
  const updateButton = () => { button.disabled = sending || !token; };
  function status(message, fallback = false) {
    feedback.replaceChildren(document.createTextNode(message));
    if (fallback) {
      const link = document.createElement('a');
      link.href = 'mailto:info@lug.io'; link.textContent = 'info@lug.io'; link.className = 'direct-email';
      feedback.append(' You can also email ', link, '.');
    }
    feedback.hidden = !message;
  }
  const verificationFailed = () => {
    clearTimeout(loadTimer); token = ''; updateButton();
    if (!sending) status('Verification unavailable. Please refresh and try again.', true);
  };
  function render() {
    clearTimeout(loadTimer);
    if (!window.turnstile) { verificationFailed(); return; }
    try {
      widget = window.turnstile.render(container, {
        sitekey: '0x4AAAAAAG3c-8wYRMDP-mXo',
        action: 'contact', theme: 'light',
        size: container.clientWidth < 300 ? 'compact' : 'flexible',
        callback: value => {
          token = value; updateButton();
          if (feedback.textContent.startsWith('Verification unavailable.')) status('');
        },
        'expired-callback': () => { token = ''; updateButton(); },
        'error-callback': verificationFailed,
        'timeout-callback': verificationFailed,
        'response-field': false
      });
    } catch { verificationFailed(); }
  }
  // Use Turnstile's explicit onload callback with the asynchronously loaded script.
  window.lugTurnstileLoad = render;
  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=lugTurnstileLoad';
  script.async = true;
  script.addEventListener('error', verificationFailed);
  loadTimer = setTimeout(verificationFailed, 15000);
  document.head.append(script);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || !token || !form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form)); data.token = token;
    sending = true; updateButton(); status('Sending your message…');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        credentials: 'same-origin',
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(30000)
      });
      const result = await response.json();
      if (response.ok && result.ok === true) {
        form.reset(); status('Thank you. Your message has been sent.');
      } else {
        status(typeof result.message === 'string' ? result.message : 'Unable to send your message. Please try again.', true);
      }
    } catch { status('Unable to send your message. Please try again.', true); }
    finally {
      sending = false; token = ''; updateButton();
      if (widget !== null && window.turnstile) window.turnstile.reset(widget);
    }
  });
})();
