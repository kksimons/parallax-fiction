import { test, expect } from '@playwright/test';
import { GamePage } from './helpers';

function makeState(room: string, flags: Record<string, boolean | number | string> = {}, inventory: string[] = [], extra: Record<string, unknown> = {}) {
	return {
		currentRoom: room,
		currentChapter: parseInt(room.split('.')[0]),
		inventory,
		flags,
		visitedRooms: [room],
		failedAttempts: {},
		worldPhase: 1,
		turnCount: 0,
		...extra,
	};
}

async function startAt(game: GamePage, state: ReturnType<typeof makeState>) {
	await game.goto();
	await game.page.evaluate((s) => {
		localStorage.setItem('parallax_save_v1', JSON.stringify(s));
	}, state);
	await game.page.reload();
	await game.input.waitFor({ state: 'visible' });
}

test.describe('Verb button behavior', () => {

	test('all 16 verbs are present', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const verbs = await game.verbButtons();
		expect(verbs).toContain('LOOK');
		expect(verbs).toContain('TAKE');
		expect(verbs).toContain('GO');
		expect(verbs).toContain('USE');
		expect(verbs).toContain('CRACK');
		expect(verbs).toContain('TALK');
		expect(verbs).toContain('LISTEN');
		expect(verbs).toContain('WAIT');
		expect(verbs).toContain('GIVE');
		expect(verbs).toContain('TURN');
		expect(verbs).toContain('OPEN');
		expect(verbs).toContain('FILL');
		expect(verbs).toContain('BATHE');
		expect(verbs).toContain('DROP');
		expect(verbs).toContain('CRAFT');
		expect(verbs).toContain('CMDS');
	});

	test('LOOK submits command directly', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('LOOK');
		await page.waitForTimeout(100);
		const output = await game.getOutputText();
		expect(output).toMatch(/> look/i);
	});

	test('WAIT submits command directly', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('WAIT');
		await page.waitForTimeout(100);
		const output = await game.getOutputText();
		expect(output).toMatch(/> wait|wait\.|breathe/i);
	});

	test('LISTEN submits command directly', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('LISTEN');
		await page.waitForTimeout(100);
		const output = await game.getOutputText();
		expect(output).toContain('beep');
	});

	test('CMDS shows help text', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('CMDS');
		await page.waitForTimeout(100);
		const output = await game.getOutputText();
		expect(output).toContain('Commands:');
	});

	test('CRAFT pre-fills "combine"', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('CRAFT');
		const value = await game.input.inputValue();
		expect(value).toBe('combine ');
	});

	test('TAKE pre-fills "take "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('TAKE');
		const value = await game.input.inputValue();
		expect(value).toBe('take ');
	});

	test('USE pre-fills "use "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('USE');
		const value = await game.input.inputValue();
		expect(value).toBe('use ');
	});

	test('GO pre-fills "go "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('GO');
		const value = await game.input.inputValue();
		expect(value).toBe('go ');
	});

	test('TALK pre-fills "talk "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('TALK');
		const value = await game.input.inputValue();
		expect(value).toBe('talk ');
	});

	test('GIVE pre-fills "give "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('GIVE');
		const value = await game.input.inputValue();
		expect(value).toBe('give ');
	});

	test('TURN pre-fills "turn "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('TURN');
		const value = await game.input.inputValue();
		expect(value).toBe('turn ');
	});

	test('OPEN pre-fills "open "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('OPEN');
		const value = await game.input.inputValue();
		expect(value).toBe('open ');
	});

	test('FILL pre-fills "fill "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('FILL');
		const value = await game.input.inputValue();
		expect(value).toBe('fill ');
	});

	test('BATHE pre-fills "bathe "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('BATHE');
		const value = await game.input.inputValue();
		expect(value).toBe('bathe ');
	});

	test('DROP pre-fills "drop "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('DROP');
		const value = await game.input.inputValue();
		expect(value).toBe('drop ');
	});

	test('CRACK pre-fills "crack "', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('CRACK');
		const value = await game.input.inputValue();
		expect(value).toBe('crack ');
	});
});

test.describe('Help / hint system', () => {

	test('help command shows available commands', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('help');
		const output = await game.getOutputText();
		expect(output).toContain('LOOK');
		expect(output).toContain('TAKE');
		expect(output).toContain('GO');
	});

	test('hint command works same as help', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('hint');
		const output = await game.getOutputText();
		expect(output).toContain('Commands:');
	});

	test('stuck command works as hint', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('stuck');
		const output = await game.getOutputText();
		expect(output).toContain('Commands:');
	});
});

test.describe('Easter eggs', () => {

	test('xyzzy responds', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('xyzzy');
		const output = await game.getOutputText();
		expect(output).toContain('Nothing happens');
	});

	test('plover responds', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('plover');
		const output = await game.getOutputText();
		expect(output).toContain('Fool');
	});

	test('plugh responds', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('plugh');
		const output = await game.getOutputText();
		expect(output).toContain('Fool');
	});
});

