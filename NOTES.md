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


## Continued work — GitHub Pages preparation

- [x] Added .github/workflows/pages.yml for a static GitHub Pages deployment from feature/premium-website-foundation on push or manual dispatch.
- [x] Workflow validates required public files and parses .well-known/assetlinks.json as a JSON array before packaging.
- [x] Workflow stages only intended public website files (not repository notes/README/workflow source) and explicitly includes .well-known/assetlinks.json in the Pages artifact.
- [x] Added a branded 404 page.
- [x] Added robots.txt and sitemap.xml for the agreed project Pages URL.
- [x] Updated README with the one-time GitHub Pages setting: Settings -> Pages -> Source -> GitHub Actions.
- [ ] GitHub Pages setting must still be enabled by a repository admin; connector does not expose repository Pages administration.
- [ ] Workflow deployment run and live URL remain UNVERIFIED until Pages is enabled.
- [ ] assetlinks.json remains []: syntactically valid placeholder only, not an Android App Links association.
- [ ] Privacy and Terms remain drafts pending legal operator identity, postal address, monitored contacts, jurisdiction and qualified legal review.
- [ ] Account deletion page remains informational only; remote deletion request and purge workflow are not operational.
- [ ] Invitation landing page remains informational only; cross-device invite redemption is not implemented.

### Tool and verification log

- Official GitHub Pages documentation reviewed for branch/Actions publishing and required workflow structure: PASS.
- GitHub Actions workflow added using official Pages artifact/deploy actions; no third-party build dependencies added.
- Static site build workflow has not yet run on GitHub; deployment is UNVERIFIED.
- No Android source, database schema, backend credentials, or SIGHTLOOM repository was changed.
- No merge into main was performed.


## GitHub Actions verification — 2026-12-25

- [x] Pages workflow build job completed successfully: required-file validation, JSON parsing, static-site staging and artifact upload all PASS.
- [ ] Deploy job failed with GitHub API 404: GitHub Pages is not enabled for this repository yet. Exact runner error instructs enabling Pages at repository Settings -> Pages.
- [ ] After enabling Pages, rerun the workflow from Actions or push a follow-up commit; confirm deploy job success and open the published URL.
- [x] Workflow failure root cause identified from deployment job logs; no code defect found in the build/artifact job.


## Priority 12 follow-up — account deletion and privacy — 2026-12-25

- [x] Replaced the generic privacy draft with a source-informed inventory of local ledger/receipt data, optional Supabase group sync, account/authentication, opt-in analytics, support reports, notifications, Google Play purchase metadata, and known providers.
- [x] Removed the external Google Fonts import. The website now uses local system font stacks and makes no font-provider request.
- [x] Added the previously supplied contact email R.Navyrix@gmail.com as the SPLITORA support/privacy contact, following the user's instruction to use the contact details already on record.
- [x] Rewrote Support and Terms pages to explain actual product behavior, including no money movement, local receipt OCR and optional group sync.
- [x] Replaced the informational deletion page with an external self-service flow: existing-account magic-link verification, explicit confirmation, and authenticated request to the deployed deletion Edge Function. No account is created by the flow.
- [x] Web deletion tokens are held in page memory only; the page does not write auth tokens to localStorage, sessionStorage, cookies or analytics. The URL fragment is cleared after callback parsing.
- [x] Android Account screen now includes a visible Request account deletion action that opens the external deletion page.
- [x] Added backend migration source 20261225213429_account_deletion_requests.sql and applied it to the linked SPLITORA Supabase project.
- [x] Deployed request-account-deletion Edge Function with JWT verification enabled.
- [x] Added SQL regression test source for RLS, grants, service-role-only completion, Auth deletion trigger, anonymization and operator-account protection.
- [ ] Supabase Auth redirect allowlist must include https://project-sightloom.github.io/Splitora-Website/delete-account/ before web magic-link sign-in can be tested end-to-end.
- [ ] GitHub Pages must be enabled by a repository admin (Settings -> Pages -> Source: GitHub Actions); previous deployment failed with GitHub API 404 because Pages is not enabled.
- [ ] No consumer/test account exists in the linked backend. The two current Auth accounts are protected owner/admin accounts and the deletion RPC intentionally refuses to delete them. A real consumer deletion test is therefore UNVERIFIED; do not delete either owner account to test.
- [ ] Legal operator's full legal name, postal address, home jurisdiction and dispute venue are not present in project records. Privacy and Terms remain pre-release drafts until these are supplied and reviewed by qualified counsel.
- [ ] Cross-device invitations remain blocked: Android invites are Room-local; the server sync RPCs authorize only the group owner; the draft role/attribution matrix is not approved. Do not publish a fake online invitation or loosen sync authorization without a complete server-authoritative membership design.
- [ ] Verified Android App Links remain blocked because this GitHub Pages project URL is a path on project-sightloom.github.io; Digital Asset Links must be served at the host root, which belongs to the separate SIGHTLOOM site. Do not modify SIGHTLOOM to make SPLITORA verification pass.

