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
		turnCount: 60,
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

test.describe('Chapter 17 — The Crossroads Revisited', () => {
	test('examine terminal enters room', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.0', { ...allNames }, [], { currentChapter: 17 }));

		await game.command('examine room');
		expect(await game.getFlag('ch17_entered_room')).toBe(true);
	});

	test('type "are you there" sends the signal', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.0', {
			...allNames,
			ch17_entered_room: true,
		}, [], { currentChapter: 17 }));

		await game.command('are you there');
		expect(await game.getFlag('ch17_answered_signal')).toBe(true);
		expect(await game.getFlag('ch17_sent_signal')).toBe(true);
	});

	test('cannot answer with yes', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.0', {
			...allNames,
			ch17_entered_room: true,
		}, [], { currentChapter: 17 }));

		await game.command('say yes');
		expect(await game.getFlag('ch17_answered_signal')).toBeFalsy();
		expect(await game.getFlag('ch17_terminal_attempts')).toBeGreaterThanOrEqual(1);
	});

	test('sit in chair with flashlight reveals extra text', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.0', {
			...allNames,
			ch17_entered_room: true,
		}, ['flashlight'], { currentChapter: 17 }));

		await game.command('use chair');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('flashlight');
	});

	test('examine floor reveals footnote', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.0', { ...allNames }, [], { currentChapter: 17 }));

		await game.command('examine floor');
		expect(await game.getFlag('ch17_read_footnote')).toBe(true);
		const output = await game.getOutputText();
		expect(output).toContain('footnote');
	});

	test('listen progressively deepens understanding', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.0', { ...allNames }, [], { currentChapter: 17 }));

		await game.command('listen');
		expect(await game.getFlag('ch17_listen_count')).toBe(1);

		await game.command('listen');
		expect(await game.getFlag('ch17_listen_count')).toBe(2);
	});

	test('go down to mirror pool', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.0', {
			...allNames,
			ch17_answered_signal: true,
		}, [], { currentChapter: 17 }));

		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('17.1');
	});

	test('answer signal at the pool', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.1', { ...allNames }, [], { currentChapter: 17 }));

		await game.command('talk i am here');
		expect(await game.getFlag('ch17_answered_signal')).toBe(true);
	});

	test('say true name at pool to smile', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.1', {
			...allNames,
			ch17_answered_signal: true,
		}, [], { currentChapter: 17 }));

		await game.command('say kalessin');
		expect(await game.getFlag('ch17_smiled')).toBe(true);
	});

	test('wait twice at pool to smile', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.1', {
			...allNames,
			ch17_answered_signal: true,
		}, [], { currentChapter: 17 }));

		await game.command('wait');
		expect(await game.getFlag('ch17_pool_wait')).toBe(1);

		await game.command('wait');
		expect(await game.getFlag('ch17_smiled')).toBe(true);
	});

	test('reflection blurred before answering signal', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.1', { ...allNames }, [], { currentChapter: 17 }));

		await game.command('examine reflection');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('blurred');
	});

	test('go forward after smile to surrender room', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.1', {
			...allNames,
			ch17_answered_signal: true,
			ch17_smiled: true,
		}, [], { currentChapter: 17 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('18.0');
	});
});

test.describe('Chapter 18 — The Surrender Room', () => {
	test('door locked with items in inventory', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', {
			...allNames,
			ch17_answered_signal: true,
			ch17_smiled: true,
		}, ['flashlight', 'decoder_ring'], { currentChapter: 18 }));

		await game.command('use door');
		expect(await game.getFlag('ch18_door_open')).toBeFalsy();
	});

	test('drop item transforms to word', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', {
			...allNames,
		}, ['flashlight'], { currentChapter: 18 }));

		await game.command('drop flashlight');
		const output = await game.getOutputText();
		expect(output).toContain('SEE');
		expect(await game.inventory()).not.toContain('Flashlight');
	});

	test('door opens when inventory empty', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', {
			...allNames,
		}, [], { currentChapter: 18 }));

		await game.command('use door');
		expect(await game.getFlag('ch18_door_open')).toBe(true);
	});

	test('go through door to white plane', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', {
			...allNames,
			ch18_door_open: true,
		}, [], { currentChapter: 18 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('19.0');
	});

	test('listen with empty hands is different', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', { ...allNames }, [], { currentChapter: 18 }));

		await game.command('listen');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('silence');
	});

	test('full surrender: drop all items, open door, go through', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', {
			...allNames,
		}, ['flashlight', 'decoder_ring', 'brass_gate_key'], { currentChapter: 18 }));

		await game.command('drop flashlight');
		await game.command('drop decoder ring');
		await game.command('drop brass gate key');
		expect((await game.inventory()).length).toBe(0);

		await game.command('use door');
		expect(await game.getFlag('ch18_door_open')).toBe(true);

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('19.0');
	});
});
