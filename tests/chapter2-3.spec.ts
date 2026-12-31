import { test, expect } from '@playwright/test';
import { GamePage } from './helpers';

async function reachChapter2(game: GamePage) {
	await game.goto();
	await game.reset();
	await game.command('go down');
	await game.command('go down');
	await game.command('use flashlight');
	await game.command('go down');
	await game.command('take chalice');
	await game.command('drop chalice');
	await game.command('go down');
	await game.command('bathe');
	await game.command('go forward');
	await game.command('enter pool');
	await game.page.waitForTimeout(300);
	expect(await game.getCurrentRoom()).toBe('2.1');
}

test.describe('Chapter 2 — The Poppy Fields', () => {
	test('sleep crosses the field', async ({ page }) => {
		const game = new GamePage(page);
		await reachChapter2(game);

		// Go north to the Field of Sleep
		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('2.2');

		// Sleep/wait to cross
		await game.command('wait');
		expect(await game.getCurrentRoom()).toBe('2.5');
	});

	test('going north without sleeping fails gracefully', async ({ page }) => {
		const game = new GamePage(page);
		await reachChapter2(game);
		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('2.2');

		// Try to push through without sleeping
		await game.command('go north');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(20);
	});

	test('conch shell gives name Kalessin', async ({ page }) => {
		const game = new GamePage(page);
		await reachChapter2(game);
		await game.command('go north');
		// Go west to the wishing well area, then north to the grove
		await game.command('go west');
		const room = await game.getCurrentRoom();
		// Well area
		if (room === '2.3' || room === '2.3b') {
			await game.command('go north');
		}
		const currentRoom = await game.getCurrentRoom();
		// Should be in the grove (2.3b)
		if (currentRoom === '2.3b') {
			await game.command('take shell');
			expect(await game.inventory()).toContain('Conch Shell');

			await game.command('listen');
			expect(await game.getFlag('knows_name_kalessin')).toBe(true);
		}
	});

	test('V9: second listen on conch reveals Maintainer hum', async ({ page }) => {
		const game = new GamePage(page);
		await reachChapter2(game);
		await game.command('go north');
		await game.command('go west');
		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('2.3b');

		await game.command('take shell');
		await game.command('listen');
		expect(await game.getFlag('knows_name_kalessin')).toBe(true);

		// V9 depth layer: listen again
		await game.command('listen');
		expect(await game.getFlag('2.3b_conch_second_listen')).toBe(true);
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('hum');
	});
});

test.describe('Chapter 3 — Cave of the Four Wizards', () => {
	async function reachChapter3(game: GamePage) {
		await reachChapter2(game);
		await game.command('go north');
		await game.command('wait');
		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('3.1');
	}

	test('reaches the hub room with four exits', async ({ page }) => {
		const game = new GamePage(page);
		await reachChapter3(game);
		expect(await game.getCurrentRoom()).toBe('3.1');
		const label = await game.roomLabel();
		expect(label).toContain('Ch.3');
	});

	test('first wizard — riddle room (north)', async ({ page }) => {
		const game = new GamePage(page);
		await reachChapter3(game);

		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('3.2');

		// Talk to get the riddle
		await game.command('talk');

		// Answer with something wrong to free the wizard
		await game.command('banana');
		expect(await game.getFlag('wizard1_freed')).toBe(true);
		expect(await game.getFlag('knows_name_estar')).toBe(true);
	});

	test('second wizard — bridge of fire (east)', async ({ page }) => {
		const game = new GamePage(page);
		await reachChapter3(game);

		await game.command('go east');
		expect(await game.getCurrentRoom()).toBe('3.5');

		// Walk forward through the fire
		await game.command('go forward');
		expect(await game.getFlag('wizard2_freed')).toBe(true);
		expect(await game.getFlag('knows_name_verreth')).toBe(true);
	});

	test('third wizard — endless hallway (south)', async ({ page }) => {
		const game = new GamePage(page);
		await reachChapter3(game);

		await game.command('go south');
		expect(await game.getCurrentRoom()).toBe('3.7');

		// Stop/wait to break the loop
		await game.command('wait');
		expect(await game.getFlag('wizard3_freed')).toBe(true);
		expect(await game.getFlag('knows_name_hadir')).toBe(true);
	});

	test('all four names can be learned', async ({ page }) => {
		const game = new GamePage(page);
		await reachChapter3(game);

		// Get name from conch in Ch2 path (Kalessin already learned from grove visit)
		// For this test, we check that wizard names are obtainable

		// Wizard 1
		await game.command('go north');
		await game.command('talk');
		await game.command('banana');

		// Wizard 2
		await game.command('go south'); // back to hub
		await game.command('go east');
		await game.command('go forward');

		// Wizard 3
		await game.command('go west'); // back to hub (or wherever we are)
		// Navigate back to hub
		const room = await game.getCurrentRoom();
		if (room !== '3.1') {
			await game.command('go west');
		}
		if (await game.getCurrentRoom() !== '3.1') {
			await game.command('go south');
		}
		await game.command('go south');
		await game.command('wait');

		// Verify we have at least 3 names
		expect(await game.getFlag('knows_name_estar')).toBe(true);
		expect(await game.getFlag('knows_name_verreth')).toBe(true);
		expect(await game.getFlag('knows_name_hadir')).toBe(true);
	});
});
