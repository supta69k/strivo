module.exports = ({ fs, path, src, iso, page, pic, ico, typeCta }) => {
  const team = [
    ["profile", "Bessie Cooper", "Marketing coordinator", "Leads launches and keeps the story consistent across every channel."],
    ["profile2", "Marcus Hale", "Head of product", "Decides what ships, and says no early so the rest can ship well."],
    ["profile3", "Dana Whitfield", "Lead engineer", "Owns the ledger and the rules engine behind every scheduled step."],
  ];
  const news = [
    ["Rectangle 3441", "Notes", "Contrary to popular belief, plain text is not random", "November 28, 2023", "4 min read"],
    ["Rectangle 3442", "Product", "Why we log every automated step", "November 28, 2023", "6 min read"],
    ["Rectangle 3443", "Team", "How a small team keeps a calm release rhythm", "November 28, 2023", "5 min read"],
  ];

  const body = `<section class="hero-mosaic" aria-labelledby="hero-title">
  <div class="container">
    <div class="hero-mosaic__top">
      <div style="display: flex; flex-direction: column; gap: 20px">
        <span class="eyebrow label-lg muted reveal">00 — Company</span>
        <h1 class="h2" id="hero-title" data-reveal="text">Built by operators who value quiet mornings.</h1>
      </div>
      <p class="body-lg muted reveal" style="--d: .15s">Strivo started as a set of internal tools for running a team without the noise. Today it helps thousands of teams do the same.</p>
    </div>
    <div class="mosaic" data-stagger="120">
      <div class="mosaic__item mosaic__item--main" data-reveal="image">${pic("Rectangle 3192", "A bright shared office with seating and plants", 746, 506, { lazy: false })}</div>
      <div class="mosaic__item" data-reveal="image">${pic("Rectangle 3193", "Colleagues meeting around a table", 526, 541)}</div>
      <div class="mosaic__item" data-reveal="image">${pic("Rectangle 3194", "A team member smiling at the camera", 259, 237)}</div>
    </div>
  </div>
</section>

<section class="stats" aria-label="Strivo in numbers">
  <div class="container">
    <div class="stats__grid" data-stagger="80">
      <div class="stat reveal"><span class="h1 stat__value" data-count>40M</span><span class="body-lg muted">Happy clients</span></div>
      <div class="stat reveal"><span class="h1 stat__value" data-count>15K+</span><span class="body-lg muted">Revenue</span></div>
      <div class="stat reveal"><span class="h1 stat__value" data-count>2K+</span><span class="body-lg muted">Projects</span></div>
      <div class="stat reveal"><span class="h1 stat__value" data-count>300+</span><span class="body-lg muted">Connected apps</span></div>
    </div>
  </div>
</section>

<section class="statement" aria-label="Our belief">
  <div class="container">
    <p class="h0 statement__text" data-words>Software should give teams their attention back, not compete for it every few minutes.</p>
  </div>
</section>

<section class="section section--white" aria-labelledby="story-title">
  <div class="container sticky-split">
    <div class="sticky-split__aside">
      <span class="eyebrow label-lg muted">01 — Our story</span>
      <h2 class="h3" id="story-title">What is the mission behind Strivo?</h2>
      <p class="body-md muted">Give small teams the same calm, reliable tools that large operations teams build for themselves.</p>
      <a class="btn btn--secondary btn--sm" href="contact.html" style="align-self: flex-start">Talk to the team ${ico("i-arrow")}</a>
    </div>
    <div class="sticky-split__body">
      <div class="story-card reveal">
        <div class="story-card__media">${pic("Rectangle 3194", "Portrait of a team member", 259, 237)}</div>
        <div>
          <h3 class="h5">Fewer tabs, clearer work</h3>
          <p class="body-md muted" style="margin-top: 10px">We started by removing the small handoffs that eat a day: copying numbers, chasing approvals, rebuilding the same report. Each one became a rule.</p>
        </div>
      </div>
      <figure class="illo reveal" data-reveal="iso">
        ${iso("iso-stack")}
      </figure>
      <p class="body-md muted reveal" style="max-width: 560px">The platform is built in layers. Data comes first, rules sit on top of it, and the top layer is the clarity you see every morning.</p>
    </div>
  </div>
</section>

<section class="section" id="team" aria-labelledby="team-title">
  <div class="container">
    <div class="intro--simple">
      <div>
        <span class="eyebrow label-lg intro__eyebrow">02 — Team</span>
        <h2 class="h3" id="team-title" data-reveal="text">Meet the team.</h2>
      </div>
    </div>
    <div class="grid grid--3" data-stagger="80">
      ${team
        .map(
          ([img, name, role, bio]) => `<article class="member reveal">
        <div class="member__media">${pic(img, "Portrait of " + name, 416, 458)}</div>
        <div class="member__info"><h3 class="h5">${name}</h3><span class="label-lg muted">${role}</span><p class="body-md muted">${bio}</p></div>
      </article>`
        )
        .join("\n      ")}
    </div>
  </div>
</section>

<section class="section section--white" id="journal" aria-labelledby="journal-title">
  <div class="container">
    <div class="intro--simple">
      <div>
        <span class="eyebrow label-lg intro__eyebrow">03 — Journal</span>
        <h2 class="h3" id="journal-title">Our blog.</h2>
      </div>
      <p class="body-md muted" style="max-width: 460px">Short notes on how we build and run a calm team.</p>
    </div>
    <div class="grid grid--3" data-stagger="80">
      ${news
        .map(
          ([img, tag, title, date, read]) => `<article class="card-news reveal">
        <div>
          <div class="card-news__media">${pic(img, "", 416, 306)}</div>
          <div class="card-news__head"><span class="eyebrow label-lg muted">${tag}</span><h3 class="h5">${title}</h3></div>
        </div>
        <div class="card-news__foot"><span class="body-sm">${date}</span><span class="body-sm muted">${read}</span></div>
      </article>`
        )
        .join("\n      ")}
    </div>
  </div>
</section>

${typeCta("Run your next quarter on a calmer workspace.", "Start with a 14-day trial, or talk to the team first.")}`;

  fs.writeFileSync(
    path.join(src, "about.html"),
    page(
      {
        title: "About — Strivo",
        desc: "Meet the team and the mission behind Strivo: calm, reliable tools for teams that ship on a schedule.",
        file: "about.html",
        active: "about",
      },
      body
    )
  );
};
