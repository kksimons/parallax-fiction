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

test.describe('Chapter 11 — The Whispering Caves', () => {
	test('listen reveals the chain', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.0', { ...allNames }, [], { currentChapter: 11 }));

		await game.command('listen');
		expect(await game.getFlag('ch11_heard_chain')).toBe(true);
		expect(await game.getFlag('ch11_heard_project_fragment')).toBe(true);
	});

	test('examine gap reveals buried voice', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.0', { ...allNames, ch11_heard_chain: true }, [], { currentChapter: 11 }));

		await game.command('examine gap');
		expect(await game.getFlag('ch11_found_buried_voice')).toBe(true);
	});

	test('listen after buried voice reveals hum', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.0', {
			...allNames,
			ch11_heard_chain: true,
			ch11_found_buried_voice: true,
		}, [], { currentChapter: 11 }));

		await game.command('listen gap');
		expect(await game.getFlag('ch11_heard_hum')).toBe(true);
	});

	test('cannot speak before hearing chain', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.0', { ...allNames }, [], { currentChapter: 11 }));

		await game.command('talk i am here');
		expect(await game.getFlag('ch11_replied')).toBeFalsy();
	});

	test('cannot speak after chain but before buried voice', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.0', {
			...allNames,
			ch11_heard_chain: true,
		}, [], { currentChapter: 11 }));

		await game.command('talk i am here');
		expect(await game.getFlag('ch11_replied')).toBeFalsy();
	});

	test('speak after hearing chain and finding buried voice opens seal', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.0', {
			...allNames,
			ch11_heard_chain: true,
			ch11_found_buried_voice: true,
		}, [], { currentChapter: 11 }));

		await game.command('talk i am here');
		expect(await game.getFlag('ch11_replied')).toBe(true);
		expect(await game.getFlag('ch11_player_message')).toBe('i am here');
	});

	test('cannot go forward before replying', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.0', {
			...allNames,
			ch11_heard_chain: true,
			ch11_found_buried_voice: true,
		}, [], { currentChapter: 11 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('11.0');
		expect(await game.getFlag('ch11_seal_attempts')).toBe(1);
	});

	test('go forward after reply reaches oldest message', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.0', {
			...allNames,
			ch11_heard_chain: true,
			ch11_found_buried_voice: true,
			ch11_replied: true,
		}, [], { currentChapter: 11 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('11.1');
	});

	test('read oldest message', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.1', {
			...allNames,
			ch11_replied: true,
		}, [], { currentChapter: 11 }));

		await game.command('examine message');
		expect(await game.getFlag('ch11_read_oldest')).toBe(true);
	});

	test('go forward after reading leads to sunken temple', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.1', {
			...allNames,
			ch11_replied: true,
			ch11_read_oldest: true,
		}, [], { currentChapter: 11 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('12.0');
	});
});

