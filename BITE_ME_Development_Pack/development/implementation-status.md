# Persistent status ledger
Pack research/data: PARTIAL (current listing, architecture and finance cross-checked; owner/venue/menu permissions outstanding). Pack files: generated and validated for structural integrity. Actual React website: NOT STARTED. Signature prototype: NOT STARTED. Visual QA: NOT VERIFIED. Owner review: NOT VERIFIED. Production launch: BLOCKED (rights, owner approval, menu/hours/localization confirmation).
On every Codex pass append date, task, files changed, command, outcome, screenshot path, defects, next action. Preserve decisions, do not reread full brief.
| ID | Status | Evidence | Next |
|---|---|---|---|
| R1 | PARTIAL | data/*; research/sources.json | owner confirmation |
| R2–R3 | NOT VERIFIED | SVG blueprints only | implement and inspect |
| R4 | BLOCKED | no approved photos | prototype fallback, acquire pair |
| R5–R9 | NOT VERIFIED | QA plan | test actual app |
| R10 | BLOCKED | permissions not obtained | private share only |

## 2026-12-15 · Private React demo and browser verification

This entry supersedes the initial implementation statuses above. The functional demo runs at [127.0.0.1 port 5197](http://127.0.0.1:5197/). **Overall PARTIAL. Public release BLOCKED.** The workspace root above this pack contains the application. No public host, CMS, direct ordering or external communications were created.

- Added package.json, package-lock.json, Vite, ESLint and Playwright configs, index.html, scripts/snapshot.js, src/{components,data,experience,styles}, src/main.jsx, public/Anton-OFL.txt, tests, [walkthrough and access guide](../../README.md), [QA report](../../reports/qa-results.md), audit JSONs and [screens](../../reports/screens/).
- Kept the supplied data as the only editable listing source. Generated display fields exclude the research and financial record. The original aperture, numbered graphic and abstract curved seating use provisional colours. Anton is a local OFL placeholder. The restaurant has approved neither identity nor assets.
- Ran `python3 tools/validate_pack.py` in the pack. From the workspace root ran `npm run dev -- --host 127.0.0.1`, `npm run build`, `npm run preview -- --port 4197`, `npm run lint`, `npm test`, `npx playwright install chromium webkit`, `npm run test:e2e`, `npm run qa:screens`, `npm run qa:details` and `npm run qa:lab`. Final results were 5 unit, 18 interaction and 22 screenshot cases passed. Review the report for scope, lab figures and reproduction.
- Fixed focus after menu jumps, accessible names, the English Visit target, WebKit pointer-opened drawer dismissal, number decoration spacing and zoom capture bounds. Verified the corrections. The local URL uses port 5197 because 5173 was occupied.

| ID | Status | Evidence | Next |
|---|---|---|---|
| R1 | PARTIAL | Validated 16 Wolt entries, delivery labels, links and phone | Confirm in-store data, recipes, copy and venue hours |
| R2–R3 | PASS for graphic demo | [Desktop](../../reports/screens/chromium/1440x900-hero.png) and [mobile](../../reports/screens/webkit/390x844-hero.png) | Review with owner |
| R4 | PARTIAL, photo gate BLOCKED | [Ingredient view](../../reports/screens/chromium/320x700-reduced-beef.png), motion and cleanup tests | Obtain cleared same-pose pairs, then prototype and inspect the masks and shadows |
| R5–R8 | PASS for tested scope | Browser matrix, 158 PNG files, glyphs, axe, zoom, interaction and local lab evidence | Retest with real assets and devices. Field INP remains unknown |
| R9 | NOT VERIFIED | Independent proposal only | Seek owner feedback and signed scope |
| R10 | PARTIAL, launch BLOCKED | Loopback, noindex meta and header verified | Obtain permissions and verify host authentication if remote review is authorized |

## 2026-12-16 · Reconstruction supersedes the earlier fallback

The revised owner brief permits explicitly labeled generated concepts. Rebuilt the poster and inspection lens, seven product visuals, menu, three venue perspectives, multilingual data and QA in the parent React/Vite app. Kept the reducer and listing provenance. Phone stamp contrast, tablet zoom clipping, target sizes, interrupted image requests and first-image latency were corrected during inspection.

Production build, lint, six unit tests, 44 Playwright cases, bounds, details and local lab checks completed. [Current QA](../../reports/qa-results.md) · [After](../../reports/screenshots/1440-lv.jpg) · [Requirements and next actions](../../reports/requirements-ledger.md). Private concept walkthrough ready. Authentic matched photography and restaurant approval remain outstanding.
