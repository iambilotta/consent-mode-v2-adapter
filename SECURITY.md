# Security Policy

## Supported versions

Only the latest minor release receives security fixes.

| Version | Supported |
|---|---|
| 0.1.x | yes (current) |

## Reporting a vulnerability

Email **francesco@iambilotta.com** with subject prefix `[SECURITY] consent-mode-v2-adapter:`. Do not open public GitHub issues for security findings.

Include: affected version(s), reproduction steps, expected vs actual behavior, suggested mitigation.

## Response expectations

Single-maintainer secondary asset. Realistic targets:

- **Acknowledgment**: 7 days.
- **Triage**: 14 days.
- **Critical fix shipped**: 14-30 days from triage.
- **Lower-severity fix**: rolled into the next planned minor release.

Coordinated disclosure preferred, 90-day default ceiling.

## Scope

In scope: code under `src/`, `adapters/`, `scripts/`. Build artifacts in `dist/`. Templates under `templates/` (compliance text issues).

Out of scope: the vanilla-cookieconsent peer dep itself (report at https://github.com/orestbida/vanilla-cookieconsent), CDN distribution channels, adopter-side misconfiguration.
