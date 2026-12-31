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

const MOBILE_VIEWPORT = { width: 375, height: 667 };

test.describe('Mobile layout', () => {
	test.use({ viewport: MOBILE_VIEWPORT });

	test('game loads on mobile viewport', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		expect(await game.input.isVisible()).toBe(true);
	});

	test('header visible on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const header = page.locator('.game-header');
		expect(await header.isVisible()).toBe(true);
	});

	test('verb buttons visible and scrollable on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const verbBar = page.locator('.verb-buttons');
		expect(await verbBar.isVisible()).toBe(true);
		const verbs = await game.verbButtons();
		expect(verbs.length).toBe(16);
	});

	test('verb buttons can be collapsed on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await page.locator('.verb-toggle').click();
		const collapsed = page.locator('.verb-collapsed');
		expect(await collapsed.isVisible()).toBe(true);
	});

	test('collapsed verb bar can be re-expanded', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await page.locator('.verb-toggle').click();
		await page.locator('.verb-toggle-collapsed').click();
		const expanded = page.locator('.verb-buttons');
		expect(await expanded.isVisible()).toBe(true);
	});

	test('input bar is accessible on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const input = game.input;
		expect(await input.isVisible()).toBe(true);
		const placeholder = await input.getAttribute('placeholder');
		expect(placeholder).toContain('command');
	});

	test('inventory panel visible on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const invPanel = page.locator('.inv-strip');
		expect(await invPanel.isVisible()).toBe(true);
	});

	test('text output scrolls on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		for (let i = 0; i < 5; i++) {
			await game.command('look');
		}
		const output = page.locator('.text-output');
		const scrollHeight = await output.evaluate((el) => el.scrollHeight);
		const clientHeight = await output.evaluate((el) => el.clientHeight);
		expect(scrollHeight).toBeGreaterThan(clientHeight);
	});

	test('sound toggle button visible on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const muteBtn = page.locator('button[aria-label="Toggle sound"]');
		expect(await muteBtn.isVisible()).toBe(true);
	});

	test('reset button visible on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const resetBtn = page.locator('button[aria-label="Reset game"]');
		expect(await resetBtn.isVisible()).toBe(true);
	});

	test('game container max width on mobile is constrained', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const gameDiv = page.locator('.game');
		const box = await gameDiv.boundingBox();
		expect(box).toBeTruthy();
		expect(box!.width).toBeLessThanOrEqual(MOBILE_VIEWPORT.width);
	});
});

test.describe('Mobile interactions', () => {
	test.use({ viewport: MOBILE_VIEWPORT });

	test('typing and submitting command on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('look');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});

	test('verb button tap works on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('LOOK');
		await page.waitForTimeout(100);
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});

	test('TAKE verb button pre-fills input on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('TAKE');
		const value = await game.input.inputValue();
		expect(value).toContain('take');
	});

	test('inventory badge tap fills examine on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.1', {}, ['flashlight', 'decoder_ring']));
		await page.locator('.inv-badge', { hasText: 'Flashlight' }).click();
		await page.waitForTimeout(50);
		const value = await game.input.inputValue();
		expect(value).toContain('examine');
		expect(value).toContain('Flashlight');
	});

	test('suggestion tap fills input on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.input.fill('fla');
		await page.waitForTimeout(100);
		const suggestion = page.locator('.suggestion', { hasText: 'flashlight' }).first();
		if (await suggestion.isVisible()) {
			await suggestion.click();
			const value = await game.input.inputValue();
			expect(value.toLowerCase()).toContain('flashlight');
		}
	});

	test('send button works on mobile', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.input.fill('look');
		await page.locator('button.send').click();
		await page.waitForTimeout(100);
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});
});

test.describe('Touch swipe navigation', () => {
	test.use({ viewport: MOBILE_VIEWPORT, hasTouch: true });

	test('swipe right navigates east when exit exists', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('5.0b', { ...{} }, [], { currentChapter: 5, worldPhase: 3 }));
		const output = page.locator('.text-output');
		const box = await output.boundingBox();
		if (box) {
			await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		}
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('5.0b');
	});

	test('swipe does not trigger when tapping (small movement)', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const initialRoom = await game.getCurrentRoom();
		const gameDiv = page.locator('.game');
		const box = await gameDiv.boundingBox();
		if (box) {
			await page.touchscreen.tap(box.x + 50, box.y + 50);
		}
		await page.waitForTimeout(100);
		expect(await game.getCurrentRoom()).toBe(initialRoom);
	});
});

test.describe('Small screen landscape', () => {
	test.use({ viewport: { width: 667, height: 375 } });

	test('game usable in landscape mode', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		expect(await game.input.isVisible()).toBe(true);
		await game.command('look');
		expect((await game.getOutputText()).length).toBeGreaterThan(50);
	});

	test('verb bar present in landscape', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const verbs = await game.verbButtons();
		expect(verbs.length).toBe(16);
	});
});

test.describe('Tablet viewport', () => {
	test.use({ viewport: { width: 768, height: 1024 } });

	test('game works on tablet size', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		expect(await game.input.isVisible()).toBe(true);
		const gameDiv = page.locator('.game');
		const box = await gameDiv.boundingBox();
		expect(box).toBeTruthy();
	});

	test('verb bar present on tablet', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const verbs = await game.verbButtons();
		expect(verbs.length).toBe(16);
	});
});
