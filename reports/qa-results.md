# Private demo QA · 16 December 2026

**Ready for a private concept walkthrough.** The site is served from [the local production preview](http://127.0.0.1:4197/). Only the operator's machine can open this loopback address. No deployment, order or outreach took place.

## Screen review

| View | Evidence |
|---|---|
| Before and after | [Desktop before](screenshots/before1440.jpg) · [after](screenshots/1440-lv.jpg) · [phone before](screenshots/before390.jpg) · [after](screenshots/390-lv.jpg) |
| English and Russian | [1920 EN](screenshots/1920-en.jpg) · [390 RU](screenshots/390-ru.jpg) · [RU entire site](screenshots/390-ru-page.jpg) |
| Touch layouts | [320](screenshots/320-lv.jpg) · [390](screenshots/390-lv.jpg) · [768](screenshots/768-en.jpg) · [tablet reveal](screenshots/768-en-beef.jpg) |
| Motion | [Opening](screenshots/chromium/1440x900-opening.png) · [inspection](screenshots/1440-lv-detail.jpg) · [interrupted switch](screenshots/chromium/1440x900-interrupted.png) · [settled product](screenshots/chromium/1440x900-new-whole.png) |
| Menu | [Discovery](screenshots/1440-lv-menu.jpg) · [all 16 rows](screenshots/1440-lv-page.jpg) · [filtered](screenshots/chromium/390x844-menu-drinks.png) |
| Space and visit | [Bar](screenshots/1440-lv-space.jpg) · [entrance](screenshots/1440-lv-view1.jpg) · [materials](screenshots/1440-lv-view2.jpg) · [visit](screenshots/1440-lv-visit.jpg) |
| Zoom | [200% Chrome](screenshots/chromium/browser-zoom-200.png) · [Russian glyphs](screenshots/chromium/ru-glyphs.png) · [Latvian glyphs](screenshots/chromium/lv-glyphs.png) |

See [audit and creative scorecard](visual-audit.md), [acceptance ledger](requirements-ledger.md) and [asset register](asset-manifest.csv). JPEG views come from the production preview with reduced motion. The Chromium and WebKit PNG folders include motion tests, interrupted states, keyboard focus, locale changes, asset failure and menu captures. Some animation frames were paused at a specified point to make inspection repeatable.

## Reproduction and outcomes

Run the scripts from the root as described in [README](../README.md).

| Command | Result |
|---|---|
| python3 tools/validate_pack.py inside the pack | PASS for source structure, IDs and CSV parity |
| npm run build | PASS · [Vite log](build.log) |
| npm run lint | PASS · [ESLint](lint.log) |
| npm test | PASS · [6 tests](unit.log), including menu validation, language keys, transition cancellation and wrapping |
| npx playwright test | PASS · [44 cases](playwright.log), Chromium and WebKit, including 20 rapid inputs, pointer and keyboard magnification, reversal, swipe, touch, menu filters, active section, zoom, locale persistence and broken-image recovery |
| npm run qa:bounds | PASS · [60 browser, locale and viewport combinations](bounds.json), seven sandwiches in both states per combination |
| npm run qa:review | PASS · [Presentation views](screenshots/) with all product thumbnails decoded |
| npm run qa:details | PASS · [Three mount and cleanup cycles per engine, 200% zoom, Latvian and Cyrillic font checks](detail-checks.json) |
| npm run qa:lab | PASS for local measurement · [Lighthouse simulation and browser timing](performance.json) |

Viewport widths were 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 CSS pixels. Playwright's browser engines and touch emulation do not establish physical-device compatibility. Tests check request failures, HTTP errors, external loads, console errors and unhandled exceptions. One Russian persistence test initially navigated away before the local fonts finished loading. The test now verifies Russian text and waits for font readiness before navigating. Request checks remain enabled.

Axe reported zero violations for default, inside and mobile drawer in [Chromium](chromium-audit.json) and [WebKit](webkit-audit.json). It flagged color contrast and accessible-name matching for manual review. Calculated purple/yellow contrast is 7.41:1 and purple/paper is 9.52:1. Screen reader testing and a full WCAG compliance audit remain outstanding.

## Performance

| Lighthouse 13.8 simulation | Score | LCP | CLS | Total blocking |
|---|---:|---:|---:|---:|
| Mobile | 99 | 2.25 s | 0.0016 | 0 ms |
| Desktop | 100 | 0.46 s | 0.00086 | 0 ms |

The [first mobile run](performance-before-preload.json) measured 3.61 s LCP. The 768 px cheese image dropped from 169 KB WebP to about 71 KB AVIF and the browser now discovers its responsive preload in HTML. The idle sample had zero running animations. No real-user INP, network SLA or production Core Web Vitals result is available.

## External checks

The [Latvian](https://wolt.com/lv/lva/riga/restaurant/bite-me-artilerijas) and [English listing](https://wolt.com/en/lva/riga/restaurant/bite-me-artilerijas) returned HTTP 200. The Russian path redirected to English. The demo uses that English destination for RU. Wolt identifies the riverside address, phone, prices and delivery schedule. Monday delivery is marked closed. The menu prices keep the pack snapshot date of 15 December 2026. Dine-in hours and prices are unconfirmed. Phone, map and Instagram hrefs were checked without placing calls, starting directions or signing into a social account. The Instagram handle is also associated with the same address in a [local directory](https://stillopen.now/riga/bite-me-n14002333284). Venue research is based on [OAD’s portfolio](https://oad.archi/work/bite-me). No official logo or third-party photo was reused.
