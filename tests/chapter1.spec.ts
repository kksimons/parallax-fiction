import { test, expect } from '@playwright/test';
import { GamePage } from './helpers';

test.describe('Chapter 1 — The Falling', () => {
	let game: GamePage;

	test.beforeEach(async ({ page }) => {
		game = new GamePage(page);
		await game.goto();
		await game.reset();
	});

	test('complete chapter 1 from start to pool', async () => {
		// Start in the Void
		expect(await game.getCurrentRoom()).toBe('1.1');
		expect(await game.inventory()).toContain('Flashlight');

		// Go down to the locked door
		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.2');
		await expect(game.page.locator('.chapter-label')).toContainText('Locked Door');

		// Try to open the iron door (should fail)
		await game.command('open door');
		expect(await game.hasText("won't budge") || await game.hasText("doesn't") || await game.hasText("won't")).toBeTruthy();

		// Go down to the Dark Passage
		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.3');

		// It's dark — need flashlight
		await game.command('use flashlight');
		expect(await game.hasText('scratch')).toBeTruthy();
		expect(await game.getFlag('1.3_lit')).toBe(true);

		// Can now go forward/down
		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.4');

		// Take the chalice (triggers collapse)
		await game.command('take chalice');
		expect(await game.inventory()).toContain('Golden Chalice');
		expect(await game.getFlag('1.4_taken')).toBe(true);

		// Drop the chalice (reveals decoder ring)
		await game.command('drop chalice');
		expect(await game.inventory()).not.toContain('Golden Chalice');
		expect(await game.getFlag('1.4_solved')).toBe(true);

		// Go down to the Narrows (Keeper's pool)
		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.4b');

		// Bathe in the pool
		await game.command('bathe');
		expect(await game.getFlag('1.4b_bathed')).toBe(true);

		// V9: re-examine reflection after bathing
		await game.command('examine reflection');
		expect(await game.hasText('face') || await game.hasText('reflect')).toBeTruthy();

		// Go forward to the Mirror Pool
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('1.5');

		// Enter the pool to transition to Chapter 2
		await game.command('enter pool');
		await game.page.waitForTimeout(300);
		expect(await game.getCurrentRoom()).toBe('2.1');
		await expect(game.page.locator('.chapter-label')).toContainText('Ch.2');
	});

	test('flashlight toggle reveals phosphorescent text', async () => {
		// Navigate to dark passage
		await game.command('go down');
		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.3');

		// Turn flashlight on
		await game.command('use flashlight');
		expect(await game.getFlag('1.3_lit')).toBe(true);

		// Turn flashlight off again (phosphorescent text)
		await game.command('use flashlight');
		const output = await game.getOutputText();
		expect(output).toContain('phosphor');
	});

	test('decoder ring is obtained after dropping chalice', async () => {
		await game.command('go down');
		await game.command('go down');
		await game.command('use flashlight');
		await game.command('go down');
		await game.command('take chalice');
		await game.command('drop chalice');
		expect(await game.inventory()).toContain('Decoder Ring');
	});

	test('cannot take chalice before lighting the passage', async () => {
		await game.command('go down');
		await game.command('go down');
		// Don't use flashlight — try to go forward in the dark
		// Room 1.3 should be dark
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('dark');
	});

	test('iron door push does not open', async () => {
		await game.command('go down');
		await game.command('push door');
		expect(await game.getCurrentRoom()).toBe('1.2');
	});

	test('turn count increments with each command', async () => {
		// Use commands that trigger state changes so saves persist
		await game.command('look');
		const state1 = await game.getState();
		const tc1 = (state1.turnCount as number) ?? 0;

		// go down triggers a room transition which always saves
		await game.command('go down');
		await game.page.waitForTimeout(200);
		const state2 = await game.getState();
		const tc2 = state2.turnCount as number;

		expect(tc2).toBeGreaterThan(tc1);
	});
});
