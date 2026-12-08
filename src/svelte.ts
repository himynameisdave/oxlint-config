import { defineConfig } from 'oxlint';

/**
 * Svelte overrides: rule adjustments for `.svelte` (and `.svelte.ts`/`.svelte.js`
 * rune modules).
 *
 * **Svelte 5 (runes) only.** Svelte 4 / legacy-mode syntax errors on purpose: `$:`
 * reactive statements trip `eslint/no-labels` and `export let` props trip
 * `import/no-mutable-exports`. See the "Svelte support" section of the README for the
 * exact rules to relax if you still ship legacy components.
 *
 * Extend AFTER base so these overrides win:
 *
 * ```ts
 * export default defineConfig({ extends: [base, svelte] });
 * ```
 */
export default defineConfig({
	overrides: [
		{
			files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
			rules: {
				// Rune destructuring (`let { data } = $props()`) is compiler syntax, not a
				// plain assignment to restyle.
				'eslint/prefer-destructuring': 'off',
				// import * as Dialog is the compound-component idiom (shadcn-svelte,
				// bits-ui): <Dialog.Root><Dialog.Trigger/> needs the namespace.
				'import/no-namespace': 'off'
			}
		}
	]
});
