import type { ParsedCommand } from './types';

const VERB_SYNONYMS: Record<string, string[]> = {
	look: ['look', 'l', 'examine', 'x', 'inspect', 'view', 'see', 'read', 'check', 'search'],
	take: ['take', 'get', 'grab', 'pick', 'pickup', 'collect', 'steal'],
	drop: ['drop', 'discard', 'leave', 'put', 'release', 'throw', 'toss'],
	go: ['go', 'move', 'walk', 'run', 'travel', 'head', 'proceed', 'step', 'enter', 'cross', 'shift', 'lean', 'tilt', 'climb', 'jump'],
	craft: ['craft', 'merge', 'combine', 'mix', 'fuse', 'join', 'attach', 'connect'],
	use: ['use', 'apply', 'operate', 'activate', 'light', 'cover', 'wear', 'hold', 'block', 'push', 'press', 'pull', 'pour', 'douse', 'splash', 'extinguish', 'snuff', 'touch', 'feel', 'place', 'insert', 'repair', 'fix', 'fit', 'rebuild', 'restore', 'plant'],
	open: ['open', 'unlock'],
	close: ['close', 'shut'],
	talk: ['talk', 'speak', 'say', 'ask', 'tell', 'shout', 'yell', 'call', 'whisper', 'answer', 'reply', 'respond', 'sing'],
	give: ['give', 'offer', 'hand', 'feed'],
	crack: ['crack', 'break', 'smash', 'shatter', 'crush', 'bash', 'hit', 'strike', 'attack'],
	help: ['help', 'hint', 'stuck', 'clue'],
	inventory: ['inventory', 'inv', 'i'],
	wait: ['wait', 'pause', 'rest', 'stand', 'sit', 'stop', 'stay', 'sleep', 'lie', 'kneel'],
	fill: ['fill', 'refill', 'replenish'],
	turn: ['turn', 'rotate', 'twist', 'adjust', 'tune'],
	drink: ['drink', 'sip', 'gulp', 'eat', 'consume'],
	listen: ['listen', 'hear'],
	bathe: ['bathe', 'wash', 'clean', 'rinse', 'scrub', 'submerge'],
	rub: ['rub', 'wipe', 'brush', 'reveal', 'uncover'],
	xyzzy: ['xyzzy'],
	plover: ['plover'],
	plugh: ['plugh'],
	reset: ['reset', 'restart', 'replay']
};

const DIRECTION_MAP: Record<string, string> = {
	n: 'north', north: 'north',
	s: 'south', south: 'south',
	e: 'east', east: 'east',
	w: 'west', west: 'west',
	u: 'up', up: 'up',
	d: 'down', down: 'down',
	forward: 'forward', f: 'forward', ahead: 'forward',
	back: 'back', b: 'back', return: 'back', retreat: 'back',
	out: 'out', outside: 'out',
	in: 'in', inside: 'in'
};

const PREPOSITIONS = ['on', 'to', 'with', 'in', 'at', 'against', 'into', 'from', 'onto', 'upon', 'toward', 'towards', 'and'];
const ARTICLES = ['the', 'a', 'an', 'my', 'this', 'that', 'some'];

function buildVerbLookup(): Map<string, string> {
	const map = new Map<string, string>();
	for (const [canonical, synonyms] of Object.entries(VERB_SYNONYMS)) {
		for (const syn of synonyms) {
			map.set(syn, canonical);
		}
	}
	return map;
}

const VERB_LOOKUP = buildVerbLookup();

export function parse(input: string): ParsedCommand {
	const raw = input.trim().toLowerCase();
	if (!raw) {
		return { ...{ verb: '', noun: '', preposition: '', noun2: '', direction: '', raw: '' } };
	}

	const words = raw.split(/\s+/);

	const direction = DIRECTION_MAP[words[0]];
	if (direction) {
		return { verb: 'go', noun: '', preposition: '', noun2: '', direction, raw };
	}

	let verb = '';
	let remaining: string[] = [];
	const firstWordLookup = VERB_LOOKUP.get(words[0]);
	if (firstWordLookup) {
		verb = firstWordLookup;
		remaining = words.slice(1);
	} else {
		const secondDir = DIRECTION_MAP[words[0]];
		if (secondDir) {
			return { verb: 'go', noun: '', preposition: '', noun2: '', direction: secondDir, raw };
		}
		remaining = words;
	}

	remaining = remaining.filter((w) => !ARTICLES.includes(w));

	let noun = '';
	let preposition = '';
	let noun2 = '';

	const prepIdx = remaining.findIndex((w) => PREPOSITIONS.includes(w));
	if (prepIdx >= 0) {
		preposition = remaining[prepIdx];
		noun = remaining.slice(0, prepIdx).join(' ');
		noun2 = remaining.slice(prepIdx + 1).filter((w) => !ARTICLES.includes(w)).join(' ');
	} else {
		noun = remaining.join(' ');
	}


	if (verb === 'look' && preposition === 'at' && !noun && noun2) {
		noun = noun2;
		preposition = '';
		noun2 = '';
	}

	if (verb === 'go' && !direction) {
		const dir = DIRECTION_MAP[noun];
		if (dir) {
			return { verb: 'go', noun: '', preposition: '', noun2: '', direction: dir, raw };
		}
	}

	return { verb, noun, preposition, noun2, direction, raw };
}
