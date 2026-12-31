<script lang="ts">
	let { onDirection }: { onDirection: (dir: string) => void } = $props();
</script>

<div class="dpad">
	<button class="dpad-btn up" onclick={() => onDirection('forward')} aria-label="Forward">▲</button>
	<button class="dpad-btn left" onclick={() => onDirection('back')} aria-label="Back">◀</button>
	<button class="dpad-btn center" onclick={() => onDirection('examine')} aria-label="Examine">◉</button>
	<button class="dpad-btn right" onclick={() => onDirection('forward')} aria-label="Forward">▶</button>
	<button class="dpad-btn down" onclick={() => onDirection('back')} aria-label="Back">▼</button>
</div>

<style>
	.dpad {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		grid-template-rows: repeat(3, 1fr);
		gap: 2px;
		width: 96px;
		height: 96px;
		flex-shrink: 0;
	}

	.dpad-btn {
		background: #0c1c0c;
		color: var(--text-dim);
		font-size: 12px;
		border-radius: 3px;
		border: 1px solid var(--border);
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.15s;
	}

	.dpad-btn:active {
		background: #1a3a1a;
		color: var(--text);
	}

	.up { grid-column: 2; grid-row: 1; }
	.left { grid-column: 1; grid-row: 2; }
	.center { grid-column: 2; grid-row: 2; font-size: 14px; }
	.right { grid-column: 3; grid-row: 2; }
	.down { grid-column: 2; grid-row: 3; }
</style>
