# Janmesh Jha, Portfolio

Product work, shown as things you can operate, not PDFs you scroll.

**Live:** https://jxjhaportfolio.vercel.app

![Portfolio cover](assets/og-cover.png)

I am a product manager working where industrial systems meet data. This site is the proof: live tools, case studies with honest outcome labels, and a few objects built for joy. Every case study follows the same ten beats: context, problem, users, discovery, constraints, strategy, design, validation, outcome, learnings. Outcome claims are labelled measured, modelled, anecdotal, or synthetic.

## Selected work

| Project | Type | Outcome |
|---|---|---|
| [GTM Analytics Copilot](gtm.html) | Live tool | Ask plain language questions of marketing exports. Data stays in the browser. |
| [Jx CRM](crm.html) | Live tool | A job search run like a pipeline, with a Today view. |
| [Assortment Management](assortment.html) | Case study | Schema, 12 questions, live dashboard. Public data is synthetic and labelled. |
| [Expectation Exchange](thesis.html) | Research | Master's thesis, grade 1.3, model adopted by SDM leadership. |
| [Multilingual Learning Systems](lms.html) | Case study | Seven language learning paths live in the LMS at Bosch Rexroth. |
| [Scooter AGV](scooter-agv.html) | Case study | Stealth 0 to 1 robotics prototype, hardware testing next. |

The home page lists all 16 projects (selected six, then the rest of the shelf), including client work ([Vedang Yog Studio](vedang.html), website live at vedangyoga.in plus a standalone lead funnel) and fun work ([Podcast Radio](podcast-radio.html), twelve curated shows, creators credited).

## Structure

Plain HTML, CSS and vanilla JS. No build step, no framework, nothing to install.

- `index.html`: hero, about, journey teaser, selected six, rest of the shelf, gallery and music portals, contact.
- Case studies: `gtm.html`, `crm.html`, `assortment.html`, `thesis.html`, `lms.html`, `scooter-agv.html`, `burgir.html`, `vedang.html`, `podcast-radio.html`, `skate.html`, `studio.html`, `revamp.html`, `uav.html`, `bias.html`, `agriculture.html`, `amdavad.html`.
- Companion surfaces: `journey.html` (3D city with a list fallback), `gallery.html` (3D cruise with a grid fallback), `music.html`, `bioscope.html` (temporarily disabled, holding page, pending photos), `dashboard.html` (professional light UI, synthetic data banner).
- `system.css`: shared components. Nav helpers, eyebrow, meta grid, stat row, chips, buttons, figure and caption, browser and phone frames, prev/next, contact footer, case study spine, fallbacks, focus states, reduced motion.
- `paper.css`: paper grain and type tightening, loaded before `system.css`.
- `casenav.js`: the prev/next ring across all 16 case studies. It wraps, so no page is a dead end.
- `assets/`: real app windows and photographs. Screenshots of live tools run on sample data and say so.
- `docs/PRD.md`: the whole site specified, problem, audience, principles, per surface requirements, design system.

## Stack

- HTML, CSS, vanilla JavaScript. Three.js for the 3D surfaces, GSAP for home motion, Chart.js for the dashboard. All from CDN, all guarded so content renders without them.
- Fonts: Anton, Fraunces, Archivo, Space Mono.
- Palette: bone `#F1E8D8`, oxblood `#5A201D`, sienna `#C25A2E`, ink `#1E1411`.
- Vercel Analytics on every page. Deployed on Vercel, every push to `main` publishes.

## Run it locally

Any static server works:

```bash
npx serve .
```

Then open `http://localhost:3000`. Or open `index.html` directly in a browser. The 3D pages and analytics script expect to be served over HTTP.

## Honest status

- Live and maintained. Case studies state their limits on the page.
- Numbers are real or labelled. Synthetic data is called synthetic, modelled figures are called modelled, and client results that belong to the client are not claimed.
- Known gaps: the 3D scenes load with their pages rather than on click, gallery photographs are JPEG rather than WebP, and real iPhone Safari testing is still on the checklist after each redesign phase.
- Vedang Yog Studio is a client site. This repo only showcases screenshots of it and of the standalone lead funnel built for the studio. The client site itself is never edited from here.

## Contact

work.jxjha@gmail.com · [LinkedIn](https://linkedin.com/in/janmesh-jha) · [Instagram @jxjha](https://instagram.com/jxjha)

Open to Product Manager roles in Germany, based between Ulm and Munich, ready to relocate, full work authorisation, no sponsorship needed.