### Tool and test log

- Supabase project inspected: SPLITORA, EU West, Free plan, ACTIVE_HEALTHY; 27 earlier migrations were applied before this work; 2 current Auth users are protected owners; no consumer sync groups existed at inspection.
- Applied database migration name account_deletion_requests; Supabase generated migration version 20261225213429. The migration creates a private RLS-forced audit table, self-service begin RPC, service-role-only completion RPC and an Auth BEFORE DELETE completion trigger. No email/IP/token/receipt/OCR content is stored in the audit table.
- Edge Function request-account-deletion deployed successfully, status ACTIVE, version 1, verify_jwt=true. No secret key was committed to either repository.
- SQL security regression assertions executed against the hosted project. The final owner-account rejection assertion returned PASS; the full assertion result set still needs a consolidated test report. No account was deleted.
- Android Gradle build, unit/instrumentation tests, lint and device test NOT RUN, preserving the project's deferred final verification gate.
- Website browser test, email delivery, redirect allowlist, live deletion request, consumer account deletion, App Links device verification and legal review NOT RUN.
- No changes to SIGHTLOOM repository/domain, no merge into Android main, no public PR and no paid service introduced.


## Account deletion hardening — 2026-12-25

- [x] Account deletion page now requires a one-time Supabase magic-link callback of type magiclink before showing the confirmation control.
- [x] The page uses direct HTTPS Auth/Functions requests, keeps the access token in page memory only, clears the URL fragment, and sets no-referrer plus a restrictive Content-Security-Policy.
- [x] Removed Google Fonts network import; local system fonts are used.
- [x] In-app Account screen now links to the external deletion page.
- [x] Hosted SQL security regression checks: 14 passed, 0 failed, including private RLS, grants, operator account protection and automatic recovery schedule.
- [x] Hosted pg_cron job recovers deletion requests left pending for more than 30 minutes.
- [x] Edge Function request-account-deletion is deployed ACTIVE version 2 with verify_jwt=true.
- [ ] Add the exact deletion page URL to Supabase Auth redirect allowlist before magic-link testing.
- [ ] Test email delivery and the full flow with a disposable non-admin account; current two Auth users are protected owners and were not deleted.
- [ ] GitHub Pages publishing source still needs to be set to GitHub Actions by a repository admin. Build artifact can be produced, but deployment fails until Pages is enabled.
- [ ] Terms/privacy still need the operator's full legal name, postal address, home jurisdiction and qualified review. The known email contact is now included.
- [ ] Cross-device invitations remain device-local until a membership/record-authorship permission model is approved and all sync RPCs are upgraded together.
- [ ] Verified App Links cannot use this project-site path because assetlinks.json must be at the host root; SIGHTLOOM root remains untouched.


## Repository merge check and Pages workflow repair — 2026-12-25

- [x] User reported merging the website changes; inspected GitHub branch refs and compared `main` against `feature/premium-website-foundation` instead of assuming the merge completed.
- [x] Current branch comparison: feature branch is 16 commits ahead and 1 commit behind `main`; `main` still has the older informational-only account deletion page and external Google Fonts import. The full implementation has NOT reached `main` as of this check.
- [x] Fixed a real CI bug: the local-link checker treated project-site root paths `/Splitora-Website/...` as host-root paths in the runner. It now maps the project-site prefix to repository files.
- [x] Updated Pages workflow to run on both `main` and `feature/premium-website-foundation` pushes plus manual dispatch.
- [x] GitHub Actions build job for commit d543c22bdcbcc8aea8c961edbb5fb361206cecc9: PASS (required files, JavaScript syntax, local HTML links/anchors, sitemap XML, assetlinks JSON, site artifact build and upload).
- [ ] GitHub Actions deploy job remains FAILED because GitHub Pages is not enabled/configured for this repository; deployment must be re-run after a repository admin sets Settings -> Pages -> Source to GitHub Actions.
- [ ] Feature branch is not merged into main; do not overwrite main or claim the site is live.
- [ ] Website deployment and external deletion flow remain unverified until Pages and Supabase Auth redirect configuration are set.


