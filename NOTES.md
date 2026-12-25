# SPLITORA Website — Engineering Notes

## Current status — 2026-12-25

- [x] Confirmed connected public repository `Project-Sightloom/Splitora-Website`.
- [x] Created isolated branch `feature/premium-website-foundation` from main. Main remains untouched.
- [x] Inspected official SIGHTLOOM website source to understand its quality bar.
- [x] Added SPLITORA-specific premium landing page and original SVG brand mark.
- [x] Added responsive shared CSS and accessible mobile navigation.
- [x] Added privacy, terms, support, account deletion and invitation pages.
- [x] Added repository README with hosting and release requirements.
- [ ] Complete legal operator identity and contact details; legal review required.
- [ ] Confirm production data flows, processors, hosting regions and retention schedule.
- [ ] Implement and test server-side account deletion/purge and backup expiry.
- [ ] Configure monitored support/privacy contact.
- [ ] Implement cross-device invitation acceptance and membership lifecycle.
- [ ] Select a dedicated SPLITORA domain and configure HTTPS hosting.
- [ ] Obtain Play App Signing SHA-256 fingerprint; publish a correct assetlinks.json.
- [ ] Add HTTPS App Link intent filters in Android manifest and verify on device.
- [ ] Enable GitHub Pages and test all pages, mobile layout, keyboard access, metadata and links.
- [ ] Complete legal and Google Play compliance review.

## Design decisions

- Quality target is the professional finish of SIGHTLOOM's official website, not a visual copy.
- SPLITORA identity uses deep ink navy, warm ivory, sea-glass teal, restrained brass/coral.
- Editorial serif display headings, clean sans-serif body, monospaced labels and generous spacing.
- Original receipt/ledger illustration; no copied SIGHTLOOM assets or claims.
- Responsive mobile navigation, semantic HTML, skip link, focus states and reduced-motion support.
- No analytics, cookies, tracking pixels, form processor or paid runtime service added.
- Google Fonts is an optional external request; local system fallbacks are present.

## Legal and product accuracy

- Privacy and Terms are drafts with explicit legal identity/contact placeholders; they are not final legal advice.
- Privacy page reflects inspected source/backend notes: local-first ledger, optional group sync, receipts/OCR excluded from current sync DTOs, sync-consent revocation does not delete uploaded data.
- Account deletion page is transparent: session suspension exists in source, but complete remote account/data purge was not confirmed.
- Support page does not invent a contact address.
- Invitation page does not claim public cross-device invitations are operational.
- Android App Links cannot be verified until a separate SPLITORA domain and Play signing fingerprint are available.

## Tool choices and test outcomes

- GitHub connected repository search: PASS; repository public and writable.
- SIGHTLOOM reference website source fetch: PASS; reviewed `Project-Sightloom/project-sightloom.github.io` index.html.
- GitHub branch creation: PASS; feature branch created from main.
- GitHub source commits: PASS; landing page, CSS, JS, brand mark and five secondary pages committed to feature branch.
- HTML/browser visual tests, link checker, accessibility audit and live deployment: NOT RUN.
- No build system needed for static HTML/CSS/JS. No Android build/lint/APK run.

## Risks and blockers

- Repository is public; never commit credentials or private personal details.
- Legal pages are not publication-ready; placeholders must be replaced and counsel review completed.
- Account deletion, cross-device invitations and App Links remain incomplete.
- GitHub Pages setting has not been enabled or verified.
- Do not reuse or modify the SIGHTLOOM website/domain for SPLITORA.
- No PR opened; no merge or main-branch modification performed.

## Next steps

1. Confirm operator identity, legal contacts and actual production processors/retention.
2. Complete backend deletion and cross-device invitation workflows.
3. Configure separate domain, HTTPS and GitHub Pages.
4. Add real signing fingerprint and Android HTTPS intent filters.
5. Run browser, mobile, accessibility and App Links acceptance tests.
6. Open a PR to main only after review; do not merge without explicit approval.

## Follow-up verification — 2026-12-25

- Re-fetched all six HTML pages, shared CSS/JS and SVG mark from the feature branch: PASS.
- Static local-link and in-page anchor scan across all six HTML pages: PASS (no unresolved local links or anchors).
- CSS brace-balance check: PASS (0 imbalance).
- Mobile navigation selector correction: PASS by source inspection; mobile menu now targets header navigation so footer links are not hidden by the mobile menu rule.
- README corrected to include deployment, App Links and launch gates.
- assetlinks.json is valid JSON but currently an empty array; this deliberately does not verify any app association.
- Browser rendering, Lighthouse, screen-reader, live HTTPS, GitHub Pages, real device App Links and legal review: NOT RUN.
