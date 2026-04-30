// SPDX-License-Identifier: Apache-2.0
/**
 * Packaging regression tests. Ensure the dual ESM/CJS contract holds,
 * subpath exports resolve, and the adapter can be require()'d without
 * pulling vanilla-cookieconsent at runtime (peer dep is optional).
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');

const EXPECTED_MAIN_KEYS = [
	'setDefaultConsent',
	'updateConsent',
	'buildConsentUpdatePayload',
	'EEA_REGIONS',
	'defaultCategories',
	'buildCategories',
	'translations',
];

test('CJS main: require() returns the public API', () => {
	const require_ = createRequire(import.meta.url);
	const mod = require_(resolve(root, 'dist/consent-mode-v2-adapter.cjs'));
	for (const k of EXPECTED_MAIN_KEYS) assert.ok(k in mod, `missing export: ${k}`);
	assert.equal(typeof mod.setDefaultConsent, 'function');
	assert.equal(typeof mod.updateConsent, 'function');
	assert.ok(Array.isArray(mod.EEA_REGIONS));
});

test('ESM main: dynamic import returns the public API', async () => {
	const mod = await import(resolve(root, 'dist/consent-mode-v2-adapter.esm.js'));
	for (const k of EXPECTED_MAIN_KEYS) assert.ok(k in mod, `missing export: ${k}`);
});

test('CJS adapter: require() returns wireVanillaCookieConsent', () => {
	const require_ = createRequire(import.meta.url);
	const mod = require_(resolve(root, 'dist/adapters/vanilla-cookieconsent.cjs'));
	assert.equal(typeof mod.wireVanillaCookieConsent, 'function');
});

test('ESM adapter: dynamic import returns wireVanillaCookieConsent', async () => {
	const mod = await import(resolve(root, 'dist/adapters/vanilla-cookieconsent.esm.js'));
	assert.equal(typeof mod.wireVanillaCookieConsent, 'function');
});

test('package.json: peerDependency is optional', () => {
	const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
	assert.equal(pkg.peerDependenciesMeta?.['vanilla-cookieconsent']?.optional, true);
});

test('package.json: subpath exports for /adapters/vanilla-cookieconsent and /translations/{en,it}', () => {
	const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
	assert.ok(pkg.exports['./adapters/vanilla-cookieconsent']);
	assert.ok(pkg.exports['./translations/en']);
	assert.ok(pkg.exports['./translations/it']);
});

test('main bundle: vanilla-cookieconsent is NOT inlined', () => {
	const source = readFileSync(resolve(root, 'dist/consent-mode-v2-adapter.cjs'), 'utf8');
	assert.doesNotMatch(source, /Orest Bida/i, 'main bundle must not bundle vanilla-cookieconsent');
});
