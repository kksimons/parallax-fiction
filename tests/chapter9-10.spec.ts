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

test.describe('Chapter 9 — The Shifting Labyrinth', () => {
	test('entrance loads and north leads to corridors', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('9.0', { ...allNames }, [], { currentChapter: 9 }));
		expect(await game.getCurrentRoom()).toBe('9.0');

		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('9.1');
	});

	test('walking loops back to same junction with increased agitation', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('9.1', { ...allNames }, [], { currentChapter: 9 }));

		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('9.1');
		expect(await game.getFlag('ch9_maze_steps')).toBe(1);

		await game.command('go east');
		expect(await game.getFlag('ch9_maze_steps')).toBe(2);

		await game.command('go west');
		expect(await game.getFlag('ch9_maze_steps')).toBe(3);
		expect(await game.getFlag('ch9_agitation')).toBeGreaterThanOrEqual(6);
	});

	test('wait reduces agitation', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('9.1', { ...allNames, ch9_maze_steps: 3, ch9_agitation: 6 }, [], { currentChapter: 9 }));

		await game.command('wait');
		expect(await game.getFlag('ch9_agitation')).toBeLessThanOrEqual(3);
	});

	test('wait with zero agitation and 3+ steps dissolves the maze', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('9.1', { ...allNames, ch9_maze_steps: 3, ch9_agitation: 0 }, [], { currentChapter: 9 }));

		await game.command('wait');
		expect(await game.getFlag('ch9_maze_dissolved')).toBe(true);
		expect(await game.getCurrentRoom()).toBe('9.2');
	});

	test('center of maze has mirror with figure', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('9.2', { ...allNames, ch9_maze_dissolved: true }, [], { currentChapter: 9 }));

		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('mirror');

		await game.command('examine figure');
		const figOutput = await game.getOutputText();
		expect(figOutput.length).toBeGreaterThan(50);
	});

	test('touch hand on mirror', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('9.2', { ...allNames, ch9_maze_dissolved: true }, [], { currentChapter: 9 }));

		await game.command('use hand');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('glass');
	});

	test('go forward from center leads to clockwork garden', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('9.2', { ...allNames, ch9_maze_dissolved: true }, [], { currentChapter: 9 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('10.0');
	});

	test('examine inscription in calm maze', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('9.1', { ...allNames, ch9_maze_steps: 3, ch9_agitation: 0 }, [], { currentChapter: 9 }));

		await game.command('examine inscription');
		expect(await game.getFlag('ch9_saw_inscription')).toBe(true);
	});
});

test.describe('Chapter 10 — The Clockwork Garden', () => {
	test('rival appears on examination', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.0', { ...allNames }, [], { currentChapter: 10 }));

		await game.command('examine someone');
		expect(await game.getFlag('ch10_rival_appeared')).toBe(true);
	});

	test('approaching gate moves to flower room', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.0', { ...allNames }, [], { currentChapter: 10 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('10.1');
	});

	test('listen reveals the pulse', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.1', { ...allNames }, [], { currentChapter: 10 }));

		await game.command('listen');
		expect(await game.getFlag('ch10_heard_pulse')).toBe(true);
	});

	test('touch flower without listening fails', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.1', { ...allNames }, [], { currentChapter: 10 }));

		await game.command('use flower');
		expect(await game.getFlag('ch10_heard_pulse')).toBeFalsy();
	});

	test('full flower sync: listen then touch, x4', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.1', { ...allNames }, [], { currentChapter: 10 }));

		for (let i = 0; i < 4; i++) {
			await game.command('listen');
			await game.command('use flower');
		}
		expect(await game.getFlag('ch10_solved')).toBe(true);
		expect(await game.getFlag('ch10_flowers_touched')).toBe(4);
	});

	test('go forward when solved leads to confrontation', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.1', { ...allNames, ch10_solved: true, ch10_flowers_touched: 4 }, [], { currentChapter: 10 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('10.2');
	});

	test('talk to rival finishes confrontation', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.2', { ...allNames, ch10_solved: true }, [], { currentChapter: 10 }));

		await game.command('talk rival');
		expect(await game.getFlag('ch10_finished')).toBe(true);
	});

	test('take brass key after rival dissolves', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.2', { ...allNames, ch10_solved: true, ch10_finished: true }, [], { currentChapter: 10 }));

		await game.command('take key');
		const inv = await game.inventory();
		expect(inv.some((item) => item.toLowerCase().includes('key'))).toBe(true);
	});

	test('go forward from confrontation to whispering caves', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.2', { ...allNames, ch10_solved: true, ch10_finished: true }, [], { currentChapter: 10 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('11.0');
	});
});
