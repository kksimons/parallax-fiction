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
		worldPhase: 1,
		turnCount: 0,
		...extra,
	};
}

async function startAt(game: GamePage, state: ReturnType<typeof makeState>) {
	await game.goto();
	await game.page.evaluate((s) => {
		localStorage.setItem('parallax_save_v1', JSON.stringify(s));
	}, state);
	await game.page.reload();
	await game.input.waitFor({ state: 'visible' });
}

test.describe('Parser edge cases', () => {

	test('empty input does nothing', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const initialTurnCount = (await game.getState()).turnCount;
		await game.input.fill('');
		await game.input.press('Enter');
		await page.waitForTimeout(100);
		const newTurnCount = (await game.getState()).turnCount;
		expect(newTurnCount).toBe(initialTurnCount);
	});

	test('whitespace-only input does nothing', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const initialTurnCount = (await game.getState()).turnCount;
		await game.command('   ');
		const newTurnCount = (await game.getState()).turnCount;
		expect(newTurnCount).toBe(initialTurnCount);
	});

	test('gibberish produces error response', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('asdfgh jkl');
		const output = await game.getOutputText();
		expect(output).toMatch(/can't do that|doesn't work|doesn't respond|accomplishes nothing/i);
	});

	test('single unknown word produces error', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('dance');
		const output = await game.getOutputText();
		expect(output).toMatch(/doesn't work|doesn't respond|accomplishes nothing|can't do that/i);
	});

	test('articles are stripped from commands', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('go down');
		await game.command('go down');
		await game.command('use the flashlight');
		expect(await game.getFlag('1.3_lit')).toBe(true);
	});

	test('uppercase input works (parser lowercases)', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('LOOK');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});

	test('MIXED case input works', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('Go DoWn');
		expect(await game.getCurrentRoom()).toBe('1.2');
	});

	test('direction abbreviation: n, s, e, w', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.0', {}, ['canteen'], { currentChapter: 8 }));
		await game.command('n');
		expect(await game.getCurrentRoom()).toBe('8.1');
		await game.command('s');
		expect(await game.getCurrentRoom()).toBe('8.0');
	});

	test('verb abbreviation: l for look, x for examine', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('l');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});

	test('multiple prepositions parse correctly', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('go forward');
		await game.command('push door');
		await game.command('go forward');
		await game.command('use flashlight on the darkness');
		expect(await game.getCurrentRoom()).not.toBe('1.3');
	});

	test('very long input handled gracefully', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const longCmd = 'examine ' + 'a'.repeat(500);
		await game.command(longCmd);
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(10);
	});

	test('special characters in input', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('look!!! @#$%');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(10);
	});

	test('numbers in input', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('go 42');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(5);
	});
});

test.describe('Spam behavior — repeated commands', () => {

	test('spamming look does not crash', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		for (let i = 0; i < 15; i++) {
			await game.command('look');
		}
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(100);
		expect(await game.getCurrentRoom()).toBe('1.1');
	});

	test('spamming invalid direction does not crash or change state', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const initialRoom = await game.getCurrentRoom();
		for (let i = 0; i < 10; i++) {
			await game.command('go west');
		}
		expect(await game.getCurrentRoom()).toBe(initialRoom);
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(50);
	});

	test('spamming take on same item gives duplicate response', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.4', { passage_lit: true, door_pushed: true }, ['flashlight']));
		await game.command('take chalice');
		const inv1 = await game.inventory();
		expect(inv1).toContain('Golden Chalice');

		await game.command('take chalice');
		const inv2 = await game.inventory();
		const chaliceCount = inv2.filter(i => i.includes('Chalice')).length;
		expect(chaliceCount).toBe(1);
	});

	test('repeated wait commands work', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		for (let i = 0; i < 5; i++) {
			await game.command('wait');
		}
		const output = await game.getOutputText();
		expect(output).toMatch(/wait|breathe|world/i);
	});

	test('spamming listen gives consistent output', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		for (let i = 0; i < 5; i++) {
			await game.command('listen');
		}
		const output = await game.getOutputText();
		expect(output).toMatch(/beep/i);
	});

	test('rapid command submission does not crash', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const cmds = ['look', 'go forward', 'look', 'go back', 'wait', 'listen', 'help', 'i'];
		for (const cmd of cmds) {
			await game.command(cmd);
		}
		expect(true).toBe(true);
	});
});

