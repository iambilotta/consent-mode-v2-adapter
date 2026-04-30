# Cookie Policy

> GDPR + ePrivacy cookie notice template. Replace the `{{...}}` placeholders
> with your site's data. Starting point only, always validate with your
> privacy counsel before publishing.

This Cookie Policy describes the cookies and similar technologies used on `{{SITE_NAME}}` (the "site"), pursuant to Regulation (EU) 2016/679 ("GDPR") and the ePrivacy Directive 2002/58/EC. For the full picture on personal data processing see the [Privacy Policy]({{PRIVACY_POLICY_URL}}).

## What cookies are

Cookies are small text files that visited sites send to the user's device, where they are stored and then sent back to the site on subsequent visits. Similar technologies (such as *local storage*, *session storage* and *pixels*) can be used for analogous purposes and are treated equivalently here.

## Cookie categories used

The site uses the following categories:

1. **Strictly necessary / technical cookies** (always on). Legal basis: legitimate interest of the controller (Art. 6(1)(f) GDPR) under Art. 5(3) of the ePrivacy Directive. No consent required.
2. **Analytics cookies** (consent required). Legal basis: data subject's consent (Art. 6(1)(a) GDPR).
3. **Marketing cookies** (consent required). Legal basis: data subject's consent (Art. 6(1)(a) GDPR).
4. **Preferences cookies** (consent required). Legal basis: data subject's consent (Art. 6(1)(a) GDPR).

## Consent management

On first access a banner is shown, allowing the user to accept, refuse or customize non-technical cookie categories. Consent can be modified or withdrawn at any time by clicking the [Manage cookies](#) link (with `data-cc="show-preferencesModal"` attribute) available in the footer of every page.

The site implements **Google Consent Mode v2**: before the user expresses a choice, every Google `*_storage` parameter (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`, `functionality_storage`, `personalization_storage`) is set to `denied`. Only on explicit consent are the corresponding services authorized to write cookies and receive user signals.

The `cc_cookie` cookie stores the user choice so the banner does not reappear on every visit. This cookie is technical and does not require consent.

## Cookies and technologies inventory

Replace the table below with cookies actually used by your site. Common examples:

### Strictly necessary cookies

| Cookie | Purpose | Duration | Type |
|---|---|---|---|
| `cc_cookie` | Stores the consent choice expressed by the user. | 182 days | First-party (Secure, SameSite=Lax) |
| `{{SESSION}}` | Keeps the user session active. | Session | First-party |

### Analytics cookies (consent required)

Provider: `{{ANALYTICS_PROVIDER}}` (example: Google Ireland Ltd. for Google Analytics 4). Privacy notice: [`{{PROVIDER_PRIVACY_LINK}}`]({{PROVIDER_PRIVACY_LINK}}).

| Cookie | Purpose | Duration |
|---|---|---|
| `_ga` | Pseudonymously identifies users for usage statistics. | 2 years |
| `_ga_<container-id>` | Maintains GA4 session state. | 2 years |
| `_gid` | Distinguishes users within the current day. | 24 hours |

### Marketing cookies (consent required)

| Cookie | Provider | Purpose | Duration |
|---|---|---|---|
| `_fbp` | Meta Platforms Ireland Ltd. | Identifies the browser for ad measurement and remarketing on Facebook/Instagram. | 3 months |
| `_fbc` | Meta Platforms Ireland Ltd. | Records the last click on a Facebook ad that drove the user to the site. | 2 years |
| `_gcl_*` | Google Ireland Ltd. | Attribution of conversions to Google Ads campaigns. | 90 days |

Provider privacy notices: [Meta](https://www.facebook.com/privacy/policy/), [Google](https://policies.google.com/privacy).

### Preferences cookies (consent required)

| Cookie | Purpose | Duration |
|---|---|---|
| `{{PREFERENCES}}` | Stores non-essential choices such as language or theme. | 1 year |

## Disabling cookies via the browser

Beyond the banner, you can block or remove cookies directly from your browser settings. Instructions vary by browser: see [Chrome](https://support.google.com/chrome/answer/95647), [Firefox](https://support.mozilla.org/kb/enhanced-tracking-protection-firefox-desktop), [Safari](https://support.apple.com/guide/safari/sfri11471/mac) or [Edge](https://support.microsoft.com/microsoft-edge). Blocking technical cookies may break site functionality.

## International transfers

Some of the providers listed above are based outside the European Economic Area. Where a transfer outside the EEA occurs, it is performed under European Commission adequacy decisions or via Standard Contractual Clauses, in compliance with Articles 44 ff. GDPR.

## Updates

This Cookie Policy can be updated to reflect changes in services used or applicable regulations. The last revision date is shown at the bottom of this page.

---

Last updated: `{{LAST_UPDATED}}`.

> **Disclaimer.** This template is a starting point extracted from a real production setup. Verify with your privacy counsel that cookies, purposes, retention periods and legal bases match your actual site before publishing.
