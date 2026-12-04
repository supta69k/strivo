module.exports = ({ fs, path, src, page, field, ico }) => {
  const body = `<section class="hero-index" aria-labelledby="hero-title">
  <div class="container contact-split">
    <div class="contact-meta">
      <div style="display: flex; flex-direction: column; gap: 20px">
        <span class="eyebrow label-lg muted reveal">00 — Contact</span>
        <h1 class="h2" id="hero-title" data-reveal="text">Talk directly with the team.</h1>
        <p class="body-lg muted reveal" style="--d: .15s">We are here to help. At Strivo we prioritize your experience and are committed to resolving any issue you run into.</p>
      </div>
      <dl class="contact-dir reveal">
        <div class="contact-dir__row"><dt class="label-lg muted">Email</dt><dd class="body-md"><a class="u-link" href="mailto:hello@strivo.app">hello@strivo.app</a></dd></div>
        <div class="contact-dir__row"><dt class="label-lg muted">Phone</dt><dd class="body-md"><a class="u-link" href="tel:+13953854819">+1-395-385-4819</a></dd></div>
        <div class="contact-dir__row"><dt class="label-lg muted">Studio</dt><dd class="body-md">14 Madison Street, New York, NY 10006</dd></div>
      </dl>
    </div>
    <div class="panel reveal" style="--d: .15s">
      <form class="form-stack" id="contactForm" data-validate novalidate>
        <div class="form-row">
          ${field({ id: "fname", label: "First name", auto: "given-name", ph: "Jane", extra: 'pattern="[A-Za-z\\s\\-]+"', error: "Use letters only for your first name." })}
          ${field({ id: "lname", label: "Last name", auto: "family-name", ph: "Cooper", extra: 'pattern="[A-Za-z\\s\\-]+"', error: "Use letters only for your last name." })}
        </div>
        ${field({ id: "email", label: "Work email", type: "email", auto: "email", ph: "you@company.com", error: "That email looks incomplete. Check the part after the @." })}
        <div class="field">
          <div class="field__top"><label class="field__label" for="subject">Subject</label><span class="label-lg muted tabular" data-count-for="subject">0 / 20</span></div>
          <input class="field__input" id="subject" name="subject" type="text" maxlength="20" placeholder="How can we help?" required aria-describedby="subject-err">
          <span class="field__error" id="subject-err" aria-live="polite"><span class="field__bang" aria-hidden="true">!</span><span class="field__msg">Add a short subject, up to 20 characters.</span></span>
        </div>
        <div class="field">
          <div class="field__top"><label class="field__label" for="message">Message</label></div>
          <textarea class="field__textarea" id="message" name="message" rows="5" placeholder="Tell us what you need" required minlength="10" aria-describedby="message-err"></textarea>
          <span class="field__error" id="message-err" aria-live="polite"><span class="field__bang" aria-hidden="true">!</span><span class="field__msg">Write at least a sentence so we can help.</span></span>
        </div>
        <button class="btn btn--primary btn--full" type="submit">Send message</button>
        <p class="form-banner body-md" data-form-status role="status" aria-live="polite" hidden>Thanks. Your note is with the Strivo team, and you will hear back within one business day.</p>
      </form>
    </div>
  </div>
</section>`;

  fs.writeFileSync(
    path.join(src, "contact.html"),
    page(
      {
        title: "Contact — Strivo",
        desc: "Get in touch with the Strivo team. We reply to every message within one business day.",
        file: "contact.html",
        active: "contact",
      },
      body
    )
  );
};
