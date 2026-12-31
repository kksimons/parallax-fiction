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

const allNames = {
	knows_name_kalessin: true,
	knows_name_estar: true,
	knows_name_verreth: true,
	knows_name_hadir: true,
	knows_name_karak: true,
};

test.describe('Cross-chapter traversal — every boundary transition', () => {

	test('Ch1→Ch2: enter pool from 1.5 reaches 2.1', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('1.5', {}, ['flashlight', 'decoder_ring']));
		await game.command('enter pool');
		expect(await game.getCurrentRoom()).toBe('2.1');
	});

	test('Ch2→Ch3: from 2.5 cliff enters cave 3.1', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('2.5', { ...allNames, slept: true, ch2_conch_listened: true }, ['flashlight', 'decoder_ring', 'conch_shell']));
		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('3.1');
	});

	test('Ch3→Ch4: from 3.13 far side enters balloon field 4.1', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('3.13', {
			...allNames,
			wizard_freed: true,
		}, ['flashlight', 'decoder_ring', 'conch_shell'], { worldPhase: 2 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('4.1');
	});

	test('Ch4→Ch5: from 4.3 enters cloud sea 5.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('4.3', {
			...allNames,
			'4.1_key': true, '4.1_flame': true, '4.1_mirror': true, '4.1_heart': true,
			'4.2_fifth': true,
		}, ['flashlight', 'decoder_ring'], { worldPhase: 3 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('5.0');
	});

	test('Ch5→Ch6: from 5.2 enters storm 6.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('5.2', { ...allNames }, ['flashlight', 'decoder_ring'], { worldPhase: 3 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('6.0');
	});

	test('Ch6→Ch7: from 6.1 with signal understood enters glass city 7.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('6.1', {
			...allNames,
			ch6_heard_melody: true,
			ch6_refound_melody: true,
			ch6_held_toy: true,
			ch6_understood_signal: true,
		}, ['flashlight', 'decoder_ring'], { worldPhase: 3 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('7.0');
	});

	test('Ch7→Ch8: from 7.1 core room enters drylands 8.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('7.1', {
			...allNames,
			ch7_solved: true,
		}, ['flashlight', 'decoder_ring'], { worldPhase: 3 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('8.0');
	});

	test('Ch8→Ch9: from 8.3 mirage enters labyrinth 9.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('8.3', {
			...allNames,
			ch8_oasis_solved: true,
			ch8_mirage_resolved: true,
		}, ['flashlight', 'decoder_ring', 'canteen'], { worldPhase: 3 }));
		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('9.0');
	});

	test('Ch9→Ch10: from 9.2 center enters clockwork garden 10.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('9.2', {
			...allNames,
			ch9_maze_dissolved: true,
		}, ['flashlight', 'decoder_ring'], { worldPhase: 3 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('10.0');
	});

	test('Ch10→Ch11: from 10.2 with finished flag enters whispering caves 11.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.2', {
			...allNames,
			ch10_solved: true,
			ch10_finished: true,
		}, ['flashlight', 'decoder_ring', 'brass_gate_key'], { worldPhase: 3 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('11.0');
	});

	test('Ch11→Ch12: from 11.1 after reading oldest enters sunken temple 12.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('11.1', {
			...allNames,
			ch11_replied: true,
			ch11_read_oldest: true,
		}, ['flashlight', 'decoder_ring', 'brass_gate_key'], { worldPhase: 3 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('12.0');
	});

	test('Ch12→Ch13: from 12.1 with both hands enters frozen north 13.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('12.1', {
			...allNames,
			ch12_hands_first: true,
			ch12_hands_second: true,
		}, ['flashlight', 'decoder_ring', 'brass_gate_key'], { worldPhase: 3 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('13.0');
	});

	test('Ch13→Ch14: from 13.3 enters mirror maze 14.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('13.3', {
			...allNames,
			ch13_throne_revealed: true,
			ch13_touched: true,
		}, ['flashlight', 'decoder_ring', 'brass_gate_key'], { worldPhase: 3 }));
		await game.command('go north');
		expect(await game.getCurrentRoom()).toBe('14.0');
	});

	test('Ch14→Ch15: from 14.3 through mirror enters wasteland 15.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('14.3', {
			...allNames,
			ch14_saw_present: true,
			ch14_aligned: true,
			ch14_placed: true,
		}, ['flashlight', 'decoder_ring', 'brass_gate_key'], { worldPhase: 3 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('15.0');
	});

	test('Ch15→Ch16: from 15.1 after growing enters signal tower 16.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('15.1', {
			...allNames,
			ch15_repaired: true,
			ch15_grew: true,
		}, ['flashlight', 'decoder_ring', 'brass_gate_key'], { worldPhase: 3 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('16.0');
	});

	test('Ch16→Ch17: from 16.2 after both signals descends to crossroads 17.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('16.2', {
			...allNames,
			ch16_calibrated: true,
			ch16_second_decoded: true,
		}, ['flashlight', 'decoder_ring', 'brass_gate_key'], { worldPhase: 3 }));
		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('17.0');
	});

	test('Ch17→Ch18: from 17.1 after smiling enters surrender room 18.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.1', {
			...allNames,
			ch17_answered_signal: true,
			ch17_smiled: true,
		}, [], { worldPhase: 4 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('18.0');
	});

	test('Ch18→Ch19: from 18.0 with door open enters white plane 19.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', {
			...allNames,
			ch18_door_open: true,
		}, [], { worldPhase: 4 }));
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('19.0');
	});

	test('Ch19→Ch20: from 19.1 after examining enters parallax chamber 20.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('19.1', {
			...allNames,
			ch18_door_open: true,
			ch19_examined: true,
		}, [], { worldPhase: 4 }));
		await game.command('use door');
		expect(await game.getCurrentRoom()).toBe('20.0');
	});

	test('Ch20→Ending: from 20.0 after seam touched reaches 21.0', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('20.0', {
			...allNames,
			parallax_left: true,
			parallax_right: true,
			parallax_down: true,
			parallax_seam_touched: true,
		}, [], { worldPhase: 4 }));
		await game.command('open door');
		expect(await game.getCurrentRoom()).toBe('21.0');
	});
});

