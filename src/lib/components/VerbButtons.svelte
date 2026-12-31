<script lang="ts">
	let { onVerb }: { onVerb: (verb: string) => void } = $props();

	let expanded = $state(true);

	const verbs = ['LOOK', 'TAKE', 'GO', 'USE', 'CRACK', 'TALK', 'LISTEN', 'WAIT', 'GIVE', 'TURN', 'OPEN', 'FILL', 'BATHE', 'DROP', 'CRAFT', 'CMDS'];
</script>

{#if expanded}
	<div class="verb-buttons">
		{#each verbs as verb (verb)}
			<button class="verb" onmousedown={(e) => e.preventDefault()} onclick={() => onVerb(verb)}>{verb}</button>
		{/each}
		<button class="verb-toggle" onclick={() => (expanded = false)} aria-label="Hide verbs">▾</button>
	</div>
{:else}
	<div class="verb-collapsed">
		<button class="verb-toggle-collapsed" onclick={() => (expanded = true)}>
			verbs ▴
		</button>
	</div>
{/if}

<style>
	.verb-buttons {
		display: flex;
		gap: 4px;
		padding: 4px 8px;
		overflow-x: auto;
		-webkit-overflow-scrolling: touch;
		scrollbar-width: none;
		align-items: center;
	}

	.verb-buttons::-webkit-scrollbar {
		display: none;
	}

	.verb-collapsed {
		display: flex;
		padding: 2px 8px;
	}

	.verb {
		background: #0c1c0c;
		color: var(--text);
		font-size: 12px;
		font-weight: bold;
		padding: 5px 10px;
		border-radius: 3px;
		border: 1px solid var(--border);
		white-space: nowrap;
		flex-shrink: 0;
		transition: all 0.15s;
	}

	.verb:active {
		background: #1a3a1a;
		border-color: var(--text-dim);
	}

	.verb-toggle {
		background: transparent;
		color: var(--text-dim);
		font-size: 10px;
		padding: 5px 8px;
		border: none;
		flex-shrink: 0;
		cursor: pointer;
	}

	.verb-toggle-collapsed {
		background: transparent;
		color: var(--text-dim);
		font-size: 11px;
		font-weight: bold;
		padding: 4px 10px;
		border: 1px solid var(--border);
		border-radius: 3px;
		letter-spacing: 0.5px;
		cursor: pointer;
		opacity: 0.5;
		transition: opacity 0.15s;
	}

	.verb-toggle-collapsed:active {
		opacity: 1;
	}
</style>
