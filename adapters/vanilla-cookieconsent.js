// SPDX-License-Identifier: Apache-2.0
/**
 * Adapter | vanilla-cookieconsent v3 (orestbida).
 *
 * Drops into the `onConsent` and `onChange` callbacks of CookieConsent.run()
 * and pushes the granular gtag('consent','update', ...) based on which
 * categories the user accepted.
 *
 * Usage:
 *
 *   import * as CookieConsent from 'vanilla-cookieconsent';
 *   import { setDefaultConsent } from 'consent-mode-v2-adapter';
 *   import { wireVanillaCookieConsent } from 'consent-mode-v2-adapter/adapters/vanilla-cookieconsent';
 *
 *   setDefaultConsent();
 *
 *   const update = () => wireVanillaCookieConsent(CookieConsent);
 *   CookieConsent.run({
 *     categories: { necessary: { enabled: true, readOnly: true }, analytics: {}, marketing: {} },
 *     onConsent: update,
 *     onChange: update,
 *   });
 *
 * The default category mapping assumes vanilla-cookieconsent category ids
 * `analytics`, `marketing`, `preferences` (matching the Italian Garante
 * 4-category convention). Override via the second argument if your config
 * uses different ids.
 */

import { updateConsent } from '../src/gtm-integration.js';

/**
 * Read accepted categories from the vanilla-cookieconsent module namespace
 * and push gtag('consent','update', ...) accordingly.
 *
 * @param {object} ccApi - reference to the vanilla-cookieconsent module
 *   (the namespace import, NOT an instance). The adapter calls
 *   `ccApi.acceptedCategory(id)` and (if available) `ccApi.validConsent()`.
 * @param {object} [mapping]
 * @param {string[]} [mapping.analyticsCategoryIds=['analytics']]
 * @param {string[]} [mapping.marketingCategoryIds=['marketing']]
 * @param {string[]} [mapping.functionalityCategoryIds=['preferences','functionality']]
 * @param {string[]} [mapping.personalizationCategoryIds=['preferences','personalization']]
 */
export function wireVanillaCookieConsent(ccApi, mapping = {}) {
	if (!ccApi || typeof ccApi.acceptedCategory !== 'function') return;
	if (typeof ccApi.validConsent === 'function' && !ccApi.validConsent()) return;

	const {
		analyticsCategoryIds = ['analytics'],
		marketingCategoryIds = ['marketing'],
		functionalityCategoryIds = ['preferences', 'functionality'],
		personalizationCategoryIds = ['preferences', 'personalization'],
	} = mapping;

	const anyAccepted = (ids) => ids.some((id) => ccApi.acceptedCategory(id));

	updateConsent({
		analytics: anyAccepted(analyticsCategoryIds),
		marketing: anyAccepted(marketingCategoryIds),
		functionality: anyAccepted(functionalityCategoryIds),
		personalization: anyAccepted(personalizationCategoryIds),
	});
}
