// SPDX-License-Identifier: Apache-2.0
/**
 * Test launcher. Resolves *.test.js inside test/ from JS so the npm script
 * does not depend on the host shell's glob expansion (Ubuntu's dash does
 * not expand single-quoted globs the same way bash does).
 */

import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const testDir = resolve(root, 'test');

const files = readdirSync(testDir)
	.filter((f) => f.endsWith('.test.js'))
	.map((f) => resolve(testDir, f));

if (files.length === 0) {
	console.error('No test files found in', testDir);
	process.exit(1);
}

const child = spawn(process.execPath, ['--test', ...files], { stdio: 'inherit' });
child.on('exit', (code) => process.exit(code ?? 0));
