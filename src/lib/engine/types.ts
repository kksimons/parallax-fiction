export type OutputLineType = 'narration' | 'command' | 'system' | 'fez' | 'speech' | 'separator';

export interface OutputLine {
	id: number;
	text: string;
	type: OutputLineType;
}

export interface ParsedCommand {
	verb: string;
	noun: string;
	preposition: string;
	noun2: string;
	direction: string;
	raw: string;
}

export interface GameStateData {
	currentRoom: string;
	currentChapter: number;
	inventory: string[];
	flags: Record<string, boolean | number | string>;
	visitedRooms: string[];
	/** Ordered trail of rooms as entered (with repeats), capped — powers the breadcrumb. */
	roomHistory: string[];
	failedAttempts: Record<string, number>;
	worldPhase: number;
	turnCount: number;
}

export interface CommandResult {
	text: string[];
	newRoom?: string;
	addItem?: string;
	removeItem?: string;
	setFlag?: { key: string; value: boolean | number | string };
	setFlags?: { key: string; value: boolean | number | string }[];
	clearInput?: boolean;
	audioCue?: string;
	mood?: string;
}

export interface Room {
	id: string;
	part: number;
	chapter: number;
	challenge?: number;
	name: string;
	description: (state: GameStateData) => string;
	exits: Record<string, string>;
	items: string[];
	npcs: string[];
	illustration?: string;
	audioMood?: string;
	onEnter?: (state: GameStateData) => string[] | null;
	onCommand?: (cmd: ParsedCommand, state: GameStateData) => CommandResult | null;
}

export interface ItemDef {
	id: string;
	name: string;
	aliases: string[];
	description: string;
	takeable: boolean;
	protected?: boolean;
}

export interface FezHint {
	roomId: string;
	attemptThreshold: number;
	text: string;
}

export const EMPTY_COMMAND: ParsedCommand = {
	verb: '',
	noun: '',
	preposition: '',
	noun2: '',
	direction: '',
	raw: ''
};
