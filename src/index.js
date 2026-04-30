// SPDX-License-Identifier: Apache-2.0
/**
 * consent-mode-v2-adapter
 *
 * Banner-agnostic Consent Mode v2 wiring. The library exposes wiring
 * functions + GDPR data presets + IT/EN copy packs. Pair with any cookie
 * banner library (vanilla-cookieconsent, Klaro, Cookiebot, custom UI) or
 * call directly from a server-rendered preferences page.
 *
 * Public API:
 *   - setDefaultConsent({ regions?, waitForUpdate? })
 *   - updateConsent({ analytics, marketing, functionality, personalization })
 *   - buildConsentUpdatePayload(accepted)
 *   - EEA_REGIONS
 *   - defaultCategories
 *   - buildCategories(overrides)
 *   - translations
 */

export {
	setDefaultConsent,
	updateConsent,
	buildConsentUpdatePayload,
	EEA_REGIONS,
} from './gtm-integration.js';

export { defaultCategories, buildCategories } from './categories.js';

import enTranslations from './translations/en.json';
import itTranslations from './translations/it.json';

export const translations = {
	en: enTranslations,
	it: itTranslations,
};