## Post-merge follow-up PR — 2026-12-25

- [x] Confirmed the initial website foundation PR #1 was merged into main at 21:34 UTC on 25 December 2026.
- [x] Confirmed later account-deletion/privacy/accessibility changes were committed after that merge and had not yet reached main. Opened follow-up PR #2: https://github.com/Project-Sightloom/Splitora-Website/pull/2. PR is OPEN and intentionally NOT merged.
- [x] Fixed project-site-root URL handling in CI link checker; workflow now triggers on pushes to main and feature/premium-website-foundation.
- [x] Added explicit accessible labels to all six mobile navigation controls; navigation JavaScript now updates aria-label/aria-expanded, closes after link activation and returns focus on Escape.
- [x] Latest full build validation run (commit a3f3ed444c7f4ee50aeb9765f308abd1d0620767): build job PASS, including HTML/local-link/anchor checks, JS syntax, sitemap parsing, assetlinks JSON parsing, artifact assembly/upload. Deploy job remains blocked because GitHub Pages is not enabled.
- [x] Added README clarification that PR #1 is merged and follow-up changes remain in PR #2.
- [ ] Merge PR #2 only after reviewing its diff; no automatic merge was performed.
- [ ] Enable GitHub Pages in repository Settings -> Pages -> Source -> GitHub Actions. Current GitHub Actions build artifact exists, but the live site is not deployed.


### Latest check — 2026-12-25

- [x] Follow-up PR #2 is open against main: https://github.com/Project-Sightloom/Splitora-Website/pull/2. No merge was performed.
- [x] Latest Pages workflow for commit c7299d7b661ae1c710e896176d4c8a66d2e6f0f8: build job PASS; deploy job FAILED because Pages is still disabled. This is a repository setting blocker, not a build or link-check failure.
- [x] Account-deletion hosted SQL security suite updated and re-run on the linked backend: 15 passed, 0 failed after the operator/audit foreign-key guard migration.
- [x] The in-app deletion entry point exists only on Android branch feature/priority12-account-deletion; it is not in Android main and has not been built or device-tested.
- [ ] Android account-deletion branch is 15 commits ahead and 5 commits behind feature/supabase-android-client; it needs a safe sync/review before integration. Do not merge to Android main.


### Privacy and deletion-page legal hardening — 2026-12-25

- [x] Added an explicit UK/EEA lawful-basis review section. It lists only proposed starting points and clearly requires operator/privacy-adviser approval before launch; no final legal basis is asserted.
- [x] Added international-transfer review requirement: verify actual Supabase/Google processing locations, processor roles, DPAs and transfer safeguards. EU West database region is not presented as proof that every provider operation stays in-region.
- [x] Added deletion-request handling expectations: proportionate identity checks, one-month UK response target subject to lawful extensions/exemptions, processor/recipient notification review and documented backup retention/put-beyond-use schedule.
- [x] Added a support fallback for users who cannot access their account email; explicitly warns users not to email credentials, magic links, tokens or identity documents unsolicited.
- [ ] Legal pages remain pre-release drafts until the operator's full legal name, postal address, jurisdiction, processor/transfer details, retention schedule and qualified legal review are completed.


### Comprehensive legal launch checklist — 2026-12-25

- [x] Added LEGAL_LAUNCH_CHECKLIST.md covering operator identity, data inventory, purposes/lawful bases, providers/transfers, retention, deletion, India/UK/EU/US market review, Google Play, App Links, terms and public invitations.
- [x] Linked the checklist from README.
- [ ] All open legal and operational checklist items remain release blockers; no claim of full privacy-law compliance is made.


## Website publication — 2026-12-26

