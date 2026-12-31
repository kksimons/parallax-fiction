import type { OutputLine, OutputLineType, GameStateData, CommandResult, ParsedCommand } from './types';
import { parse } from './parser';
import { getRoom } from '$lib/content/chapters';
import { ITEMS, findItemId } from '$lib/content/items';
import { findRecipe, RECIPES } from '$lib/content/crafting';
import { getHintResponse } from '$lib/content/hints';
import { audioEngine } from './audio';

let lineCounter = 0;

function makeLine(text: string, type: OutputLineType = 'narration'): OutputLine {
	return { id: lineCounter++, text, type };
}

const DEFAULT_STATE: GameStateData = {
	currentRoom: '1.1',
	currentChapter: 1,
	inventory: ['flashlight'],
	flags: {},
	visitedRooms: [],
	roomHistory: [],
	failedAttempts: {},
	worldPhase: 1,
	turnCount: 0
};

const SAVE_KEY = 'parallax_save_v1';

function loadState(): GameStateData {
	if (typeof localStorage === 'undefined') return { ...DEFAULT_STATE };
	try {
		const raw = localStorage.getItem(SAVE_KEY);
		if (!raw) return { ...DEFAULT_STATE };
		return { ...DEFAULT_STATE, ...JSON.parse(raw) };
	} catch {
		return { ...DEFAULT_STATE };
	}
}

class GameEngine {
	state = $state<GameStateData>(loadState());
	output = $state<OutputLine[]>([]);
	initialized = $state(false);

	init() {
		if (this.initialized) return;
		this.initialized = true;
		this.enterRoom(this.state.currentRoom, true);
	}

	private save() {
		if (typeof localStorage === 'undefined') return;
		try {
			localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
		} catch {
			// ignore quota errors
		}
	}

	private addOutput(text: string, type: OutputLineType = 'narration') {
		this.output.push(makeLine(text, type));
	}

	private addOutputLines(lines: string[], type: OutputLineType = 'narration') {
		for (const line of lines) {
			this.addOutput(line, type);
		}
	}

	private enterRoom(roomId: string, isInit = false) {
		const room = getRoom(roomId);
		if (!room) return;

		this.state.currentRoom = roomId;

		if (roomId === '3.1' && (this.state.worldPhase ?? 1) < 2) this.state.worldPhase = 2;
		if (roomId === '4.1' && (this.state.worldPhase ?? 1) < 3) this.state.worldPhase = 3;
		if (roomId === '20.0' && (this.state.worldPhase ?? 1) < 4) this.state.worldPhase = 4;

		if (!this.state.visitedRooms.includes(roomId)) {
			this.state.visitedRooms.push(roomId);
		}

		// Ordered trail (with repeats) for the breadcrumb; skip no-op re-entries, cap length.
		if (!this.state.roomHistory) this.state.roomHistory = [];
		if (this.state.roomHistory[this.state.roomHistory.length - 1] !== roomId) {
			this.state.roomHistory.push(roomId);
			if (this.state.roomHistory.length > 12) {
				this.state.roomHistory = this.state.roomHistory.slice(-12);
			}
		}

		if (!isInit) {
			this.addOutput('', 'separator');
			this.addOutput(room.name, 'system');
			this.addOutput('', 'separator');
		}

		if (room.onEnter) {
			const enterLines = room.onEnter(this.state);
			if (enterLines) {
				for (const line of enterLines) {
					this.addOutput(line, 'system');
				}
			}
		}

		this.addOutput(room.description(this.state), 'narration');

		if (room.audioMood) {
			audioEngine.setMood(room.audioMood);
		}

		if (room.part >= 3) {
			audioEngine.setBeepVolume(0.10);
		} else if (room.part >= 1) {
			audioEngine.setBeepVolume(0.03);
		}

		this.save();
	}

	private applyResult(result: CommandResult) {
		if (result.text) {
			this.addOutputLines(result.text);
		}

		if (result.addItem) {
			if (!this.state.inventory.includes(result.addItem)) {
				this.state.inventory.push(result.addItem);
			}
		}

		if (result.removeItem) {
			this.state.inventory = this.state.inventory.filter((i) => i !== result.removeItem);
		}

		if (result.setFlag) {
			this.state.flags[result.setFlag.key] = result.setFlag.value;
		}

		if (result.setFlags) {
			for (const f of result.setFlags) {
				this.state.flags[f.key] = f.value;
			}
		}

		if (result.audioCue) {
			audioEngine.playSfx(result.audioCue);
		}

		if (result.mood) {
			audioEngine.setMood(result.mood);
		}

		if (result.newRoom) {
			this.enterRoom(result.newRoom);
		}

		this.save();
	}

	private look() {
		const room = getRoom(this.state.currentRoom);
		if (!room) return;
		this.addOutput('', 'separator');
		this.addOutput(room.description(this.state), 'narration');
	}

	private showInventory() {
		if (this.state.inventory.length === 0) {
			this.addOutput('You are carrying nothing.', 'system');
			return;
		}
		this.addOutput('You are carrying:', 'system');
		for (const itemId of this.state.inventory) {
			const item = ITEMS[itemId];
			if (item) {
				this.addOutput(`  ${item.name}`, 'system');
			}
		}
	}

