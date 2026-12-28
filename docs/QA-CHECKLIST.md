# QA checklist
Run `python scripts/qa-mobile.py` with the local server on port 4499. Both this and `scripts/qa-workspace.py` accept a deployed base URL as the first argument. Test the production domain and the GitHub Pages project path separately. Only the intentionally missing documents should return HTTP 404. Verify touch controls, portrait and landscape layouts, the search dialog with a short viewport, the tools drawer, and install manifest paths.

Check all ten routes in desktop and mobile layouts, both themes, BG/EN, long labels, keyboard navigation, reduced motion, deep links, no-model fallback, control updates, model stream validation, tool workspaces, article regeneration, asset requests and console errors. Document test scope and deployment limits below.

## Local checks on 2026-12-25
- Run `node scripts/dev-server.mjs . 4499`, then `python scripts/qa-workspace.py` with Python Playwright and Chrome installed. Passed all ten HTML routes, starter actions, 47 tool mounts, glossary loading and a Bulgarian follow-up retaining the edited color.
- Additional Chrome checks covered 320–1920 CSS pixels, zoom, themes, locale changes, keyboard controls, pointer rotation, reduced motion, no WebGL, simulated model streaming, article navigation and offline requests with a manually registered worker in an isolated context.
- axe-core reported no WCAG A/AA issues under the selected WCAG 2.0 and 2.1 rules on the default views and generated style kit. Mobile Lighthouse on the compressed local homepage scored 90 performance and 100 accessibility, LCP 3.4 s, TBT 90 ms, CLS 0. Results vary by host and device.
- Checked JS syntax, generated article parity, local paths, structured data and XML parsing. No production deployment. Existing metadata coverage varies by page.
- Still unverified on physical devices, with a real on-device model and on production hosting. Tool checks cover loading each workspace, not every internal operation. Automated accessibility checks do not replace assistive technology testing.

## Rebrand pass on 2026-12-25
- Repeated the workspace regression, syntax checks, article generation in a temporary directory, and whitespace review. The three generated HTML files matched.
- Checked all ten routes in both themes in Chrome at 320, 390, 768, 981, 1024, 1280 and 1440 CSS pixels. No document overflow, console errors or failed responses recorded in these runs. Checked Bulgarian navigation through 1920px, tab arrow keys, deep links, Back, zoom and reduced motion.
- Opened all 47 tool views at 390px and 1440px with both themes. Kept the content colors of artwork, sample swatches, user projects and print output.
- axe-core found no violations under the selected WCAG A/AA rules on the default routes, eight home panels and the color tool. Reran contrast checks on the workbench modes, visual labs, expanded guide, first prompt and first reader after corrections.
- Lighthouse numbers above belong to the previous design. The rebrand has only been checked locally in browser emulation.

## Media and sketch pass on 2026-12-25
- Verified the public GitHub About description through the GitHub CLI. The app and README edits are local.
- In Chrome, checked opening and advancing 47 tool examples and all 660 glossary items. 150 matched a related visual lesson and 510 used an illustrated study sequence. Checked expansion on the 10 routes and widths 320, 390, 768, 1024 and 1440. No console or HTTP errors reported during that run.
- Confirmed pause, replay, keyboard comparison slider, projection switching, reduced motion and Bulgarian captions. Reviewed the local image sample and distinct keyboard controls. Rebuilt articles in a temporary directory with matching HTML. Repeated the workspace regression.
- Sampled axe-core WCAG A/AA rules on eight open sketches in both themes. No violations reported in the final sample. Physical devices, production hosting and social preview caches were not checked.
