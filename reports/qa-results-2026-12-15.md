# BITE ME demo QA · 15 December 2026

**PARTIAL overall.** The functional, text-first demo passed the local acceptance checks below. Photography, commercial review and launch remain open. No deployment, contact, call, order or publication occurred.

[Desktop poster](screens/chromium/1440x900-hero.png) · [Phone poster](screens/webkit/390x844-hero.png) · [Inside](screens/chromium/390x844-inside.png) · [Full page](screens/webkit/1440x900-full.png) · [Smallest phone](screens/webkit/320x700-reduced-beef.png)

## Gates

| Gate | Result | Evidence and limits |
|---|---|---|
| R1 Data | PARTIAL | The pack validator, build adapter and unit tests agree on 16 listings across four categories. Only Wolt delivery prices and hours are displayed. Monday is unlisted. No live stock, complete ingredient list, dietary claim, venue hours or in-store price is asserted. Owner verification remains open. |
| R2 Direction | PASS for graphic fallback | Yellow poster, deep purple aperture, stitched edge, warm paper panel, curved booth geometry. The wordmark is text. Colours and type are provisional. |
| R3 First screen | PASS | Both engines showed the brand, menu, Wolt action, switcher and reveal at all ten portrait or desktop test sizes. No intro gate. |
| R4 Signature | PARTIAL | The text reveal, reversals, rapid changes, atomic commit, reset, keyboard operation and reduced motion passed. The photo gate is BLOCKED. Pose, cross-section fidelity, image cropping, lighting and contact shadows cannot be assessed. |
| R5 Graphic | PASS for fallback | Screens reviewed at phone, tablet and desktop sizes. The [glyph specimen](screens/chromium/lv-glyphs.png) and Chrome font diagnostics show Anton for the Latvian alphabet sample. Copy still needs native owner review. |
| R6 Responsive | PASS for the test matrix | 22 screenshot cases passed. No page overflow or measured undersized controls. Portrait, landscape, effective zoom and Chromium browser zoom reviewed. |
| R7 Functionality | PASS for demo scope | 18 browser cases passed across both engines. Four filters plus All, sandwich selection, locale, anchors and active section, links, interrupted transitions, touch taps, pointer swipe and decode failure were exercised. |
| R8 Engineering | PASS for executed checks | Build, lint, five unit tests, Playwright, axe and lab checks ran successfully. Accessibility certification, physical device results and field performance remain unverified. |
| R9 Commercial | NOT VERIFIED | The Wolt listing is one click away. Owner feedback, rights, brand acceptance and purchase intent have not been established. |
| R10 Privacy | PARTIAL | Loopback bindings, robots meta and response header verified. No hosted access control was exercised. Public release BLOCKED. See [access guide](../README.md#access-restrictions). |

## Reproduce

macOS, Node 22.23.2, npm 10.9.8, Vite 8.4.4, Playwright 1.66.0. The installed browser engines reported Chromium 160.0.8195.19 and WebKit 27.2. These are desktop browser processes with emulated viewports and touch. They do not establish iPhone or Safari device compatibility.

The following commands ran from the project root. The dev and preview commands each used a separate terminal. Preview served the production build on 127.0.0.1 port 4197 during the checks. Rebuild before rerunning against changed source. Playwright starts preview when absent. Leave preview running for the detail and lab scripts.

```sh
(cd BITE_ME_Development_Pack && python3 tools/validate_pack.py)
npx playwright install chromium webkit
npm run dev -- --host 127.0.0.1
npm run build
npm run preview -- --port 4197
npm run lint
npm test
npm run test:e2e
npm run qa:screens
npm run qa:details
npm run qa:lab
lsof -nP -iTCP:5197 -iTCP:4197 -sTCP:LISTEN
curl -I http://127.0.0.1:5197/
```

The root project has locked dependencies. For a fresh checkout run `npm ci` first. Initial setup used npm install. ESLint 9 was selected for the installed React plugin's peer range. npm warns that this lint version is out of support. No runtime dependency on ESLint exists.

## Visual review

The supplied desktop, mobile and six-state storyboard SVGs are annotated composition targets. Compared the rendered posters and full pages in [Chromium](screens/chromium/) and [WebKit](screens/webkit/) using individual captures and contact sheets. Reviewed interaction sequences in both layouts.

- The desktop header is 80px with 64px side margins at 1440. The aperture starts near x746 y113 and spans 566px, close to the target x750 y105. The panel begins around y583 against the y581 target. The menu begins around y769. The left poster uses the Latvian syllable break and a Riga address in place of a repeated description.
- At 390 the header is 64px. The circle starts near x30 y280 and spans 329px against a 322px guide. Menu access sits beside the headline so both arrows fit in the panel. The menu begins about 27px earlier than the schematic. The full page is longer than the three-row sketch because it includes all 16 listings and the delivery schedule.
- The numbered portal replaces the empty photo rectangle. The original seating illustration interprets the pack's OAD notes. Neither graphic represents an approved asset or photographic reconstruction.
- Both engines have hero and full PNGs at 320×700, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080 and 2560×1080. Files follow `screens/{engine}/{width}x{height}-{state}.png`.
- At 320, 390 and 1440 the captures include focus, opening, inside, closing, interrupted change, new whole, middle, last, reduced-motion beef, all five filter states, space, visit, EN and decode failure. Mobile adds the drawer. The opening capture pauses the real CSS clip transition at 128ms. Other transition frames are live samples. Also captured landscape, an effective 200% layout, [actual 200% Chromium zoom](screens/chromium/browser-zoom-200.png) and glyphs. Total 158 PNG files.

## Defects corrected and retested

- Initial Vite port 5173 was in use. Switched this project to 5197 without stopping the other server. Verified the dev URL in both engines with 16 rows and cheese selected.
- Initial stars crowded wider numerals. Moved them clear, adjusted headline tracking and tightened the smallest seven-ingredient view. Longest title and price bounds were checked in both languages.
- The first interaction suite passed 9 of 14. The native hash jump took focus away from the selected sandwich. Explicit scrolling and heading focus corrected it. Updated visible and accessible names after axe findings. The price link uses its visible content plus a screen-reader description. WebKit on this Mac uses Option-Tab to navigate all links. The original 14 passed after fixes. Four further touch and interruption cases brought the final result to 18 of 18.
- The first screenshot suite passed 20 of 22. The English Visit link was too narrow and Escape failed after a pointer-opened drawer in WebKit. Added a 44px minimum width and an Escape listener active only while the drawer is open. The rerun passed 22 of 22.
- Playwright initially cropped its full-page capture at native browser zoom. The detail script now captures with the measured device pixel ratio. Rechecked the entire frame and confirmed an inner width and document width of 720 CSS pixels.

## Accessibility, network and destinations

Keyboard checks included skip-link focus, navigation, drawer dismissal and focus return, Enter, Space, directional keys and focus after a menu selection. Twenty repeated and twenty alternating intents ran in each engine. Tests also covered switching motion preference during a reveal, invalid data rejection and the [decode fallback](screens/webkit/390x844-missing.png). A deliberately undecodable inline test source exercises the actual error handler without requesting missing files. Each engine mounted and unmounted the motion hook three times during an active timer. Each unmount cleared it.

[Chromium audit](chromium-audit.json) and [WebKit audit](webkit-audit.json) show 27 passing axe rules per default, inside and drawer scan, zero violations and a contrast check requiring manual review. The [palette and cleanup checks](detail-checks.json) show 9.45 to 17.04 contrast ratios for the principal solid text pairs. Reviewed focus outlines and the textured hero visually. This is a sampled assessment. Screen-reader certification and real-device testing remain open.

The tested page produced no unexpected console errors, page errors, failed requests or third-party loads. Network ledgers contain local scripts, CSS and font subsets. WebKit lists the Latin font twice in resource timing. No photos or remote fonts load. The pack's private business JSON returned 403 from the dev server. Both listeners were bound to 127.0.0.1 only.

Verified [Latvian Wolt](https://wolt.com/lv/lva/riga/restaurant/bite-me-artilerijas) and [English Wolt](https://wolt.com/en/lva/riga/restaurant/bite-me-artilerijas) reached BITE ME. The listed phone matched +37161112100. The [map search](https://www.google.com/maps/search/?api=1&query=11.%20novembra%20krastmala%209%2C%20Riga) resolved in Chromium to 11. novembra krastmala 9, Centra rajons, Rīga, LV-1050. Only link destinations were checked. No order or call was made.

## Performance

The build reported 77.74 kB gzip JavaScript and 4.36 kB gzip CSS against budgets of 170 and 35 kB. No product image payload exists. Inline SVG and paper texture are included in the bundles. [Measured lab data](performance.json) contains Lighthouse 13.8.0 with headless Chrome 159 and simulated throttling. One local run per profile measured 133,732 transferred bytes.

| Mode | Performance | LCP | CLS | TBT |
|---|---:|---:|---:|---:|
| Mobile, 4× CPU slowdown | 100 | 753 ms | 0 | 3 ms |
| Desktop | 100 | 202 ms | 0 | 0 ms |

At 390px, Chromium's performance counters measured 36.8ms of task time during the reveal sample, 27.1ms while switching and 0.2ms during a one-second idle sample. No running animations remained. The implementation uses CSS transitions and finite timers without a frame loop. Field INP, production network conditions and performance with future photography are NOT VERIFIED.

## Next gate

Obtain written rights and owner approval for the real identity, venue photography, matching whole and cut product imagery, copy, pricing, hours and signed scope. Retest matching pose, scale, crop, shadows, actual ingredient accuracy, payloads and private access before any release decision.