- [x] User explicitly approved publishing the SPLITORA website; merged website PR #2 into website repository main using squash merge.
- [x] Merge commit: 0479a8ef092899ebc8def3d1803414fda7d4c379.
- [x] Website changes are now in main. This did not modify the SIGHTLOOM website repository or Android repository/main.
- [x] Latest pre-merge Pages workflow: static build job PASS; deploy job FAILED because GitHub Pages is not enabled/configured for this repository (GitHub deployment API 404).
- [ ] Post-merge workflow run 51892508663 on main was queued at last check; deployment is NOT YET VERIFIED.
- [ ] Repository admin must enable Settings -> Pages -> Build and deployment -> Source: GitHub Actions, then rerun workflow if needed.
- [ ] Verify public HTTPS pages, account-deletion magic-link redirect and email flow after hosting is live.
- [ ] Privacy/Terms are published as drafts with the known support email only; operator/jurisdiction/legal review remains outstanding. No personal home address was added.
- [ ] Account deletion, cross-device invitations and Android App Links remain operational launch gates as described above.

### Publication tool and test log

- GitHub PR read: PASS; PR #2 open, mergeable, head SHA 0ccf91839608933157848af6e46f372c95b1d1a6.
- GitHub merge PR #2: PASS; squash merge completed with expected head SHA.
- GitHub Actions pre-merge latest run: build PASS; deploy FAIL due to Pages configuration, not a static-site build failure.
- GitHub Actions main run: queued at verification time; outcome UNVERIFIED.
- Live website URL and legal completeness: UNVERIFIED.
- Cost: ₹0; no paid hosting/domain/service introduced.


## Animated homepage enhancement — 2026-12-26

- [x] Added interactive feature filter tabs: All features, Splitting, Receipts and Everyday.
- [x] Added accessible tab semantics, selected state, focus management and arrow/Home/End keyboard navigation.
- [x] Added subtle entrance reveals, hero receipt/chip movement and feature-card hover/tap-friendly feedback.
- [x] Added reduced-motion handling; animations are disabled when the device requests reduced motion.
- [x] Kept the work isolated on `feature/animated-homepage`; no direct change to website main, Android or SIGHTLOOM.
- [ ] Run JavaScript syntax, HTML structure/link, CSS balance and GitHub Actions checks before opening the review PR.
- [ ] Verify visual behavior on real mobile browsers; not yet performed.
- Tool choices: native CSS transitions/animations, IntersectionObserver and vanilla JavaScript only; no dependency, analytics or paid service added.
- Cost: ₹0.


## Animated homepage merged — 2026-12-26

- [x] User explicitly approved merging and publishing the animated homepage.
- [x] Merged PR #3 into website main using squash merge.
- [x] Merge commit: abc3460bc52294a80b34bce2a45bca46306ebbb7.
- [x] Interactive feature tabs, accessible keyboard controls, animated reveals and card/hero interactions are now in main.
- [x] Reduced-motion preferences are respected; implementation uses native CSS and vanilla JavaScript without new dependencies or trackers.
- [x] PR branch build job passed; its deploy job failed while running from the feature branch. Deployment must be verified from main after merge.
- [ ] Main-branch post-merge Pages deployment run not yet visible at first check; live update remains UNVERIFIED until main deploy succeeds and public page is checked.
- [ ] Real-device visual/accessibility testing remains outstanding.
- Tool choices: GitHub PR merge, GitHub Actions workflow, native browser APIs; no paid services.
- Cost: ₹0.


## Rounded animated homepage cards — 2026-12-26

- [x] Updated homepage feature cards with generous rounded corners (28–32px desktop, 25px mobile).
- [x] Added layered gradient highlights, soft depth/shadows, subtle floating accent and smoother hover/focus movement.
- [x] Added entrance animation and internal content movement; retained filter-tab behavior.
- [x] Added touch/mobile sizing and reduced-motion overrides.
- [x] Isolated on `feature/rounded-animated-cards`; website main only after reviewed PR merge. Android and SIGHTLOOM untouched.
- [ ] GitHub Actions build/deploy verification and live URL check pending.
- [ ] Real-device visual testing remains UNVERIFIED.
- Tools: GitHub branch/PR, existing CSS only; no dependency, tracking or paid service.
- Cost: ₹0.


## Rounded animated cards published to main — 2026-12-26

