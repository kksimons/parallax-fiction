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

test.describe('Inventory display', () => {

	test('inventory panel shows CARRY label', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		const text = await game.page.locator('.inv-strip').textContent();
		expect(text).toContain('CARRY');
	});

	test('inventory panel shows item names as badges', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.1', {}, ['flashlight', 'decoder_ring']));
		const badges = await game.inventory();
		expect(badges).toContain('Flashlight');
		expect(badges).toContain('Decoder Ring');
	});

	test('empty inventory shows "nothing"', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', {}, []));
		const text = await game.page.locator('.inv-strip').textContent();
		expect(text).toContain('nothing');
	});

	test('i command shows inventory text', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.1', {}, ['flashlight', 'decoder_ring']));
		await game.command('i');
		const output = await game.getOutputText();
		expect(output).toContain('carrying');
		expect(output).toContain('Flashlight');
		expect(output).toContain('Decoder Ring');
	});

	test('inventory command shows inventory text', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.1', {}, ['flashlight']));
		await game.command('inventory');
		const output = await game.getOutputText();
		expect(output).toContain('Flashlight');
	});

	test('empty inventory via command shows "carrying nothing"', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', {}, []));
		await game.command('i');
		const output = await game.getOutputText();
		expect(output).toContain('nothing');
	});
});

test.describe('Item aliases', () => {

	test('flashlight responds to "torch" alias in room 1.3', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.3', { '1.3_lit': false }, ['flashlight']));
		await game.command('use torch');
		expect(await game.getFlag('1.3_lit')).toBe(true);
	});

	test('flashlight responds to "light" alias', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.3', { '1.3_lit': false }, ['flashlight']));
		await game.command('use light');
		expect(await game.getFlag('1.3_lit')).toBe(true);
	});

	test('golden chalice responds to "cup" alias', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.4', { passage_lit: true, door_pushed: true }, ['flashlight']));
		await game.command('take cup');
		expect(await game.inventory()).toContain('Golden Chalice');
	});

	test('look at flashlight in room 1.1 gives room-specific description', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.1', {}, ['flashlight']));
		await game.command('look flashlight');
		const output = await game.getOutputText();
		expect(output).toContain('heavy metal flashlight');
	});

	test('examine flashlight in room 1.1 gives room-specific description', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.1', {}, ['flashlight']));
		await game.command('examine flashlight');
		const output = await game.getOutputText();
		expect(output).toContain('heavy metal flashlight');
	});
});

test.describe('Crafting system', () => {

	test('craft signal antenna from iron filing + copper wire', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.1', {}, ['flashlight', 'iron_filing', 'copper_wire'], { worldPhase: 2 }));
		await game.command('combine iron filing with copper wire');
		expect(await game.inventory()).toContain('Signal Antenna');
		expect(await game.inventory()).not.toContain('Iron Filing');
		expect(await game.inventory()).not.toContain('Copper Wire');
	});

	test('craft resonance lens from glass shard + resonant crystal', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.1', {}, ['flashlight', 'glass_shard', 'resonant_crystal'], { worldPhase: 2 }));
		await game.command('merge glass shard with resonant crystal');
		expect(await game.inventory()).toContain('Resonance Lens');
	});

	test('craft dreamfire from poppy petal + flame vial', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.1', {}, ['flashlight', 'poppy_petal', 'flame_vial'], { worldPhase: 2 }));
		await game.command('fuse poppy petal with flame vial');
		expect(await game.inventory()).toContain('Dreamfire');
	});

	test('craft voice catcher from signal antenna + resonance lens', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.1', {}, ['flashlight', 'signal_antenna', 'resonance_lens'], { worldPhase: 2 }));
		await game.command('combine signal antenna with resonance lens');
		expect(await game.inventory()).toContain('Voice Catcher');
	});

	test('craft without ingredients fails', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.1', {}, ['flashlight'], { worldPhase: 2 }));
		await game.command('combine iron filing with copper wire');
		expect(await game.inventory()).not.toContain('Signal Antenna');
		const output = await game.getOutputText();
		expect(output).toMatch(/need both|need:/i);
	});

	test('craft incompatible items fails', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.1', {}, ['flashlight', 'iron_filing', 'poppy_petal'], { worldPhase: 2 }));
		await game.command('combine iron filing with poppy petal');
		expect(await game.inventory()).not.toContain('Signal Antenna');
		const output = await game.getOutputText();
		expect(output).toMatch(/don't combine/i);
	});

	test('craft with missing second item', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.1', {}, ['flashlight', 'iron_filing'], { worldPhase: 2 }));
		await game.command('combine iron filing');
		const output = await game.getOutputText();
		expect(output).toMatch(/don't combine|combine what|need:/i);
	});

	test('craft verb button fills "combine"', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.clickVerb('CRAFT');
		await game.input.waitFor({ state: 'visible' });
		const value = await game.input.inputValue();
		expect(value).toContain('combine');
	});

	test('craftable items get visual indicator in inventory', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.1', {}, ['flashlight', 'iron_filing', 'copper_wire'], { worldPhase: 2 }));
		const craftableBadges = await game.page.locator('.inv-badge.craftable').count();
		expect(craftableBadges).toBeGreaterThanOrEqual(2);
	});

	test('non-craftable items do not get indicator', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.1', {}, ['flashlight'], { worldPhase: 2 }));
		const craftableBadges = await game.page.locator('.inv-badge.craftable').count();
		expect(craftableBadges).toBe(0);
	});
});

