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
		worldPhase: 4,
		turnCount: 50,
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

test.describe('Chapter 14 — The Mirror Maze', () => {
	test('examine falling mirror', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.0', { ...allNames }, [], { currentChapter: 14 }));

		await game.command('examine falling');
		expect(await game.getFlag('ch14_mirror_falling')).toBe(true);
	});

	test('examine sleeping mirror', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.0', { ...allNames }, [], { currentChapter: 14 }));

		await game.command('examine sleeping');
		expect(await game.getFlag('ch14_mirror_sleeping')).toBe(true);
	});

	test('V9: listen at specific mirror reveals sound', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.0', { ...allNames }, [], { currentChapter: 14 }));

		await game.command('listen falling');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('wind');
	});

	test('cannot examine self before 3 mirrors', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.0', { ...allNames }, [], { currentChapter: 14 }));

		await game.command('examine myself');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('unexamined');
		expect(await game.getFlag('ch14_saw_present')).toBeFalsy();
	});

	test('examine 3 mirrors then self reveals present', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.0', { ...allNames }, [], { currentChapter: 14 }));

		await game.command('examine falling');
		await game.command('examine sleeping');
		await game.command('examine cracking');
		await game.command('examine myself');
		expect(await game.getFlag('ch14_saw_present')).toBe(true);
	});

	test('cannot walk through without seeing present', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.0', {
			...allNames,
			ch14_mirror_falling: true,
			ch14_last_mirror: 'falling',
		}, [], { currentChapter: 14 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('14.0');
	});

	test('walk through present mirror to corridor', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.0', {
			...allNames,
			ch14_saw_present: true,
		}, [], { currentChapter: 14 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('14.1');
	});

	test('examine independent reflection', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.1', { ...allNames, ch14_saw_present: true }, [], { currentChapter: 14 }));

		await game.command('examine figure');
		expect(await game.getFlag('ch14_reflection_encountered')).toBe(true);
	});

	test('talk to reflection 3 times assembles full sentence', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.1', {
			...allNames,
			ch14_saw_present: true,
			ch14_reflection_encountered: true,
			ch14_talk_count: 0,
		}, [], { currentChapter: 14 }));

		await game.command('talk figure');
		expect(await game.getFlag('ch14_talk_count')).toBe(1);

		await game.command('talk figure');
		expect(await game.getFlag('ch14_talk_count')).toBe(2);

		await game.command('talk figure');
		expect(await game.getFlag('ch14_talk_count')).toBe(3);
		const output = await game.getOutputText();
		expect(output).toContain('come back');
	});

	test('forward past reflection to handprint', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.1', {
			...allNames,
			ch14_saw_present: true,
			ch14_reflection_encountered: true,
		}, [], { currentChapter: 14 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('14.2');
	});

	test('examine handprint reveals offset', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.2', { ...allNames }, [], { currentChapter: 14 }));

		await game.command('examine handprint');
		expect(await game.getFlag('ch14_examined_handprint')).toBe(true);
	});

	test('turn left twice aligns hands', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.2', {
			...allNames,
			ch14_examined_handprint: true,
			ch14_alignment: 2,
		}, [], { currentChapter: 14 }));

		await game.command('turn left');
		expect(await game.getFlag('ch14_alignment')).toBe(1);

		await game.command('turn left');
		expect(await game.getFlag('ch14_alignment')).toBe(0);
	});

	test('place hand when aligned', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.2', {
			...allNames,
			ch14_examined_handprint: true,
			ch14_alignment: 0,
		}, [], { currentChapter: 14 }));

		await game.command('use hand');
		expect(await game.getFlag('ch14_handprint_placed')).toBe(true);
	});

	test('V9: listen at handprint reveals figure reaching', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.2', {
			...allNames,
			ch14_examined_handprint: true,
		}, [], { currentChapter: 14 }));

		await game.command('listen');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('reach');
	});

	test('forward to exit mirror then through to wasteland', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.3', {
			...allNames,
			ch14_handprint_placed: true,
		}, [], { currentChapter: 14 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('15.0');
	});
});

test.describe('Chapter 16 — The Signal Tower', () => {
	test('examine console decodes first message', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('16.0', { ...allNames }, [], { currentChapter: 16 }));

		await game.command('examine console');
		expect(await game.getFlag('ch16_decoded')).toBe(true);
		const output = await game.getOutputText();
		expect(output).toContain('ARE YOU THERE');
	});

	test('go up to amplifier room', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('16.0', { ...allNames }, [], { currentChapter: 16 }));

		await game.command('go up');
		expect(await game.getCurrentRoom()).toBe('16.1');
	});

	test('activate three relays', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('16.1', { ...allNames }, [], { currentChapter: 16 }));

		await game.command('use relay');
		expect(await game.getFlag('ch16_relays')).toBe(1);

		await game.command('use relay');
		expect(await game.getFlag('ch16_relays')).toBe(2);

		await game.command('use relay');
		expect(await game.getFlag('ch16_relays')).toBe(3);
	});

	test('go up to antenna with all relays', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('16.1', { ...allNames, ch16_relays: 3 }, [], { currentChapter: 16 }));

		await game.command('go up');
		expect(await game.getCurrentRoom()).toBe('16.2');
	});

	test('calibrate antenna decodes first signal as voice', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('16.2', { ...allNames }, [], { currentChapter: 16 }));

		await game.command('turn dial');
		expect(await game.getFlag('ch16_calibrated')).toBe(true);
		const output = await game.getOutputText();
		expect(output).toContain('I LOVE YOU');
	});

	test('V9: tune to carrier wave decodes second signal', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('16.2', {
			...allNames,
			ch16_calibrated: true,
		}, [], { currentChapter: 16 }));

		await game.command('turn dial');
		expect(await game.getFlag('ch16_second_decoded')).toBe(true);
		const output = await game.getOutputText();
		expect(output).toContain('RECEIVED');
	});

	test('descend to crossroads revisited', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('16.2', {
			...allNames,
			ch16_calibrated: true,
			ch16_second_decoded: true,
		}, [], { currentChapter: 16 }));

		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('17.0');
	});
});
