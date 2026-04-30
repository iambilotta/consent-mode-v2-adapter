// SPDX-License-Identifier: Apache-2.0
/**
 * Bundle consent-mode-v2-adapter into ESM + CJS for both the main entry
 * and the optional vanilla-cookieconsent adapter.
 *
 * Output:
 *   dist/consent-mode-v2-adapter.esm.js
 *   dist/consent-mode-v2-adapter.cjs
 *   dist/adapters/vanilla-cookieconsent.esm.js
 *   dist/adapters/vanilla-cookieconsent.cjs
 *
 * No UMD/IIFE bundle: this library is meant to be consumed via a bundler
 * (Vite/esbuild/webpack/Astro/Next/WP theme bundler). For plain HTML pages
 * without a bundler, use the typescript-style "type=module" script tag with
 * a CDN URL to the ESM bundle (jsdelivr serves it correctly).
 */

import { build, context } from 'esbuild';
import { rmSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const dist = resolve(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(resolve(dist, 'adapters'), { recursive: true });

const watch = process.argv.includes('--watch');

const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const banner = `/*! consent-mode-v2-adapter v${pkg.version} | Apache-2.0 | https://github.com/iambilotta/consent-mode-v2-adapter */`;

const sharedBase = {
	bundle: true,
	loader: { '.json': 'json' },
	target: ['es2020'],
	logLevel: 'info',
	banner: { js: banner },
	platform: 'browser',
	external: ['vanilla-cookieconsent'],
};

const configs = [
	{
		...sharedBase,
		entryPoints: [resolve(root, 'src/index.js')],
		format: 'esm',
		outfile: resolve(dist, 'consent-mode-v2-adapter.esm.js'),
	},
	{
		...sharedBase,
		entryPoints: [resolve(root, 'src/index.js')],
		format: 'cjs',
		outfile: resolve(dist, 'consent-mode-v2-adapter.cjs'),
	},
	{
		...sharedBase,
		entryPoints: [resolve(root, 'adapters/vanilla-cookieconsent.js')],
		format: 'esm',
		outfile: resolve(dist, 'adapters/vanilla-cookieconsent.esm.js'),
	},
	{
		...sharedBase,
		entryPoints: [resolve(root, 'adapters/vanilla-cookieconsent.js')],
		format: 'cjs',
		outfile: resolve(dist, 'adapters/vanilla-cookieconsent.cjs'),
	},
];

if (watch) {
	const ctxs = await Promise.all(configs.map((c) => context(c)));
	await Promise.all(ctxs.map((c) => c.watch()));
	console.log('Watching for changes...');
} else {
	await Promise.all(configs.map((c) => build(c)));
	console.log('\nBuild complete.');
}