test.describe('Full sequential playthrough — Ch1 through Ch3', () => {
	test('complete Ch1 from scratch: 1.1 all the way to 2.1', async ({ page }) => {
		const game = new GamePage(page);
		await game.goto();
		await game.reset();

		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.2');

		await game.command('open door');
		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.3');

		await game.command('use flashlight');
		expect(await game.getFlag('1.3_lit')).toBe(true);

		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.4');

		await game.command('take chalice');
		expect(await game.inventory()).toContain('Golden Chalice');

		await game.command('drop chalice');
		expect(await game.inventory()).not.toContain('Golden Chalice');
		expect(await game.inventory()).toContain('Decoder Ring');

		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('1.4b');

		await game.command('bathe');
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('1.5');

		await game.command('enter pool');
		expect(await game.getCurrentRoom()).toBe('2.1');
	});
});

test.describe('Stuck point gates — cannot advance without solving', () => {

	test('Ch6: cannot leave storm without returning toy', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('6.1', {
			...allNames,
			ch6_heard_melody: true,
			ch6_refound_melody: true,
		}, ['flashlight', 'decoder_ring'], { worldPhase: 3 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('6.1');
		const output = await game.getOutputText();
		expect(output.length).toBeGreaterThan(20);
	});

	test('Ch10: go forward from 10.2 first time sets finished but stays', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('10.2', {
			...allNames,
			ch10_solved: true,
		}, ['flashlight', 'decoder_ring'], { worldPhase: 3 }));

		await game.command('go forward');
		expect(await game.getFlag('ch10_finished')).toBe(true);
		expect(await game.getCurrentRoom()).toBe('10.2');

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('11.0');
	});

	test('Ch15: cannot advance from wasteland without growing seeds', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('15.1', {
			...allNames,
			ch15_repaired: true,
		}, ['flashlight', 'decoder_ring'], { worldPhase: 3 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('15.1');
	});

	test('Ch16: cannot descend without decoding second signal', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('16.2', {
			...allNames,
			ch16_calibrated: true,
		}, ['flashlight', 'decoder_ring'], { worldPhase: 3 }));

		await game.command('go down');
		expect(await game.getCurrentRoom()).toBe('16.2');
	});

	test('Ch17: cannot go forward from pool without smiling', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('17.1', {
			...allNames,
			ch17_answered_signal: true,
		}, [], { worldPhase: 4 }));

		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('17.1');
	});

	test('Ch18: cannot go through door with items in inventory', async ({ page }) => {
		const game = new GamePage(page);
		await startAt(game, makeState('18.0', {
			...allNames,
		}, ['flashlight', 'decoder_ring'], { worldPhase: 4 }));

		await game.command('use door');
		expect(await game.getFlag('ch18_door_open')).toBeFalsy();
		await game.command('go forward');
		expect(await game.getCurrentRoom()).toBe('18.0');
	});
});
