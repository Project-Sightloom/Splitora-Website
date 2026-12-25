# SPLITORA Website

A standalone static website for SPLITORA. This repository is separate from the Android application and from SIGHTLOOM.

## Design direction

Professional, editorial visual quality inspired by the quality bar of the official SIGHTLOOM site, with an independent SPLITORA identity: warm ivory, deep ink navy, sea-glass teal, restrained brass and coral; serif display headings, clear sans-serif body copy and monospaced data labels. No SIGHTLOOM assets or product claims are reused.

## Pages

- Home: /
- Privacy policy: /privacy/ (draft; requires operator and legal review)
- Terms: /terms/ (draft; requires legal review)
- Support: /support/ (contact channel not configured)
- Account deletion: /delete-account/ (remote deletion workflow not operational)
- Invitation landing: /invitations/ (cross-device invite acceptance not implemented)
- Digital Asset Links: /.well-known/assetlinks.json (must be populated for a dedicated domain and signing certificate)

## GitHub Pages preview

Repository: Project-Sightloom/Splitora-Website.
Development branch: feature/premium-website-foundation.
Expected project-site URL: https://project-sightloom.github.io/Splitora-Website/. A GitHub Actions workflow is included at `.github/workflows/pages.yml` and deploys commits from `feature/premium-website-foundation`. In repository Settings -> Pages, set Build and deployment Source to **GitHub Actions**. The repository owner must enable this once. The branch is not merged into main.

## App Links

Do not use the SIGHTLOOM website or domain for SPLITORA. Android checks the Digital Asset Links file at the root of each HTTPS host: https://YOUR-SPLITORA-DOMAIN/.well-known/assetlinks.json. It must be served directly over HTTPS with no redirects and contain package com.splitora.app plus the exact Play App Signing SHA-256 fingerprint. A project GitHub Pages path cannot host a different root-domain association without changing the existing root site; use a separate SPLITORA-owned domain before enabling verified App Links.

## Launch checklist

- Complete operator legal name, postal address, jurisdiction and monitored support/privacy email.
- Confirm real production data flows, processors, hosting regions and retention schedule.
- Obtain qualified legal review for India, UK and all launch markets.
- Implement and test account deletion/purge, including sync data, sessions, backups and lawful retention.
- Implement server-backed cross-device invitation acceptance.
- Choose a SPLITORA-owned domain and configure HTTPS/hosting.
- Obtain Play App Signing SHA-256 fingerprint and populate assetlinks.json.
- Add HTTPS App Link filters in Android manifest and verify on real devices.
- In repository Settings -> Pages, select GitHub Actions as the publishing source; then verify the Pages workflow and live URL.
- Test all routes, responsive layouts, accessibility and broken links.

## Technology and privacy

Static HTML, CSS and JavaScript; no build tool, analytics, cookies or paid runtime service. Google Fonts are loaded externally as progressive enhancement; system fallbacks are included. Self-host fonts if a fully self-contained site is required. Do not add credentials or personal data to this public repository.

No open-source licence is granted unless the repository owner adds one.
