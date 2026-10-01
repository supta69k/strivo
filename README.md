# Strivo — SaaS Landing Page

A fully responsive, animated SaaS landing site built with **Tailwind CSS v4** and **GSAP 3.13** (ScrollTrigger + SplitText). Built as a frontend portfolio project.

**Live site:** https://supta69k.github.io/strivo/

## Pages

| Page | Description |
|------|-------------|
| `index.html` | Hero, dashboard showcase, pricing cards with hover-activation, animated testimonial marquees, CTA |
| `Features.html` | Integration showcase, feature split section, testimonial carousel, partner logo marquee, customer stories |
| `about.html` | Team, story, animated stat counters (40M / 15K+ / 2K+), blog cards |
| `contact.html` | Contact form with validation and success popup |
| `ckout-page.html` | Checkout / payment form |

## Tech & features

- Tailwind CSS v4 (CLI build, custom `@theme` design tokens for the Fraunces / Inter Tight type scale)
- GSAP 3.13: SplitText masked character/line reveals, ScrollTrigger scrub + reveals, seamless marquee loops with hover slowdown, animated login modal
- Responsive across desktop / tablet / mobile (hamburger navigation below 768px)
- Respects `prefers-reduced-motion`; degrades gracefully without JS/CDN access
- Automated deploy to GitHub Pages via GitHub Actions on every push to `main`

## Run locally

```bash
npm install
npm run watch:css   # rebuild output.css on changes
# then serve the src folder, e.g.:
python -m http.server 8000 --directory src
```

## Deploy (GitHub Pages)

The live site is served from the `docs/` folder on `main` (GitHub Pages, branch-based — no GitHub Actions needed):

```bash
npm run build:css   # if you changed styles
npm run sync:site   # copy src/ -> docs/
git add -A && git commit -m "update site" && git push
```

Pages publishes automatically a minute or so after each push.

## Structure

```
src/            site pages, compiled output.css, custom style.css, images
input.css       Tailwind entry (theme tokens, fonts, plugins)
docs/           deployable copy of src/ served by GitHub Pages
scripts/        sync-site.js (copies src -> docs)
```
