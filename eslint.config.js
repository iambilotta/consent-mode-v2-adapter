// SPDX-License-Identifier: Apache-2.0
export default [
	{
		ignores: ['dist/**', 'node_modules/**', 'examples/**/node_modules/**'],
	},
	{
		files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: {
				window: 'readonly',
				document: 'readonly',
				console: 'readonly',
				setTimeout: 'readonly',
				gtag: 'writable',
				dataLayer: 'writable',
				process: 'readonly',
				module: 'readonly',
				require: 'readonly',
				__dirname: 'readonly',
				__filename: 'readonly',
			},
		},
		rules: {
			'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
			'no-undef': 'error',
			'prefer-const': 'error',
			'no-var': 'error',
			eqeqeq: ['error', 'smart'],
		},
	},
];