- [x] User explicitly requested rounded animated cards and publication.
- [x] PR #4 merged to website main (squash); merge commit 101265701c1cf7c7fd0772493c224e4430488ffd.
- [x] Rounded 28–32px desktop / 25px mobile feature cards, layered gradient highlights, soft shadows, animated accent, hover/focus lift and content movement.
- [x] Reduced-motion support retained.
- [x] Static validation steps in PR #4 workflow passed: required files, JS syntax, HTML/local links/anchors, sitemap/metadata, site assembly. Artifact upload was still running at merge time.
- [ ] Main-branch GitHub Pages deployment and live browser rendering must be confirmed after merge.
- [ ] Real mobile device visual test remains UNVERIFIED.
- Scope: website only; no Android or SIGHTLOOM changes.
- Cost: ₹0.


## Hero receipt card polish — 2026-12-26

- [x] Read existing homepage hero markup and CSS before editing; retained the existing receipt content and layout.
- [x] Applied rounded 23–30px receipt corners, layered soft shadows, subtle glossy gradient and refined borders.
- [x] Added gentle floating receipt and settlement-chip motion, with hover lift and restrained row feedback.
- [x] Improved mobile card sizing, spacing and chip placement for narrow screens.
- [x] Added reduced-motion overrides; no JS, external libraries, tracking or network requests added.
- [ ] GitHub Actions build/deploy and live rendering checks pending.
- [ ] Real-device visual check remains UNVERIFIED.
- Scope: SPLITORA website homepage only; Android and SIGHTLOOM untouched.
- Tool choices: existing CSS + GitHub branch/PR workflow.
- Cost: ₹0.


## Hero receipt card merged — 2026-12-26

- [x] User approved polishing the main hero receipt card.
- [x] PR #5 merged into website main (squash); merge commit 247c3f8a01341633ba78da5292fb1a979d9d517b.
- [x] Main receipt now has rounded corners, layered shadows, subtle glossy gradient and floating animation.
- [x] Settlement chip rounded and animated; receipt rows have restrained hover feedback.
- [x] Mobile sizing and narrow-screen spacing adjusted; reduced-motion override included.
- [x] PR build validation passed: required files, JS syntax, HTML/local links/anchors, sitemap, metadata and artifact assembly/upload all PASS.
- [ ] Feature-branch deploy job failed; verify the post-merge main deployment separately.
- [ ] Real-device browser rendering remains UNVERIFIED.
- Scope: website only; no Android or SIGHTLOOM changes. Cost ₹0.


## Follow-up: force fresh hero card stylesheet — 2026-12-26

- [x] Rechecked deployed main workflow 51896850979: both build and deploy jobs succeeded.
- [x] Found the public homepage HTML still referenced the unversioned stylesheet URL, so browsers could retain an older cached CSS file.
- [x] Added a versioned CSS query string to the homepage stylesheet link to force cache refresh.
- [x] Added a final, higher-priority hero-only rounded-corner override (32px desktop, 28px mobile, 25px narrow mobile) and clipped the card to the same radius.
- [ ] New main workflow and live browser refresh still pending; do not call finished until both pass and user confirms visual result.
- User reported visible receipt still square; this is treated as unresolved until verified in their browser.


## Coin rewards section — 2026-12-26

- [x] Read the current website homepage, shared stylesheet and engineering notes before editing.
- [x] Added a dedicated public-facing Rewards section to the SPLITORA homepage; no admin console, admin controls or admin terminology added.
- [x] Added four user-facing earning examples: starter reward, eligible completed bills/confirmed payments, profile milestones and optional rewarded ads.
- [x] Added coin-wallet illustration and subscription-time redemption explanation.
- [x] Added clear disclosure: coins are non-cash in-app points; earning/redemption depend on active rules and availability. Did not advertise referral or group-settlement rewards as live.
- [x] Added responsive rounded reward cards, subtle motion and reduced-motion support; no JS, external libraries, tracking or paid service added.
- [x] Created isolated branch `feature/website-rewards-coins` from website main. Android and SIGHTLOOM repositories untouched.
- [ ] Run static HTML/CSS/link/accessibility checks and GitHub Actions workflow.
- [ ] Review preview on phone and desktop; confirm deployed result before merge/publish.
- Tools: GitHub repository read/write; existing HTML/CSS only.
- Cost: ₹0.


## App feature showcase correction — 2026-12-26