test.describe('Chapter 12 — The Sunken Temple', () => {
	test('descent to hologram hall', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('12.0', { ...allNames }, [], { currentChapter: 12 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('12.1');
	});

	test('tune bells reveals name', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('12.0', { ...allNames }, [], { currentChapter: 12 }));

		await game.command('turn bell');
		expect(await game.getFlag('ch12_bells_tuned')).toBe(true);
	});

	test('use hand activates first pair (offering)', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('12.1', { ...allNames }, [], { currentChapter: 12 }));

		await game.command('use hand');
		expect(await game.getFlag('ch12_hands_first')).toBe(true);
	});

	test('east passage leads to alcove', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('12.1', { ...allNames }, [], { currentChapter: 12 }));

		await game.command('go east');
		expect(await game.getCurrentRoom()).toBe('12.2');
	});

	test('clear growth reveals second pair of hands', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('12.2', { ...allNames }, [], { currentChapter: 12 }));

		await game.command('clear coral');
		expect(await game.getFlag('ch12_second_cleared')).toBe(true);
	});

	test('use hand on second pair (holding)', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('12.2', {
			...allNames,
			ch12_second_cleared: true,
			ch12_hands_first: true,
		}, [], { currentChapter: 12 }));

		await game.command('use hand');
		expect(await game.getFlag('ch12_hands_second')).toBe(true);
	});

	test('door opens when both pairs activated in order', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('12.1', {
			...allNames,
			ch12_hands_first: true,
			ch12_hands_second: true,
		}, [], { currentChapter: 12 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('13.0');
	});

	test('door blocked without both pairs', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('12.1', {
			...allNames,
			ch12_hands_first: true,
		}, [], { currentChapter: 12 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('12.1');
	});

	test('full temple solve: first hands, alcove, second hands, through door', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('12.1', { ...allNames }, [], { currentChapter: 12 }));

		await game.command('use hand');
		expect(await game.getFlag('ch12_hands_first')).toBe(true);

		await game.command('go east');
		await game.command('clear coral');
		await game.command('use hand');
		expect(await game.getFlag('ch12_hands_second')).toBe(true);

		await game.command('go back');
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('13.0');
	});
});

test.describe('Chapter 13 — The Frozen North', () => {
	test('examine crabs reveals patterns', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.0', { ...allNames }, [], { currentChapter: 13 }));

		await game.command('examine crab');
		expect(await game.getFlag('ch13_saw_patterns')).toBe(true);
	});

	test('north reaches the siege', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.0', { ...allNames }, [], { currentChapter: 13 }));

		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('13.1');
	});

	test('place patterns in order: descended, broke, searched, built', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.1', { ...allNames, ch13_saw_patterns: true }, [], { currentChapter: 13 }));

		await game.command('use descended');
		expect(await game.getFlag('ch13_input_count')).toBe(1);

		await game.command('use broke');
		expect(await game.getFlag('ch13_input_count')).toBe(2);

		await game.command('use searched');
		expect(await game.getFlag('ch13_input_count')).toBe(3);

		await game.command('use built');
		expect(await game.getFlag('ch13_input_count')).toBe(4);
		expect(await game.getFlag('ch13_gate_waiting')).toBe(true);
	});

	test('wrong order resets input', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.1', { ...allNames, ch13_saw_patterns: true }, [], { currentChapter: 13 }));

		await game.command('use descended');
		await game.command('use built');
		expect(await game.getFlag('ch13_input_count')).toBe(0);
	});

	test('wait at gate_waiting reveals fifth glyph and opens gate', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.1', {
			...allNames,
			ch13_gate_waiting: true,
			ch13_input_count: 4,
		}, [], { currentChapter: 13 }));

		await game.command('wait');
		expect(await game.getFlag('ch13_message_read')).toBe(true);
	});

	test('fighting crabs fails', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.1', { ...allNames }, [], { currentChapter: 13 }));

		await game.command('fight crab');
		expect(await game.getFlag('ch13_fight_attempts')).toBeGreaterThanOrEqual(1);
	});

	test('enter throne room', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.1', {
			...allNames,
			ch13_message_read: true,
		}, [], { currentChapter: 13 }));

		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('13.2');
	});

	test('clear frost from throne', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.2', { ...allNames, ch13_message_read: true }, [], { currentChapter: 13 }));

		await game.command('rub frost');
		expect(await game.getFlag('ch13_throne_revealed')).toBe(true);
	});

	test('touch figure at throne', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.2', {
			...allNames,
			ch13_message_read: true,
			ch13_throne_revealed: true,
		}, [], { currentChapter: 13 }));

		await game.command('use figure');
		expect(await game.getFlag('ch13_figure_touched')).toBe(true);
	});

	test('leave frozen north to mirror maze', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.3', {
			...allNames,
			ch13_message_read: true,
			ch13_figure_touched: true,
		}, [], { currentChapter: 13 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('14.0');
	});
});
