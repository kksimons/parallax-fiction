import js from '@eslint/js';
import ts from 'typescript-eslint';
import svelte from 'eslint-plugin-svelte';
import svelteParser from 'svelte-eslint-parser';
import globals from 'globals';

export default ts.config(
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs['flat/recommended'],
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
		rules: {
			// Standard convention: a leading underscore marks an intentionally-unused
			// parameter (e.g. a Room handler whose signature must match the interface
			// but doesn't read `state`). This is the established signal, not a disable.
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
					caughtErrorsIgnorePattern: '^_',
				},
			],
		},
	},
	{
		// Svelte 5 runes ($state, $derived, $effect) live in .svelte.ts/.svelte.js
		// module files. They aren't valid raw TypeScript, so parse them with the
		// Svelte parser (which understands runes) backed by the TS parser.
		files: ['**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parser: svelteParser,
			parserOptions: {
				parser: ts.parser,
			},
		},
	},
	{
		files: ['**/*.svelte'],
		languageOptions: {
			parserOptions: {
				parser: ts.parser,
			},
		},
	},
	{
		ignores: [
			'build/**',
			'.svelte-kit/**',
			'node_modules/**',
			'test-results/**',
			'parallax-expo/**',
			'docs/**',
		],
	},
);
