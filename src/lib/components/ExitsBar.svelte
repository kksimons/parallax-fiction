<script lang="ts">
	let { exits, onDirection }: { exits: Record<string, string>; onDirection: (dir: string) => void } = $props();

	const DIRECTION_LABELS: Record<string, string> = {
		north: '↑ N',
		south: '↓ S',
		east: '→ E',
		west: '← W',
		up: '↑ Up',
		down: '↓ Down',
		forward: '↑ Fwd',
		back: '↓ Back',
		out: '↩ Out',
		in: '→ In'
	};
</script>

{#if Object.keys(exits).length > 0}
	<div class="exits-bar">
		{#each Object.keys(exits) as dir (dir)}
			<button class="exit-btn" onclick={() => onDirection(dir)}>
				{DIRECTION_LABELS[dir] ?? dir}
			</button>
		{/each}
	</div>
{/if}

<style>
	.exits-bar {
		display: flex;
		gap: 6px;
		padding: 4px 8px;
		flex-wrap: wrap;
		justify-content: center;
	}

	.exit-btn {
		background: #0c1c0c;
		color: var(--text-dim);
		font-size: 11px;
		font-family: var(--font-mono);
		padding: 4px 10px;
		border-radius: 3px;
		border: 1px solid var(--border);
		transition: all 0.15s;
		white-space: nowrap;
	}

	.exit-btn:active {
		background: #1a3a1a;
		color: var(--text);
	}

	.exit-btn:hover {
		color: var(--text);
		border-color: var(--text-dim);
	}
</style>
