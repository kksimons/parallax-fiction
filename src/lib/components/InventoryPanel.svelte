<script lang="ts">
	import { ITEMS } from '$lib/content/items';
	import { getCraftablePairs } from '$lib/content/crafting';

	let {
		inventory,
		onSelect
	}: { inventory: string[]; onSelect: (item: string) => void } = $props();

	let craftable = $derived(getCraftablePairs(inventory));
	let craftableItems = $derived(new Set(craftable.flat()));
</script>

<div class="inv-strip">
	<span class="inv-label">CARRY</span>
	{#if inventory.length === 0}
		<span class="inv-empty">nothing</span>
	{:else}
		<div class="inv-items">
			{#each inventory as itemId (itemId)}
				{@const item = ITEMS[itemId]}
				{#if item}
					<button
						class="inv-badge"
						class:craftable={craftableItems.has(itemId)}
						onclick={() => onSelect(item.name)}
					>
						{item.name}
					</button>
				{/if}
			{/each}
		</div>
	{/if}
</div>

<style>
	.inv-strip {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 4px 10px;
		border-top: 1px solid var(--border);
		flex-shrink: 0;
		min-height: 30px;
	}

	.inv-label {
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 1px;
		opacity: 0.6;
		flex-shrink: 0;
	}

	.inv-empty {
		font-size: 10px;
		color: var(--text-dim);
		opacity: 0.4;
		font-style: italic;
	}

	.inv-items {
		display: flex;
		gap: 4px;
		overflow-x: auto;
		scrollbar-width: none;
		-webkit-overflow-scrolling: touch;
	}

	.inv-items::-webkit-scrollbar {
		display: none;
	}

	.inv-badge {
		background: #0c1c0c;
		color: var(--text-dim);
		font-size: 11px;
		font-family: var(--font-mono);
		padding: 3px 8px;
		border-radius: 3px;
		border: 1px solid var(--border);
		white-space: nowrap;
		flex-shrink: 0;
		transition: all 0.15s;
		cursor: pointer;
	}

	.inv-badge:hover {
		color: var(--text);
		border-color: var(--text-dim);
		background: #1a2a1a;
	}

	.inv-badge:active {
		background: #2a3a2a;
	}

	.inv-badge.craftable {
		border-color: rgba(232, 193, 112, 0.3);
		color: rgba(232, 193, 112, 0.8);
	}

	.inv-badge.craftable::after {
		content: ' +';
		opacity: 0.6;
	}
</style>