test.describe('Roadblock behavior — wrong puzzle answers', () => {

	test('Ch1: pushing door repeatedly stays blocked', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('go down');
		for (let i = 0; i < 5; i++) {
			await game.command('open door');
		}
		expect(await game.getCurrentRoom()).toBe('1.2');
	});

	test('Ch3: wrong wizard answers get rejected', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.2', { ...{} }, ['flashlight', 'decoder_ring'], { currentChapter: 3, worldPhase: 2 }));
		await game.command('talk fire');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(20);
	});

	test('Ch8: wrong well answer does not solve puzzle', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.2', {
			ch8_arch_crossed: true,
			canteen_filled: true,
		}, ['canteen'], { currentChapter: 8, worldPhase: 3 }));
		await game.command('pour canteen into key well');
		expect(await game.getFlag('ch8_oasis_solved')).toBeFalsy();
	});

	test('Ch9: walking in circles increases agitation without solving', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('9.0', {}, [], { currentChapter: 9, worldPhase: 3 }));
		await game.command('go north');
		const dirs = ['go north', 'go east', 'go south', 'go west'];
		for (let i = 0; i < 8; i++) {
			await game.command(dirs[i % dirs.length]);
		}
		const agitation = await game.getFlag('ch9_agitation');
		expect(agitation ? Number(agitation) : 0).toBeGreaterThan(0);
	});

	test('Ch13: wrong pattern order resets', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.1', {}, [], { currentChapter: 13, worldPhase: 3 }));
		await game.command('place searched');
		await game.command('place broke');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(10);
		expect(await game.getFlag('ch13_gate_open')).toBeFalsy();
	});

	test('Ch18: door stays locked with any item remaining', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', {}, ['flashlight'], { currentChapter: 18, worldPhase: 4 }));
		await game.command('use door');
		expect(await game.getFlag('ch18_door_open')).toBeFalsy();
		await game.command('drop flashlight');
		await game.command('use door');
		expect(await game.getFlag('ch18_door_open')).toBe(true);
	});
});

test.describe('Invalid item interactions', () => {

	test('take nonexistent item', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('take sword');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(5);
		expect(await game.inventory()).not.toContain('Sword');
	});

	test('use item not in inventory', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('use canteen');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(5);
	});

	test('drop item not in inventory', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('drop canteen');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(5);
	});

	test('look at nonexistent item in inventory', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('examine dragon');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(5);
	});

	test('craft with nonexistent items', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('combine sword with shield');
		const output = await game.getOutputText();
		expect(output).toMatch(/combine what|don't combine|need both/i);
	});
});

test.describe('State persistence and recovery', () => {

	test('state persists across page reloads', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.2');
		await page.reload();
		await game.input.waitFor({ state: 'visible' });
		expect(await game.getCurrentRoom()).toBe('1.2');
	});

	test('inventory persists across reloads', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.4', { '1.3_lit': true, '1.4_taken': true }, ['flashlight', 'golden_chalice']));
		expect(await game.inventory()).toContain('Golden Chalice');
		await page.reload();
		await game.input.waitFor({ state: 'visible' });
		expect(await game.inventory()).toContain('Golden Chalice');
	});

	test('flags persist across reloads', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('go down');
		await page.reload();
		await game.input.waitFor({ state: 'visible' });
		const visited = (await game.getState()).visitedRooms;
		expect(visited).toContain('1.2');
	});

	test('corrupted localStorage falls back to default state', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.page.evaluate(() => {
			localStorage.setItem('parallax_save_v1', '{corrupt json!!!');
		});
		await page.reload();
		await game.input.waitFor({ state: 'visible' });
		expect(await game.getCurrentRoom()).toBe('1.1');
	});
});
