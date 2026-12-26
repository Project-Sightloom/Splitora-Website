# SPLITORA Website

A standalone static website for SPLITORA. This repository is separate from the Android application and from SIGHTLOOM.

## Design direction

Professional, editorial visual quality inspired by the quality bar of the official SIGHTLOOM site, with an independent SPLITORA identity: warm ivory, deep ink navy, sea-glass teal, restrained brass and coral; serif display headings, clear sans-serif body copy and monospaced data labels. No SIGHTLOOM assets or product claims are reused.

## Pages

- Home presents SPLITORA app capabilities. Rewards are shown as an in-app feature preview clearly marked IN DEVELOPMENT, not as a live website wallet or active rewards programme. Automated earning qualification, active offers and backend rollout are not complete.

- Home: /
- Privacy policy: /privacy/ (draft; requires operator and legal review)
- Terms: /terms/ (draft; requires legal review)
- Support: /support/ (R.Navyrix@gmail.com)
- Account deletion: /delete-account/ (external magic-link verification and authenticated deletion request; requires Auth redirect allowlist)
- Invitation landing: /invitations/ (cross-device invite acceptance not implemented)
- Digital Asset Links: /.well-known/assetlinks.json (empty placeholder; verified App Links are not possible on this project Pages path without changing the separate SIGHTLOOM host root)

## GitHub Pages preview

Repository: Project-Sightloom/Splitora-Website.
Development branch: feature/app-feature-showcase (accurate app feature showcase); prior website foundation and legal hardening are already merged to main.
Expected project-site URL: https://project-sightloom.github.io/Splitora-Website/. A GitHub Actions workflow is included at `.github/workflows/pages.yml` and validates/deploys commits pushed to `main` or `feature/premium-website-foundation`. In repository Settings -> Pages, set Build and deployment Source to **GitHub Actions**. The repository owner must enable this once. The initial website foundation was merged to `main` through PR #1 on 25 December 2026. The follow-up legal, account-deletion, accessibility and CI fixes described in `NOTES.md` are later commits on this branch and need a follow-up PR before they reach `main`.

## Account deletion

The external deletion page sends an existing-account Supabase magic link, verifies the returned access token in memory only, then calls the authenticated request-account-deletion Edge Function. The page does not persist tokens in browser storage. Before testing, add this exact URL to Supabase Auth redirect allowlist: `https://project-sightloom.github.io/Splitora-Website/delete-account/`. The Edge Function is deployed with JWT verification enabled. Protected operator/admin accounts require ownership transfer and cannot use ordinary self-service deletion.

## App Links

Do not use the SIGHTLOOM website or domain for SPLITORA. Android checks the Digital Asset Links file at the root of each HTTPS host: https://YOUR-SPLITORA-DOMAIN/.well-known/assetlinks.json. It must be served directly over HTTPS with no redirects and contain package com.splitora.app plus the exact Play App Signing SHA-256 fingerprint. A project GitHub Pages path cannot host a different root-domain association without changing the existing root site; use a separate SPLITORA-owned domain before enabling verified App Links.

## Launch checklist

- Complete operator legal name, postal address, jurisdiction and monitored support/privacy email.
- Confirm real production data flows, processors, hosting regions and retention schedule.
- Obtain qualified legal review for India, UK and all launch markets.
- Test account deletion end-to-end using a non-admin test account; current owner/admin accounts are deliberately protected.
- Confirm Supabase Auth redirect allowlist and email delivery configuration.
- Design and implement server-authoritative cross-device invitations only after approving a membership role/record-attribution model; current Android invitations remain device-local.
- Choose a SPLITORA-owned domain and configure HTTPS/hosting.
- Obtain Play App Signing SHA-256 fingerprint and populate assetlinks.json.
- Add HTTPS App Link filters in Android manifest and verify on real devices.
- In repository Settings -> Pages, select GitHub Actions as the publishing source; then verify the Pages workflow and live URL.
- Test all routes, responsive layouts, accessibility and broken links.

## Legal launch checklist

See [LEGAL_LAUNCH_CHECKLIST.md](LEGAL_LAUNCH_CHECKLIST.md) for the full operator, data inventory, provider, transfer, retention, deletion, Google Play, App Links and invitation release gates. This is a working checklist, not legal advice.

## Technology and privacy

Static HTML, CSS and JavaScript; no build tool, analytics, tracking pixels, cookies or paid runtime service. System font stacks are used; the site makes no third-party font request. The deletion page makes direct HTTPS requests to Supabase Auth and the request-account-deletion Edge Function using the public publishable key. The publishable key is not a secret; no service-role key is present in the website. Do not add credentials or personal data to this public repository.

No open-source licence is granted unless the repository owner adds one.

Legal pages remain pre-release drafts until the operator's legal name, postal address, governing jurisdiction and qualified review are complete. Verified App Links require a host-root Digital Asset Links file; do not modify the SIGHTLOOM root site to satisfy SPLITORA.
