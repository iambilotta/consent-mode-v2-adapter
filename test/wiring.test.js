// SPDX-License-Identifier: Apache-2.0
/**
 * Wiring tests for the banner-agnostic Consent Mode v2 helpers.
 * Covers the pure functions + the side-effecting setDefaultConsent /
 * updateConsent against a minimal window stub.
 */

import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

function installWindowStub() {
	const dataLayer = [];
	globalThis.window = { dataLayer };
	return { dataLayer };
}

function uninstallWindowStub() {
	delete globalThis.window;
}

beforeEach(() => uninstallWindowStub());

test('buildConsentUpdatePayload denies everything when nothing accepted', async () => {
	const { buildConsentUpdatePayload } = await import('../dist/consent-mode-v2-adapter.esm.js');
	const payload = buildConsentUpdatePayload({});
	assert.equal(payload.analytics_storage, 'denied');
	assert.equal(payload.ad_storage, 'denied');
	assert.equal(payload.ad_user_data, 'denied');
	assert.equal(payload.ad_personalization, 'denied');
	assert.equal(payload.functionality_storage, 'denied');
	assert.equal(payload.personalization_storage, 'denied');
});

test('buildConsentUpdatePayload grants only what is accepted', async () => {
	const { buildConsentUpdatePayload } = await import('../dist/consent-mode-v2-adapter.esm.js');
	const payload = buildConsentUpdatePayload({ analytics: true });
	assert.equal(payload.analytics_storage, 'granted');
	assert.equal(payload.ad_storage, 'denied');

	const all = buildConsentUpdatePayload({ analytics: true, marketing: true, functionality: true, personalization: true });
	assert.equal(all.ad_storage, 'granted');
	assert.equal(all.ad_user_data, 'granted');
	assert.equal(all.ad_personalization, 'granted');
	assert.equal(all.functionality_storage, 'granted');
	assert.equal(all.personalization_storage, 'granted');
});

test('marketing accepted grants all 3 ad signals', async () => {
	const { buildConsentUpdatePayload } = await import('../dist/consent-mode-v2-adapter.esm.js');
	const p = buildConsentUpdatePayload({ marketing: true });
	assert.equal(p.ad_storage, 'granted');
	assert.equal(p.ad_user_data, 'granted');
	assert.equal(p.ad_personalization, 'granted');
	assert.equal(p.analytics_storage, 'denied');
});

test('EEA_REGIONS contains EU members + UK + EFTA + EEA', async () => {
	const { EEA_REGIONS } = await import('../dist/consent-mode-v2-adapter.esm.js');
	assert.ok(EEA_REGIONS.includes('IT'));
	assert.ok(EEA_REGIONS.includes('FR'));
	assert.ok(EEA_REGIONS.includes('DE'));
	assert.ok(EEA_REGIONS.includes('GB'));
	assert.ok(EEA_REGIONS.includes('CH'));
	assert.ok(EEA_REGIONS.includes('NO'));
	assert.ok(EEA_REGIONS.includes('IS'));
	assert.equal(EEA_REGIONS.includes('US'), false);
	assert.equal(EEA_REGIONS.length, 32);
});

test('setDefaultConsent pushes consent default with all required fields', async () => {
	const { dataLayer } = installWindowStub();
	const { setDefaultConsent } = await import('../dist/consent-mode-v2-adapter.esm.js');
	setDefaultConsent();

	const entry = dataLayer.find((e) => Array.isArray(e) && e[0] === 'consent' && e[1] === 'default');
	assert.ok(entry, 'consent default push expected');
	const payload = entry[2];
	assert.equal(payload.ad_storage, 'denied');
	assert.equal(payload.ad_user_data, 'denied');
	assert.equal(payload.ad_personalization, 'denied');
	assert.equal(payload.analytics_storage, 'denied');
	assert.equal(payload.functionality_storage, 'denied');
	assert.equal(payload.personalization_storage, 'denied');
	assert.equal(payload.security_storage, 'granted');
	assert.equal(payload.wait_for_update, 500);
	assert.ok(Array.isArray(payload.region) && payload.region.includes('IT'));

	uninstallWindowStub();
});

test('setDefaultConsent({ regions: null }) omits the region filter', async () => {
	const { dataLayer } = installWindowStub();
	const { setDefaultConsent } = await import('../dist/consent-mode-v2-adapter.esm.js');
	setDefaultConsent({ regions: null });

	const payload = dataLayer.find((e) => e[0] === 'consent' && e[1] === 'default')[2];
	assert.equal(payload.region, undefined);

	uninstallWindowStub();
});

test('setDefaultConsent installs gtag stub if not present', async () => {
	installWindowStub();
	assert.equal(typeof globalThis.window.gtag, 'undefined');
	const { setDefaultConsent } = await import('../dist/consent-mode-v2-adapter.esm.js');
	setDefaultConsent();
	assert.equal(typeof globalThis.window.gtag, 'function');
	uninstallWindowStub();
});

test('updateConsent pushes granular update', async () => {
	const { dataLayer } = installWindowStub();
	const { updateConsent } = await import('../dist/consent-mode-v2-adapter.esm.js');
	updateConsent({ analytics: true, marketing: false });

	const entry = dataLayer.find((e) => Array.isArray(e) && e[0] === 'consent' && e[1] === 'update');
	assert.ok(entry);
	assert.equal(entry[2].analytics_storage, 'granted');
	assert.equal(entry[2].ad_storage, 'denied');

	uninstallWindowStub();
});

test('updateConsent is a no-op outside a browser environment', async () => {
	const { updateConsent } = await import('../dist/consent-mode-v2-adapter.esm.js');
	assert.doesNotThrow(() => updateConsent({ analytics: true }));
});

test('defaultCategories has the 4 GDPR categories with autoClear for analytics + marketing', async () => {
	const { defaultCategories } = await import('../dist/consent-mode-v2-adapter.esm.js');
	assert.deepEqual(Object.keys(defaultCategories).sort(), ['analytics', 'marketing', 'necessary', 'preferences']);
	assert.equal(defaultCategories.necessary.readOnly, true);
	assert.ok(defaultCategories.analytics.autoClear.cookies.some((c) => c.name instanceof RegExp && c.name.test('_ga_X1234')));
	assert.ok(defaultCategories.marketing.autoClear.cookies.some((c) => c.name === '_fbp'));
});

test('buildCategories preserves autoClear when overriding other fields', async () => {
	const { buildCategories } = await import('../dist/consent-mode-v2-adapter.esm.js');
	const merged = buildCategories({ analytics: { enabled: false } });
	assert.equal(merged.analytics.enabled, false);
	assert.ok(merged.analytics.autoClear);
});

test('translations bundled IT and EN packs are loadable', async () => {
	const { translations } = await import('../dist/consent-mode-v2-adapter.esm.js');
	assert.ok(translations.it.consentModal.title);
	assert.ok(translations.en.consentModal.title);
	assert.equal(typeof translations.it.consentModal.acceptAllBtn, 'string');
});
