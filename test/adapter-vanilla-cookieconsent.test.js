// SPDX-License-Identifier: Apache-2.0
/**
 * Adapter test: wireVanillaCookieConsent reads accepted categories from a
 * vanilla-cookieconsent-style API and pushes the granular gtag update.
 * Uses a hand-rolled mock of the CookieConsent module namespace; no real
 * vanilla-cookieconsent install needed.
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

function makeCcMock(accepted) {
	return {
		validConsent: () => true,
		acceptedCategory: (id) => accepted.includes(id),
	};
}

beforeEach(() => uninstallWindowStub());

test('adapter pushes update with analytics granted when analytics category accepted', async () => {
	const { dataLayer } = installWindowStub();
	const { wireVanillaCookieConsent } = await import('../dist/adapters/vanilla-cookieconsent.esm.js');

	wireVanillaCookieConsent(makeCcMock(['necessary', 'analytics']));

	const entry = dataLayer.find((e) => e[0] === 'consent' && e[1] === 'update');
	assert.ok(entry);
	assert.equal(entry[2].analytics_storage, 'granted');
	assert.equal(entry[2].ad_storage, 'denied');

	uninstallWindowStub();
});

test('adapter pushes update with marketing -> 3 ad signals granted', async () => {
	const { dataLayer } = installWindowStub();
	const { wireVanillaCookieConsent } = await import('../dist/adapters/vanilla-cookieconsent.esm.js');

	wireVanillaCookieConsent(makeCcMock(['necessary', 'marketing']));

	const entry = dataLayer.find((e) => e[0] === 'consent' && e[1] === 'update');
	assert.equal(entry[2].ad_storage, 'granted');
	assert.equal(entry[2].ad_user_data, 'granted');
	assert.equal(entry[2].ad_personalization, 'granted');
	assert.equal(entry[2].analytics_storage, 'denied');

	uninstallWindowStub();
});

test('adapter is a no-op when validConsent returns false', async () => {
	const { dataLayer } = installWindowStub();
	const { wireVanillaCookieConsent } = await import('../dist/adapters/vanilla-cookieconsent.esm.js');

	wireVanillaCookieConsent({
		validConsent: () => false,
		acceptedCategory: () => true,
	});

	const update = dataLayer.find((e) => e[0] === 'consent' && e[1] === 'update');
	assert.equal(update, undefined);

	uninstallWindowStub();
});

test('adapter respects custom categoryIds mapping', async () => {
	const { dataLayer } = installWindowStub();
	const { wireVanillaCookieConsent } = await import('../dist/adapters/vanilla-cookieconsent.esm.js');

	wireVanillaCookieConsent(makeCcMock(['stats']), {
		analyticsCategoryIds: ['stats'],
		marketingCategoryIds: ['ads'],
	});

	const entry = dataLayer.find((e) => e[0] === 'consent' && e[1] === 'update');
	assert.equal(entry[2].analytics_storage, 'granted');
	assert.equal(entry[2].ad_storage, 'denied');

	uninstallWindowStub();
});

test('adapter ignores invalid ccApi (no acceptedCategory function)', async () => {
	const { dataLayer } = installWindowStub();
	const { wireVanillaCookieConsent } = await import('../dist/adapters/vanilla-cookieconsent.esm.js');

	wireVanillaCookieConsent({});
	wireVanillaCookieConsent(null);
	wireVanillaCookieConsent(undefined);

	assert.equal(dataLayer.length, 0);

	uninstallWindowStub();
});
