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
		worldPhase: 3,
		turnCount: 30,
		...extra,
	};
}

const allNames = {
	knows_name_kalessin: true,
	knows_name_estar: true,
	knows_name_verreth: true,
	knows_name_hadir: true,
	knows_name_karak: true,
};

async function startAt(game: GamePage, state: ReturnType<typeof makeState>) {
	await game.goto();
	await game.page.evaluate((s) => {
		localStorage.setItem('parallax_save_v1', JSON.stringify(s));
	}, state);
	await game.page.reload();
	await game.input.waitFor({ state: 'visible' });
}

test.describe('Chapter 4 — The Balloon Field', () => {
	const ch4Inventory = ['blank_book', 'flame_vial', 'mirror', 'canteen'];

	test('room loads with balloon descriptions', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('4.1', { ...allNames }, ch4Inventory, { currentChapter: 4 }));
		expect(await game.getCurrentRoom()).toBe('4.1');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('balloon');
	});

	test('drop items into matching balloons sets flags', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('4.1', { ...allNames }, ch4Inventory, { currentChapter: 4 }));

		await game.command('drop blank book');
		expect(await game.getFlag('4.1_key')).toBe(true);
		expect(await game.inventory()).not.toContain('Blank Book');

		await game.command('drop flame vial');
		expect(await game.getFlag('4.1_flame')).toBe(true);

		await game.command('drop mirror');
		expect(await game.getFlag('4.1_mirror')).toBe(true);

		await game.command('drop canteen');
		expect(await game.getFlag('4.1_heart')).toBe(true);
	});

	test('cannot go up before all four drops', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('4.1', { ...allNames }, ch4Inventory, { currentChapter: 4 }));

		await game.command('drop blank book');
		await game.command('drop flame vial');
		await game.command('go up');
		expect(await game.getCurrentRoom()).toBe('4.1');
	});

	test('all four drops unlock upward exit', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('4.1', { ...allNames }, ch4Inventory, { currentChapter: 4 }));

		await game.command('drop blank book');
		await game.command('drop flame vial');
		await game.command('drop mirror');
		await game.command('drop canteen');
		await game.command('go up');
		expect(await game.getCurrentRoom()).toBe('4.2');
	});

	test('fifth balloon requires dropping all remaining items', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('4.2', {
			...allNames,
			'4.1_key': true,
			'4.1_flame': true,
			'4.1_mirror': true,
			'4.1_heart': true,
		}, ['flashlight'], { currentChapter: 4 }));

		await game.command('drop flashlight');
		// Inventory should be empty now
		const inv = await game.inventory();
		expect(inv.length).toBe(0);
	});

	test('V9: examine released balloon reveals memory', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('4.1', {
			...allNames,
			'4.1_key': true,
		}, ['flame_vial', 'mirror', 'canteen'], { currentChapter: 4 }));

		await game.command('examine balloon');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});
});

test.describe('Chapter 5 — The Cloud Sea', () => {
	test('correct path is right at the fork', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('5.0', { ...allNames }, [], { currentChapter: 5 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('5.0b');

		await game.command('go east');
		expect(await game.getCurrentRoom()).toBe('5.1');
	});

	test('center path loops back', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('5.0b', { ...allNames }, [], { currentChapter: 5 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('5.0b');
	});

	test('left path loops back', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('5.0b', { ...allNames }, [], { currentChapter: 5 }));

		await game.command('go west');
		expect(await game.getCurrentRoom()).toBe('5.0b');
	});

	test('listen reveals directional beep', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('5.0b', { ...allNames }, [], { currentChapter: 5 }));

		await game.command('listen');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(30);
	});

	test('can traverse from 5.0 to 6.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('5.0', { ...allNames }, [], { currentChapter: 5 }));

		await game.command('go forward');
		await game.command('go east');
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('5.2');

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('6.0');
	});
});

test.describe('Chapter 6 — The Storm', () => {
	test('cannot enter storm without listening', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('6.0', { ...allNames }, [], { currentChapter: 6 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('6.0');
	});

	test('listen then enter storm', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('6.0', { ...allNames }, [], { currentChapter: 6 }));

		await game.command('listen');
		expect(await game.getFlag('ch6_heard_melody')).toBe(true);

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('6.05');
	});

	test('take toy and use on drawing', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('6.1', {
			...allNames,
			ch6_heard_melody: true,
			ch6_refound_melody: true,
		}, [], { currentChapter: 6 }));

		await game.command('take toy');
		expect(await game.getFlag('ch6_held_toy')).toBe(true);

		await game.command('use toy on drawing');
		expect(await game.getFlag('ch6_understood_signal')).toBe(true);

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('7.0');
	});

	test('full storm traversal', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('6.0', { ...allNames }, [], { currentChapter: 6 }));

		await game.command('listen');
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('6.05');

		await game.command('listen');
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('6.1');

		await game.command('take toy');
		await game.command('use toy on drawing');
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('7.0');
	});
});
