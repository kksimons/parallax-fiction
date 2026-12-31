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

test.describe('Chapter 7 — The Glass City', () => {
	test('examine three flaws and warm shape solves puzzle', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('7.0', { ...allNames }, [], { currentChapter: 7 }));

		await game.command('examine door');
		expect(await game.getFlag('ch7_door')).toBe(true);

		await game.command('examine statue');
		expect(await game.getFlag('ch7_statue')).toBe(true);

		await game.command('examine sign');
		expect(await game.getFlag('ch7_sign')).toBe(true);

		await game.command('examine warm');
		expect(await game.getFlag('ch7_found_true')).toBe(true);
		expect(await game.getFlag('ch7_solved')).toBe(true);
	});

	test('cannot proceed without solving', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('7.0', { ...allNames }, [], { currentChapter: 7 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('7.0');
	});

	test('solved allows forward progression', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('7.0', {
			...allNames,
			ch7_door: true, ch7_statue: true, ch7_sign: true,
			ch7_found_true: true, ch7_solved: true,
		}, [], { currentChapter: 7 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('7.1');
	});

	test('V9: pedestal hand-fit in core room', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('7.1', { ...allNames, ch7_solved: true }, [], { currentChapter: 7 }));

		await game.command('use hand on pedestal');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});

	test('V9: TALK at core preserves voice', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('7.1', { ...allNames, ch7_solved: true }, [], { currentChapter: 7 }));

		await game.command('talk');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});
});

test.describe('Chapter 8 — The Drylands', () => {
	test('take and fill canteen', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.0', { ...allNames }, [], { currentChapter: 8 }));

		await game.command('take canteen');
		expect(await game.getFlag('ch8_canteen_taken')).toBe(true);

		await game.command('fill canteen');
		expect(await game.getFlag('canteen_filled')).toBe(true);
	});

	test('riddle answer is water', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.1', {
			...allNames,
			ch8_canteen_taken: true,
			canteen_filled: true,
		}, ['canteen'], { currentChapter: 8 }));

		await game.command('water');
		expect(await game.getFlag('ch8_arch_opened')).toBe(true);
	});

	test('cannot cross arch with empty canteen', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.1', {
			...allNames,
			ch8_canteen_taken: true,
			canteen_filled: false,
			ch8_arch_opened: true,
		}, ['canteen'], { currentChapter: 8 }));

		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('8.1');
	});

	test('pour water in heart well', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.2', {
			...allNames,
			ch8_arch_crossed: true,
			canteen_filled: true,
		}, ['canteen'], { currentChapter: 8 }));

		await game.command('pour canteen into heart well');
		expect(await game.getFlag('ch8_oasis_solved')).toBe(true);
	});

	test('mirage requires listening then going west', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.3', {
			...allNames,
			ch8_oasis_solved: true,
		}, ['canteen'], { currentChapter: 8 }));

		await game.command('listen');
		expect(await game.getFlag('ch8_heard_water')).toBe(true);

		await game.command('go west');
		expect(await game.getFlag('ch8_mirage_resolved')).toBe(true);
	});

	test('cross heat passage empties canteen', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.1', {
			...allNames,
			ch8_arch_opened: true,
			canteen_filled: true,
		}, ['canteen'], { currentChapter: 8 }));

		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('8.2');
		expect(await game.getFlag('ch8_arch_crossed')).toBe(true);
		expect(await game.getFlag('canteen_filled')).toBe(false);
	});

	test('solve oasis then exit to ch9', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.2', {
			...allNames,
			ch8_arch_crossed: true,
			canteen_filled: true,
		}, ['canteen'], { currentChapter: 8 }));

		await game.command('pour canteen into heart well');
		expect(await game.getFlag('ch8_oasis_solved')).toBe(true);

		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('8.3');

		await game.command('listen');
		await game.command('go west');
		expect(await game.getFlag('ch8_mirage_resolved')).toBe(true);

		await game.command('fill canteen');
		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('9.0');
	});
});
