// Turnstile is verified server-side before the Worker attempts mail delivery.
(() => {
  const form = document.getElementById('inquiry-form');
  const button = document.getElementById('send-message');
  const feedback = document.getElementById('form-feedback');
  const container = document.getElementById('turnstile-widget');
  const retryButton = document.getElementById('retry-verification');
  const verificationStatus = document.getElementById('verification-status');
  if (!form || !button || !feedback || !container || !retryButton || !verificationStatus) return;
  let token = '', widget = null, sending = false, script = null, loadTimer, challengeTimer;
  const updateButton = () => { button.disabled = sending || !token; };
  function status(message) {
    feedback.textContent = message;
    feedback.hidden = !message;
  }
  function verifyStatus(message, canRetry = false) {
    verificationStatus.textContent = message;
    verificationStatus.hidden = !message;
    retryButton.hidden = !canRetry;
  }
  function verificationFailed(code) {
    clearTimeout(loadTimer); clearTimeout(challengeTimer);
    token = ''; updateButton();
    if (typeof code === 'string' || typeof code === 'number') console.warn('Contact verification:', code);
    verifyStatus('Verification unavailable. Retry verification to continue.', true);
    return true;
  }
  function pending() {
    clearTimeout(challengeTimer);
    token = ''; updateButton();
    verifyStatus('Verifying…');
    challengeTimer = setTimeout(() => verifyStatus('Verification is taking longer than expected.', true), 30000);
  }
  function render() {
    clearTimeout(loadTimer);
    if (!window.turnstile) { verificationFailed('api-not-loaded'); return; }
    if (widget !== null) return;
    try {
      pending();
      widget = window.turnstile.render(container, {
        sitekey: '0x4AAAAAAG3c-8wYRMDP-mXo',
        action: 'contact', theme: 'light',
        size: container.clientWidth < 300 ? 'compact' : 'flexible',
        retry: 'auto', 'retry-interval': 8000,
        'refresh-expired': 'auto', 'refresh-timeout': 'auto',
        callback: value => {
          clearTimeout(challengeTimer);
          token = value; updateButton(); verifyStatus('');
        },
        'expired-callback': pending,
        'error-callback': verificationFailed,
        'timeout-callback': verificationFailed,
        'response-field': false
      });
    } catch { verificationFailed('render-failed'); }
  }
  function loadVerification() {
    clearTimeout(loadTimer);
    pending();
    if (window.turnstile && typeof window.turnstile.render === 'function') {
      if (widget !== null) {
        try { window.turnstile.reset(widget); } catch { verificationFailed('reset-failed'); }
      } else render();
      return;
    }
    // Cloudflare explicit onload callback, compatible with async loading.
    window.lugTurnstileLoad = render;
    if (script) script.remove();
    script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=lugTurnstileLoad';
    script.async = true;
    script.addEventListener('error', () => verificationFailed('script-load-failed'));
    loadTimer = setTimeout(() => verificationFailed('script-load-timeout'), 20000);
    document.head.append(script);
  }
  retryButton.addEventListener('click', loadVerification);
  loadVerification();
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
      } else if (response.status === 429) {
        status('Too many attempts. Please wait a minute and try again.');
      } else if (response.status === 403) {
        status('Verification was unsuccessful. Please verify again and retry.');
      } else if (response.status === 400) {
        status('Please check the required fields and try again.');
      } else {
        status('Unable to send your message. Please try again later.');
      }
    } catch { status('Unable to send your message. Please try again.'); }
    finally {
      sending = false; token = ''; updateButton();
      loadVerification();
    }
  });
})();