- [x] Re-read SPLITORA Android README, PRODUCT_REQUIREMENTS and NOTES before revising public feature claims.
- [x] Reframed website Rewards content as an app feature preview, not a working website wallet or live rewards programme.
- [x] Clearly marked Rewards as IN DEVELOPMENT; wallet UI/source exists, but automated reward qualification, seeded offers, referral attribution and hosted backend deployment/testing remain incomplete.
- [x] Removed unsupported claims about welcome rewards, completed-bill rewards, profile milestones and rewarded-ad earning being available now.
- [x] Explained the intended in-app wallet, earning-rule transparency, coin-to-subscription redemption and wallet history without claiming activation.
- [x] Added explicit status labels for wallet UI, qualification, offers and backend rollout; preserved animated coin artwork and responsive rounded cards.
- [ ] Run repository Pages workflow validation and deployment after merge.
- [ ] Verify live HTML and CSS delivery at the public Pages URL; user visual confirmation remains required.
- Scope: SPLITORA website only. Android and SIGHTLOOM source are read-only references and unchanged.
- Tool choices: GitHub source inspection and branch-based HTML/CSS edits; no new dependencies or external services.
- Tests: source changes pending CI; no browser/device test claimed.
- Cost: ₹0.


## Public rewards presentation polish — 2026-12-26

- [x] Removed internal roadmap/status language from the public Rewards section, including development, qualification, offer and backend rollout labels.
- [x] Rewrote Rewards as a premium product-feature showcase: wallet, earning opportunities, subscription-related redemption and transparent reward history.
- [x] Removed engineering caveats and internal implementation details from public-facing copy.
- [x] Preserved the existing animated coin/wallet artwork, rounded cards, responsive layout and reduced-motion support.
- [x] Updated the stylesheet cache-busting version so browsers request the refreshed design.
- [ ] Run static HTML/CSS checks and GitHub Pages validation after push.
- [ ] Confirm the published page renders correctly on desktop and mobile.
- Scope: SPLITORA website only; Android and SIGHTLOOM untouched.
- Tools: GitHub repository source inspection and branch commits; existing HTML/CSS only.
- Cost: ₹0.


## 26 December 2026 — Search engine discoverability (SPLITORA website)

- [x] Reviewed the existing GitHub Pages site, robots.txt, sitemap.xml and public information pages before editing.
- [x] Preserved the existing robots.txt crawl permission and SPLITORA sitemap location.
- [x] Added canonical URLs to the homepage, privacy, terms, support and account-deletion pages.
- [x] Added Open Graph and Twitter sharing metadata plus SoftwareApplication structured data to the homepage.
- [x] Refreshed sitemap last-modified dates and excluded the invitation landing page because it explicitly carries noindex and contains private invitation handling.
- [x] Did not touch the separate SIGHTLOOM website repository or its app-ads.txt.
- [ ] Google Search Console ownership verification and sitemap submission require the owner's account access; not completed here.
- [ ] Bing Webmaster Tools site verification and sitemap submission require the owner's account access; not completed here.
- [ ] Search indexing and ranking are not guaranteed and remain UNVERIFIED. Public page fetch through the web viewer was unavailable during this task.
- Tools: GitHub repository file inspection/update; official Google Search Central and Bing Webmaster guidance reviewed.
- Cost: ₹0.
- Next: verify the exact GitHub Pages URLs load, add/verify the SPLITORA URL-prefix property in Google Search Console and Bing Webmaster Tools, then submit `sitemap.xml`.


## 27 December 2026 — Advertising privacy disclosure correction

- [x] Corrected the public privacy policy's outdated statement that the Android app had no third-party advertising SDK.
- [x] Disclosed Google Mobile Ads SDK 25.6.0 and Google UMP SDK 4.0.0 in the advertising section and processor list.
- [x] Added a plain-language explanation of potential advertising/device data, consent choices, variability by configuration and the need to verify live personalisation and country-specific consent settings.
- [x] Updated policy last-updated date to 27 December 2026.
- [ ] Verify the exact production UMP consent flow, ad personalisation mode, mediation/partner inventory (if any), Google Play Data safety answers and country-specific legal disclosures against the final release build. These cannot be inferred solely from dependency declarations.
- [ ] Run website HTML/link checks and verify GitHub Pages deployment/live privacy page after commit.
- Tool choice: existing HTML and GitHub file update; no new tracker, dependency or paid service.
- Tests: source-level replacement checks only; browser, CI and live deployment checks NOT RUN.
- Cost: ₹0.

## 2026-12-30 · Android 2.1.1 (12)
- [x] Added release label and update date to privacy and terms. Retained original inspection dates and legal content.
- [ ] Feature branch only. Public site deployment not requested.
