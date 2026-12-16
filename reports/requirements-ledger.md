# Acceptance ledger · 16 December 2026

Scope is a private, local, illustrative demo. Launch approvals are separate.

| Requirement | Status | Implementation | Verification and evidence | Remaining constraint |
|---|---|---|---|---|
| A · Brand identity | PASS | Icons.jsx, Header.jsx, site.css | [Reference audit](visual-audit.md) and [poster](screenshots/1440-lv.jpg) | Official marks and brand guide unavailable |
| B · Venue images | PASS | Venue.jsx, sections.css | Three labeled generated scenes, [entrance](screenshots/390-ru-view1.jpg) | Artistic interpretation only |
| C · Food images | PASS | assets.js and public/images | [Manifest](asset-manifest.csv), seven illustrations and [menu](screenshots/1440-lv-page.jpg) | No documentary photography |
| D · Signature 2.5D interaction | PASS | BiteStage.jsx, machine.js, useBiteMotion.js, stage.css | [Interactive test log](playwright.log), [inside](screenshots/1440-lv-detail.jpg) | Inspection of one cut stack per item, no separated pair |
| E · Additional interaction | PASS | MenuSection.jsx, Venue.jsx | Category counts, jump to stage, [view switch](screenshots/1440-lv-view2.jpg), zoom assertions | Three viewpoints only |
| F · Localization | PASS | copy.js, ru.js, snapshot.js, main.jsx | [Parity tests](unit.log) and [RU page](screenshots/390-ru-page.jpg) | Wolt redirects Russian to English |
| G · Graphic system | PASS | Icons.jsx, CSS, local fonts | [Scorecard](visual-audit.md), [glyph checks](detail-checks.json) | Proposed colors and lettering |
| H · Complete local site | PASS | main.jsx, components | [Full site](screenshots/1440-lv-page.jpg), [production build](build.log) | No owner review |
| I · Responsive behavior | PASS | Three CSS files | [Geometry matrix](bounds.json), [smallest phone](screenshots/320-lv.jpg) | Emulation |
| J · Browser verification | PASS | tests | [Chromium and WebKit](playwright.log) | Physical Safari untested |
| K · Private demo integrity | PASS | index.html, vite.config.js, Venue.jsx | Robots header and metadata assertions, [footer](screenshots/390-lv-page.jpg) | Loopback only, use access control if hosted |
| L · Evidence | PASS | reports/ | [QA](qa-results.md), [audit](visual-audit.md), [status](implementation-status.md) | No external assessment |
| Earlier pack requirement for genuine matched photography | PARTIAL | Generated cross-section plus lens | [Same image at two scales](screenshots/1440-lv-detail.jpg) | Obtain rights-cleared original photo pair before claiming an actual cut |
| Measured field performance and INP | NOT VERIFIED | Vite build | [Local simulation](performance.json) | No real-user sample |
| WCAG 2.2 AA certification | NOT VERIFIED | Keyboard controls, axe scans, contrast, zoom | [Checks](qa-results.md) | Full manual accessibility assessment outstanding |
| Owner approval or production release | NOT VERIFIED | No deployment | [Private demo notes](../README.md) | Restaurant approval, rights, hours, prices and editorial review |
