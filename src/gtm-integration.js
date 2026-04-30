// SPDX-License-Identifier: Apache-2.0
/**
 * Consent Mode v2 wiring, banner-agnostic.
 *
 * Two functions cover the entire Google contract that became mandatory for
 * AdSense + Ads measurement in March 2024:
 *
 *   1. setDefaultConsent() pushes gtag('consent','default', ...) BEFORE
 *      any tag fires. All 6 user-driven *_storage signals default to
 *      denied; security_storage stays granted (anti-fraud, not user-facing).
 *      Region-aware via the EEA list (default: deny only in EEA + UK + EFTA;
 *      pass null to apply globally).
 *
 *   2. updateConsent() pushes gtag('consent','update', ...) with the granular
 *      state. Takes a plain accepted-categories object; you bring the user's
 *      choices from any banner library (vanilla-cookieconsent, Klaro,
 *      Cookiebot CMP, custom UI, server-side preferences page, etc.).
 *
 * No banner code, no DOM, no CSS. The library is pure data + 4 functions.
 *
 * gtag stub: if window.gtag is not defined yet (common when GTM is loaded
 * after first user interaction to keep it off the LCP critical path), a
 * tiny stub installs onto window.gtag. The stub pushes args onto
 * window.dataLayer, which the real gtag drains when it loads. Consent
 * signals queued before GTM arrives are replayed in order.
 */

/**
 * EEA member states + UK + Switzerland + Liechtenstein + Norway + Iceland.
 * Passed as the `region` field of `gtag('consent','default', ...)` so non-EU
 * traffic falls back to whatever defaults the tag server-side has configured.
 * Source: https://support.google.com/tagmanager/answer/13802165
 */
export const EEA_REGIONS = [
	'AT', 'BE', 'BG', 'CH', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR',
	'GB', 'GR', 'HR', 'HU', 'IE', 'IS', 'IT', 'LI', 'LT', 'LU', 'LV', 'MT',
	'NL', 'NO', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK',
];

function ensureGtagStub() {
	if (typeof window === 'undefined') return null;
	window.dataLayer = window.dataLayer || [];
	if (typeof window.gtag !== 'function') {
		window.gtag = function gtagStub(...args) {
			window.dataLayer.push(args);
		};
	}
	return window.gtag;
}

/**
 * Push the default consent state. Must be called BEFORE GTM/GA4 fires any tag.
 *
 * @param {object} [options]
 * @param {string[]|null} [options.regions] - ISO country codes that get the
 *   denied default. Pass null to apply defaults globally (no region filter).
 *   Defaults to EEA_REGIONS so non-EU traffic keeps tag-side defaults.
 * @param {number} [options.waitForUpdate=500] - Milliseconds GTM should wait
 *   for an explicit update() before firing tags with default state.
 */
export function setDefaultConsent(options = {}) {
	const gtag = ensureGtagStub();
	if (!gtag) return;

	const { regions = EEA_REGIONS, waitForUpdate = 500 } = options;

	const defaults = {
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied',
		analytics_storage: 'denied',
		functionality_storage: 'denied',
		personalization_storage: 'denied',
		security_storage: 'granted',
		wait_for_update: waitForUpdate,
	};

	if (Array.isArray(regions) && regions.length > 0) {
		defaults.region = regions;
	}

	gtag('consent', 'default', defaults);
}

/**
 * Build the granular consent payload from a plain accepted-categories object.
 * Pure function: no side effects, no globals.
 *
 * @param {{ analytics?: boolean, marketing?: boolean, functionality?: boolean, personalization?: boolean }} accepted
 * @returns {object}
 */
export function buildConsentUpdatePayload(accepted = {}) {
	const analytics = !!accepted.analytics;
	const marketing = !!accepted.marketing;
	const functionality = !!accepted.functionality;
	const personalization = !!accepted.personalization;

	return {
		analytics_storage: analytics ? 'granted' : 'denied',
		ad_storage: marketing ? 'granted' : 'denied',
		ad_user_data: marketing ? 'granted' : 'denied',
		ad_personalization: marketing ? 'granted' : 'denied',
		functionality_storage: functionality ? 'granted' : 'denied',
		personalization_storage: personalization ? 'granted' : 'denied',
	};
}

/**
 * Push gtag('consent','update', ...) from a plain accepted-categories object.
 * Call this whenever the user's choice changes: from a banner onConsent /
 * onChange callback, from a preferences page form submit, from anywhere.
 *
 * @param {{ analytics?: boolean, marketing?: boolean, functionality?: boolean, personalization?: boolean }} accepted
 */
export function updateConsent(accepted = {}) {
	const gtag = ensureGtagStub();
	if (!gtag) return;
	gtag('consent', 'update', buildConsentUpdatePayload(accepted));
}
