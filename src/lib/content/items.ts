import type { ItemDef } from '$lib/engine/types';

export const ITEMS: Record<string, ItemDef> = {
	dragons_egg: {
		id: 'dragons_egg',
		name: "Dragon's Egg",
		aliases: ['egg', 'dragon egg', 'dragons egg', "dragon's egg"],
		description:
			"The egg is the size of your head — smooth, warm, and faintly luminous. Something lives inside it. You can feel a faint heartbeat through the shell.",
		takeable: true
	},
	flashlight: {
		id: 'flashlight',
		name: 'Flashlight',
		aliases: ['flashlight', 'torch', 'lamp', 'light'],
		description: "A heavy metal flashlight. It works. The beam is strong and steady.",
		takeable: true
	},
	canteen: {
		id: 'canteen',
		name: 'Canteen',
		aliases: ['canteen', 'waterskin', 'flask', 'water'],
		description: 'A battered canteen. It feels light — nearly empty.',
		takeable: true
	},
	blank_book: {
		id: 'blank_book',
		name: 'Blank Book',
		aliases: ['book', 'blank book'],
		description: 'A book with blank pages. Every single page is empty.',
		takeable: true
	},
	flame_vial: {
		id: 'flame_vial',
		name: 'Flame Vial',
		aliases: ['flame vial', 'vial', 'flame'],
		description: 'A glass vial containing a single flame that burns without fuel, without heat.',
		takeable: true
	},
	mirror: {
		id: 'mirror',
		name: 'Mirror',
		aliases: ['mirror', 'looking glass'],
		description: 'A mirror that shows not your reflection, but a garden in summer light.',
		takeable: true
	},
	light_orb: {
		id: 'light_orb',
		name: 'Light Orb',
		aliases: ['light orb', 'orb', 'light', 'glow'],
		description: 'A glass orb that pulses with soft white light. Like a small star you can hold.',
		takeable: true
	},
	resonant_crystal: {
		id: 'resonant_crystal',
		name: 'Resonant Crystal',
		aliases: ['resonant crystal', 'crystal', 'resonant'],
		description: 'A crystal that pulses with faint light — the same rhythm as the beep. It hums when you hold it.',
		takeable: true
	},
	golden_chalice: {
		id: 'golden_chalice',
		name: 'Golden Chalice',
		aliases: ['golden chalice', 'chalice', 'cup', 'goblet', 'gold chalice'],
		description: 'A golden chalice that radiates warmth. It looks valuable. It looks important. It looks like a trap.',
		takeable: true
	},
	decoder_ring: {
		id: 'decoder_ring',
		name: 'Decoder Ring',
		aliases: ['decoder ring', 'ring', 'decoder'],
		description: 'A small metal ring etched with symbols. It feels like it should mean something — like it should decode something hidden.',
		takeable: true,
		protected: true
	},
	iron_filing: {
		id: 'iron_filing',
		name: 'Iron Filing',
		aliases: ['iron filing', 'filing', 'iron', 'metal shaving', 'shaving'],
		description: 'A curled shaving of iron, scraped from something hard. One edge is sharp enough to cut. The other is smooth — machine-smooth.',
		takeable: true
	},
	glass_shard: {
		id: 'glass_shard',
		name: 'Glass Shard',
		aliases: ['glass shard', 'shard', 'glass', 'glass piece', 'mirror shard', 'mirror piece'],
		description: 'A piece of mirrored glass. One side reflects. The other absorbs light — drinks it in, gives nothing back.',
		takeable: true
	},
	copper_wire: {
		id: 'copper_wire',
		name: 'Copper Wire',
		aliases: ['copper wire', 'wire', 'copper'],
		description: 'A length of copper wire, stripped of insulation. Pliable. Conductive. It smells like a soldering iron.',
		takeable: true
	},
	poppy_petal: {
		id: 'poppy_petal',
		name: 'Poppy Petal',
		aliases: ['poppy petal', 'petal', 'poppy'],
		description: 'A single poppy petal, pressed flat. It still carries the scent of the field — sweet, heavy, slowing.',
		takeable: true
	},
	shell_fragment: {
		id: 'shell_fragment',
		name: 'Shell Fragment',
		aliases: ['shell fragment', 'fragment', 'shell piece', 'shell', 'eggshell', 'egg fragment'],
		description: 'A curved fragment of something that was once whole. Porous. When you hold it to your ear, you hear a faint repetition — like a sound bouncing off itself.',
		takeable: true
	},
	signal_antenna: {
		id: 'signal_antenna',
		name: 'Signal Antenna',
		aliases: ['signal antenna', 'antenna', 'signal aerial'],
		description: 'Copper wire wound tight around iron filings. It hums — a low drone that shifts when you turn toward the beep.',
		takeable: true,
		protected: true
	},
	resonance_lens: {
		id: 'resonance_lens',
		name: 'Resonance Lens',
		aliases: ['resonance lens', 'lens', 'resonance'],
		description: 'Glass and crystal, fused at angles that shouldn\'t work. Light passes through and arrives different — bent, revealed, true.',
		takeable: true,
		protected: true
	},
	dreamfire: {
		id: 'dreamfire',
		name: 'Dreamfire',
		aliases: ['dreamfire', 'dream fire', 'blue flame', 'blue fire'],
		description: 'A vial of blue flame that burns without heat. The scent of poppies rises from it. Things seen through it look like memories.',
		takeable: true,
		protected: true
	},
	voice_catcher: {
		id: 'voice_catcher',
		name: 'Voice Catcher',
		aliases: ['voice catcher', 'catcher', 'voice trap'],
		description: 'Antenna threaded through lens, both cradled in shell. It doesn\'t just catch sound — it catches intention. The shape a voice makes when it means something.',
		takeable: true,
		protected: true
	},
	conch_shell: {
		id: 'conch_shell',
		name: 'Conch Shell',
		aliases: ['conch shell', 'conch', 'shell', 'sea shell', 'seashell'],
		description: 'An iridescent conch shell, large as a fist. When you hold it to your ear, you hear something — but the sound changes depending on where you are. In clear air, it speaks. In haze, it murmurs.',
		takeable: true,
		protected: true
	},
	brass_gate_key: {
		id: 'brass_gate_key',
		name: 'Brass Gate Key',
		aliases: ['brass key', 'gate key', 'brass gate key', 'key', 'small key'],
		description: 'A small brass key, warm to the touch. The last piece of the Rival — a mechanism built to compete, dissolved into gears and springs and one warm key.',
		takeable: true
	},
	seeds: {
		id: 'seeds',
		name: 'Seeds',
		aliases: ['seeds', 'seed', 'dry seeds', 'rubble seeds'],
		description: 'Small, dry seeds from the rubble of the wasteland. Dormant but not dead — waiting for soil, for water, for someone to remember what they\'re for.',
		takeable: true
	},
	smooth_stone: {
		id: 'smooth_stone',
		name: 'Smooth Stone',
		aliases: ['smooth stone', 'river stone', 'foundation stone', 'stone', 'river rock'],
		description: 'A smooth river stone, worn round by water and time. Heavier than it looks. The foundation piece — the one thing in the wasteland that was never taken apart.',
		takeable: true
	}
};

export function findItemId(noun: string): string | null {
	if (!noun) return null;
	const lower = noun.toLowerCase().trim();
	for (const [id, item] of Object.entries(ITEMS)) {
		if (item.aliases.includes(lower) || lower.includes(item.name.toLowerCase())) {
			return id;
		}
	}
	return null;
}
