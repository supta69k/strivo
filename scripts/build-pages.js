// Generates src/*.html from shared partials + page bodies (Editorial Taste system).
// Run: node scripts/build-pages.js
const fs = require("fs");
const path = require("path");

const src = path.join(__dirname, "..", "src");
const iso = (n) => fs.readFileSync(path.join(__dirname, "illustrations", n + ".svg"), "utf8").trim();

const SITE = "https://strivo-umber.vercel.app";

/* ---------------- shared partials ---------------- */
const sprite = `<svg class="sr-only" aria-hidden="true" focusable="false">
  <symbol id="strivo-logo" viewBox="0 0 108 22">
    <path d="M11 1L14.6 7.4H11V1ZM21 11L14.6 14.6V11H21ZM11 21L7.4 14.6H11V21ZM1 11L7.4 7.4V11H1Z" fill="currentColor"/>
    <text x="28" y="17" font-family="Geist, sans-serif" font-weight="700" font-size="18" letter-spacing="-0.5" fill="currentColor">Strivo</text>
  </symbol>
  <symbol id="i-plus" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 14 14"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-check" viewBox="0 0 14 14"><path d="M2 7.5l3.2 3.2L12 3.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-menu" viewBox="0 0 18 18"><path d="M2 5.5h14M2 12.5h14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></symbol>
  <symbol id="i-close" viewBox="0 0 18 18"><path d="M3.5 3.5l11 11M14.5 3.5l-11 11" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></symbol>
</svg>`;

const ico = (id, cls = "") => `<svg${cls ? ` class="${cls}"` : ""} aria-hidden="true" focusable="false"><use href="#${id}"></use></svg>`;
const logo = (cls = "") => `<a class="logo${cls}" href="index.html" aria-label="Strivo home"><svg viewBox="0 0 108 22" aria-hidden="true"><use href="#strivo-logo"></use></svg></a>`;

const NAV = [
  ["index.html", "Home", "home"],
  ["Features.html", "Features", "features"],
  ["about.html", "About", "about"],
  ["contact.html", "Contact", "contact"],
];

function head({ title, desc, file, noindex = false, jsonld = "" }) {
  const url = `${SITE}/${file === "index.html" ? "" : file}`;
  return `<!doctype html>
<html lang="en">
<head>
  <script>document.documentElement.classList.add('js')</script>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="theme-color" content="#ededed">${noindex ? '\n  <meta name="robots" content="noindex">' : `\n  <link rel="canonical" href="${url}">`}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE}/Rectangle%203192.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700&family=Geist+Mono:wght@400&display=swap">
  <link rel="stylesheet" href="style.css">${jsonld}
</head>`;
}

function nav(active) {
  const links = NAV.map(([href, label, key]) => `<a class="nav__link" href="${href}"${key === active ? ' aria-current="page"' : ""}>${label}</a>`).join("\n          ");
  return `<a class="skip-link" href="#main">Skip to main content</a>
${sprite}
<header class="nav" id="nav">
  <div class="container nav__inner">
    ${logo()}
    <div class="nav__right">
      <nav class="nav__links" aria-label="Main">
          ${links}
      </nav>
      <div class="nav__actions">
        <button class="btn btn--secondary btn--sm openModalBtn" type="button">Log in</button>
        <a class="btn btn--primary btn--sm" href="ckout-page.html">Start trial ${ico("i-arrow")}</a>
      </div>
      <button class="icon-btn nav__menu" id="menuBtn" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Open menu">${ico("i-menu")}</button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" aria-hidden="true">
  <ul class="drawer__links">
    ${NAV.map(([href, label, key]) => `<li><a href="${href}"${key === active ? ' aria-current="page"' : ""}>${label} ${ico("i-arrow", "")}</a></li>`).join("\n    ")}
    <li><button class="openModalBtn" type="button">Log in ${ico("i-arrow")}</button></li>
  </ul>
  <div class="drawer__foot">
    <a class="btn btn--light btn--full" href="ckout-page.html">Start 14-day trial</a>
    <span class="label-lg drawer__meta">hello@strivo.app</span>
  </div>
</div>`;
}