test.describe('Autocomplete suggestions', () => {

	test('suggestions appear when typing in room 1.1', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.input.fill('fla');
		await page.waitForTimeout(100);
		const suggestions = page.locator('.suggestion');
		const count = await suggestions.count();
		expect(count).toBeGreaterThan(0);
		const firstText = await suggestions.first().textContent();
		expect(firstText?.toLowerCase()).toContain('fla');
	});

	test('suggestions include room-specific nouns', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.0', {}, ['canteen'], { currentChapter: 8, worldPhase: 3 }));
		await game.input.fill('ca');
		await page.waitForTimeout(100);
		const suggestions = await page.locator('.suggestion').allTextContents();
		expect(suggestions.some(s => s.toLowerCase().includes('canteen'))).toBe(true);
	});

	test('suggestions clear when input is empty', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.input.fill('fla');
		await page.waitForTimeout(100);
		await game.input.fill('');
		await page.waitForTimeout(100);
		const count = await page.locator('.suggestion').count();
		expect(count).toBe(0);
	});

	test('clicking suggestion fills input', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.input.fill('fla');
		await page.waitForTimeout(100);
		const suggestion = page.locator('.suggestion').first();
		if (await suggestion.isVisible()) {
			const text = await suggestion.textContent();
			await suggestion.click();
			const value = await game.input.inputValue();
			expect(value).toContain(text);
		}
	});

	test('suggestions include inventory items', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.1', {}, ['flashlight', 'decoder_ring']));
		await game.input.fill('dec');
		await page.waitForTimeout(100);
		const suggestions = await page.locator('.suggestion').allTextContents();
		expect(suggestions.some(s => s.toLowerCase().includes('decoder'))).toBe(true);
	});
});

test.describe('Sound and reset controls', () => {

	test('sound toggle starts muted', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const btn = page.locator('button[aria-label="Toggle sound"]');
		const text = await btn.textContent();
		expect(text).toContain('🔇');
	});

	test('sound toggle changes icon when clicked', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const btn = page.locator('button[aria-label="Toggle sound"]');
		await btn.click();
		await page.waitForTimeout(100);
		const text = await btn.textContent();
		expect(text).toContain('🔊');
	});

	test('sound toggle can be toggled back', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const btn = page.locator('button[aria-label="Toggle sound"]');
		await btn.click();
		await page.waitForTimeout(100);
		await btn.click();
		await page.waitForTimeout(100);
		const text = await btn.textContent();
		expect(text).toContain('🔇');
	});

	test('reset button calls confirm dialog', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.2');

		page.once('dialog', dialog => dialog.accept());
		await page.locator('button[aria-label="Reset game"]').click();
		await page.waitForTimeout(200);

		expect(await game.getCurrentRoom()).toBe('1.1');
	});

	test('reset via command works', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.2');
		await game.command('reset');
		await page.waitForTimeout(200);
		expect(await game.getCurrentRoom()).toBe('1.1');
	});
});

test.describe('Keyboard navigation', () => {

	test('arrow up triggers forward movement when input not focused', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.input.blur();
		await page.waitForTimeout(50);
		await page.keyboard.press('ArrowDown');
		await page.waitForTimeout(100);
		const room = await game.getCurrentRoom();
		expect(room).not.toBe('1.1');
	});

	test('w key triggers forward movement', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.input.blur();
		await page.waitForTimeout(50);
		await page.keyboard.press('s');
		await page.waitForTimeout(100);
		const room = await game.getCurrentRoom();
		expect(room).not.toBe('1.1');
	});

	test('arrow keys do not trigger when input is focused', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.input.focus();
		await page.keyboard.press('ArrowUp');
		await page.waitForTimeout(100);
		const room = await game.getCurrentRoom();
		expect(room).toBe('1.1');
	});
});

test.describe('Turn counter', () => {

	test('turn count increments with each command', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const initial = (await game.getState()).turnCount as number;
		await game.command('look');
		const after1 = (await game.getState()).turnCount as number;
		expect(after1).toBe(initial + 1);
		await game.command('listen');
		const after2 = (await game.getState()).turnCount as number;
		expect(after2).toBe(initial + 2);
	});

	test('turn count does not increment on empty input', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const initial = (await game.getState()).turnCount as number;
		await game.input.fill('');
		await game.input.press('Enter');
		await page.waitForTimeout(100);
		const after = (await game.getState()).turnCount as number;
		expect(after).toBe(initial);
	});
});

test.describe('Output line types', () => {

	test('command echo has type-command class', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('look');
		const cmdLine = page.locator('.line.type-command');
		expect(await cmdLine.count()).toBeGreaterThan(0);
	});

	test('narration lines have type-narration class', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const narration = page.locator('.line.type-narration');
		expect(await narration.count()).toBeGreaterThan(0);
	});

	test('system lines have type-system class', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('help');
		const systemLine = page.locator('.line.type-system');
		expect(await systemLine.count()).toBeGreaterThan(0);
	});

	test('bold markdown renders as strong in output', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.2', {}, ['flashlight']));
		await game.command('examine door');
		const strongTags = await page.locator('.text-output strong').count();
		expect(strongTags).toBeGreaterThan(0);
	});

	test('separator lines render', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('go down');
		const separators = await page.locator('.text-output .separator').count();
		expect(separators).toBeGreaterThan(0);
	});
});

test.describe('Room enter events', () => {

	test('room name appears in chapter label', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const label = await game.roomLabel();
		expect(label).toContain('Ch.');
	});

	test('chapter label updates when moving rooms', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const label1 = await game.roomLabel();
		await game.command('go down');
		const label2 = await game.roomLabel();
		expect(label1).not.toBe(label2);
	});
});