test.describe('Take/drop mechanics', () => {

	test('take item adds to inventory and sets room flag', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.4', { '1.3_lit': true }, ['flashlight']));
		await game.command('take chalice');
		expect(await game.inventory()).toContain('Golden Chalice');
		expect(await game.getFlag('1.4_taken')).toBe(true);
	});

	test('take same item twice gives duplicate message', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.4', { '1.3_lit': true, '1.4_taken': true, '1.4_solved': true }, ['flashlight', 'golden_chalice', 'decoder_ring']));
		await game.command('take chalice');
		const inv = await game.inventory();
		expect(inv.filter(i => i.includes('Chalice')).length).toBe(1);
	});

	test('drop chalice removes from inventory', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.4', { '1.3_lit': true, '1.4_taken': true }, ['flashlight', 'golden_chalice']));
		await game.command('drop chalice');
		expect(await game.inventory()).not.toContain('Golden Chalice');
	});

	test('drop protected item (decoder ring) does not remove it', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.1', {}, ['flashlight', 'decoder_ring'], { worldPhase: 2 }));
		await game.command('drop decoder ring');
		const ringState = (await game.getState()).inventory as string[];
		expect(ringState).toContain('decoder_ring');
	});
});

test.describe('Decoder ring', () => {

	test('decoder ring reveals hidden text in room 1.3', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.3', { passage_lit: true, door_pushed: true }, ['flashlight', 'decoder_ring']));
		await game.command('use ring');
		const output = await game.getOutputText();
		expect(output).toContain('She built three worlds');
	});

	test('decoder ring reveals hidden text in room 1.4', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.4', { passage_lit: true, door_pushed: true }, ['flashlight', 'decoder_ring']));
		await game.command('use ring');
		const output = await game.getOutputText();
		expect(output).toContain('gold was never the treasure');
	});

	test('decoder ring gives generic response in rooms without hidden text', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.1', {}, ['flashlight', 'decoder_ring']));
		await game.command('use ring');
		const output = await game.getOutputText();
		expect(output).toMatch(/don't align|nothing/i);
	});

	test('decoder ring works with "decoder" alias', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.3', { passage_lit: true, door_pushed: true }, ['flashlight', 'decoder_ring']));
		await game.command('use decoder');
		const output = await game.getOutputText();
		expect(output).toContain('She built three worlds');
	});
});

test.describe('Listen fallback (non-room-specific)', () => {

	test('listen in Part 1 gives void beep description', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.command('listen');
		const output = await game.getOutputText();
		expect(output).toContain('beep');
	});

	test('listen in Part 2 gives pollen beep description', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('2.1', { slept: true }, ['flashlight'], { worldPhase: 2 }));
		await game.command('listen');
		const output = await game.getOutputText();
		expect(output).toContain('beep');
	});
});
