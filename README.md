# BITE ME Riga · TAKE A BITE

Private, independent design proposal by Ravan Aghazada. BITE ME has not commissioned or approved this work. The interactive demo is ready for local review. Photography and approval are outstanding. Do not publish.

## Walkthrough

1. Open [Latvian](http://127.0.0.1:4197/?lang=lv), [English](http://127.0.0.1:4197/?lang=en) or [Russian](http://127.0.0.1:4197/?lang=ru) on the local preview. The phone language switch is in the drawer and footer.
2. Open **Kas iekšā?**, then move over the filling or drag the lens. With a keyboard, use Shift+Tab from the open button to reach the lens, then arrow keys. Close the reveal with the same button.
3. Switch sandwiches using arrows, a horizontal swipe on the closed product, or the left and right keys on a stage button. Filter the 16 items and select a sandwich to return to the stage.
4. Switch between the bar, entrance and details, then enlarge a view. The Visit section separates Wolt hours from unverified dine-in hours. The order and price links leave for Wolt. Russian links open the English listing.

All seven sandwiches and three interior views are illustrative AI concepts. A magnifier inspects the same cut surface. No official marks, third-party photography or live availability are included. Font licenses are in public/.

## Local development

Run from the directory containing this README. Tested with Node 22.23.2 and npm 10.9.8.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open [the demo](http://127.0.0.1:5197/), [isolated stage](http://127.0.0.1:5197/prototype), or [decode failure test](http://127.0.0.1:5197/prototype?asset=error). Port 5197 avoids a conflict with an existing local app. Vite serves the prototype route through its HTML fallback.

Edit the pack data at its source. The validation script extracts the display fields into an ignored snapshot before development, unit tests and build. Restart Vite after changing the pack. The menu is a 15 December 2026 delivery snapshot. Prices at the restaurant, venue hours, availability, full recipes and allergens still need confirmation.

For the production preview, run npm run build followed by npm run preview -- --port 4197 in a separate terminal. Run npm run lint, npm test and npx playwright test. Against the preview, npm run qa:review writes the presentation screenshots, npm run qa:bounds tests layout geometry, npm run qa:details checks zoom, glyphs and cleanup, and npm run qa:lab runs Lighthouse. The browser scripts require installed Playwright Chromium and WebKit. Lighthouse needs Chrome.

See [QA results and reproduction](reports/qa-results.md) and the [implementation ledger](BITE_ME_Development_Pack/development/implementation-status.md).

## Access restrictions

This session uses loopback only. Keep the demo on this computer for the walkthrough. Search exclusions do not protect access. No external hosting or credentials have been created.

If a private remote review is authorized later, place only the built dist directory behind host-level authentication over HTTPS. Restrict access to named reviewers. Protect assets, deep links, alternate hostnames and preview URLs as well as the root. Apply the noindex, nofollow and noarchive X-Robots-Tag on every response and route /prototype to index.html after authentication. Keep the pack, source, reports and Vite servers off the remote host. In a signed-out browser check that HTML and direct asset requests require authentication. Verify signed-in access and remove it after review.

Public launch requires a signed scope, owner permission, approved identity and photography rights, confirmed menu, venue hours and localized copy. A matching whole and cut sandwich pair must be captured and tested before any photographic reveal claim. Ordering remains through Wolt. No checkout or CMS is included.
