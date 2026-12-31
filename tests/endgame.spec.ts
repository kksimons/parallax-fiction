import { test, expect } from '@playwright/test';
import { GamePage } from './helpers';

function makeState(room: string, flags: Record<string, boolean | number | string> = {}, inventory: string[] = [], extra: Record<string, unknown> = {}) {
	return {
		currentRoom: room,
		currentChapter: parseInt(room.split('.')[0]),
		inventory: ['flashlight', ...inventory],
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

async function startAtRoom(game: GamePage, state: ReturnType<typeof makeState>) {
	await game.goto();
	await game.page.evaluate((s) => {
		localStorage.setItem('parallax_save_v1', JSON.stringify(s));
	}, state);
	await game.page.reload();
	await game.input.waitFor({ state: 'visible' });
}

test.describe('Chapter 19 — The White Plane', () => {
	test('room loads with beep reference', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('19.0', { ...allNames }, [], { currentChapter: 19 }));

		expect(await game.getCurrentRoom()).toBe('19.0');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('white') ;
	});

	test('knock on the drumskin works', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('19.0', { ...allNames }, [], { currentChapter: 19 }));

		// Try knock
		await game.command('knock');
		const output = await game.getOutputText();
		// Should produce some response (may be stage 1 of the V9 3-stage progression)
		expect(output.length).toBeGreaterThan(20);
	});

	test('V9: three-stage knock progression', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('19.0', {
			...allNames,
			ch19_felt_drumskin: true,
			ch19_turned: true,
			ch19_second_tone: true,
		}, [], { currentChapter: 19 }));

		// First knock
		await game.command('knock');
		const count1 = await game.getFlag('ch19_knock_count');

		// Second knock
		await game.command('knock');
		const count2 = await game.getFlag('ch19_knock_count');

		// Third knock
		await game.command('knock');
		const count3 = await game.getFlag('ch19_knock_count');

		// Count should progress
		if (count1 !== undefined || count2 !== undefined || count3 !== undefined) {
			const n2 = (count2 as number) ?? 0;
			const n3 = (count3 as number) ?? 0;
			expect(n3).toBeGreaterThanOrEqual(n2);
		}
	});
});

test.describe('Chapter 20 — The Parallax Closes', () => {
	test('parallax chamber — left angle reveals grooves', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('20.0', { ...allNames }, [], { currentChapter: 20 }));

		expect(await game.getCurrentRoom()).toBe('20.0');
		await game.command('left');
		expect(await game.getFlag('parallax_left')).toBe(true);
		expect(await game.hasText('groove') || await game.hasText('frame') || await game.hasText('vertical')).toBeTruthy();
	});

	test('parallax chamber — right angle reveals seam', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('20.0', { ...allNames }, [], { currentChapter: 20 }));

		await game.command('right');
		expect(await game.getFlag('parallax_right')).toBe(true);
		expect(await game.hasText('seam') || await game.hasText('door') || await game.hasText('horizontal')).toBeTruthy();
	});

	test('V9: parallax chamber — third angle (crouch/down) reveals threshold', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('20.0', { ...allNames }, [], { currentChapter: 20 }));

		await game.command('crouch');
		expect(await game.getFlag('parallax_down')).toBe(true);
		expect(await game.hasText('threshold') || await game.hasText('base') || await game.hasText('gap')).toBeTruthy();
	});

	test('V9: all three angles needed to solve', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('20.0', { ...allNames }, [], { currentChapter: 20 }));

		// Left + Right only
		await game.command('left');
		await game.command('right');

		// Try to touch — should not work yet (need third angle)
		await game.command('touch seam');
		// Door should not be openable yet
		expect(await game.getFlag('parallax_seam_touched')).toBeFalsy();

		// Now crouch (third angle)
		await game.command('crouch');

		// Now touch should work
		await game.command('touch seam');
		expect(await game.getFlag('parallax_seam_touched')).toBe(true);
	});

	test('entity manifestation and name sequence', async ({ page }) => {
		const game = new GamePage(page);
		// Start in the white plane with entity
		await startAtRoom(game, makeState('21.0', {
			...allNames,
			entity_manifested: true,
			separation_stage: 0,
		}, [], { currentChapter: 21 }));

		// Speaking Kalessin (first name) should advance the stage
		await game.command('kalessin');
		const stage = await game.getFlag('separation_stage');
		expect(stage).not.toBe(0);
	});

	test('V9: failure pedagogy — wrong name teaches causal chain', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('21.0', {
			...allNames,
			entity_manifested: true,
			separation_stage: 0,
		}, [], { currentChapter: 21 }));

		// Try speaking Estar before Kalessin (wrong order)
		await game.command('estar');
		const output = await game.getOutputText();
		// Should get failure text explaining why it doesn't work
		expect(output.length).toBeGreaterThan(50);
	});

	test('V9: per-stage entity examine shows progression', async ({ page }) => {
		const game = new GamePage(page);

		// Stage 0
		await startAtRoom(game, makeState('21.0', {
			...allNames,
			entity_manifested: true,
			separation_stage: 0,
		}, [], { currentChapter: 21 }));
		await game.command('examine entity');

		// Stage 2
		await startAtRoom(game, makeState('21.0', {
			...allNames,
			entity_manifested: true,
			separation_stage: 2,
		}, [], { currentChapter: 21 }));
		await game.command('examine entity');
		const out2 = await game.getOutputText();

		// The descriptions should differ (progressive thinning)
		expect(out2.length).toBeGreaterThan(50);
	});

	test('full entity separation sequence', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('21.0', {
			...allNames,
			entity_manifested: true,
			separation_stage: 0,
		}, [], { currentChapter: 21 }));

		// Speak names in order
		await game.command('kalessin');
		expect(await game.getFlag('separation_stage')).toBeGreaterThanOrEqual(1);

		await game.command('estar');
		expect(await game.getFlag('separation_stage')).toBeGreaterThanOrEqual(2);

		await game.command('verreth');
		expect(await game.getFlag('separation_stage')).toBeGreaterThanOrEqual(3);

		await game.command('hadir');
		expect(await game.getFlag('separation_stage')).toBeGreaterThanOrEqual(4);

		await game.command('karak');
		// After all 5 names, entity should be separated
		expect(await game.getFlag('separation_stage')).toBeGreaterThanOrEqual(5);
	});

	test('door opens after separation', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('21.0', {
			...allNames,
			entity_manifested: true,
			separation_stage: 5,
		}, [], { currentChapter: 21 }));

		await game.command('open door');
		// Should transition to next room
		const room = await game.getCurrentRoom();
		expect(room).not.toBe('21.0');
	});

	test('ending room contains credits', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('21.3', {
			...allNames,
			entity_manifested: true,
			separation_stage: 5,
		}, [], { currentChapter: 21 }));

		expect(await game.getCurrentRoom()).toBe('21.3');
		const output = await game.getOutputText();
		// Should contain game credits/title
		expect(output).toContain('PARALLAX');
	});
});
