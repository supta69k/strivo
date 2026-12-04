module.exports = ({ fs, path, src, iso, page, pic, ico, field }) => {
  const check = `<svg aria-hidden="true" focusable="false"><use href="#i-check"></use></svg>`;
  const plan = (o) => `<article class="plan${o.featured ? " plan--featured" : ""} reveal">
        <div class="plan__top">
          <div class="plan__head"><h3 class="label-lg">${o.name}</h3>${o.featured ? '<span class="tag">Most chosen</span>' : ""}</div>
          <div class="plan__price"><span class="h1 tabular">$${o.price}</span><span class="body-sm muted">per user / month</span></div>
          <ul class="plan__list body-md">
            <li>${check}<span>Flexible subscription plans</span></li>
            <li>${check}<span>Customizable feature bundles</span></li>
            <li>${check}<span>14-day free trial period</span></li>
            <li>${check}<span>Transparent pricing structure</span></li>
          </ul>
        </div>
        <div class="plan__foot">
          <a class="btn ${o.featured ? "btn--primary" : "btn--secondary"} btn--full" href="ckout-page.html?plan=${o.key}">Start ${o.name} trial</a>
          <span class="label-lg muted">No credit card required</span>
        </div>
      </article>`;

  const faq = [
    ["How does the 14-day trial work?", "You get full access to your chosen plan for 14 days. No credit card is needed to start, and you can cancel before the trial ends without being charged."],
    ["Can I change plans later?", "Yes. Move between Basic, Standard, and Pro at any time from your workspace settings. The new rate applies from your next billing date."],
    ["Which tools can I connect?", "Strivo connects with more than 300 apps, including calendars, chat, billing, and file storage. The Features page lists the main suites."],
    ["Who do I contact for help?", "Write to hello@strivo.app or use the contact form. Every message goes to a person on the team."],
  ];
  const faqLd = `\n  <script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  })}</script>`;

  const body = `<section class="hero-type" aria-labelledby="hero-title">
  <div class="container">
    <div class="hero-type__head">
      <span class="eyebrow label-lg muted reveal">00 — Operations platform</span>
      <h1 class="h2" id="hero-title" data-reveal="text">Quiet software for teams that ship on schedule.</h1>
    </div>
    <div class="hero-type__bar">
      <p class="body-lg hero-type__lead reveal">Strivo gives you the blocks to run billing, scheduling, and reporting from one workspace, so your team spends less time switching tabs and more time on the work.</p>
      <div class="hero-type__action reveal" style="--d: .15s">
        <form class="trial-inline" action="ckout-page.html" method="get" data-validate data-trial novalidate>
          <div class="field" style="flex: 1">
            <label class="sr-only" for="hero-email">Work email</label>
            <input class="field__input" id="hero-email" name="email" type="email" placeholder="you@company.com" autocomplete="email" required aria-describedby="hero-email-err">
            <span class="field__error" id="hero-email-err" aria-live="polite"><span class="field__bang" aria-hidden="true">!</span><span class="field__msg">That email looks incomplete. Check the part after the @.</span></span>
          </div>
          <button class="btn btn--primary" type="submit">Start 14-day trial</button>
        </form>
        <div class="trial-notes label-lg"><span>No credit card required</span><span>Cancel anytime</span></div>
      </div>
    </div>
    <div class="platform-frame reveal">
      <figure class="platform-frame__illo" data-reveal="iso">
        ${iso("iso-platform")}
      </figure>
      <div class="platform-frame__meta">
        <div>
          <span class="eyebrow label-lg muted">Inside the workspace</span>
          <h2 class="h4" style="margin-top: 10px">Four modules, one active at a time.</h2>
        </div>
        <ol class="module-list body-md">
          <li><span class="label-lg muted">01</span><span>Live ledger</span><span class="label-lg muted">Billing</span></li>
          <li><span class="label-lg muted">02</span><span>Automation</span><span class="label-lg muted">Rules</span></li>
          <li><span class="label-lg muted">03</span><span>Forecasting</span><span class="label-lg muted">Reports</span></li>
          <li><span class="label-lg muted">04</span><span>Audit log</span><span class="label-lg muted">History</span></li>
        </ol>
        <a class="btn btn--tertiary" href="Features.html">See the platform ${ico("i-arrow")}</a>
      </div>
    </div>
  </div>
</section>

<section class="stats" aria-label="Strivo in numbers">
  <div class="container">
    <div class="stats__grid" data-stagger="80">
      <div class="stat reveal"><span class="h1 stat__value" data-count>5K+</span><span class="body-lg muted">Happy customers</span></div>
      <div class="stat reveal"><span class="h1 stat__value" data-count>300+</span><span class="body-lg muted">Connected apps</span></div>
      <div class="stat reveal"><span class="h1 stat__value" data-count>14d</span><span class="body-lg muted">Free trial</span></div>
      <div class="stat reveal"><span class="h1 stat__value" data-count>3</span><span class="body-lg muted">Plans, no contracts</span></div>
    </div>
  </div>
</section>

<section class="statement" aria-label="Our belief">
  <div class="container">
    <p class="h0 statement__text" data-words>Most software adds another tab to babysit. Strivo brings the work into one calm place, so your team can stay in it.</p>
  </div>
</section>

<section class="section section--white" aria-labelledby="cap-title">
  <div class="container">
    <div class="intro">
      <div>
        <span class="eyebrow label-lg intro__eyebrow">01 — Capabilities</span>
        <h2 class="h3" id="cap-title" data-reveal="text">Unlocking potential with Strivo insights.</h2>
      </div>
      <div class="intro__aside">
        <p class="body-md muted">Three blocks cover most of what a growing team needs each week. Add more as you grow.</p>
        <a class="btn btn--secondary btn--sm" href="Features.html">Explore all features ${ico("i-arrow")}</a>
      </div>
    </div>
    <div class="index" data-stagger="80">
      <a class="index__row reveal" href="Features.html">
        <span class="index__num">01</span>
        <span class="h4">Live data</span>
        <span class="body-md muted index__desc">Stream sales and balances as they happen, with totals that update on their own.</span>
        ${ico("i-arrow", "index__arrow")}
      </a>
      <a class="index__row reveal" href="Features.html">
        <span class="index__num">02</span>
        <span class="h4">AI automation</span>
        <span class="body-md muted index__desc">Route repeat tasks by rule, and review every automated step in the audit log.</span>
        ${ico("i-arrow", "index__arrow")}
      </a>
      <a class="index__row reveal" href="Features.html">
        <span class="index__num">03</span>
        <span class="h4">Market analysis</span>
        <span class="body-md muted index__desc">Research customers and compare products in one view, then share the result.</span>
        ${ico("i-arrow", "index__arrow")}
      </a>
    </div>
  </div>
</section>

<section class="section" id="pricing" aria-labelledby="pricing-title">
  <div class="container">
    <div class="intro">
      <div>
        <span class="eyebrow label-lg intro__eyebrow">02 — Pricing</span>
        <h2 class="h3" id="pricing-title" data-reveal="text">Unbeatable prices, no contracts, simple and easy.</h2>
      </div>
      <div class="intro__aside">
        <p class="body-md muted">Every plan starts with a 14-day free trial. Pick one now and change it whenever you like.</p>
      </div>
    </div>
    <div class="pricing">
      ${plan({ key: "basic", name: "Basic", price: 39 })}
      ${plan({ key: "standard", name: "Standard", price: 99, featured: true })}
      ${plan({ key: "pro", name: "Pro", price: 199 })}
    </div>
  </div>
</section>

<section class="section section--white" aria-labelledby="proof-title">
  <div class="container quote-wrap">
    <div>
      <span class="eyebrow label-lg intro__eyebrow">03 — Proof</span>
      <h2 class="h3" id="proof-title">People are showing love all over social media.</h2>
    </div>
    <figure class="quote reveal">
      <blockquote>I was skeptical at first, but Strivo exceeded my expectations. I can automate repetitive tasks and focus on the things that matter most.</blockquote>
      <figcaption class="quote__cite label-lg"><span>Francis Mullins</span><span>&mdash;</span><span>@francismullins</span></figcaption>
    </figure>
    <div class="proof-strip" data-stagger="80">
      <figure class="proof-item reveal"><blockquote class="body-lg">Onboarding took less than ten minutes, and the team could see every milestone right away.</blockquote><figcaption class="label-lg muted">Kevin Martin &middot; @kevmartin</figcaption></figure>
      <figure class="proof-item reveal"><blockquote class="body-lg">Moving billing and reporting into Strivo cut our weekly admin work without changing how we work.</blockquote><figcaption class="label-lg muted">Elena Rostova &middot; @elenarostova</figcaption></figure>
      <figure class="proof-item reveal"><blockquote class="body-lg">Every integration worked on the first try. Finance and product now share one live dashboard.</blockquote><figcaption class="label-lg muted">Daniel Brooks &middot; @dbrooks</figcaption></figure>
    </div>
  </div>
</section>

<section class="section" id="faq" aria-labelledby="faq-title">
  <div class="container faq">
    <div>
      <span class="eyebrow label-lg intro__eyebrow">04 — Questions</span>
      <h2 class="h3" id="faq-title" data-reveal="text">Answers before you start.</h2>
      <p class="body-md muted" style="margin-top: 15px; max-width: 360px">Still unsure? <a class="u-link" href="contact.html">Ask the team</a> and a person will reply.</p>
    </div>
    <div class="faq__list">
      ${faq.map(([q, a]) => `<details class="faq__item"><summary class="h5"><span>${q}</span>${ico("i-plus")}</summary><p class="body-md">${a}</p></details>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="cta on-dark" aria-labelledby="cta-title">
  <div class="cta__media" aria-hidden="true">${pic("Rectangle 3192", "", 746, 506)}</div>
  <div class="container cta__inner">
    <span class="tag">14-day trial</span>
    <h2 class="h2 cta__title" id="cta-title">Try Strivo for 14 days.</h2>
    <p class="body-lg">Start with any plan, invite your team, and decide after two weeks of real work.</p>
    <div class="btn-row"><a class="btn btn--light btn--wide" href="ckout-page.html">Start 14-day trial</a><a class="btn btn--glass btn--wide" href="contact.html">Book a walkthrough</a></div>
  </div>
</section>`;

  fs.writeFileSync(
    path.join(src, "index.html"),
    page(
      {
        title: "Strivo — Quiet software for teams that ship on schedule",
        desc: "Strivo gives you the blocks needed to run billing, scheduling, and reporting from one workspace. Start a 14-day trial, no credit card required.",
        file: "index.html",
        active: "home",
        jsonld: faqLd,
      },
      body
    )
  );
};
