# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] | 2026-05-01

Initial release. Banner-agnostic Consent Mode v2 wiring helper.

### Background

This package is a strip-down of [`wp-cookie-consent-cmv2`](https://github.com/iambilotta/wp-cookie-consent-cmv2). The original library shipped a thin orchestration layer over `vanilla-cookieconsent`, where the actual differentiated value (Consent Mode v2 wiring) was buried inside a UI orchestrator. A 2026-04-30 CTO review surfaced that the wiring is the only thing that doesn't already exist in the OSS ecosystem. This package isolates that wiring and ships it standalone, so adopters can pair it with any cookie banner library (vanilla-cookieconsent, Klaro, Cookiebot, custom UI) or call directly from a server-rendered preferences page.

### Added

- `setDefaultConsent({ regions?, waitForUpdate? })` pushes `gtag('consent','default', ...)` for the 6 user-driven `*_storage` signals + `security_storage: 'granted'`. EEA + UK + EFTA region filter by default; pass `null` for global.
- `updateConsent({ analytics, marketing, functionality, personalization })` pushes the granular `gtag('consent','update', ...)` from a plain accepted-categories object.
- `buildConsentUpdatePayload(accepted)` pure function for callers that want to build the payload without pushing.
- `EEA_REGIONS` constant (32 ISO codes: EU + UK + Switzerland + Liechtenstein + Norway + Iceland).
- `defaultCategories` GDPR-aligned 4-category preset (necessary + analytics + marketing + preferences) with `autoClear` patterns for GA4, Google Ads, Meta pixels.
- `buildCategories(overrides)` merge helper.
- `translations` bundled IT + EN text packs (consent modal + preferences modal + 4 sections) loadable via `import { translations }` or directly via `consent-mode-v2-adapter/translations/{en,it}` subpath.
- Optional adapter `consent-mode-v2-adapter/adapters/vanilla-cookieconsent` exporting `wireVanillaCookieConsent(ccApi, mapping)` for the most common consumer (peer dep on vanilla-cookieconsent v3, declared optional).
- Markdown compliance templates under `templates/` (cookie-policy + privacy-policy-snippet, IT + EN).
- Dual ESM + CJS bundles for both the main entry and the adapter subpath. No UMD: this library is bundler-consumed, not a CDN `<script>` drop-in.
- 24 tests across 3 files (wiring, adapter, packaging regression).
- GitHub Actions CI on Node 18 + 20 + 22.

### Sized

- Total source: ~250 LOC.
- ESM bundle (main): ~5 kB. CJS: ~5 kB.
- ESM adapter: ~1 kB. CJS adapter: ~1 kB.

[Unreleased]: https://github.com/iambilotta/consent-mode-v2-adapter/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/iambilotta/consent-mode-v2-adapter/releases/tag/v0.1.0
