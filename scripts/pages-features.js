module.exports = ({ fs, path, src, iso, page, pic, ico, typeCta }) => {
  const suites = [
    ["01", "Billing and treasury", "Invoices, transfers, balances"],
    ["02", "Calendar and scheduling", "Bookings, reminders, rules"],
    ["03", "Analytics and warehouse", "Dashboards, exports, sync"],
    ["04", "Identity and permissions", "Roles, approvals, audit"],
  ];
  const logos = [
    ["Logo-2 1_2", 140, 44],
    ["Logo-3 1", 137, 38],
    ["Logo-4 1", 185, 38],
    ["Logo-5 1", 117, 30],
    ["Logo-6 1", 98, 28],
    ["Logo-7 1", 173, 36],
  ];
  const cases = [
    ["case-1", "Inity", "Tripled investment returns with strategic planning", "Inity moved planning, approvals, and reporting into one Strivo workspace and tracked every decision from one ledger.", [["3x", "Return on planning"], ["1", "Workspace"]]],
    ["case-2", "Kestrel", "Weekly reporting without the spreadsheet chase", "Kestrel connected billing and analytics once, then let scheduled rules produce the weekly summary on their own.", [["300+", "Apps available"], ["0", "Manual exports"]]],
    ["case-3", "Vektor", "One shared dashboard for finance and product", "Vektor gave both teams the same live numbers, so planning meetings started from facts instead of reconciliation.", [["2", "Teams aligned"], ["Live", "Data"]]],
  ];
  const quoteData = [
    ["Strivo has completely transformed how I manage my meetings. The automated scheduling and reminders have saved me so much time, with no more back-and-forth emails.", "Sarah Thomson", "Marketing Consultant"],
    ["Connecting our billing and analytics tools took less than fifteen minutes. Our operations team now catches bottlenecks before they reach customers.", "Marcus Chen", "Head of Operations"],
    ["Strivo gave our distributed teams one clean source of truth. Weekly reporting went from a two-hour task to a single click.", "Hannah Alvarez", "VP of Finance"],
  ];

  const body = `<section class="hero-index" aria-labelledby="hero-title">
  <div class="container hero-index__grid">
    <div class="hero-index__left">
      <span class="eyebrow label-lg muted reveal">00 — Platform and integrations</span>
      <h1 class="h2" id="hero-title" data-reveal="text">Connect with 300+ popular apps.</h1>
      <p class="body-lg muted reveal" style="--d: .15s">Bring the tools your team already uses into one ledger. Four suites cover most setups, and each connects in a few minutes.</p>
      <div class="btn-row reveal" style="--d: .25s"><a class="btn btn--primary btn--wide" href="ckout-page.html">Start 14-day trial</a><a class="btn btn--secondary btn--wide" href="#workflow">See the workflow engine</a></div>
    </div>
    <div class="index index--compact" data-stagger="80">
      ${suites.map(([n, t, d]) => `<div class="index__row reveal"><span class="index__num">${n}</span><span class="h4">${t}</span><span class="label-lg muted">${d}</span></div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="logo-wall" aria-label="Connected partners">
  <div class="container">
    <div class="logo-wall__grid">
      ${logos.map(([n, w, h]) => `<div class="logo-wall__cell">${pic(n, "Partner logo", w, h)}</div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section" id="workflow" aria-labelledby="flow-title">
  <div class="container illo-split">
    <div class="illo-split__text reveal">
      <span class="eyebrow label-lg muted">01 — Workflow engine</span>
      <h2 class="h3" id="flow-title">Schedule and transfer money, data, and everything else.</h2>
      <p class="body-md muted">Set a rule once and Strivo runs it on time. Each step is logged, so you can always see what moved and why.</p>
      <ol class="steps body-md">
        <li><span class="label-lg">01</span><span>Connect your existing accounts and tools</span></li>
        <li><span class="label-lg">02</span><span>Schedule recurring rules and approvals</span></li>
        <li><span class="label-lg">03</span><span>Settle to the ledger with a full audit trail</span></li>
      </ol>
    </div>
    <figure class="illo" data-reveal="iso">
      ${iso("iso-flow")}
    </figure>
  </div>
</section>

<section class="statement" aria-label="Our belief">
  <div class="container">
    <p class="h0 statement__text" data-words>Good infrastructure stays out of the way. Connect your stack once and let clear rules handle the handoffs.</p>
  </div>
</section>

<section class="section section--white" aria-labelledby="voice-title">
  <div class="container">
    <div class="intro--simple">
      <div>
        <span class="eyebrow label-lg intro__eyebrow">02 — Customer voice</span>
        <h2 class="h3" id="voice-title">Thousands of customers made the switch.</h2>
      </div>
    </div>
    <div class="quote-split" data-quote>
      <div class="quote-split__media reveal" data-reveal="image">${pic("Image_sample", "Portrait of a Strivo customer", 460, 444)}</div>
      <div class="quote-split__body">
        <blockquote class="h3" data-quote-text aria-live="polite">${quoteData[0][0]}</blockquote>
        <div class="label-lg"><span data-quote-name>${quoteData[0][1]}</span> <span class="muted">&mdash; <span data-quote-role>${quoteData[0][2]}</span></span></div>
        <div class="quote-split__controls">
          <span class="label-lg muted tabular"><span data-quote-count>01</span> / 0${quoteData.length}</span>
          <div class="btn-row">
            <button class="btn btn--secondary btn--sm" type="button" data-quote-prev aria-label="Previous testimonial">Previous</button>
            <button class="btn btn--primary btn--sm" type="button" data-quote-next aria-label="Next testimonial">Next ${ico("i-arrow")}</button>
          </div>
        </div>
      </div>
    </div>
    <script type="application/json" id="quote-data">${JSON.stringify(quoteData)}</script>
  </div>
</section>

<section class="section" aria-labelledby="stories-title">
  <div class="container">
    <div class="intro--simple">
      <div>
        <span class="eyebrow label-lg intro__eyebrow">03 — Customer stories</span>
        <h2 class="h3" id="stories-title">Results from teams on Strivo.</h2>
      </div>
      <p class="body-md muted" style="max-width: 460px">Open a card to see what changed after the switch.</p>
    </div>
    <div class="grid grid--3" data-stagger="80">
      ${cases
        .map(
          ([id, client, title, desc, stats]) => `<article class="card-case reveal">
        <div class="card-case__top"><span class="tag">${client}<i></i>Story</span><button class="circle-btn" type="button" data-case-toggle aria-expanded="false" aria-controls="${id}" aria-label="Show details for ${client}">${ico("i-plus")}</button></div>
        <div class="card-case__title">
          <h3 class="h5">${title}</h3>
          <div class="card-case__desc" id="${id}"><div><p class="body-md muted">${desc}</p>
            <div class="card-case__stat">${stats.map(([v, l]) => `<div><span class="h4 tabular">${v}</span><br><span class="label-lg muted">${l}</span></div>`).join("")}</div></div></div>
        </div>
      </article>`
        )
        .join("\n      ")}
    </div>
  </div>
</section>

${typeCta("Connect your stack and run your first rule this week.", "Start with any plan. Your 14-day trial includes every integration.")}`;

  fs.writeFileSync(
    path.join(src, "Features.html"),
    page(
      {
        title: "Features — Strivo",
        desc: "Connect Strivo with 300+ popular apps, schedule transfers and approvals, and keep every step in one auditable ledger.",
        file: "Features.html",
        active: "features",
      },
      body
    )
  );
};