	private showHint() {
		this.addOutput(getHintResponse(this.state.currentRoom), 'system');
	}

	private handleCrafting(cmd: ParsedCommand): boolean {
		if (cmd.verb !== 'craft') return false;

		let item1Id: string | null = null;
		let item2Id: string | null = null;

		if (cmd.noun2) {
			item1Id = findItemId(cmd.noun);
			item2Id = findItemId(cmd.noun2);
		} else if (cmd.noun) {
			const words = cmd.noun.split(' ');
			for (let i = 1; i < words.length; i++) {
				const part1 = words.slice(0, i).join(' ');
				const part2 = words.slice(i).join(' ');
				const id1 = findItemId(part1);
				const id2 = findItemId(part2);
				if (id1 && id2 && id1 !== id2) {
					item1Id = id1;
					item2Id = id2;
					break;
				}
			}
		}

		if (!item1Id || !item2Id) {
			const resultId = findItemId(cmd.noun);
			if (resultId) {
				for (const recipe of RECIPES) {
					if (recipe.result === resultId) {
						const hasAll = recipe.ingredients.every((ing) => this.state.inventory.includes(ing));
						if (hasAll) {
							for (const ing of recipe.ingredients) {
								this.state.inventory = this.state.inventory.filter((i) => i !== ing);
							}
							if (!this.state.inventory.includes(recipe.result)) {
								this.state.inventory.push(recipe.result);
							}
							this.addOutputLines(recipe.text);
							this.save();
							return true;
						}
						const itemNames = recipe.ingredients.map((ing) => ITEMS[ing]?.name ?? ing);
						this.addOutput(`You need: ${itemNames.join(' and ')}.`, 'system');
						return true;
					}
				}
			}

			this.addOutput('Combine what with what? Try: CRAFT [item] WITH [item], or CRAFT [result name] if you have the ingredients.', 'system');
			return true;
		}

		if (!this.state.inventory.includes(item1Id) || !this.state.inventory.includes(item2Id)) {
			this.addOutput('You need both items.', 'system');
			return true;
		}

		const recipe = findRecipe(item1Id, item2Id);
		if (!recipe) {
			this.addOutput('These don\'t combine.', 'system');
			return true;
		}

		for (const ing of recipe.ingredients) {
			this.state.inventory = this.state.inventory.filter((i) => i !== ing);
		}
		if (!this.state.inventory.includes(recipe.result)) {
			this.state.inventory.push(recipe.result);
		}
		this.addOutputLines(recipe.text);
		this.save();
		return true;
	}

	private handleListen() {
		const room = getRoom(this.state.currentRoom);
		const part = room?.part ?? 1;

		if (part === 1) {
			this.addOutput('A faint beep. Barely there. One pulse every few seconds, steady and patient, like a satellite calling from orbit.', 'narration');
		} else if (part === 2) {
			this.addOutput('The beep is here too, beneath the wind and the pollen. Fainter, but present. Someone is still transmitting.', 'narration');
		} else if (part === 3) {
			if (this.state.currentRoom === '3.14' || this.state.currentRoom === '3.16') {
				this.addOutput('The beep is loud here. Resonant. The crystal amplifies it — each pulse vibrates in your chest. It\'s trying to be more than a beep. It\'s reaching for a voice.', 'narration');
			} else {
				this.addOutput('The beep echoes off the cave walls, multiplying. Each echo is slightly different — a fraction sharper, a fraction warmer. The cave is tuning it.', 'narration');
			}
		} else if (part === 4) {
			this.addOutput('The beep is clearer up here. Above the pollen, above the silence. One pulse every three seconds. It sounds like a word trying to form.', 'narration');
		} else {
			this.addOutput('The beep. Steady. Close. One pulse every three seconds. It has been with you since the beginning — since the Void. It sounds like someone waiting for you to arrive.', 'narration');
		}
	}

	private handleDecoderRing() {
		const roomId = this.state.currentRoom;
		const responses: Record<string, string[]> = {
			'1.3': [
				'You turn the ring. The symbols catch the scratches on the wall — and for a moment, they align.',
				'',
				'New words surface between the old ones, visible only through the ring\'s etchings: *"She built three worlds. The first burned. The second sank. The third is this one. She is still building."*'
			],
			'1.4': [
				'The ring vibrates against the empty pedestal.',
				'',
				'A phrase shimmers in the dust: *"The gold was never the treasure. The letting go was."*'
			],
			'3.1': [
				'You hold the ring to the carved inscription above the passages. The symbols rotate and catch.',
				'',
				'Beneath the carved words, new text surfaces: *"FOUR WIZARDS GUARD THE PATH." Below: "But there is a fifth. The one who refines. You will not find them until you have faced all four."*'
			],
			'3.10': [
				'You hold the ring against the scratched walls. Through the etchings, the overlapping messages separate — each one distinct, each in its own hand.',
				'',
				'One becomes clear, the others falling away: *"The egg is not a weapon. It is a key. And the lock is a heart."*'
			],
			'3.14': [
				'You hold the ring to the forge inscription. The painted words shift through the ring\'s lens.',
				'',
				'*"The signal finds those who stop searching."* The ring reveals a second layer beneath: *"Not stop TRYING. Stop CONTROLLING. There is a difference."*'
			],
			'3.17': [
				'You turn the ring in the holographic light. The ring\'s symbols refract through the projections.',
				'',
				'For a moment, every hologram in the hall shows the same thing: a door. Not different doors — the same door, from every angle. The room has only one exit. It was always in front of you.'
			]
		};

		const response = responses[roomId];
		if (response) {
			this.addOutputLines(response);
		} else {
			this.addOutput('You turn the ring in your fingers. The symbols catch the light but don\'t align with anything in this room.', 'narration');
		}
		this.save();
	}

