export interface Recipe {
	ingredients: string[];
	result: string;
	text: string[];
}

export const RECIPES: Recipe[] = [
	{
		ingredients: ['iron_filing', 'copper_wire'],
		result: 'signal_antenna',
		text: [
			'You wind the copper wire around the iron filings. Tight, precise turns.',
			'',
			'The metal resonates. A low hum rises from the coil — not mechanical, not electrical. Something between. It shifts pitch when you rotate it, as if tuning to a station that\'s almost there.',
			'',
			'A signal antenna.'
		]
	},
	{
		ingredients: ['glass_shard', 'resonant_crystal'],
		result: 'resonance_lens',
		text: [
			'You hold the shard against the crystal. The angles fight — then align.',
			'',
			'Light passes through both and bends wrong. Or right. Inscriptions you couldn\'t read before shimmer at the edge of vision. The crystal\'s pulse synchronizes with the glass, and for a moment you see the room as it actually is, not as it pretends to be.',
			'',
			'A resonance lens.'
		]
	},
	{
		ingredients: ['poppy_petal', 'flame_vial'],
		result: 'dreamfire',
		text: [
			'The petal curls into the flame. The fire shifts — blue, then indigo, then a color you don\'t have a word for.',
			'',
			'It burns without heat. The scent of poppies fills the air, thick and sweet, but you stay awake. You stay clear. The fire burns sleep itself, leaves only the dream behind.',
			'',
			'Dreamfire.'
		]
	},
	{
		ingredients: ['signal_antenna', 'resonance_lens'],
		result: 'voice_catcher',
		text: [
			'You thread the antenna through the lens. Both hum at different frequencies — then find each other. The harmonics lock.',
			'',
			'You hold it up. The beep, which has been ambient background for your entire journey, sharpens. Narrows. Becomes directional.',
			'',
			'It\'s not coming from everywhere. It\'s coming from one place. One person.',
			'',
			'A voice catcher.'
		]
	}
];

export function findRecipe(item1: string, item2: string): Recipe | null {
	for (const recipe of RECIPES) {
		if (
			recipe.ingredients.length === 2 &&
			recipe.ingredients.includes(item1) &&
			recipe.ingredients.includes(item2) &&
			item1 !== item2
		) {
			return recipe;
		}
	}
	return null;
}

export function hasRecipeFor(itemId: string, inventory: string[]): boolean {
	for (const recipe of RECIPES) {
		if (recipe.result === itemId) {
			return recipe.ingredients.every((ing) => inventory.includes(ing));
		}
	}
	return false;
}

export function getCraftablePairs(inventory: string[]): string[][] {
	const pairs: string[][] = [];
	for (let i = 0; i < inventory.length; i++) {
		for (let j = i + 1; j < inventory.length; j++) {
			const recipe = findRecipe(inventory[i], inventory[j]);
			if (recipe) {
				pairs.push([inventory[i], inventory[j]]);
			}
		}
	}
	return pairs;
}
