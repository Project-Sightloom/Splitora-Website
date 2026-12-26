# SPLITORA — legal and privacy launch checklist

**Status: OPEN — do not treat the website Privacy Policy or Terms as final legal documents.**
**Last reviewed:** 25 December 2026

This checklist records the facts and approvals required before SPLITORA is made publicly available. It is an engineering handoff, not legal advice.

## 1. Operator identity and contact
- [ ] Confirm the legal person/entity that operates SPLITORA.
- [ ] Add the full legal name exactly as it should appear in the Google Play listing and privacy notice.
- [ ] Add a valid postal/service address and country.
- [x] Add the support/privacy contact already supplied by the project owner: R.Navyrix@gmail.com.
- [ ] Confirm that this mailbox is actively monitored and has an owner, response process and recovery method.
- [ ] Confirm whether a privacy representative, Data Protection Officer, India grievance contact or UK/EU representative is required for the actual operating model and markets.
- [ ] Confirm the public-facing brand and legal operator match the Play Store developer account.

## 2. Data inventory and purpose
Re-check the final release build and live backend, not just the current source branch.
- [ ] Confirm every field collected by Android, Supabase Auth, database tables, Edge Functions, support, purchases and diagnostics.
- [ ] Confirm local-only Room data and receipt files remain local and are not included in sync payloads.
- [ ] Confirm the exact group data uploaded after explicit sync consent and who can see it.
- [ ] Confirm whether any account profile photos, contacts, device identifiers, IP logs, crash reports, advertising IDs or location data are collected.
- [ ] Confirm the Google Play billing and purchase-verification payloads retained by SPLITORA.
- [ ] Document purposes and lawful bases for each processing activity.
- [ ] Identify any children/minors processing and implement market-specific age/consent restrictions before launch.

## 3. Providers, processors and transfers
- [x] Supabase project currently reports EU West (eu-west-1).
- [ ] Verify Supabase DPA, subprocessors, actual support/log processing locations, backup region and retention terms.
- [ ] Verify Google OAuth and Google Play roles, subprocessors, data locations and transfer safeguards.
- [ ] Confirm GitHub Pages hosting and its standard request/security log processing.
- [ ] Document controller/processor or independent-controller roles for each provider and any shared group users.
- [ ] Confirm international transfer mechanisms for each target market (adequacy decisions, approved contractual clauses or other applicable safeguard).
- [ ] Re-check this list whenever ads, analytics, email providers, crash reporting or other SDKs are introduced.

## 4. Retention and deletion
- [x] External account-deletion page and backend deletion workflow are implemented in source.
- [x] Deletion audit table is private, RLS-forced and contains request metadata only, not user content or credentials.
- [x] Auth deletion trigger anonymizes the audit user reference.
- [x] A scheduled recovery job handles requests stuck pending for more than 30 minutes.
- [ ] Complete a successful end-to-end deletion using a disposable non-admin account.
- [ ] Confirm every user-owned table has an appropriate ON DELETE CASCADE, SET NULL, or documented legal-retention exception.
- [ ] Confirm deletion/notification requirements for any group data shared with other users.
- [ ] Confirm processor deletion APIs and downstream notification procedures.
- [ ] Set and disclose retention periods for backups, security logs, support tickets, purchase records and legal/audit records.
- [ ] Confirm how backup data is made inaccessible/put beyond use until normal expiry.
- [ ] Publish an operational request-handling procedure with an accountable owner, identity verification, status tracking, response and appeal path.

## 5. Jurisdictional review
- [ ] India: have qualified counsel review the DPDP Act 2023 and the phased commencement of the DPDP Rules 2025 against the launch date, user categories and actual data flows.
- [ ] United Kingdom: have qualified counsel review UK GDPR, Data Protection Act 2018 and applicable Data (Use and Access) Act 2025 changes; ensure the erasure-request workflow and response timing are operational.
- [ ] EU/EEA: determine whether GDPR applies and document lawful bases, transparency, data-subject rights, transfer safeguards and representative/DPO requirements where applicable.
- [ ] United States/other markets: assess state/country privacy, consumer, financial and children's privacy rules based on actual launch locations and product features.
- [ ] Confirm whether SPLITORA's expense/settlement features trigger any financial-services or consumer-protection obligations. SPLITORA must not claim to move money if it only calculates balances.

## 6. Google Play and Android
- [x] In-app Account screen contains an external account-deletion entry point on the development branch.
- [x] External deletion web resource exists in source.
- [ ] Publish the site at a stable, public, non-geo-fenced HTTPS URL.
- [ ] Test the full deletion request flow and associated server-data deletion.
- [ ] Enter the external deletion URL in the Play Console Data safety / account deletion field.
- [ ] Complete the Play Console Data safety disclosures against the production build and every SDK/provider.
- [ ] Ensure the Play Store listing's developer/operator identity is accurately reflected in the Privacy Policy.
- [ ] Add verified HTTPS App Links only after choosing a separate SPLITORA-controlled host, obtaining the Play App Signing SHA-256 fingerprint and publishing the host-root /.well-known/assetlinks.json.
- [ ] Verify App Links on supported Android versions and test the uninstalled-app fallback.

## 7. Terms and consumer disclosures
- [ ] Complete operator legal name, postal address, governing law and venue.
- [ ] Review consumer rights and any mandatory local terms for all target markets.
- [ ] Confirm subscription price, renewal, cancellation, trial, refund and entitlement wording against actual Play Billing configuration.
- [ ] Confirm support response expectations and dispute/complaint channel.
- [ ] Ensure terms accurately state that SPLITORA does not hold funds or execute transfers if that remains true.
- [ ] Review limitation-of-liability and warranty wording for enforceability in each target market.

## 8. Public invitations and shared groups
- [x] Current website explains that public/cross-device invitations are not live.
- [ ] Approve a server-authoritative membership model and role permissions.
- [ ] Implement secure random invite tokens, server-side token hashes, expiry, revocation, atomic redemption, rate limits and non-enumerating errors.
- [ ] Ensure all group sync reads/writes enforce membership and record-author attribution; invitation acceptance alone must not upload local ledgers.
- [ ] Test membership removal, ownership transfer, concurrent redemption and unauthorized record access.
- [ ] Do not enable public invite links until these controls are complete.

## 9. Website and operational release gates
- [x] Separate SPLITORA website repository and original SPLITORA brand assets.
- [x] Privacy, Terms, Support, Account Deletion and Invitation pages exist in source.
- [x] Website CI validates JavaScript syntax, HTML links/anchors, sitemap and assetlinks JSON.
- [ ] Enable GitHub Pages (or an approved alternative host) and verify the deployed HTTPS pages.
- [ ] Replace assetlinks.json placeholder with the exact package/signing fingerprint association after domain setup.
- [ ] Perform keyboard, screen-reader, mobile viewport and accessibility testing.
- [ ] Verify email delivery, deletion errors and support mailbox monitoring.
- [ ] Re-run all legal/privacy disclosures after the final app build and backend schema freeze.

## Official reference links
- Google Play account deletion requirements: https://support.google.com/googleplay/android-developer/answer/13327111
- Google Play User Data policy: https://support.google.com/googleplay/android-developer/answer/10144311
- Android Digital Asset Links / App Links: https://developer.android.com/training/app-links/configure-assetlinks
- Android App Links verification: https://developer.android.com/training/app-links/verify-applinks
- India DPDP Rules 2025 Gazette: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- UK ICO right to erasure guidance: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/