	private handleTake(cmd: ParsedCommand): boolean {
		const itemId = findItemId(cmd.noun);
		if (!itemId) return false;

		if (this.state.inventory.includes(itemId)) {
			this.addOutput('You\'re already carrying that.', 'system');
			return true;
		}

		const room = getRoom(this.state.currentRoom);
		if (!room || !room.items.includes(itemId)) {
			return false;
		}

		const item = ITEMS[itemId];
		if (!item || !item.takeable) {
			this.addOutput('You can\'t take that.', 'system');
			return true;
		}

		const flagKey = `taken_${itemId}`;
		if (this.state.flags[flagKey]) {
			this.addOutput('You\'ve already taken that.', 'system');
			return true;
		}

		this.state.inventory.push(itemId);
		this.state.flags[flagKey] = true;
		this.addOutput(`Taken: ${item.name}.`, 'system');
		this.save();
		return true;
	}

	private handleMovement(cmd: ParsedCommand): boolean {
		if (cmd.verb !== 'go' || !cmd.direction) return false;

		const room = getRoom(this.state.currentRoom);
		if (!room) return false;

		const targetRoomId = room.exits[cmd.direction];
		if (!targetRoomId) {
			return false;
		}

		this.enterRoom(targetRoomId);
		return true;
	}

	processInput(rawInput: string) {
		const input = rawInput.trim();
		if (!input) return;

		this.state.turnCount = (this.state.turnCount ?? 0) + 1;

		this.addOutput(`> ${input}`, 'command');

		const cmd = parse(input);

		if (cmd.verb === 'inventory') {
			this.showInventory();
			this.save();
			return;
		}

		if (cmd.verb === 'help' || cmd.verb === 'hint') {
			this.showHint();
			return;
		}

		if (cmd.verb === 'xyzzy') {
			this.addOutput('Nothing happens. But somewhere, a door opens that you cannot see.', 'system');
			return;
		}

		if (cmd.verb === 'plover' || cmd.verb === 'plugh') {
			this.addOutput('A hollow voice says: "Fool."', 'system');
			return;
		}

		if (cmd.verb === 'reset') {
			this.reset();
			return;
		}

		const room = getRoom(this.state.currentRoom);
		if (room?.onCommand) {
			const result = room.onCommand(cmd, this.state);
			if (result) {
				this.applyResult(result);
				return;
			}
		}

		if (cmd.verb === 'use' && this.state.inventory.includes('decoder_ring')) {
			const ringId = findItemId(cmd.noun);
			if (ringId === 'decoder_ring' || cmd.noun.includes('ring') || cmd.noun.includes('decoder')) {
				this.handleDecoderRing();
				return;
			}
		}

		if (cmd.verb === 'craft') {
			this.handleCrafting(cmd);
			return;
		}

		if (cmd.verb === 'listen') {
			this.handleListen();
			return;
		}

		if (cmd.verb === 'take' && cmd.noun) {
			if (this.handleTake(cmd)) return;
		}

		if (cmd.verb === 'look' && cmd.noun) {
			const itemId = findItemId(cmd.noun);
			if (itemId && this.state.inventory.includes(itemId)) {
				const item = ITEMS[itemId];
				if (item) {
					this.addOutput(item.description, 'narration');
					return;
				}
			}
		}

		if (cmd.verb === 'look' && !cmd.noun) {
			this.look();
			return;
		}

		if (cmd.verb === 'wait') {
			this.addOutput('You wait. The world breathes around you.', 'narration');
			return;
		}

		if (this.handleMovement(cmd)) {
			return;
		}

		this.addOutput(this.getUnknownResponse(cmd), 'system');
	}

	private getUnknownResponse(cmd: ParsedCommand): string {
		if (!cmd.verb) {
			return `You can't do that in the Shifted Land.`;
		}
		const responses = [
			`That doesn't work here.`,
			`You try, but nothing happens.`,
			`The world doesn't respond to that.`,
			`That accomplishes nothing.`
		];
		return responses[Math.floor(Math.random() * responses.length)];
	}

	reset() {
		this.state = { ...DEFAULT_STATE };
		this.output = [];
		localStorage.removeItem(SAVE_KEY);
		this.initialized = false;
		this.init();
	}
}

export const game = new GameEngine();
