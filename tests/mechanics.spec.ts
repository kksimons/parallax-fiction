import { test, expect } from '@playwright/test';
import { GamePage } from './helpers';

test.describe('UI Mechanics', () => {
	let game: GamePage;

	test.beforeEach(async ({ page }) => {
		game = new GamePage(page);
		await game.goto();
		await game.reset();
	});

	test('game loads with title and starting room', async () => {
		await expect(game.input).toBeVisible();
		await expect(game.page.locator('.chapter-label')).toContainText('Ch.1');
		const output = await game.getOutputText();
		expect(output).toContain('PARALLAX');
	});

	test('typing a command echoes it in the output', async () => {
		await game.command('look');
		const lines = await game.output.locator('div.line.type-command').allTextContents();
		expect(lines.at(-1)).toContain('> look');
	});

	test('look command returns room narration', async () => {
		await game.command('look');
		const narration = await game.output.locator('div.line.type-narration').allTextContents();
		expect(narration.join('\n')).toContain('fall');
	});

	test('unknown command produces error response', async () => {
		await game.command('fly');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toMatch(/(doesn't work|can't|nothing happens|not understand)/);
	});

	test('empty input does nothing', async () => {
		const beforeCount = await game.output.locator('div.line').count();
		await game.input.fill('');
		await game.input.press('Enter');
		await game.page.waitForTimeout(50);
		const afterCount = await game.output.locator('div.line').count();
		expect(afterCount).toBe(beforeCount);
	});

	test('verb bar shows all 16 verbs', async () => {
		const verbs = await game.verbButtons();
		expect(verbs.length).toBe(16);
		expect(verbs).toContain('LOOK');
		expect(verbs).toContain('TAKE');
		expect(verbs).toContain('GO');
		expect(verbs).toContain('LISTEN');
		expect(verbs).toContain('CRAFT');
		expect(verbs).toContain('WAIT');
	});

	test('clicking LOOK verb submits command directly', async () => {
		await game.clickVerb('LOOK');
		const narration = await game.output.locator('div.line.type-narration').allTextContents();
		expect(narration.length).toBeGreaterThan(1);
	});

	test('clicking TAKE verb pre-fills the input', async () => {
		await game.clickVerb('TAKE');
		await expect(game.input).toHaveValue(/take/i);
	});

	test('inventory shows starting flashlight', async () => {
		const invText = await game.inventoryText();
		expect(invText.toLowerCase()).toContain('flashlight');
		await game.command('inventory');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('flashlight');
	});

	test('shortcut i works for inventory', async () => {
		await game.command('i');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('flashlight');
	});

	test('hint command returns help text', async () => {
		await game.command('hint');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(20);
	});

	test('wait command produces a response', async () => {
		await game.command('wait');
		const output = await game.getOutputText();
		expect(output).toContain('wait');
	});

	test('xyzzy easter egg responds', async () => {
		await game.command('xyzzy');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(5);
	});

	test('state persists to localStorage', async () => {
		await game.command('go down');
		const state = await game.getState();
		expect(state.currentRoom).toBeTruthy();
		expect(state.currentRoom).not.toBe('1.1');
	});

	test('reset button clears progress', async ({ page }) => {
		await game.command('go down');
		expect(await game.getCurrentRoom()).not.toBe('1.1');

		page.on('dialog', (d) => d.accept());
		await page.locator('button[aria-label="Reset game"]').click();
		await game.input.waitFor({ state: 'visible' });

		const state = await game.getState();
		expect(state.currentRoom).toBe('1.1');
	});

	test('sound toggle button exists', async () => {
		const btn = game.page.locator('button[aria-label="Toggle sound"]');
		await expect(btn).toBeVisible();
	});

	test('command echo has correct type class', async () => {
		await game.command('look');
		const cmdLines = await game.output.locator('div.line.type-command').allTextContents();
		expect(cmdLines.length).toBeGreaterThan(0);
		expect(cmdLines.at(-1)).toMatch(/^>\s/);
	});

	test('narration lines have correct type class', async () => {
		const narrationLines = await game.output.locator('div.line.type-narration').allTextContents();
		expect(narrationLines.length).toBeGreaterThan(0);
	});

	test('autocomplete suggestions appear while typing', async () => {
		await game.input.fill('lo');
		const suggestions = game.page.locator('.suggestion');
		await game.page.waitForTimeout(200);
		const count = await suggestions.count();
		expect(count).toBeGreaterThan(0);
	});
});
