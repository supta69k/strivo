module.exports = ({ fs, path, src, page, field, ico, SITE }) => {
  const plans = [
    ["basic", "Basic", 39],
    ["standard", "Standard", 99],
    ["pro", "Pro", 199],
  ];

  const body = `<div class="checkout-head">
  <div class="container checkout-head__inner">
    <a class="logo" href="index.html" aria-label="Strivo home"><svg viewBox="0 0 108 22" aria-hidden="true"><use href="#strivo-logo"></use></svg></a>
    <a class="btn btn--tertiary" href="index.html#pricing">Back to pricing</a>
  </div>
</div>
<section class="section" aria-labelledby="hero-title" style="padding-top: 56px">
  <div class="container">
    <div style="display: flex; flex-direction: column; gap: 15px; margin-bottom: 32px">
      <span class="eyebrow label-lg muted">Checkout</span>
      <h1 class="h2" id="hero-title">Start your 14-day trial.</h1>
    </div>
    <div class="checkout-grid">
      <form class="panel form-stack" id="checkoutForm" data-validate novalidate>
        <fieldset style="border: 0; padding: 0; margin: 0; min-width: 0">
          <legend class="field__label" style="margin-bottom: 10px">Plan</legend>
          <div class="plan-pills">
            ${plans.map(([k, n, p]) => `<button class="plan-pill" type="button" data-plan-btn data-plan="${k}" data-name="${n}" data-price="${p}" aria-pressed="false"><span class="label-lg">${n}</span><span class="h5 tabular">$${p}</span><span class="label-lg muted">per user / month</span></button>`).join("\n            ")}
          </div>
        </fieldset>
        ${field({ id: "checkout-email", label: "Email", type: "email", auto: "email", ph: "you@company.com", error: "That email looks incomplete. Check the part after the @." })}
        <div class="seg-toggle" role="tablist" aria-label="Payment method" style="align-self: flex-start">
          <button class="seg-toggle__btn" type="button" role="tab" data-pay-tab="card" aria-selected="true">Pay with card</button>
          <button class="seg-toggle__btn" type="button" role="tab" data-pay-tab="paypal" aria-selected="false">Pay with PayPal</button>
        </div>
        <div class="form-stack" data-card-fields>
          ${field({ id: "card-number", label: "Card number", auto: "cc-number", ph: "1234 1234 1234 1234", extra: 'inputmode="numeric" maxlength="19"', error: "Enter the 16 digits on the front of your card." })}
          <div class="form-row">
            ${field({ id: "card-exp", label: "Expiration date", auto: "cc-exp", ph: "MM / YY", extra: 'inputmode="numeric" maxlength="7"', error: "Use the format MM / YY." })}
            ${field({ id: "card-cvc", label: "Security code", auto: "cc-csc", ph: "CVC", extra: 'inputmode="numeric" maxlength="4"', error: "Enter the 3 or 4 digit code." })}
          </div>
          ${field({ id: "card-name", label: "Cardholder name", auto: "cc-name", ph: "Jane Cooper", error: "Enter the name on the card." })}
        </div>
        <p class="form-banner body-md" data-paypal-note hidden>You will confirm your 14-day trial in PayPal after you continue.</p>
        <div class="form-stack">
          <span class="field__label">Billing address</span>
          <div class="field"><label class="sr-only" for="country">Country</label>
            <select class="field__select" id="country" name="country" autocomplete="country-name"><option>United States</option><option>United Kingdom</option><option>Canada</option></select></div>
          ${field({ id: "address", label: "Address line 1", auto: "address-line1", ph: "14 Madison Street", error: "Enter your street address." })}
          <div class="form-row">
            ${field({ id: "city", label: "City", auto: "address-level2", ph: "New York", error: "Enter your city." })}
            ${field({ id: "zip", label: "ZIP", auto: "postal-code", ph: "10006", extra: 'inputmode="numeric"', error: "Enter your ZIP code." })}
          </div>
        </div>
        <button class="btn btn--primary btn--full" type="submit" style="height: 48px">Start trial</button>
        <p class="form-banner body-md" data-form-status role="status" aria-live="polite" hidden>Thanks. Your 14-day trial is set up, and we sent the details to your email.</p>
      </form>
      <aside class="summary-card" aria-labelledby="summary-title">
        <span class="eyebrow label-lg muted" id="summary-title">Order summary</span>
        <div class="summary-lines">
          <div class="summary-line"><span class="body-md" data-sum-plan>Standard plan</span><span class="body-md tabular" data-sum-price>$99.00</span></div>
          <div class="summary-line"><span class="body-md muted">14-day free trial</span><span class="body-md tabular muted">&minus;$99.00</span></div>
        </div>
        <div class="summary-line"><span class="h5">Due today</span><span class="h4 tabular">$0.00</span></div>
        <p class="body-sm muted">After 14 days you will be charged <span class="tabular" data-sum-renew>$99.00</span> per user each month. Cancel before then and you pay nothing.</p>
      </aside>
    </div>
  </div>
</section>`;

  fs.writeFileSync(
    path.join(src, "ckout-page.html"),
    page(
      {
        title: "Checkout — Strivo",
        desc: "Start your 14-day Strivo trial. No charge today, cancel anytime.",
        file: "ckout-page.html",
        active: "",
        noindex: true,
        noFooter: true,
      },
      body
    ).replace(/<header class="nav" id="nav">[\s\S]*?<\/header>\n<div class="drawer"[\s\S]*?<\/div>\n<\/div>/, "")
  );

  // 404
  const nf = `<!doctype html>
<html lang="en">
<head>
  <script>document.documentElement.classList.add('js')</script>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found — Strivo</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700&family=Geist+Mono:wght@400&display=swap">
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <svg class="sr-only" aria-hidden="true" focusable="false"><symbol id="strivo-logo" viewBox="0 0 108 22"><path d="M11 1L14.6 7.4H11V1ZM21 11L14.6 14.6V11H21ZM11 21L7.4 14.6H11V21ZM1 11L7.4 7.4V11H1Z" fill="currentColor"/><text x="28" y="17" font-family="Geist, sans-serif" font-weight="700" font-size="18" letter-spacing="-0.5" fill="currentColor">Strivo</text></symbol></svg>
  <main class="nf container" id="main">
    <a class="logo" href="/" aria-label="Strivo home"><svg viewBox="0 0 108 22" aria-hidden="true"><use href="#strivo-logo"></use></svg></a>
    <div class="nf__body">
      <span class="eyebrow label-lg muted">Error 404</span>
      <h1 class="h0">This page has moved, or never existed.</h1>
      <p class="body-lg muted">Check the address, or start again from the homepage.</p>
      <div class="btn-row"><a class="btn btn--primary btn--wide" href="/">Back to home</a><a class="btn btn--secondary btn--wide" href="/contact.html">Contact us</a></div>
    </div>
    <span class="label-lg muted">&copy; 2026 Strivo</span>
  </main>
</body>
</html>
`;
  fs.writeFileSync(path.join(src, "404.html"), nf);
};
