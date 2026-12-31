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
		worldPhase: 1,
		turnCount: 30,
		...extra,
	};
}

async function startAtRoom(game: GamePage, state: ReturnType<typeof makeState>) {
	await game.goto();
	await game.page.evaluate((s) => {
		localStorage.setItem('parallax_save_v1', JSON.stringify(s));
	}, state);
	await game.page.reload();
	await game.input.waitFor({ state: 'visible' });
}

test.describe('Midgame chapters', () => {
	test('Ch 11 — whispering caves wall messages', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('11.0', {}, [], {
			currentChapter: 11,
			worldPhase: 3,
			flags: {
				knows_name_kalessin: true,
				knows_name_estar: true,
				knows_name_verreth: true,
				knows_name_hadir: true,
				knows_name_karak: true,
			},
		}));

		expect(await game.getCurrentRoom()).toBe('11.0');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(20);

		// Examine the wall to read messages
		await game.command('examine wall');
		expect(await game.hasText('scratch') || await game.hasText('message') || await game.hasText('voice')).toBeTruthy();
	});

	test('Ch 11 — listening reveals voices', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('11.0', {
			knows_name_kalessin: true,
			knows_name_estar: true,
			knows_name_verreth: true,
			knows_name_hadir: true,
			knows_name_karak: true,
		}, [], { worldPhase: 3 }));

		await game.command('listen');
		expect(await game.hasText('voice') || await game.hasText('hum') || await game.hasText('crystal')).toBeTruthy();
	});

	test('Ch 12 — sunken temple hands', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('12.0', {}, [], {
			currentChapter: 12,
			worldPhase: 3,
			flags: {
				knows_name_kalessin: true,
				knows_name_estar: true,
				knows_name_verreth: true,
				knows_name_hadir: true,
				knows_name_karak: true,
			},
		}));

		expect(await game.getCurrentRoom()).toBe('12.0');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(20);
	});

	test('Ch 14 — mirror maze has mirrors', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('14.0', {
			knows_name_kalessin: true,
			knows_name_estar: true,
			knows_name_verreth: true,
			knows_name_hadir: true,
			knows_name_karak: true,
		}, [], {
			currentChapter: 14,
			worldPhase: 3,
		}));

		expect(await game.getCurrentRoom()).toBe('14.0');
		const output = await game.getOutputText();
		expect(output.toLowerCase()).toContain('mirror');
	});

	test('Ch 14 — V9: LISTEN at mirror produces sound', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('14.0', {
			knows_name_kalessin: true,
			knows_name_estar: true,
			knows_name_verreth: true,
			knows_name_hadir: true,
			knows_name_karak: true,
		}, [], {
			currentChapter: 14,
			worldPhase: 3,
		}));

		// Try listening at the mirror
		await game.command('listen');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});

	test('Ch 15 — wasteland stones and gaps', async ({ page }) => {
		const game = new GamePage(page);
		await startAtRoom(game, makeState('15.0', {
			knows_name_kalessin: true,
			knows_name_estar: true,
			knows_name_verreth: true,
			knows_name_hadir: true,
			knows_name_karak: true,
		}, [], {
			currentChapter: 15,
			worldPhase: 3,
		}));

		expect(await game.getCurrentRoom()).toBe('15.0');
		await game.command('examine stones');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});
});