const footer = `<footer class="footer on-dark">
  <div class="container">
    <div class="footer__top">
      <div class="footer__brand">
        ${logo(" logo--white")}
        <p class="body-md">Strivo brings billing, scheduling, and reporting into one calm workspace for teams that ship on a schedule.</p>
        <a class="btn btn--light btn--sm" href="ckout-page.html">Start 14-day trial</a>
      </div>
      <div class="footer__col">
        <h3 class="label-lg">Platform</h3>
        <ul class="body-sm">
          <li><a href="Features.html">Features</a></li>
          <li><a href="Features.html#workflow">Workflow engine</a></li>
          <li><a href="index.html#pricing">Pricing</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h3 class="label-lg">Company</h3>
        <ul class="body-sm">
          <li><a href="about.html">About</a></li>
          <li><a href="about.html#team">Team</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h3 class="label-lg">Resources</h3>
        <ul class="body-sm">
          <li><a href="index.html#faq">Questions</a></li>
          <li><a href="about.html#journal">Journal</a></li>
          <li><a href="ckout-page.html">Start a trial</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom label-lg">
      <span>&copy; 2026 Strivo</span>
      <span>hello@strivo.app</span>
    </div>
    <div class="footer__wordmark" aria-hidden="true">
      <svg viewBox="0 0 1200 230" focusable="false"><text x="0" y="205" font-family="Geist, sans-serif" font-weight="700" font-size="260" letter-spacing="-8" textLength="1200" lengthAdjust="spacingAndGlyphs" fill="currentColor">STRIVO</text></svg>
    </div>
  </div>
</footer>`;

const field = ({ id, label, type = "text", name, ph = "", auto = "", required = true, extra = "", error = "Enter a value." }) => `<div class="field">
  <div class="field__top"><label class="field__label" for="${id}">${label}</label></div>
  <input class="field__input" id="${id}" name="${name || id}" type="${type}" placeholder="${ph}"${auto ? ` autocomplete="${auto}"` : ""}${required ? " required" : ""}${extra ? " " + extra : ""} aria-describedby="${id}-err">
  <span class="field__error" id="${id}-err" aria-live="polite"><span class="field__bang" aria-hidden="true">!</span><span class="field__msg">${error}</span></span>
</div>`;

const modal = `<div class="modal-backdrop" id="loginModal" hidden role="dialog" aria-modal="true" aria-labelledby="login-title">
  <div class="modal-card">
    <div class="modal-card__head">
      <h2 class="h4" id="login-title">Log in to Strivo</h2>
      <button class="icon-btn closeModalBtn" type="button" aria-label="Close log in dialog">${ico("i-close")}</button>
    </div>
    <p class="body-md muted">Use the work email you signed up with.</p>
    <form class="form-stack" data-validate novalidate>
      ${field({ id: "login-email", label: "Work email", type: "email", auto: "email", ph: "you@company.com", error: "That email looks incomplete. Check the part after the @." })}
      ${field({ id: "login-password", label: "Password", type: "password", auto: "current-password", ph: "Your password", error: "Enter your password to continue." })}
      <button class="btn btn--primary btn--full" type="submit">Log in</button>
      <p class="form-banner body-sm" data-form-status role="status" aria-live="polite" hidden>This is a demo workspace. Accounts open after your trial starts.</p>
    </form>
  </div>
</div>`;

const scripts = `<script defer src="https://cdn.jsdelivr.net/npm/lenis@1.3.1/dist/lenis.min.js"></script>
<script defer src="script.js"></script>`;

const page = (o, body) => `${head(o)}
<body>
${nav(o.active)}
<main id="main">
${body}
</main>
${o.noFooter ? "" : footer}
${modal}
${scripts}
</body>
</html>
`;

const pic = (name, alt, w, h, { lazy = true, cls = "", sizes = "" } = {}) => `<picture><source srcset="${name.replace(/ /g, "%20")}.webp" type="image/webp"><img${cls ? ` class="${cls}"` : ""} src="${name.replace(/ /g, "%20")}.png" alt="${alt}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"></picture>`;

const typeCta = (title, line) => `<section class="section--dark type-cta on-dark" aria-labelledby="cta-title">
  <div class="container type-cta__inner">
    <span class="eyebrow label-lg muted">Next step</span>
    <h2 class="h2 reveal" id="cta-title" style="max-width: 760px">${title}</h2>
    <div class="type-cta__bar reveal">
      <p class="body-lg muted">${line}</p>
      <div class="btn-row"><a class="btn btn--light btn--wide" href="ckout-page.html">Start 14-day trial</a><a class="btn btn--glass btn--wide" href="contact.html">Talk to the team</a></div>
    </div>
  </div>
</section>`;

module.exports = { fs, path, src, iso, page, pic, ico, field, typeCta, SITE };

/* ---------------- pages ---------------- */
require("./pages-index")(module.exports);
require("./pages-features")(module.exports);
require("./pages-about")(module.exports);
require("./pages-contact")(module.exports);
require("./pages-checkout")(module.exports);
console.log("Pages built into src/");
